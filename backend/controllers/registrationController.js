import Registration from "../models/Registration.js";
import { randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
<<<<<<< Updated upstream
=======
import { notifySlackOnce } from "../services/slackNotification.js";
import {
  normalizeEmail,
  normalizePhone,
  normalizeTeamNameKey,
  validateAndNormalizeRegistration
} from "../utils/registrationValidation.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function generateTicketId() {
  return `HIVE-2027-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function syncRegistrationToGoogleSheets(registration) {
  if (!process.env.GOOGLE_SCRIPT_URL) {
    throw new Error("Google Script URL is not configured");
  }

  const sheetResponse = await fetch(process.env.GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      secret: process.env.SHEET_SYNC_SECRET,
      ...registration.toObject(),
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
}

function buildDuplicateConflictResponse(existing, sanitized) {
  if (sanitized.idempotencyKey && existing.idempotencyKey === sanitized.idempotencyKey) {
    return {
      code: "DUPLICATE_SUBMISSION",
      field: "form",
      message: "This registration has already been submitted."
    };
  }

  const existingLeadEmail = normalizeEmail(existing.teamLeadEmail || "");
  const existingPrimaryEmail = normalizeEmail(existing.email || "");

  if (
    existingLeadEmail === sanitized.teamLeadEmail ||
    existingPrimaryEmail === sanitized.teamLeadEmail
  ) {
    return {
      code: "DUPLICATE_EMAIL",
      field: "teamLeadEmail",
      message: "This email is already registered. Please use a different email address."
    };
  }

  if (
    existingLeadEmail === sanitized.email ||
    existingPrimaryEmail === sanitized.email
  ) {
    return {
      code: "DUPLICATE_EMAIL",
      field: "email",
      message: "This email is already registered. Please use a different email address."
    };
  }

  if (normalizePhone(existing.teamLeadPhone || "") === sanitized.teamLeadPhone) {
    return {
      code: "DUPLICATE_PHONE",
      field: "teamLeadPhone",
      message: "This phone number is already registered."
    };
  }

  const existingTeamKey = normalizeTeamNameKey(
    existing.normalizedTeamName || existing.teamName || ""
  );
  if (existingTeamKey === sanitized.normalizedTeamName) {
    return {
      code: "DUPLICATE_TEAM_NAME",
      field: "teamName",
      message: "This team name is already registered."
    };
  }

  return {
    code: "DUPLICATE_REGISTRATION",
    field: "form",
    message: "Duplicate registration detected."
  };
}

function mapMongoDuplicateError(error) {
  const keyPattern = error?.keyPattern || {};
  const keyValue = error?.keyValue || {};
  const msg = String(error?.message || "");

  if (keyPattern.teamLeadEmail || keyValue.teamLeadEmail !== undefined || msg.includes("teamLeadEmail")) {
    return {
      code: "DUPLICATE_EMAIL",
      field: "teamLeadEmail",
      message: "This email is already registered. Please use a different email address."
    };
  }
  if (keyPattern.email || keyValue.email !== undefined || msg.includes("email_1") || msg.includes("unique_email")) {
    return {
      code: "DUPLICATE_EMAIL",
      field: "email",
      message: "This email is already registered. Please use a different email address."
    };
  }
  if (keyPattern.teamLeadPhone || keyValue.teamLeadPhone !== undefined || msg.includes("teamLeadPhone")) {
    return {
      code: "DUPLICATE_PHONE",
      field: "teamLeadPhone",
      message: "This phone number is already registered."
    };
  }
  if (
    keyPattern.normalizedTeamName ||
    keyPattern.teamName ||
    keyValue.normalizedTeamName !== undefined ||
    msg.includes("normalizedTeamName") ||
    msg.includes("teamName")
  ) {
    return {
      code: "DUPLICATE_TEAM_NAME",
      field: "teamName",
      message: "This team name is already registered."
    };
  }
  if (keyPattern.idempotencyKey || keyValue.idempotencyKey !== undefined || msg.includes("idempotencyKey")) {
    return {
      code: "DUPLICATE_SUBMISSION",
      field: "form",
      message: "This registration has already been submitted."
    };
  }
  return {
    code: "DUPLICATE_REGISTRATION",
    field: "form",
    message: "Duplicate registration detected."
  };
}

export const checkRegistrationDuplicates = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: "Database connection is unavailable. Please ensure MongoDB is connected."
      });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const teamName = typeof body.teamName === "string" ? body.teamName.trim() : "";
    const normalizedTeamName = teamName ? normalizeTeamNameKey(teamName) : "";
    const email = typeof body.email === "string" ? normalizeEmail(body.email) : "";
    const teamLeadEmail =
      typeof body.teamLeadEmail === "string" ? normalizeEmail(body.teamLeadEmail) : "";
    const teamLeadPhone =
      typeof body.teamLeadPhone === "string" ? normalizePhone(body.teamLeadPhone) : "";

    const emailCandidates = Array.from(
      new Set([teamLeadEmail, email].filter(Boolean))
    );

    const orClauses = [];
    if (emailCandidates.length > 0) {
      orClauses.push({ teamLeadEmail: { $in: emailCandidates } });
      orClauses.push({ email: { $in: emailCandidates } });
    }
    if (teamLeadPhone) {
      orClauses.push({ teamLeadPhone });
    }
    if (normalizedTeamName) {
      orClauses.push({ normalizedTeamName });
      orClauses.push({ teamName: new RegExp(`^${escapeRegex(teamName)}$`, "i") });
    }

    if (orClauses.length === 0) {
      return res.status(200).json({ success: true, duplicate: false });
    }

    const matches = await Registration.find({ $or: orClauses }).limit(10).lean();
    if (matches.length > 0) {
      const conflicts = {};
      let primaryConflict = null;

      for (const existing of matches) {
        const existingLeadEmail = normalizeEmail(existing.teamLeadEmail || "");
        const existingPrimaryEmail = normalizeEmail(existing.email || "");

        if (
          teamLeadEmail &&
          (existingLeadEmail === teamLeadEmail || existingPrimaryEmail === teamLeadEmail)
        ) {
          conflicts.teamLeadEmail =
            "This email is already registered. Please use a different email address.";
          if (!primaryConflict) {
            primaryConflict = {
              code: "DUPLICATE_EMAIL",
              field: "teamLeadEmail",
              message: conflicts.teamLeadEmail
            };
          }
        }

        if (
          email &&
          (existingLeadEmail === email || existingPrimaryEmail === email)
        ) {
          conflicts.email =
            "This email is already registered. Please use a different email address.";
          if (!primaryConflict) {
            primaryConflict = {
              code: "DUPLICATE_EMAIL",
              field: "email",
              message: conflicts.email
            };
          }
        }

        if (
          teamLeadPhone &&
          normalizePhone(existing.teamLeadPhone || "") === teamLeadPhone
        ) {
          conflicts.teamLeadPhone = "This phone number is already registered.";
          if (!primaryConflict) {
            primaryConflict = {
              code: "DUPLICATE_PHONE",
              field: "teamLeadPhone",
              message: conflicts.teamLeadPhone
            };
          }
        }

        const existingTeamKey = normalizeTeamNameKey(
          existing.normalizedTeamName || existing.teamName || ""
        );
        if (normalizedTeamName && existingTeamKey === normalizedTeamName) {
          conflicts.teamName = "This team name is already registered.";
          if (!primaryConflict) {
            primaryConflict = {
              code: "DUPLICATE_TEAM_NAME",
              field: "teamName",
              message: conflicts.teamName
            };
          }
        }
      }

      if (!primaryConflict) {
        primaryConflict = buildDuplicateConflictResponse(matches[0], {
          teamName,
          normalizedTeamName,
          email,
          teamLeadEmail,
          teamLeadPhone
        });
      }

      const uniqueMessages = Array.from(new Set(Object.values(conflicts)));
      const combinedMessage =
        uniqueMessages.length > 1
          ? uniqueMessages.join(" ")
          : primaryConflict.message;

      return res.status(409).json({
        success: false,
        duplicate: true,
        code: primaryConflict.code,
        field: primaryConflict.field,
        message: combinedMessage,
        errors: conflicts
      });
    }

    return res.status(200).json({ success: true, duplicate: false });
  } catch (error) {
    console.error("Duplicate Pre-Check Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Database error while checking duplicate registration. Please try again."
    });
  }
};
>>>>>>> Stashed changes

export const createRegistration = async (req, res) => {
  try {
    // 1. Check duplicate team leader email
    const existingRegistration = await Registration.findOne({
      teamLeadEmail: req.body.teamLeadEmail?.toLowerCase()
    });

    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    // 2. Generate unique ticket ID
    const ticketId = `HIVE-2027-${randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;

<<<<<<< Updated upstream
    // 3. Save registration in MongoDB
    const registration = await Registration.create({
      ...req.body,
      ticketId,
      registrationStatus: "submitted",
      verificationStatus: "pending"
    });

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

      ...registration.toObject(),

      createdAt: registration.createdAt,
      registrationStatus: registration.registrationStatus,
      verificationStatus: registration.verificationStatus
    }),
    signal: AbortSignal.timeout(15000)
  });

  const sheetResult = await sheetResponse.json();
=======
    try {
      await notifySlackOnce(registration);
    } catch (slackError) {
      console.error(`Slack notification failed for ticket ${registration.ticketId}:`, slackError.message);
    }

    // 4. Sync registration to Google Sheets via Google Apps Script
    let sheetSynced = false;

    try {
      await syncRegistrationToGoogleSheets(registration);
      sheetSynced = true;
      console.log("Google Sheet sync successful!");
    } catch (sheetError) {
      console.error("Google Sheet sync failed:", sheetError.message);
    }
>>>>>>> Stashed changes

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
      emailSent,
      sheetSynced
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