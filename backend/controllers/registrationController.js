import Registration from "../models/Registration.js";
import { randomBytes } from "node:crypto";
import { isDbConnected } from "../config/db.js";
import { memoryRegistrations } from "../utils/memoryStore.js";
import { dispatchRegistrationNotifications } from "../services/notificationService.js";
import {
  validateRegistrationPayload,
  normalizeEmail,
  cleanText,
  EMAIL_REGEX,
  INDIAN_MOBILE_REGEX,
} from "../utils/registrationValidation.js";

const escapeRegex = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Live check endpoint used by the registration form to warn early if a team name, email, or phone is already registered
export const checkRegistrationAvailability = async (req, res) => {
  try {
    const teamName = cleanText(req.query?.teamName).toLowerCase();
    const email = normalizeEmail(req.query?.email);
    const teamLeadEmail = normalizeEmail(req.query?.teamLeadEmail);
    const teamLeadPhone = String(req.query?.teamLeadPhone ?? "").trim();
    const alternatePhone = String(req.query?.alternatePhone ?? "").trim();

    const conflicts = {};

    const validEmail = email && EMAIL_REGEX.test(email) ? email : "";
    const validTeamName = teamName.length >= 2 ? teamName : "";
    const validLeadEmail =
      teamLeadEmail && EMAIL_REGEX.test(teamLeadEmail) ? teamLeadEmail : "";
    const validLeadPhone =
      teamLeadPhone && INDIAN_MOBILE_REGEX.test(teamLeadPhone) ? teamLeadPhone : "";
    const validAltPhone =
      alternatePhone && INDIAN_MOBILE_REGEX.test(alternatePhone)
        ? alternatePhone
        : "";

    if (
      !validTeamName &&
      !validEmail &&
      !validLeadEmail &&
      !validLeadPhone &&
      !validAltPhone
    ) {
      return res.json({ success: true, available: true, conflicts });
    }

    const emailChecks = [...new Set([validEmail, validLeadEmail].filter(Boolean))];
    const phoneChecks = [...new Set([validLeadPhone, validAltPhone].filter(Boolean))];

    if (isDbConnected()) {
      const orConditions = [];
      if (validTeamName) {
        orConditions.push(
          { normalizedTeamName: validTeamName },
          {
            teamName: {
              $regex: `^${escapeRegex(validTeamName)}$`,
              $options: "i",
            },
          }
        );
      }
      if (emailChecks.length > 0) {
        orConditions.push(
          { normalizedTeamLeadEmail: { $in: emailChecks } },
          { teamLeadEmail: { $in: emailChecks } },
          { email: { $in: emailChecks } }
        );
      }
      if (phoneChecks.length > 0) {
        orConditions.push(
          { teamLeadPhone: { $in: phoneChecks } },
          { alternatePhone: { $in: phoneChecks } }
        );
      }

      const matches = await Registration.find({ $or: orConditions })
        .select(
          "teamName normalizedTeamName email teamLeadEmail normalizedTeamLeadEmail teamLeadPhone alternatePhone"
        )
        .lean();

      const takenEmails = new Set();
      const takenPhones = new Set();
      const takenTeamNames = new Set();
      for (const doc of matches) {
        if (doc.teamName) {
          takenTeamNames.add(String(doc.teamName).toLowerCase().trim());
        }
        if (doc.normalizedTeamName) {
          takenTeamNames.add(String(doc.normalizedTeamName).toLowerCase().trim());
        }
        if (doc.email) takenEmails.add(String(doc.email).toLowerCase().trim());
        if (doc.teamLeadEmail) takenEmails.add(String(doc.teamLeadEmail).toLowerCase().trim());
        if (doc.normalizedTeamLeadEmail) {
          takenEmails.add(String(doc.normalizedTeamLeadEmail).toLowerCase().trim());
        }
        if (doc.teamLeadPhone) takenPhones.add(String(doc.teamLeadPhone).trim());
        if (doc.alternatePhone) takenPhones.add(String(doc.alternatePhone).trim());
      }

      if (validTeamName && takenTeamNames.has(validTeamName)) {
        conflicts.teamName = "This team name already exists.";
      }
      if (validEmail && takenEmails.has(validEmail)) {
        conflicts.email = "This email is already registered.";
      }
      if (validLeadEmail && takenEmails.has(validLeadEmail)) {
        conflicts.teamLeadEmail = "This team lead email is already registered.";
      }
      if (validLeadPhone && takenPhones.has(validLeadPhone)) {
        conflicts.teamLeadPhone = "This mobile number is already registered.";
      }
      if (validAltPhone && takenPhones.has(validAltPhone)) {
        conflicts.alternatePhone = "This alternate mobile number is already registered.";
      }
    } else {
      const takenEmails = new Set();
      const takenPhones = new Set();
      const takenTeamNames = new Set();
      for (const rec of memoryRegistrations) {
        if (rec.teamName) {
          takenTeamNames.add(String(rec.teamName).toLowerCase().trim());
        }
        if (rec.normalizedTeamName) {
          takenTeamNames.add(String(rec.normalizedTeamName).toLowerCase().trim());
        }
        if (rec.email) takenEmails.add(String(rec.email).toLowerCase().trim());
        if (rec.teamLeadEmail) takenEmails.add(String(rec.teamLeadEmail).toLowerCase().trim());
        if (rec.normalizedTeamLeadEmail) {
          takenEmails.add(String(rec.normalizedTeamLeadEmail).toLowerCase().trim());
        }
        if (rec.teamLeadPhone) takenPhones.add(String(rec.teamLeadPhone).trim());
        if (rec.alternatePhone) takenPhones.add(String(rec.alternatePhone).trim());
      }

      if (validTeamName && takenTeamNames.has(validTeamName)) {
        conflicts.teamName = "This team name already exists.";
      }
      if (validEmail && takenEmails.has(validEmail)) {
        conflicts.email = "This email is already registered.";
      }
      if (validLeadEmail && takenEmails.has(validLeadEmail)) {
        conflicts.teamLeadEmail = "This team lead email is already registered.";
      }
      if (validLeadPhone && takenPhones.has(validLeadPhone)) {
        conflicts.teamLeadPhone = "This mobile number is already registered.";
      }
      if (validAltPhone && takenPhones.has(validAltPhone)) {
        conflicts.alternatePhone = "This alternate mobile number is already registered.";
      }
    }

    return res.json({
      success: true,
      available: Object.keys(conflicts).length === 0,
      conflicts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to verify registration availability.",
      error: error.message,
    });
  }
};

