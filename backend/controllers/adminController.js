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
  sendCancellationSlackNotification,
} from "../services/slackService.js";
import { dispatchRegistrationNotifications } from "../services/notificationService.js";
import {
  EMAIL_REGEX,
  INDIAN_MOBILE_REGEX,
  normalizeIndianMobile,
  PERSONAL_NAME_REGEX,
  ALLOWED_GENDERS,
  isValidAge,
  isValidNumericYear,
  resolveCourse,
  cleanText,
  collapseSpaces,
  normalizeEmail,
} from "../utils/registrationValidation.js";
import { resolveAndValidateIndianLocation } from "../utils/indiaLocations.js";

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

// Allow the Admin Portal to register a team directly with validation, duplicate protection, and full notifications
export const createAdminRegistration = async (req, res) => {
  try {
    const body = req.body || {};
    const teamLeadEmail = normalizeEmail(body.teamLeadEmail || body.email);
    const email = normalizeEmail(body.email || body.teamLeadEmail);
    const teamName = cleanText(body.teamName);
    const teamLeadName = collapseSpaces(body.teamLeadName);
    const teamLeadPhone = normalizeIndianMobile(String(body.teamLeadPhone ?? "").trim());
    const rawAlternatePhone = normalizeIndianMobile(String(body.alternatePhone ?? "").trim());
    const alternatePhone = rawAlternatePhone || teamLeadPhone;
    const teamLeadGender = cleanText(body.teamLeadGender);
    const teamLeadAge = cleanText(body.teamLeadAge);
    const rawStream = cleanText(body.departmentStream);
    const departmentStream =
      rawStream === "Other"
        ? collapseSpaces(body.customDepartmentStream)
        : collapseSpaces(rawStream) || "Veterinary Science";

    if (!teamLeadEmail || !teamName || !teamLeadName || !teamLeadPhone) {
      return res.status(400).json({
        success: false,
        message: "Team name, team leader name, email, and phone are required.",
      });
    }
    if (teamName.length < 4) {
      return res.status(400).json({
        success: false,
        message: "Team name must be at least 4 characters.",
      });
    }
    if (teamLeadName.length < 4 || !PERSONAL_NAME_REGEX.test(teamLeadName)) {
      return res.status(400).json({
        success: false,
        message: "Team leader name must be at least 4 characters (letters and spaces only).",
      });
    }
    if (teamLeadGender && !ALLOWED_GENDERS.includes(teamLeadGender)) {
      return res.status(400).json({
        success: false,
        message: "Team leader gender must be Male, Female, or Other.",
      });
    }
    if (teamLeadAge && !isValidAge(teamLeadAge)) {
      return res.status(400).json({
        success: false,
        message: "Team leader age must be a valid number between 15 and 80.",
      });
    }
    if (!EMAIL_REGEX.test(teamLeadEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Team Leader email address.",
      });
    }
    if (!INDIAN_MOBILE_REGEX.test(teamLeadPhone)) {
      return res.status(400).json({
        success: false,
        message: "Phone must be a valid 10-digit Indian mobile number (starts with 6-9, numeric only).",
      });
    }
    if (rawAlternatePhone && !INDIAN_MOBILE_REGEX.test(rawAlternatePhone)) {
      return res.status(400).json({
        success: false,
        message: "Alternate phone must be a valid 10-digit Indian mobile number (starts with 6-9, numeric only).",
      });
    }
    if (!departmentStream || departmentStream.length < 2 || departmentStream.toLowerCase() === "other") {
      return res.status(400).json({
        success: false,
        message: "Please specify a valid department / stream.",
      });
    }

    const hasLocationInput = Boolean(
      cleanText(body.state) || cleanText(body.city) || cleanText(body.cityState)
    );
    let resolvedCityState = "Not Specified";
    if (hasLocationInput) {
      const loc = resolveAndValidateIndianLocation({
        state: body.state,
        city: body.city,
        customCity: body.customCity,
        cityState: body.cityState,
      });
      if (!loc.valid) {
        return res.status(400).json({
          success: false,
          message: loc.error,
        });
      }
      resolvedCityState = loc.cityState;
    }

    const resolvedMemberCourses = {};
    for (const num of [2, 3, 4, 5, 6]) {
      const mName = collapseSpaces(body[`member${num}Name`]);
      const mGender = cleanText(body[`member${num}Gender`]);
      const mAge = cleanText(body[`member${num}Age`]);
      const mRawCourse = cleanText(body[`member${num}Course`]);
      const mCourse = resolveCourse(mRawCourse, body[`member${num}CustomCourse`]);
      const mYear = cleanText(body[`member${num}Year`]);
      if (mName && (mName.length < 4 || !PERSONAL_NAME_REGEX.test(mName))) {
        return res.status(400).json({
          success: false,
          message: `Member ${num} name must be at least 4 characters (letters and spaces only).`,
        });
      }
      if (mGender && !ALLOWED_GENDERS.includes(mGender)) {
        return res.status(400).json({
          success: false,
          message: `Member ${num} gender must be Male, Female, or Other.`,
        });
      }
      if (mAge && !isValidAge(mAge)) {
        return res.status(400).json({
          success: false,
          message: `Member ${num} age must be a valid number between 15 and 80.`,
        });
      }
      if (mRawCourse === "Other" && (!mCourse || mCourse.toLowerCase() === "other")) {
        return res.status(400).json({
          success: false,
          message: `Member ${num} custom course is required when Other is selected.`,
        });
      }
      if (mYear && !isValidNumericYear(mYear)) {
        return res.status(400).json({
          success: false,
          message: `Member ${num} year must be numeric (1-6 or 4-digit year).`,
        });
      }
      resolvedMemberCourses[num] = mCourse;
    }

    const ticketId =
      body.ticketId?.trim().toUpperCase() ||
      `HIVE-2027-${randomBytes(4).toString("hex").toUpperCase()}`;

    const payload = {
      ticketId,
      email,
      teamName,
      normalizedTeamName: teamName.toLowerCase(),
      teamLeadName,
      teamLeadPhone,
      teamLeadEmail,
      normalizedTeamLeadEmail: teamLeadEmail,
      teamLeadGender: teamLeadGender || "",
      teamLeadAge: teamLeadAge || "",
      teamSize: String(body.teamSize || "4"),
      challengeTrack: cleanText(body.challengeTrack) || "OPEN",
      collegeName: cleanText(body.collegeName) || "Not Specified",
      cityState: resolvedCityState,
      alternatePhone,
      collegeType: body.collegeType || "Government",
      departmentStream,
      referralSource: body.referralSource || "GADVASU",
      member2Name: collapseSpaces(body.member2Name) || "Member Two",
      member2Gender: cleanText(body.member2Gender),
      member2Age: cleanText(body.member2Age),
      member2Course: resolvedMemberCourses[2] || "BVSc & AH",
      member2Year: cleanText(body.member2Year) || "1",
      member3Name: collapseSpaces(body.member3Name) || "Member Three",
      member3Gender: cleanText(body.member3Gender),
      member3Age: cleanText(body.member3Age),
      member3Course: resolvedMemberCourses[3] || "BVSc & AH",
      member3Year: cleanText(body.member3Year) || "1",
      member4Name: collapseSpaces(body.member4Name) || "Member Four",
      member4Gender: cleanText(body.member4Gender),
      member4Age: cleanText(body.member4Age),
      member4Course: resolvedMemberCourses[4] || "BVSc & AH",
      member4Year: cleanText(body.member4Year) || "1",
      member5Name: collapseSpaces(body.member5Name) || "",
      member5Gender: cleanText(body.member5Gender) || "",
      member5Age: cleanText(body.member5Age) || "",
      member5Course: resolvedMemberCourses[5] || "",
      member5Year: cleanText(body.member5Year) || "",
      member6Name: collapseSpaces(body.member6Name) || "",
      member6Gender: cleanText(body.member6Gender) || "",
      member6Age: cleanText(body.member6Age) || "",
      member6Course: resolvedMemberCourses[6] || "",
      member6Year: cleanText(body.member6Year) || "",
      additionalMembers:
        cleanText(body.additionalMembers) ||
        [
          cleanText(body.member5Name)
            ? `Member 5: ${collapseSpaces(body.member5Name)} (${cleanText(body.member5Gender) || "-"}, ${cleanText(body.member5Age) || "-"}, ${resolvedMemberCourses[5] || "-"}, Yr ${cleanText(body.member5Year) || "-"})`
            : "",
          cleanText(body.member6Name)
            ? `Member 6: ${collapseSpaces(body.member6Name)} (${cleanText(body.member6Gender) || "-"}, ${cleanText(body.member6Age) || "-"}, ${resolvedMemberCourses[6] || "-"}, Yr ${cleanText(body.member6Year) || "-"})`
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

    const phoneCandidates = [...new Set([teamLeadPhone, rawAlternatePhone].filter(Boolean))];
    const emailCandidates = [...new Set([teamLeadEmail, email].filter(Boolean))];

    if (isDbConnected()) {
      const existing = await Registration.findOne({
        $or: [
          { normalizedTeamLeadEmail: { $in: emailCandidates } },
          { teamLeadEmail: { $in: emailCandidates } },
          { email: { $in: emailCandidates } },
          { teamLeadPhone: { $in: phoneCandidates } },
          { alternatePhone: { $in: phoneCandidates } },
        ],
      });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "A registration with this email or mobile number already exists.",
        });
      }

      const created = await Registration.create(payload);
      const createdObj = created.toObject ? created.toObject() : created;
      // Trigger Slack, Google Sheet sync, and Admin Email just like the public registration form
      const { slackSent, sheetSynced, emailSent } =
        await dispatchRegistrationNotifications(createdObj);
      return res.status(201).json({
        success: true,
        message: "New registration created successfully.",
        dbSaved: true,
        emailSent,
        sheetSynced,
        slackSent,
        slackNotified: slackSent,
        data: createdObj,
      });
    }

    const dup = memoryRegistrations.find((r) => {
      const recEmails = [r.normalizedTeamLeadEmail, r.teamLeadEmail, r.email]
        .filter(Boolean)
        .map((v) => String(v).toLowerCase().trim());
      const recPhones = [r.teamLeadPhone, r.alternatePhone]
        .filter(Boolean)
        .map((v) => String(v).trim());
      return (
        emailCandidates.some((em) => recEmails.includes(em)) ||
        phoneCandidates.some((ph) => recPhones.includes(ph))
      );
    });
    if (dup) {
      return res.status(409).json({
        success: false,
        message: "A registration with this email or mobile number already exists.",
      });
    }

    const memRecord = {
      _id: randomBytes(12).toString("hex"),
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    memoryRegistrations.unshift(memRecord);
    const { slackSent, sheetSynced, emailSent } =
      await dispatchRegistrationNotifications(memRecord);

    return res.status(201).json({
      success: true,
      message: "New registration created successfully.",
      dbSaved: false,
      emailSent,
      sheetSynced,
      slackSent,
      slackNotified: slackSent,
      data: memRecord,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A registration with this email or ticket ID already exists.",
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
      "Team Lead Gender": rec.teamLeadGender || "",
      "Team Lead Age": rec.teamLeadAge || "",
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
      "Member 2 Gender": rec.member2Gender || "",
      "Member 2 Age": rec.member2Age || "",
      "Member 2 Course": rec.member2Course || "",
      "Member 2 Year": rec.member2Year || "",
      "Member 3 Name": rec.member3Name || "",
      "Member 3 Gender": rec.member3Gender || "",
      "Member 3 Age": rec.member3Age || "",
      "Member 3 Course": rec.member3Course || "",
      "Member 3 Year": rec.member3Year || "",
      "Member 4 Name": rec.member4Name || "",
      "Member 4 Gender": rec.member4Gender || "",
      "Member 4 Age": rec.member4Age || "",
      "Member 4 Course": rec.member4Course || "",
      "Member 4 Year": rec.member4Year || "",
      "Member 5 Name": rec.member5Name || "",
      "Member 5 Gender": rec.member5Gender || "",
      "Member 5 Age": rec.member5Age || "",
      "Member 5 Course": rec.member5Course || "",
      "Member 5 Year": rec.member5Year || "",
      "Member 6 Name": rec.member6Name || "",
      "Member 6 Gender": rec.member6Gender || "",
      "Member 6 Age": rec.member6Age || "",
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
