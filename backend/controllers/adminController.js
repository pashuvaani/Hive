
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import ExcelJS from "exceljs";
import Registration from "../models/Registration.js";
import {
  getAdditionalRegistrationMembers,
  validateAndNormalizeRegistration
} from "../utils/registrationValidation.js";
import {
  generateTicketId,
  syncRegistrationToGoogleSheets
} from "./registrationController.js";
import { notifySlackOnce } from "../services/slackNotification.js";

const ADMIN_COOKIE_NAME = "hive_admin_token";
const IST_OFFSET_MS = 330 * 60 * 1000;
const DAY_IN_MS = 24 * 60 * 60 * 1000;
const MAX_ANALYTICS_DAYS = 366;

function getIstDateString(date) {
  const istDate = new Date(date.getTime() + IST_OFFSET_MS);
  return [
    istDate.getUTCFullYear(),
    String(istDate.getUTCMonth() + 1).padStart(2, "0"),
    String(istDate.getUTCDate()).padStart(2, "0")
  ].join("-");
}

function getIstDayStart(date) {
  const istDate = new Date(date.getTime() + IST_OFFSET_MS);
  return new Date(
    Date.UTC(
      istDate.getUTCFullYear(),
      istDate.getUTCMonth(),
      istDate.getUTCDate()
    ) - IST_OFFSET_MS
  );
}

function parseIstDate(value, label) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { error: `${label} must use YYYY-MM-DD format.` };
  }

  const [year, month, day] = value.split("-").map(Number);
  const calendarDate = new Date(Date.UTC(year, month - 1, day));
  if (
    calendarDate.getUTCFullYear() !== year ||
    calendarDate.getUTCMonth() !== month - 1 ||
    calendarDate.getUTCDate() !== day
  ) {
    return { error: `${label} is not a valid date.` };
  }

  return {
    value,
    start: new Date(`${value}T00:00:00.000+05:30`)
  };
}

function resolveDateRange(query, defaultDays = 0) {
  let from = query.from || "";
  let to = query.to || "";

  if (!from && !to && defaultDays > 0) {
    to = getIstDateString(new Date());
    const fromDate = new Date(`${to}T00:00:00.000+05:30`);
    fromDate.setTime(fromDate.getTime() - (defaultDays - 1) * DAY_IN_MS);
    from = getIstDateString(fromDate);
  } else if (defaultDays > 0 && !from) {
    from = to;
  } else if (defaultDays > 0 && !to) {
    to = from;
  }

  const parsedFrom = from ? parseIstDate(from, "From date") : null;
  const parsedTo = to ? parseIstDate(to, "To date") : null;
  if (parsedFrom?.error) return { error: parsedFrom.error };
  if (parsedTo?.error) return { error: parsedTo.error };

  if (parsedFrom && parsedTo && parsedFrom.value > parsedTo.value) {
    return { error: "From date cannot be after to date." };
  }

  const endExclusive = parsedTo
    ? new Date(parsedTo.start.getTime() + DAY_IN_MS)
    : null;

  return {
    from: parsedFrom?.value || "",
    to: parsedTo?.value || "",
    start: parsedFrom?.start || null,
    endExclusive
  };
}

function addDateRangeFilter(filter, range) {
  if (!range.start && !range.endExclusive) return;
  filter.createdAt = {};
  if (range.start) filter.createdAt.$gte = range.start;
  if (range.endExclusive) filter.createdAt.$lt = range.endExclusive;
}

function validateCancellationReason(body) {
  const reason = typeof body?.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 3 || reason.length > 500) {
    return {
      error: "Cancellation reason must be between 3 and 500 characters."
    };
  }
  return { reason };
}

function adminEmail(req) {
  return typeof req.admin?.email === "string" ? req.admin.email : "admin";
}

