import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import * as XLSX from "xlsx";
import Registration from "../models/Registration.js";
import { isDbConnected } from "../config/db.js";
import { memoryRegistrations } from "../utils/memoryStore.js";
import { signAdminToken } from "../middleware/adminAuth.js";
import {
  sendRegistrationSlackNotification,
  sendCancellationSlackNotification,
} from "../services/slackService.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

function getAdminEmail() {
  return (process.env.ADMIN_EMAIL || "hivethehackathon@gmail.com").trim().toLowerCase();
}

async function verifyAdminPassword(candidatePassword) {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (hash) {
    return bcrypt.compare(candidatePassword, hash);
  }
  const plain = process.env.ADMIN_PASSWORD || "hive123";
  return candidatePassword === plain;
}

// Format a Date into YYYY-MM-DD in India Standard Time (+05:30)
function toIstDateKey(dateInput) {
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return null;
  const ist = new Date(d.getTime() + IST_OFFSET_MS);
  return ist.toISOString().slice(0, 10);
}

// Convert YYYY-MM-DD (IST) start/end into UTC Date boundaries
function istDateRangeToUtc(fromStr, toStr) {
  const range = {};
  if (fromStr) {
    const startUtc = new Date(`${fromStr}T00:00:00.000+05:30`);
    if (!Number.isNaN(startUtc.getTime())) range.$gte = startUtc;
  }
  if (toStr) {
    const endUtc = new Date(`${toStr}T23:59:59.999+05:30`);
    if (!Number.isNaN(endUtc.getTime())) range.$lte = endUtc;
  }
  return Object.keys(range).length > 0 ? range : null;
}

function formatDayLabel(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

function formatIstDateTime(dateInput) {
  if (!dateInput) return "";
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function buildFilterMatch({ q, verificationStatus, registrationStatus, from, to }) {
  const conditions = [];

  if (q && q.trim()) {
    const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    conditions.push({
      $or: [
        { ticketId: regex },
        { teamName: regex },
        { teamLeadName: regex },
        { teamLeadEmail: regex },
        { email: regex },
        { teamLeadPhone: regex },
        { collegeName: regex },
        { cityState: regex },
      ],
    });
  }

  if (verificationStatus && verificationStatus !== "all") {
    if (verificationStatus === "pending") {
      conditions.push({
        $or: [
          { verificationStatus: "pending" },
          { verificationStatus: { $exists: false } },
        ],
      });
    } else {
      conditions.push({ verificationStatus });
    }
  }

  if (registrationStatus && registrationStatus !== "all") {
    if (registrationStatus === "active" || registrationStatus === "submitted") {
      conditions.push({
        $or: [
          { registrationStatus: "submitted" },
          { registrationStatus: { $exists: false } },
        ],
      });
    } else {
      conditions.push({ registrationStatus });
    }
  }

  const createdRange = istDateRangeToUtc(from, to);
  if (createdRange) {
    conditions.push({ createdAt: createdRange });
  }

  if (conditions.length === 0) return {};
  if (conditions.length === 1) return conditions[0];
  return { $and: conditions };
}

function filterMemoryRecords(records, { q, verificationStatus, registrationStatus, from, to }) {
  const range = istDateRangeToUtc(from, to);
  const search = (q || "").trim().toLowerCase();

  return records
    .filter((rec) => {
      if (search) {
        const haystack = [
          rec.ticketId,
          rec.teamName,
          rec.teamLeadName,
          rec.teamLeadEmail,
          rec.email,
          rec.teamLeadPhone,
          rec.collegeName,
          rec.cityState,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }

      if (verificationStatus && verificationStatus !== "all") {
        if ((rec.verificationStatus || "pending") !== verificationStatus) return false;
      }

      const status = rec.registrationStatus || "submitted";
      if (registrationStatus && registrationStatus !== "all") {
        if (registrationStatus === "active" || registrationStatus === "submitted") {
          if (status !== "submitted") return false;
        } else if (status !== registrationStatus) {
          return false;
        }
      }

      if (range) {
        const created = new Date(rec.createdAt);
        if (range.$gte && created < range.$gte) return false;
        if (range.$lte && created > range.$lte) return false;
      }

      return true;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function fetchRecordsForQuery(filters) {
  if (isDbConnected()) {
    const query = buildFilterMatch(filters);
    return Registration.find(query).sort({ createdAt: -1 }).lean();
  }
  return filterMemoryRecords(memoryRegistrations, filters);
}

export const adminLogin = async (req, res) => {
  try {
    const { email = "", password = "" } = req.body || {};
    const adminEmail = getAdminEmail();
    const passwordMatches =
      email.trim().toLowerCase() === adminEmail &&
      (await verifyAdminPassword(password));

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password.",
      });
    }

    const token = signAdminToken({
      email: adminEmail,
      role: "admin",
      displayName: "HIVE admin",
    });

    return res.json({
      success: true,
      token,
      admin: {
        email: adminEmail,
        role: "HIVE admin",
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Login failed.",
      error: error.message,
    });
  }
};

export const adminMe = async (req, res) => {
  return res.json({
    success: true,
    admin: {
      email: req.admin.email,
      role: req.admin.displayName || "HIVE admin",
    },
    database: {
      connected: isDbConnected(),
    },
  });
};

export const updateAdminPassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};

    if (!currentPassword || !(await verifyAdminPassword(currentPassword))) {
      return res.status(400).json({
        success: false,
        message: "Current password is incorrect.",
      });
    }

    if (!newPassword || newPassword.length < 4) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 4 characters.",
      });
    }

    const nextHash = await bcrypt.hash(newPassword, 10);
    process.env.ADMIN_PASSWORD_HASH = nextHash;
    process.env.ADMIN_PASSWORD = newPassword;

    // Persist in backend/.env if present
    const envPath = path.resolve(__dirname, "..", ".env");
    if (fs.existsSync(envPath)) {
      let envContent = fs.readFileSync(envPath, "utf8");
      if (/^ADMIN_PASSWORD_HASH=/m.test(envContent)) {
        envContent = envContent.replace(
          /^ADMIN_PASSWORD_HASH=.*$/m,
          `ADMIN_PASSWORD_HASH=${nextHash}`
        );
      } else {
        envContent += `\nADMIN_PASSWORD_HASH=${nextHash}\n`;
      }
      if (/^ADMIN_PASSWORD=/m.test(envContent)) {
        envContent = envContent.replace(
          /^ADMIN_PASSWORD=.*$/m,
          `ADMIN_PASSWORD=${newPassword}`
        );
      }
      fs.writeFileSync(envPath, envContent, "utf8");
    }

    return res.json({
      success: true,
      message: "Admin password updated successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update password.",
      error: error.message,
    });
  }
};

