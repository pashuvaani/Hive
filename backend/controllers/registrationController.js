import Registration from "../models/Registration.js";
import { randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { isDbConnected } from "../config/db.js";
import { memoryRegistrations } from "../utils/memoryStore.js";
import { sendRegistrationSlackNotification } from "../services/slackService.js";

export const createRegistration = async (req, res) => {
  try {
    const teamLeadEmail = req.body.teamLeadEmail?.toLowerCase().trim();

    if (isDbConnected()) {
      // 1. Check duplicate team leader email
      const existingRegistration = await Registration.findOne({
        teamLeadEmail
      });

      if (existingRegistration) {
        return res.status(409).json({
          success: false,
          message: "This email is already registered."
        });
      }
    } else {
      const existingMem = memoryRegistrations.find(
        (r) => r.teamLeadEmail?.toLowerCase() === teamLeadEmail
      );
      if (existingMem) {
        return res.status(409).json({
          success: false,
          message: "This email is already registered."
        });
      }
    }

    // 2. Generate unique ticket ID
    const ticketId = `HIVE-2027-${randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;

    // 3. Save registration in MongoDB (or fallback store if DB offline)
    let registration;
    if (isDbConnected()) {
      const created = await Registration.create({
        ...req.body,
        ticketId,
        normalizedTeamName: req.body.teamName?.trim().toLowerCase(),
        registrationStatus: "submitted",
        verificationStatus: "pending"
      });
      registration = created.toObject();
    } else {
      registration = {
        _id: randomBytes(12).toString("hex"),
        ...req.body,
        ticketId,
        normalizedTeamName: req.body.teamName?.trim().toLowerCase(),
        registrationStatus: "submitted",
        verificationStatus: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      memoryRegistrations.unshift(registration);
    }

    const slackSent = await sendRegistrationSlackNotification(registration);

    // 4. Sync registration to Google Sheets
let sheetSynced = false;

try {
  const sheetResponse = await fetch(process.env.GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      secret: process.env.SHEET_SYNC_SECRET,

      ...registration,

      createdAt: registration.createdAt,
      registrationStatus: registration.registrationStatus,
      verificationStatus: registration.verificationStatus
    }),
    signal: AbortSignal.timeout(15000)
  });

  const sheetResult = await sheetResponse.json();

  if (!sheetResult.success) {
    throw new Error(sheetResult.message || "Google Sheet sync failed");
  }

  sheetSynced = true;
  console.log("Google Sheet sync successful!");

} catch (sheetError) {
  console.error("Google Sheet sync failed:", sheetError.message);
}

    // 4. Send email notification to admin
    let emailSent = false;

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT),
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const emailText = `
HIVE 2K27 - NEW TEAM REGISTRATION

Ticket ID: ${registration.ticketId}

TEAM DETAILS
Team Name: ${registration.teamName}
Team Size: ${registration.teamSize}

TEAM LEADER
Name: ${registration.teamLeadName}
Email: ${registration.teamLeadEmail}
Phone: ${registration.teamLeadPhone}

COLLEGE DETAILS
College: ${registration.collegeName}
City/State: ${registration.cityState}
College Type: ${registration.collegeType}
Department: ${registration.departmentStream}

TEAM MEMBERS

Member 2: ${registration.member2Name}
Course: ${registration.member2Course}
Year: ${registration.member2Year}

Member 3: ${registration.member3Name}
Course: ${registration.member3Course}
Year: ${registration.member3Year}

Member 4: ${registration.member4Name}
Course: ${registration.member4Course}
Year: ${registration.member4Year}

Additional Members: ${registration.additionalMembers || "None"}

Alternate Phone: ${registration.alternatePhone}
Referral Source: ${registration.referralSource}

Registration Date: ${registration.createdAt || new Date().toISOString()}

----------------------------------
HIVE 2K27 Registration System
      `;

      await transporter.sendMail({
        from: {
          name: "HIVE 2K27",
          address: process.env.EMAIL_USER
        },
        to: process.env.ADMIN_EMAIL,
        subject: `New HIVE 2K27 Registration - ${registration.teamName}`,
        text: emailText
      });

      emailSent = true;
      console.log("Admin notification email sent successfully!");

    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    // 5. Return response
    return res.status(201).json({
      success: true,
      message: "Registration saved successfully!",
      ticketId: registration.ticketId,
      dbSaved: isDbConnected(),
      emailSent,
      sheetSynced,
      slackSent
    });

  } catch (error) {
    console.error("Registration Error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check all required registration fields."
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate registration detected."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
};