function formatIstDateTime(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

function getLatestCancellation(registration) {
  return [...(registration.cancellationHistory || [])]
    .reverse()
    .find(event => event.action === "cancelled");
}

function buildRegistrationMembers(registration) {
  const members = [
    `Leader: ${registration.teamLeadName || ""} (course/year not collected)`,
    ...["2", "3", "4"].map(number =>
      `Member ${number}: ${registration[`member${number}Name`] || ""}, ${registration[`member${number}Course`] || ""}, ${registration[`member${number}Year`] || ""}`
    ),
    ...getAdditionalRegistrationMembers(registration).map(member =>
      `Member ${member.number}: ${member.name}, ${member.course}, ${member.year}`
    )
  ];
  return members.join("\n");
}

function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 60 * 60 * 1000
  };
}

// ==========================================
// 1. ADMIN LOGIN
// ==========================================

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;
    const jwtSecret = process.env.JWT_SECRET;

    if (!adminEmail || !adminPasswordHash || !jwtSecret) {
      return res.status(500).json({
        success: false,
        message: "Admin authentication is not configured."
      });
    }

    const isEmailValid = email.trim().toLowerCase() === adminEmail;
    const isPasswordValid = await bcrypt.compare(
      password,
      adminPasswordHash
    );

    if (!isEmailValid || !isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin email or password."
      });
    }

    const token = jwt.sign(
      { role: "admin", email: adminEmail },
      jwtSecret,
      { expiresIn: "8h" }
    );

    res.cookie(ADMIN_COOKIE_NAME, token, getCookieOptions());

    return res.status(200).json({
      success: true,
      message: "Admin login successful.",
      admin: {
        email: adminEmail,
        role: "admin"
      },
      token
    });

  } catch (error) {
    console.error("Admin login error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to process admin login."
    });
  }
};


// ==========================================
// 2. ADMIN LOGOUT
// ==========================================

export const adminLogout = (req, res) => {
  res.clearCookie(ADMIN_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully."
  });
};


// ==========================================
// 3. DASHBOARD STATISTICS
// ==========================================

export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const todayStart = getIstDayStart(now);
    const activeFilter = { registrationStatus: { $ne: "cancelled" } };
    const [total, verified, pending, today, cancelled] = await Promise.all([
      Registration.countDocuments({}),
      Registration.countDocuments({
        ...activeFilter,
        verificationStatus: "verified"
      }),
      Registration.countDocuments({
        ...activeFilter,
        verificationStatus: "pending"
      }),
      Registration.countDocuments({
        ...activeFilter,
        createdAt: { $gte: todayStart }
      }),
      Registration.countDocuments({ registrationStatus: "cancelled" })
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        total,
        verified,
        pending,
        today,
        cancelled
      }
    });

  } catch (error) {
    console.error("Dashboard stats error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics."
    });
  }
};

// ==========================================
// 4. REGISTRATION ANALYTICS
// ==========================================