export const getDashboardSummary = async (req, res) => {
  try {
    const todayKey = toIstDateKey(new Date());
    let { from, to } = req.query || {};

    if (!to) to = todayKey;
    if (!from) {
      const toDate = new Date(`${to}T00:00:00.000Z`);
      toDate.setUTCDate(toDate.getUTCDate() - 13);
      from = toDate.toISOString().slice(0, 10);
    }

    const records = await fetchRecordsForQuery({ from, to, registrationStatus: "all", verificationStatus: "all" });

    let verified = 0;
    let pending = 0;
    let cancelled = 0;
    let active = 0;
    let todayCount = 0;
    const dailyCountsMap = new Map();

    for (const rec of records) {
      const regStatus = rec.registrationStatus || "submitted";
      const verStatus = rec.verificationStatus || "pending";
      const dayKey = toIstDateKey(rec.createdAt);

      if (dayKey) {
        dailyCountsMap.set(dayKey, (dailyCountsMap.get(dayKey) || 0) + 1);
      }

      if (dayKey === todayKey) {
        todayCount += 1;
      }

      if (regStatus === "cancelled") {
        cancelled += 1;
      } else {
        active += 1;
        if (verStatus === "verified") verified += 1;
        else pending += 1;
      }
    }

    const total = records.length;
    const dailyTrends = [];
    const cursor = new Date(`${from}T00:00:00.000Z`);
    const endCursor = new Date(`${to}T00:00:00.000Z`);

    let guard = 0;
    while (cursor <= endCursor && guard < 180) {
      const key = cursor.toISOString().slice(0, 10);
      dailyTrends.push({
        date: key,
        label: formatDayLabel(key),
        count: dailyCountsMap.get(key) || 0,
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      guard += 1;
    }

    const verifiedPct = active > 0 ? Math.round((verified / active) * 100) : 0;
    const pendingPct = active > 0 ? 100 - verifiedPct : 0;
    const activePct = total > 0 ? Math.round((active / total) * 100) : 0;
    const cancelledPct = total > 0 ? 100 - activePct : 0;

    return res.json({
      success: true,
      range: { from, to },
      databaseConnected: isDbConnected(),
      stats: {
        total,
        verified,
        pending,
        today: todayCount,
        cancelled,
        active,
      },
      dailyTrends,
      verificationBreakdown: {
        totalActive: active,
        verified,
        pending,
        verifiedPct,
        pendingPct,
      },
      registrationBreakdown: {
        total,
        active,
        cancelled,
        activePct,
        cancelledPct,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load dashboard summary.",
      error: error.message,
    });
  }
};

export const listRegistrations = async (req, res) => {
  try {
    const {
      q = "",
      verificationStatus = "all",
      registrationStatus = "all",
      from = "",
      to = "",
    } = req.query || {};

    const list = await fetchRecordsForQuery({
      q,
      verificationStatus,
      registrationStatus,
      from,
      to,
    });

    return res.json({
      success: true,
      count: list.length,
      databaseConnected: isDbConnected(),
      data: list,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch registrations.",
      error: error.message,
    });
  }
};

// Allow the Admin Portal to register a team directly with duplicate email protection
export const createAdminRegistration = async (req, res) => {
  try {
    const body = req.body || {};
    const teamLeadEmail = (body.teamLeadEmail || body.email || "").trim().toLowerCase();
    const email = (body.email || body.teamLeadEmail || "").trim().toLowerCase();

    if (!teamLeadEmail || !body.teamName || !body.teamLeadName || !body.teamLeadPhone) {
      return res.status(400).json({
        success: false,
        message: "Team name, team leader name, email, and phone are required.",
      });
    }

    const ticketId =
      body.ticketId?.trim().toUpperCase() ||
      `HIVE-2027-${randomBytes(4).toString("hex").toUpperCase()}`;

    const payload = {
      ticketId,
      email,
      teamName: body.teamName.trim(),
      normalizedTeamName: body.teamName.trim().toLowerCase(),
      teamLeadName: body.teamLeadName.trim(),
      teamLeadPhone: body.teamLeadPhone.trim(),
      teamLeadEmail,
      teamSize: String(body.teamSize || "4"),
      challengeTrack: body.challengeTrack?.trim() || "OPEN",
      collegeName: body.collegeName?.trim() || "Not Specified",
      cityState: body.cityState?.trim() || "Not Specified",
      alternatePhone: body.alternatePhone?.trim() || body.teamLeadPhone.trim(),
      collegeType: body.collegeType || "Government",
      departmentStream: body.departmentStream || "Veterinary Science",
      referralSource: body.referralSource || "GADVASU",
      member2Name: body.member2Name?.trim() || "Member 2",
      member2Course: body.member2Course?.trim() || "B.V.Sc / B.Tech",
      member2Year: body.member2Year?.trim() || "1",
      member3Name: body.member3Name?.trim() || "Member 3",
      member3Course: body.member3Course?.trim() || "B.V.Sc / B.Tech",
      member3Year: body.member3Year?.trim() || "1",
      member4Name: body.member4Name?.trim() || "Member 4",
      member4Course: body.member4Course?.trim() || "B.V.Sc / B.Tech",
      member4Year: body.member4Year?.trim() || "1",
      member5Name: body.member5Name?.trim() || "",
      member5Course: body.member5Course?.trim() || "",
      member5Year: body.member5Year?.trim() || "",
      member6Name: body.member6Name?.trim() || "",
      member6Course: body.member6Course?.trim() || "",
      member6Year: body.member6Year?.trim() || "",
      additionalMembers:
        body.additionalMembers?.trim() ||
        [
          body.member5Name?.trim()
            ? `Member 5: ${body.member5Name.trim()} (${body.member5Course?.trim() || "-"}, ${body.member5Year?.trim() || "-"})`
            : "",
          body.member6Name?.trim()
            ? `Member 6: ${body.member6Name.trim()} (${body.member6Course?.trim() || "-"}, ${body.member6Year?.trim() || "-"})`
            : "",
        ]
          .filter(Boolean)
          .join(" | "),
      detailsCorrect: "Yes",
      agreeParticipate: "Yes",
      declarationAccepted: true,
      registrationStatus: "submitted",
      verificationStatus: body.verificationStatus === "verified" ? "verified" : "pending",
      verifiedAt: body.verificationStatus === "verified" ? new Date() : null,
    };

    if (isDbConnected()) {
      const existing = await Registration.findOne({ teamLeadEmail });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "A registration with this Team Leader email already exists.",
        });
      }

      const created = await Registration.create(payload);
      const createdObj = created.toObject ? created.toObject() : created;
      const slackNotified = await sendRegistrationSlackNotification(createdObj);
      return res.status(201).json({
        success: true,
        message: "New registration created successfully.",
        slackNotified,
        data: createdObj,
      });
    }

    const dup = memoryRegistrations.find(
      (r) => r.teamLeadEmail?.toLowerCase() === teamLeadEmail
    );
    if (dup) {
      return res.status(409).json({
        success: false,
        message: "A registration with this Team Leader email already exists.",
      });
    }

    const memRecord = {
      _id: randomBytes(12).toString("hex"),
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    memoryRegistrations.unshift(memRecord);
    const slackNotified = await sendRegistrationSlackNotification(memRecord);

    return res.status(201).json({
      success: true,
      message: "New registration created successfully.",
      slackNotified,
      data: memRecord,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to create registration.",
      error: error.message,
    });
  }
};

export const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;
    let found = null;

    if (isDbConnected()) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
      found = await Registration.findOne(
        isObjectId ? { _id: id } : { ticketId: id.toUpperCase() }
      ).lean();
    } else {
      found = memoryRegistrations.find(
        (r) => r._id === id || r.ticketId?.toUpperCase() === id.toUpperCase()
      );
    }

    if (!found) {
      return res.status(404).json({
        success: false,
        message: "Registration not found.",
      });
    }

    return res.json({ success: true, data: found });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to load registration.",
      error: error.message,
    });
  }
};

