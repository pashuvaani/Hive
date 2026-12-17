import Registration from "../models/Registration.js";
import { isDbConnected } from "../config/db.js";

const escapeSlackText = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const formatValue = (value) => {
  const text = String(value ?? "").trim();
  return text ? escapeSlackText(text).slice(0, 2000) : "Not provided";
};

const formatIstDate = (date) => {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  const formatted = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).format(parsedDate);

  return `${formatted} IST`;
};

const field = (label, value) => ({
  type: "mrkdwn",
  text: `*${label}*\n${formatValue(value)}`
});

const formatRosterText = (registration) => {
  const formatMemberMeta = (gender, age, course, year) => {
    const bio = [gender, age ? `Age ${age}` : ""].filter(Boolean).join(", ");
    const academic = [course, year ? `Yr ${year}` : ""].filter(Boolean).join(", ");
    return [bio, academic].filter(Boolean).join(" · ");
  };

  const leadBio = [registration.teamLeadGender, registration.teamLeadAge ? `Age ${registration.teamLeadAge}` : ""]
    .filter(Boolean)
    .join(", ");
  const lines = [
    `Team Leader: ${formatValue(registration.teamLeadName)}${leadBio ? ` (${escapeSlackText(leadBio)})` : ""}`,
    `Member 2: ${formatValue(registration.member2Name)} — ${formatValue(formatMemberMeta(registration.member2Gender, registration.member2Age, registration.member2Course, registration.member2Year))}`,
    `Member 3: ${formatValue(registration.member3Name)} — ${formatValue(formatMemberMeta(registration.member3Gender, registration.member3Age, registration.member3Course, registration.member3Year))}`,
    `Member 4: ${formatValue(registration.member4Name)} — ${formatValue(formatMemberMeta(registration.member4Gender, registration.member4Age, registration.member4Course, registration.member4Year))}`,
  ];
  if (registration.member5Name || Number(registration.teamSize) >= 5) {
    lines.push(
      `Member 5: ${formatValue(registration.member5Name)} — ${formatValue(formatMemberMeta(registration.member5Gender, registration.member5Age, registration.member5Course, registration.member5Year))}`
    );
  }
  if (registration.member6Name || Number(registration.teamSize) >= 6) {
    lines.push(
      `Member 6: ${formatValue(registration.member6Name)} — ${formatValue(formatMemberMeta(registration.member6Gender, registration.member6Age, registration.member6Course, registration.member6Year))}`
    );
  }
  lines.push(`Additional Members: ${formatValue(registration.additionalMembers)}`);
  return lines.join("\n");
};

const buildRegistrationBlocks = (registration) => {
  const roster = formatRosterText(registration);

  return [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🎉 New HIVE 2K27 Registration Received!",
        emoji: true
      }
    },
    {
      type: "section",
      fields: [
        field("Registration Ticket ID", registration.ticketId),
        field("Registration Date and Time", formatIstDate(registration.createdAt)),
        field("Team Name", registration.teamName),
        field("Team Leader Name", registration.teamLeadName),
        field("Team Leader Email", registration.teamLeadEmail || registration.email),
        field("Team Leader Phone", registration.teamLeadPhone),
        field("Team Size", registration.teamSize)
      ]
    },
    {
      type: "section",
      fields: [
        field("College Name", registration.collegeName),
        field("City and State", registration.cityState),
        field("Department / Stream", registration.departmentStream),
        field("Challenge Track", registration.challengeTrack || "OPEN"),
        field("Referral Source", registration.referralSource),
        field("Registration Status", registration.registrationStatus || "submitted"),
        field("Verification Status", registration.verificationStatus || "pending")
      ]
    },
    {
      type: "section",
      text: {
        type: "plain_text",
        text: `Team Members\n${roster}`.slice(0, 3000)
      }
    }
  ];
};