export const getRegistrationAnalytics = async (req, res) => {
  try {
    const range = resolveDateRange(req.query, 14);
    if (range.error) {
      return res.status(400).json({ success: false, message: range.error });
    }

    const start = range.start;
    const endExclusive = range.endExclusive;
    const rangeDays = Math.floor((endExclusive - start) / DAY_IN_MS);
    if (rangeDays > MAX_ANALYTICS_DAYS) {
      return res.status(400).json({
        success: false,
        message: `Analytics date range cannot exceed ${MAX_ANALYTICS_DAYS} days.`
      });
    }

    const [dailyCounts, verificationCounts, registrationCounts] = await Promise.all([
      Registration.aggregate([
        {
          $match: {
            createdAt: { $gte: start, $lt: endExclusive }
          }
        },
        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$createdAt",
                timezone: "Asia/Kolkata"
              }
            },
            registrations: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      Registration.aggregate([
        {
          $match: {
            registrationStatus: { $ne: "cancelled" },
            verificationStatus: { $in: ["verified", "pending"] },
            createdAt: { $gte: start, $lt: endExclusive }
          }
        },
        {
          $group: {
            _id: "$verificationStatus",
            registrations: { $sum: 1 }
          }
        },
        { $sort: { _id: 1 } }
      ]),
      Registration.aggregate([
        {
          $match: {
            createdAt: { $gte: start, $lt: endExclusive }
          }
        },
        {
          $group: {
            _id: {
              $cond: [
                { $eq: ["$registrationStatus", "cancelled"] },
                "cancelled",
                "active"
              ]
            },
            registrations: { $sum: 1 }
          }
        }
      ])
    ]);

    const countsByDate = new Map(
      dailyCounts.map(({ _id, registrations }) => [_id, registrations])
    );
    const daily = [];
    for (let timestamp = start.getTime(); timestamp < endExclusive.getTime(); timestamp += DAY_IN_MS) {
      const date = getIstDateString(new Date(timestamp));
      daily.push({ date, registrations: countsByDate.get(date) || 0 });
    }

    const status = { verified: 0, pending: 0 };
    for (const { _id, registrations } of verificationCounts) {
      status[_id] = registrations;
    }
    const registrationStatus = { active: 0, cancelled: 0 };
    for (const { _id, registrations } of registrationCounts) {
      registrationStatus[_id] = registrations;
    }

    return res.status(200).json({
      success: true,
      analytics: {
        daily,
        status,
        registrationStatus,
        range: { from: range.from, to: range.to }
      }
    });
  } catch (error) {
    console.error("Registration analytics error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch registration analytics."
    });
  }
};


// ==========================================
// 5. GET ALL REGISTRATIONS
// ==========================================

async function listRegistrations(req, res, cancelledOnly = false) {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );
    const { search, status, verificationStatus, teamSize, college } = req.query;
    const selectedVerification = verificationStatus || status || "";
    if (
      selectedVerification &&
      !["verified", "pending"].includes(selectedVerification)
    ) {
      return res.status(400).json({
        success: false,
        message: "Verification status must be verified or pending."
      });
    }

    const requestedRegistrationStatus = cancelledOnly
      ? "cancelled"
      : req.query.registrationStatus || "submitted";
    if (
      !["submitted", "cancelled", "all"].includes(requestedRegistrationStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: "Registration status must be submitted, cancelled, or all."
      });
    }

    const range = resolveDateRange(req.query);
    if (range.error) {
      return res.status(400).json({ success: false, message: range.error });
    }
    const filter = {};
    if (requestedRegistrationStatus === "submitted") {
      filter.registrationStatus = { $ne: "cancelled" };
    } else if (requestedRegistrationStatus === "cancelled") {
      filter.registrationStatus = "cancelled";
    }
    if (selectedVerification) {
      filter.verificationStatus = selectedVerification;
    }
    if (teamSize) {
      if (!["4", "5", "6"].includes(String(teamSize))) {
        return res.status(400).json({
          success: false,
          message: "Team size must be 4, 5, or 6."
        });
      }
      filter.teamSize = teamSize;
    }
    if (college && typeof college !== "string") {
      return res.status(400).json({
        success: false,
        message: "College filter must be a string."
      });
    }
    if (college) {
      const safeCollege = college.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.collegeName = {
        $regex: safeCollege,
        $options: "i"
      };
    }
    if (search !== undefined && typeof search !== "string") {
      return res.status(400).json({
        success: false,
        message: "Search filter must be a string."
      });
    }
    if (search && search.trim()) {
      const safeSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { ticketId: { $regex: safeSearch, $options: "i" } },
        { teamName: { $regex: safeSearch, $options: "i" } },
        { teamLeadName: { $regex: safeSearch, $options: "i" } },
        { teamLeadEmail: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } }
      ];
    }
    addDateRangeFilter(filter, range);
    const skip = (page - 1) * limit;
    const [registrations, total] = await Promise.all([
      Registration.find(filter)
        .select(
          "ticketId teamName teamLeadName teamLeadEmail email teamLeadPhone teamSize collegeName cityState verificationStatus registrationStatus createdAt cancellationHistory"
        )
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      Registration.countDocuments(filter)
    ]);
    return res.status(200).json({
      success: true,
      registrations,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      },
      filters: { from: range.from, to: range.to }
    });
  } catch (error) {
    console.error("Fetch registrations error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch registrations."
    });
  }
}

