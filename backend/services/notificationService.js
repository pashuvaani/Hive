import nodemailer from "nodemailer";
import { sendRegistrationSlackNotification } from "./slackService.js";

// Sync a saved registration record to the Google Sheet Apps Script webhook
export async function syncRegistrationToGoogleSheet(registration) {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL?.trim();
  if (!scriptUrl || scriptUrl === "your_google_apps_script_url") {
    console.warn("Google Sheet sync skipped: GOOGLE_SCRIPT_URL is not configured.");
    return false;
  }

  try {
    const sheetResponse = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: process.env.SHEET_SYNC_SECRET,
        ...registration,
        createdAt: registration.createdAt,
        registrationStatus: registration.registrationStatus,
        verificationStatus: registration.verificationStatus,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const sheetResult = await sheetResponse.json();
    if (!sheetResult.success) {
      throw new Error(sheetResult.message || "Google Sheet sync failed");
    }

    console.log("Google Sheet sync successful!");
    return true;
  } catch (sheetError) {
    console.error("Google Sheet sync failed:", sheetError.message);
    return false;
  }
}

// Send an email alert to the organizer email using Nodemailer SMTP settings
export async function sendRegistrationEmailNotification(registration) {
  const host = process.env.EMAIL_HOST?.trim();
  const user = process.env.EMAIL_USER?.trim();
  const pass = process.env.EMAIL_PASS?.trim();
  const adminEmail = process.env.ADMIN_EMAIL?.trim();

  if (!host || !user || !pass || !adminEmail) {
    console.warn("Admin email skipped: email SMTP/ADMIN_EMAIL environment variables are not configured.");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user,
        pass,
      },
    });

    const extraMemberLines = [];
    if (registration.member5Name) {
      extraMemberLines.push(
        `\nMember 5: ${registration.member5Name}\nGender: ${registration.member5Gender || "-"} | Age: ${registration.member5Age || "-"}\nCourse: ${registration.member5Course || "-"}\nYear: ${registration.member5Year || "-"}`
      );
    }
    if (registration.member6Name) {
      extraMemberLines.push(
        `\nMember 6: ${registration.member6Name}\nGender: ${registration.member6Gender || "-"} | Age: ${registration.member6Age || "-"}\nCourse: ${registration.member6Course || "-"}\nYear: ${registration.member6Year || "-"}`
      );
    }

    const emailText = `
HIVE 2K27 - NEW TEAM REGISTRATION

Ticket ID: ${registration.ticketId}

TEAM DETAILS
Team Name: ${registration.teamName}
Team Size: ${registration.teamSize}

TEAM LEADER
Name: ${registration.teamLeadName}
Gender: ${registration.teamLeadGender || "-"} | Age: ${registration.teamLeadAge || "-"}
Email: ${registration.teamLeadEmail || registration.email}
Phone: ${registration.teamLeadPhone}

COLLEGE DETAILS
College: ${registration.collegeName}
City/State: ${registration.cityState}
College Type: ${registration.collegeType}
Department: ${registration.departmentStream}

TEAM MEMBERS

Member 2: ${registration.member2Name}
Gender: ${registration.member2Gender || "-"} | Age: ${registration.member2Age || "-"}
Course: ${registration.member2Course}
Year: ${registration.member2Year}

Member 3: ${registration.member3Name}
Gender: ${registration.member3Gender || "-"} | Age: ${registration.member3Age || "-"}
Course: ${registration.member3Course}
Year: ${registration.member3Year}

Member 4: ${registration.member4Name}
Gender: ${registration.member4Gender || "-"} | Age: ${registration.member4Age || "-"}
Course: ${registration.member4Course}
Year: ${registration.member4Year}${extraMemberLines.join("")}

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
        address: user,
      },
      to: adminEmail,
      subject: `New HIVE 2K27 Registration - ${registration.teamName}`,
      text: emailText,
    });

    console.log("Admin notification email sent successfully!");
    return true;
  } catch (emailError) {
    console.error("Email sending failed:", emailError.message);
    return false;
  }
}

// Dispatch Slack, Google Sheet, and Admin Email notifications together for any new registration
export async function dispatchRegistrationNotifications(registration) {
  const [slackSent, sheetSynced, emailSent] = await Promise.all([
    sendRegistrationSlackNotification(registration),
    syncRegistrationToGoogleSheet(registration),
    sendRegistrationEmailNotification(registration),
  ]);

  return {
    slackSent,
    sheetSynced,
    emailSent,
  };
}