export const createRegistration = async (req, res) => {
  try {
    // 0. Validate & normalize input on backend
    const validation = validateRegistrationPayload(req.body || {});
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: validation.firstError || "Please check all required registration fields.",
        errors: validation.errors
      });
    }

    const cleanData = validation.data;
    const teamLeadEmail = cleanData.teamLeadEmail;
    const duplicateOr = [
      { normalizedTeamName: cleanData.normalizedTeamName },
      {
        teamName: {
          $regex: `^${escapeRegex(cleanData.normalizedTeamName)}$`,
          $options: "i",
        },
      },
      { normalizedTeamLeadEmail: cleanData.normalizedTeamLeadEmail },
      { teamLeadEmail },
      { email: cleanData.email },
      { teamLeadPhone: cleanData.teamLeadPhone },
      { alternatePhone: cleanData.teamLeadPhone },
      { teamLeadPhone: cleanData.alternatePhone },
      { alternatePhone: cleanData.alternatePhone },
    ];

    if (isDbConnected()) {
      // 1. Check duplicate team leader email or mobile in MongoDB
      const existingRegistration = await Registration.findOne({
        $or: duplicateOr
      });

      if (existingRegistration) {
        const existingEmails = new Set(
          [
            existingRegistration.normalizedTeamLeadEmail,
            existingRegistration.teamLeadEmail,
            existingRegistration.email,
          ]
            .filter(Boolean)
            .map((v) => String(v).toLowerCase().trim())
        );
        const existingTeamName =
          String(existingRegistration.normalizedTeamName || existingRegistration.teamName || "")
            .toLowerCase()
            .trim();
        const existingPhones = new Set(
          [existingRegistration.teamLeadPhone, existingRegistration.alternatePhone]
            .filter(Boolean)
            .map((v) => String(v).trim())
        );

        if (existingTeamName === cleanData.normalizedTeamName) {
          return res.status(409).json({
            success: false,
            field: "teamName",
            message: "This team name already exists."
          });
        }
        if (existingEmails.has(cleanData.normalizedTeamLeadEmail)) {
          return res.status(409).json({
            success: false,
            field: "teamLeadEmail",
            message: "This team lead email is already registered."
          });
        }
        if (existingEmails.has(cleanData.email)) {
          return res.status(409).json({
            success: false,
            field: "email",
            message: "This email is already registered."
          });
        }
        if (existingPhones.has(cleanData.teamLeadPhone)) {
          return res.status(409).json({
            success: false,
            field: "teamLeadPhone",
            message: "This mobile number is already registered."
          });
        }
        if (existingPhones.has(cleanData.alternatePhone)) {
          return res.status(409).json({
            success: false,
            field: "alternatePhone",
            message: "This alternate mobile number is already registered."
          });
        }

        return res.status(409).json({
          success: false,
          field: "teamLeadEmail",
          message: "This team lead email is already registered."
        });
      }
    } else {
      const existingMem = memoryRegistrations.find((r) => {
        const memLead = (r.normalizedTeamLeadEmail || r.teamLeadEmail)?.toLowerCase().trim();
        const memEmail = r.email?.toLowerCase().trim();
        const memTeamName = (r.normalizedTeamName || r.teamName)?.toLowerCase().trim();
        const memPhones = [r.teamLeadPhone, r.alternatePhone].filter(Boolean).map((p) => String(p).trim());
        return (
          memTeamName === cleanData.normalizedTeamName ||
          memLead === cleanData.normalizedTeamLeadEmail ||
          memEmail === cleanData.email ||
          memPhones.includes(cleanData.teamLeadPhone) ||
          memPhones.includes(cleanData.alternatePhone)
        );
      });
      if (existingMem) {
        const memPhones = [existingMem.teamLeadPhone, existingMem.alternatePhone]
          .filter(Boolean)
          .map((p) => String(p).trim());
        if (
          (existingMem.normalizedTeamName || existingMem.teamName)?.toLowerCase().trim() ===
          cleanData.normalizedTeamName
        ) {
          return res.status(409).json({
            success: false,
            field: "teamName",
            message: "This team name already exists."
          });
        }
        if (
          (existingMem.normalizedTeamLeadEmail || existingMem.teamLeadEmail)?.toLowerCase().trim() ===
          cleanData.normalizedTeamLeadEmail
        ) {
          return res.status(409).json({
            success: false,
            field: "teamLeadEmail",
            message: "This team lead email is already registered."
          });
        }
        if (existingMem.email?.toLowerCase().trim() === cleanData.email) {
          return res.status(409).json({
            success: false,
            field: "email",
            message: "This email is already registered."
          });
        }
        if (memPhones.includes(cleanData.teamLeadPhone)) {
          return res.status(409).json({
            success: false,
            field: "teamLeadPhone",
            message: "This mobile number is already registered."
          });
        }
        return res.status(409).json({
          success: false,
          field: "alternatePhone",
          message: "This alternate mobile number is already registered."
        });
      }
    }

    // 2. Generate unique ticket ID
    const ticketId = `HIVE-2027-${randomBytes(4)
      .toString("hex")
      .toUpperCase()}`;

    // 3. Save normalized registration in MongoDB (or fallback store if DB offline)
    let registration;
    if (isDbConnected()) {
      const created = await Registration.create({
        ...cleanData,
        ticketId,
        registrationStatus: "submitted",
        verificationStatus: "pending"
      });
      registration = created.toObject();
    } else {
      registration = {
        _id: randomBytes(12).toString("hex"),
        ...cleanData,
        ticketId,
        registrationStatus: "submitted",
        verificationStatus: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      memoryRegistrations.unshift(registration);
    }

    // 4. Send Slack, Google Sheet, and Admin Email notifications together
    const { slackSent, sheetSynced, emailSent } =
      await dispatchRegistrationNotifications(registration);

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
      const dupField = Object.keys(error.keyPattern || {})[0] || "";
      const isTeamNameDup =
        dupField.toLowerCase().includes("teamname") ||
        String(error.message || "").toLowerCase().includes("teamname");
      const isEmailDup =
        dupField.toLowerCase().includes("email") ||
        String(error.message || "").toLowerCase().includes("email");
      return res.status(409).json({
        success: false,
        field: isTeamNameDup ? "teamName" : undefined,
        message: isTeamNameDup
          ? "This team name already exists."
          : isEmailDup
            ? "This team lead email is already registered."
            : "Duplicate registration detected."
      });
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
};