export const getAllRegistrations = (req, res) =>
  listRegistrations(req, res);

export const getCancelledRegistrations = (req, res) =>
  listRegistrations(req, res, true);


// ==========================================
// 6. GET FULL REGISTRATION DETAILS
// ==========================================

export const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID."
      });
    }

    const registration = await Registration.findById(id)
      .select("-__v")
      .lean();

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found."
      });
    }

    return res.status(200).json({
      success: true,
      registration
    });

  } catch (error) {
    console.error("Registration details error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch registration details."
    });
  }
};


// ==========================================
// 7. UPDATE VERIFICATION STATUS
// ==========================================

export const updateVerificationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { verificationStatus } = req.body || {};

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID."
      });
    }

    if (!["pending", "verified"].includes(verificationStatus)) {
      return res.status(400).json({
        success: false,
        message: "Verification status must be pending or verified."
      });
    }

    const registration = await Registration.findByIdAndUpdate(
      id,
      { $set: { verificationStatus } },
      { new: true, runValidators: true }
    ).select("-__v");

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Verification status updated successfully.",
      registration
    });

  } catch (error) {
    console.error("Verification update error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to update verification status."
    });
  }
};

export const createManualRegistration = async (req, res) => {
  try {
    const validation = validateAndNormalizeRegistration(req.body);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.message,
        errors: validation.errors
      });
    }

    const { sanitized } = validation;

    const duplicateQuery = {
      $or: [
        ...(sanitized.idempotencyKey
          ? [{ idempotencyKey: sanitized.idempotencyKey }]
          : []),
        { teamLeadEmail: { $in: [sanitized.teamLeadEmail, sanitized.email] } },
        { email: { $in: [sanitized.teamLeadEmail, sanitized.email] } },
        { teamLeadPhone: sanitized.teamLeadPhone },
        { normalizedTeamName: sanitized.normalizedTeamName }
      ]
    };
    const existing = await Registration.findOne(duplicateQuery).lean();
    if (existing) {
      return res.status(409).json({
        success: false,
        code: "DUPLICATE_REGISTRATION",
        message: "A registration with these team or contact details already exists."
      });
    }

    let registration = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        registration = await Registration.create({
          ...sanitized,
          ticketId: generateTicketId(),
          registrationStatus: "submitted",
          verificationStatus: "pending",
          createdByAdmin: adminEmail(req)
        });
        break;
      } catch (error) {
        const ticketCollision =
          error?.code === 11000 &&
          (error?.keyPattern?.ticketId ||
            String(error?.message || "").includes("ticketId"));
        if (ticketCollision && attempt < 2) continue;
        throw error;
      }
    }

    let slackNotified = false;
    let sheetSynced = false;
    try {
      slackNotified = await notifySlackOnce(registration);
    } catch (error) {
      console.error(`Slack notification failed for ticket ${registration.ticketId}:`, error.message);
    }
    try {
      await syncRegistrationToGoogleSheets(registration);
      sheetSynced = true;
    } catch (error) {
      console.error(`Google Sheet sync failed for ticket ${registration.ticketId}:`, error.message);
    }

    return res.status(201).json({
      success: true,
      message: "Manual registration created successfully.",
      ticketId: registration.ticketId,
      slackNotified,
      sheetSynced
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({
        success: false,
        code: "DUPLICATE_REGISTRATION",
        message: "A registration with these team or contact details already exists."
      });
    }
    if (error?.name === "ValidationError") {
      const errors = Object.fromEntries(
        Object.entries(error.errors || {}).map(([field, detail]) => [
          field,
          detail.message
        ])
      );
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0] || "Registration details are invalid.",
        errors
      });
    }
    console.error("Manual registration error:", error?.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Unable to create the manual registration."
    });
  }
};