export const updateVerificationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { verificationStatus } = req.body || {};
    const nextStatus = verificationStatus === "verified" ? "verified" : "pending";

    if (isDbConnected()) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
      const updated = await Registration.findOneAndUpdate(
        isObjectId ? { _id: id } : { ticketId: id.toUpperCase() },
        {
          verificationStatus: nextStatus,
          verifiedAt: nextStatus === "verified" ? new Date() : null,
        },
        { new: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({ success: false, message: "Registration not found." });
      }
      return res.json({ success: true, data: updated });
    }

    const idx = memoryRegistrations.findIndex(
      (r) => r._id === id || r.ticketId?.toUpperCase() === id.toUpperCase()
    );
    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Registration not found." });
    }
    memoryRegistrations[idx] = {
      ...memoryRegistrations[idx],
      verificationStatus: nextStatus,
      verifiedAt: nextStatus === "verified" ? new Date().toISOString() : null,
      updatedAt: new Date().toISOString(),
    };
    return res.json({ success: true, data: memoryRegistrations[idx] });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update verification status.",
      error: error.message,
    });
  }
};

// Soft-cancel a registration while keeping its record so it can be viewed or restored later
export const cancelRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason = "Cancelled by Admin" } = req.body || {};

    if (isDbConnected()) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
      const updated = await Registration.findOneAndUpdate(
        isObjectId ? { _id: id } : { ticketId: id.toUpperCase() },
        {
          registrationStatus: "cancelled",
          cancelledAt: new Date(),
          cancelReason: reason.trim(),
        },
        { new: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({ success: false, message: "Registration not found." });
      }
      const slackNotified = await sendCancellationSlackNotification(updated);
      return res.json({
        success: true,
        message: "Registration cancelled.",
        slackNotified,
        data: updated,
      });
    }

    const idx = memoryRegistrations.findIndex(
      (r) => r._id === id || r.ticketId?.toUpperCase() === id.toUpperCase()
    );
    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Registration not found." });
    }
    memoryRegistrations[idx] = {
      ...memoryRegistrations[idx],
      registrationStatus: "cancelled",
      cancelledAt: new Date().toISOString(),
      cancelReason: reason.trim(),
      updatedAt: new Date().toISOString(),
    };
    const slackNotified = await sendCancellationSlackNotification(memoryRegistrations[idx]);
    return res.json({
      success: true,
      message: "Registration cancelled.",
      slackNotified,
      data: memoryRegistrations[idx],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to cancel registration.",
      error: error.message,
    });
  }
};