const buildCancellationBlocks = (registration) => {
  const roster = formatRosterText(registration);

  return [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: "🚫 HIVE 2K27 Registration Cancelled",
        emoji: true
      }
    },
    {
      type: "section",
      fields: [
        field("Registration Ticket ID", registration.ticketId),
        field("Cancelled Date and Time", formatIstDate(registration.cancelledAt || new Date())),
        field("Original Registration Date", formatIstDate(registration.createdAt)),
        field("Team Name", registration.teamName),
        field("Team Leader Name", registration.teamLeadName),
        field("Team Leader Email", registration.teamLeadEmail || registration.email),
        field("Team Leader Phone", registration.teamLeadPhone),
        field("Team Size", registration.teamSize)
      ]
    },
    {
      type: "section",
      fields: [
        field("College Name", registration.collegeName),
        field("City and State", registration.cityState),
        field("Department / Stream", registration.departmentStream),
        field("Challenge Track", registration.challengeTrack || "OPEN"),
        field("Registration Status", registration.registrationStatus || "cancelled"),
        field("Verification Status", registration.verificationStatus || "pending"),
        field("Cancellation Reason", registration.cancelReason || "Cancelled by Admin")
      ]
    },
    {
      type: "section",
      text: {
        type: "plain_text",
        text: `Team Members\n${roster}`.slice(0, 3000)
      }
    }
  ];
};

async function postToSlackWebhook(webhookUrl, payload, ticketId, contextLabel) {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000)
  });

  if (!response.ok) {
    let errorBody = "";
    try {
      errorBody = typeof response.text === "function" ? await response.text() : "";
    } catch {
      errorBody = "";
    }
    console.error(
      `Slack ${contextLabel} failed for ticket ${formatValue(ticketId)} during delivery (HTTP ${response.status})${errorBody ? `: ${errorBody}` : "."}`
    );
    return false;
  }

  return true;
}

export async function sendRegistrationSlackNotification(registration) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.warn("Slack notification skipped: SLACK_WEBHOOK_URL is not configured.");
    return false;
  }

  const useMongoClaim = isDbConnected() && Boolean(registration?._id);
  let stage = useMongoClaim ? "claim" : "delivery";

  try {
    if (useMongoClaim) {
      const claimed = await Registration.findOneAndUpdate(
        {
          _id: registration._id,
          slackNotificationAttemptedAt: null
        },
        {
          $set: { slackNotificationAttemptedAt: new Date() }
        },
        {
          new: true,
          projection: { _id: 1 }
        }
      );

      if (!claimed) {
        return false;
      }
    }

    stage = "delivery";
    const delivered = await postToSlackWebhook(
      webhookUrl,
      {
        text: `🎉 New HIVE 2K27 Registration Received! Ticket: ${formatValue(registration.ticketId)}`,
        blocks: buildRegistrationBlocks(registration)
      },
      registration.ticketId,
      "notification"
    );

    if (!delivered) {
      return false;
    }

    if (useMongoClaim) {
      stage = "status update";
      await Registration.updateOne(
        { _id: registration._id },
        { $set: { slackNotificationSentAt: new Date() } }
      );
    }

    return true;
  } catch (err) {
    console.error(
      `Slack notification failed for ticket ${formatValue(registration?.ticketId)} during ${stage}: ${err?.message || "unknown error"}`
    );
    return false;
  }
}

export async function sendCancellationSlackNotification(registration) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.warn("Slack cancellation notification skipped: SLACK_WEBHOOK_URL is not configured.");
    return false;
  }

  try {
    return await postToSlackWebhook(
      webhookUrl,
      {
        text: `🚫 HIVE 2K27 Registration Cancelled — Ticket: ${formatValue(registration.ticketId)} (${formatValue(registration.teamName)})`,
        blocks: buildCancellationBlocks(registration)
      },
      registration.ticketId,
      "cancellation notification"
    );
  } catch (err) {
    console.error(
      `Slack cancellation notification failed for ticket ${formatValue(registration?.ticketId)}: ${err?.message || "unknown error"}`
    );
    return false;
  }
}