export const cancelRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID."
      });
    }

    const validatedReason = validateCancellationReason(req.body);
    if (validatedReason.error) {
      return res.status(400).json({
        success: false,
        message: validatedReason.error
      });
    }

    const cancelledAt = new Date();
    const result = await Registration.updateOne(
      { _id: id, registrationStatus: { $ne: "cancelled" } },
      {
        $set: { registrationStatus: "cancelled" },
        $push: {
          cancellationHistory: {
            action: "cancelled",
            reason: validatedReason.reason,
            actedAt: cancelledAt,
            adminEmail: adminEmail(req)
          }
        }
      },
      { runValidators: true }
    );

    if (result.modifiedCount !== 1) {
      const exists = await Registration.exists({ _id: id });
      if (!exists) {
        return res.status(404).json({
          success: false,
          message: "Registration not found."
        });
      }
      return res.status(409).json({
        success: false,
        message: "This registration is already cancelled."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Registration cancelled.",
      cancelledAt
    });
  } catch (error) {
    console.error("Registration cancellation error:", error?.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Unable to cancel this registration."
    });
  }
};

export const cancelRegistrations = async (req, res) => {
  try {
    const ids = req.body?.ids;
    if (
      !Array.isArray(ids) ||
      ids.length < 1 ||
      ids.length > 100 ||
      ids.some(id => typeof id !== "string" || !mongoose.isValidObjectId(id)) ||
      new Set(ids).size !== ids.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Select between 1 and 100 unique valid registrations."
      });
    }

    const validatedReason = validateCancellationReason(req.body);
    if (validatedReason.error) {
      return res.status(400).json({
        success: false,
        message: validatedReason.error
      });
    }

    const result = await Registration.updateMany(
      { _id: { $in: ids }, registrationStatus: { $ne: "cancelled" } },
      {
        $set: { registrationStatus: "cancelled" },
        $push: {
          cancellationHistory: {
            action: "cancelled",
            reason: validatedReason.reason,
            actedAt: new Date(),
            adminEmail: adminEmail(req)
          }
        }
      },
      { runValidators: true }
    );
    const cancelledCount = result.modifiedCount || 0;
    return res.status(200).json({
      success: true,
      cancelledCount,
      skippedCount: ids.length - cancelledCount,
      message: `${cancelledCount} registration${cancelledCount === 1 ? "" : "s"} cancelled.`
    });
  } catch (error) {
    console.error("Bulk cancellation error:", error?.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Unable to cancel the selected registrations."
    });
  }
};

export const restoreRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration ID."
      });
    }

    const result = await Registration.updateOne(
      { _id: id, registrationStatus: "cancelled" },
      {
        $set: { registrationStatus: "submitted" },
        $push: {
          cancellationHistory: {
            action: "restored",
            actedAt: new Date(),
            adminEmail: adminEmail(req)
          }
        }
      },
      { runValidators: true }
    );

    if (result.modifiedCount !== 1) {
      const exists = await Registration.exists({ _id: id });
      if (!exists) {
        return res.status(404).json({
          success: false,
          message: "Registration not found."
        });
      }
      return res.status(409).json({
        success: false,
        message: "Only cancelled registrations can be restored."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Registration restored."
    });
  } catch (error) {
    console.error("Registration restore error:", error?.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Unable to restore this registration."
    });
  }
};