// Restore a previously cancelled registration back to submitted status
export const restoreRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
      const updated = await Registration.findOneAndUpdate(
        isObjectId ? { _id: id } : { ticketId: id.toUpperCase() },
        {
          registrationStatus: "submitted",
          cancelledAt: null,
          cancelReason: "",
        },
        { new: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({ success: false, message: "Registration not found." });
      }
      return res.json({
        success: true,
        message: "Registration restored.",
        data: updated,
      });
    }

    const idx = memoryRegistrations.findIndex(
      (r) => r._id === id || r.ticketId?.toUpperCase() === id.toUpperCase()
    );
    if (idx === -1) {
      return res.status(404).json({ success: false, message: "Registration not found." });
    }
    memoryRegistrations[idx] = {
      ...memoryRegistrations[idx],
      registrationStatus: "submitted",
      cancelledAt: null,
      cancelReason: "",
      updatedAt: new Date().toISOString(),
    };
    return res.json({
      success: true,
      message: "Registration restored.",
      data: memoryRegistrations[idx],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to restore registration.",
      error: error.message,
    });
  }
};

export const exportRegistrationsExcel = async (req, res) => {
  try {
    const {
      q = "",
      verificationStatus = "all",
      registrationStatus = "all",
      from = "",
      to = "",
    } = req.query || {};

    const list = await fetchRecordsForQuery({
      q,
      verificationStatus,
      registrationStatus,
      from,
      to,
    });

    const rows = list.map((rec, index) => ({
      "S.No": index + 1,
      "Ticket ID": rec.ticketId || "",
      "Registration Date & Time (IST)": formatIstDateTime(rec.createdAt),
      "Team Name": rec.teamName || "",
      "Team Leader": rec.teamLeadName || "",
      "Team Lead Email": rec.teamLeadEmail || rec.email || "",
      "Team Lead Phone": rec.teamLeadPhone || "",
      "Alternate Phone": rec.alternatePhone || "",
      "Team Size": rec.teamSize || "",
      "Challenge Track": rec.challengeTrack || "OPEN",
      "College Name": rec.collegeName || "",
      "City / State": rec.cityState || "",
      "College Type": rec.collegeType || "",
      "Department / Stream": rec.departmentStream || "",
      "Referral Source": rec.referralSource || "",
      "Member 2 Name": rec.member2Name || "",
      "Member 2 Course": rec.member2Course || "",
      "Member 2 Year": rec.member2Year || "",
      "Member 3 Name": rec.member3Name || "",
      "Member 3 Course": rec.member3Course || "",
      "Member 3 Year": rec.member3Year || "",
      "Member 4 Name": rec.member4Name || "",
      "Member 4 Course": rec.member4Course || "",
      "Member 4 Year": rec.member4Year || "",
      "Member 5 Name": rec.member5Name || "",
      "Member 5 Course": rec.member5Course || "",
      "Member 5 Year": rec.member5Year || "",
      "Member 6 Name": rec.member6Name || "",
      "Member 6 Course": rec.member6Course || "",
      "Member 6 Year": rec.member6Year || "",
      "Additional Members (5 & 6)": rec.additionalMembers || "",
      "Verification Status": (rec.verificationStatus || "pending").toUpperCase(),
      "Registration Status": (rec.registrationStatus || "submitted").toUpperCase(),
      "Cancelled At (IST)": rec.cancelledAt ? formatIstDateTime(rec.cancelledAt) : "",
      "Cancel Reason": rec.cancelReason || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(
      rows.length > 0
        ? rows
        : [
            {
              "Ticket ID": "No registrations found for selected filters",
            },
          ]
    );

    worksheet["!cols"] = [
      { wch: 6 },
      { wch: 22 },
      { wch: 24 },
      { wch: 20 },
      { wch: 20 },
      { wch: 28 },
      { wch: 15 },
      { wch: 15 },
      { wch: 10 },
      { wch: 16 },
      { wch: 28 },
      { wch: 20 },
      { wch: 18 },
      { wch: 22 },
      { wch: 16 },
      { wch: 20 },
      { wch: 16 },
      { wch: 12 },
      { wch: 20 },
      { wch: 16 },
      { wch: 12 },
      { wch: 20 },
      { wch: 16 },
      { wch: 12 },
      { wch: 28 },
      { wch: 18 },
      { wch: 18 },
      { wch: 24 },
      { wch: 24 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");

    const buffer = XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });

    const dateSuffix =
      from || to ? `${from || "start"}_to_${to || "today"}` : toIstDateKey(new Date());
    const filename = `HIVE-2K27-Registrations-${dateSuffix}.xlsx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    return res.send(buffer);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to export Excel file.",
      error: error.message,
    });
  }
};