export const exportRegistrations = async (req, res) => {
  try {
    const range = resolveDateRange(req.query);
    if (range.error) {
      return res.status(400).json({ success: false, message: range.error });
    }

    const includeCancelled = req.query.includeCancelled;
    if (
      includeCancelled !== undefined &&
      !["true", "false"].includes(includeCancelled)
    ) {
      return res.status(400).json({
        success: false,
        message: "includeCancelled must be true or false."
      });
    }

    const filter = {};
    if (includeCancelled !== "true") {
      filter.registrationStatus = { $ne: "cancelled" };
    }
    addDateRangeFilter(filter, range);

    const registrations = await Registration.find(filter)
      .sort({ createdAt: 1 })
      .lean();

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "HIVE 2K27 Admin";
    workbook.created = new Date();
    const worksheet = workbook.addWorksheet("HIVE Registrations");
    worksheet.columns = [
      { header: "Ticket ID", key: "ticketId", width: 22 },
      { header: "Registration Date & Time (IST)", key: "createdAt", width: 30 },
      { header: "Team Name", key: "teamName", width: 28 },
      { header: "Team Leader Name", key: "teamLeadName", width: 24 },
      { header: "Team Leader Email", key: "teamLeadEmail", width: 30 },
      { header: "Team Leader Phone", key: "teamLeadPhone", width: 18 },
      { header: "Primary Email", key: "email", width: 30 },
      { header: "Alternate Phone", key: "alternatePhone", width: 18 },
      { header: "Team Size", key: "teamSize", width: 12 },
      { header: "College Name", key: "collegeName", width: 36 },
      { header: "City and State", key: "cityState", width: 26 },
      { header: "College Type", key: "collegeType", width: 20 },
      { header: "Department / Stream", key: "departmentStream", width: 26 },
      { header: "Challenge Track", key: "challengeTrack", width: 22 },
      { header: "Team Members (Name, Course, Year)", key: "members", width: 60 },
      { header: "Referral Source", key: "referralSource", width: 20 },
      { header: "Verification Status", key: "verificationStatus", width: 20 },
      { header: "Registration Status", key: "registrationStatus", width: 20 },
      { header: "Cancellation Reason", key: "cancellationReason", width: 42 },
      { header: "Cancellation Date & Time (IST)", key: "cancelledAt", width: 30 },
      { header: "Cancelled By", key: "cancelledBy", width: 28 },
      { header: "Created By Admin", key: "createdByAdmin", width: 28 }
    ];

    worksheet.addRows(
      registrations.map(registration => {
        const cancellation = getLatestCancellation(registration);
        return {
          ticketId: registration.ticketId || "",
          createdAt: formatIstDateTime(registration.createdAt),
          teamName: registration.teamName || "",
          teamLeadName: registration.teamLeadName || "",
          teamLeadEmail: registration.teamLeadEmail || "",
          teamLeadPhone: registration.teamLeadPhone || "",
          email: registration.email || "",
          alternatePhone: registration.alternatePhone || "",
          teamSize: registration.teamSize || "",
          collegeName: registration.collegeName || "",
          cityState: registration.cityState || "",
          collegeType: registration.collegeType || "",
          departmentStream: registration.departmentStream || "",
          challengeTrack: registration.challengeTrack || "",
          members: buildRegistrationMembers(registration),
          referralSource: registration.referralSource || "",
          verificationStatus: registration.verificationStatus || "pending",
          registrationStatus: registration.registrationStatus || "submitted",
          cancellationReason: cancellation?.reason || "",
          cancelledAt: formatIstDateTime(cancellation?.actedAt),
          cancelledBy: cancellation?.adminEmail || "",
          createdByAdmin: registration.createdByAdmin || ""
        };
      })
    );
    worksheet.views = [{ state: "frozen", ySplit: 1 }];
    worksheet.autoFilter = {
      from: "A1",
      to: `${worksheet.getColumn(worksheet.columns.length).letter}1`
    };
    worksheet.getRow(1).height = 28;
    worksheet.getRow(1).eachCell(cell => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF244BC4" }
      };
      cell.alignment = { vertical: "middle", wrapText: true };
    });
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) {
        row.alignment = { vertical: "top", wrapText: true };
      }
    });

    const buffer = await workbook.xlsx.writeBuffer();
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="hive-2k27-registrations.xlsx"'
    );
    return res.status(200).send(Buffer.from(buffer));
  } catch (error) {
    console.error("Registration export error:", error?.name || "Error");
    return res.status(500).json({
      success: false,
      message: "Unable to export registrations."
    });
  }
};
