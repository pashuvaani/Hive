export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const ALLOWED_TEAM_SIZES = ["4", "5", "6"];
export const ALLOWED_COLLEGE_TYPES = [
  "Government",
  "Private",
  "Deemed University",
  "Other"
];
export const ALLOWED_DEPARTMENT_STREAMS = [
  "Veterinary Science",
  "Engineering",
  "Computer Science / IT",
  "Biotechnology",
  "Life Sciences"
];
export const ALLOWED_REFERRAL_SOURCES = [
  "College",
  "Social Media",
  "Friends",
  "Faculty",
  "PashuVaani",
  "GADVASU"
];
export const ALLOWED_CHALLENGE_TRACKS = [
  "OPEN",
  "OPEN-PROPOSAL",
  "CAT-01",
  "CAT-02",
  "CAT-03",
  "CAT-04",
  "INN-01",
  "INN-02",
  "INN-03",
  "INN-04",
  "DIA-01",
  "DIA-02",
  "DIA-03",
  "DIA-04",
  "NUT-01",
  "NUT-02",
  "NUT-03",
  "NUT-04",
  "OPEN-01",
  "OPEN-02",
  "OPEN-03",
  "OPEN-04"
];

export const PHONE_ERROR_MESSAGE =
  "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";

/**
 * Safely coerce a request field to a string, rejecting objects/arrays/control chars.
 */
export function sanitizeString(value) {
  if (typeof value !== "string") {
    return "";
  }
  // Strip null bytes and ASCII control characters except newline/tab
  let cleaned = "";
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (
      (code >= 0 && code <= 8) ||
      code === 11 ||
      code === 12 ||
      (code >= 14 && code <= 31) ||
      code === 127
    ) {
      continue;
    }
    cleaned += value[i];
  }
  return cleaned.trim();
}

export function normalizeNameKey(name) {
  return sanitizeString(name).toLowerCase().replace(/\s+/g, " ");
}

export function normalizeTeamNameKey(teamName) {
  return sanitizeString(teamName).toLowerCase().replace(/\s+/g, " ");
}

export function normalizeEmail(email) {
  return sanitizeString(email).toLowerCase();
}

export function normalizePhone(phone) {
  return sanitizeString(phone);
}

/**
 * Validate personal name fields (team leader and team members).
 */
export function validatePersonName(rawValue, { isLeader = false } = {}) {
  if (typeof rawValue !== "string") {
    return isLeader ? "Please enter your full name." : "Please enter member name.";
  }

  const trimmed = sanitizeString(rawValue);
  if (!trimmed) {
    return isLeader ? "Please enter your full name." : "Please enter member name.";
  }
  if (trimmed.length < 2) {
    return "Name must contain at least 2 characters.";
  }
  if (trimmed.length > 50) {
    return "Name must not exceed 50 characters.";
  }
  if (/\s{2,}/.test(trimmed)) {
    return "Name must not contain excessive consecutive spaces.";
  }
  if (!/^[A-Za-z\s.'-]+$/.test(trimmed)) {
    return "Name may only contain letters, spaces, periods, apostrophes, or hyphens.";
  }
  if (/([.'-])\1/.test(trimmed)) {
    return "Please enter a valid name without repeated punctuation.";
  }
  const letterCount = (trimmed.match(/[A-Za-z]/g) || []).length;
  if (letterCount < 2) {
    return "Name must contain at least 2 alphabetic characters.";
  }
  if (!/^[A-Za-z]/.test(trimmed)) {
    return "Name must start with an alphabetic character.";
  }
  return "";
}

export function validateEmailAddress(rawValue) {
  if (typeof rawValue !== "string") {
    return "Please enter a valid email address.";
  }

  const normalized = normalizeEmail(rawValue);
  if (!normalized || normalized.length > 254 || /\s/.test(normalized)) {
    return "Please enter a valid email address.";
  }
  if (normalized.includes("..")) {
    return "Please enter a valid email address.";
  }
  if (!EMAIL_REGEX.test(normalized) || !/\.[a-z]{2,}$/i.test(normalized)) {
    return "Please enter a valid email address.";
  }
  return "";
}

export function validateIndianPhone(rawValue) {
  if (typeof rawValue !== "string") {
    return PHONE_ERROR_MESSAGE;
  }

  const normalized = normalizePhone(rawValue);
  if (!INDIAN_MOBILE_REGEX.test(normalized)) {
    return PHONE_ERROR_MESSAGE;
  }
  return "";
}

export function validateTeamName(rawValue) {
  if (typeof rawValue !== "string") {
    return "Please enter a valid team name.";
  }
  const trimmed = sanitizeString(rawValue);
  if (!trimmed) {
    return "Please enter a team name.";
  }
  if (trimmed.length < 2) {
    return "Team name must contain at least 2 characters.";
  }
  if (trimmed.length > 60) {
    return "Team name must not exceed 60 characters.";
  }
  if (/\s{2,}/.test(trimmed)) {
    return "Team name must not contain excessive consecutive spaces.";
  }
  if (!/^[A-Za-z0-9\s._&+-]+$/.test(trimmed)) {
    return "Team name contains unsupported special characters.";
  }
  const alnumCount = (trimmed.match(/[A-Za-z0-9]/g) || []).length;
  if (alnumCount < 2) {
    return "Team name must contain at least 2 letters or numbers.";
  }
  return "";
}

export function validatePlaceOrInstitution(rawValue, label, maxLen = 150) {
  if (typeof rawValue !== "string") {
    return `Please enter a valid ${label}.`;
  }
  const trimmed = sanitizeString(rawValue);
  if (!trimmed) {
    return `Please enter ${label}.`;
  }
  if (trimmed.length < 2) {
    return `${label} must contain at least 2 characters.`;
  }
  if (trimmed.length > maxLen) {
    return `${label} must not exceed ${maxLen} characters.`;
  }
  if (/\s{2,}/.test(trimmed)) {
    return `${label} must not contain excessive consecutive spaces.`;
  }
  const letterCount = (trimmed.match(/[A-Za-z]/g) || []).length;
  if (letterCount < 2) {
    return `${label} must contain valid text.`;
  }
  return "";
}

export function validateCourse(rawValue) {
  if (typeof rawValue !== "string") {
    return "Please enter a valid course.";
  }
  const trimmed = sanitizeString(rawValue);
  if (!trimmed) {
    return "Please enter member course.";
  }
  if (trimmed.length < 2 || trimmed.length > 60) {
    return "Course must be between 2 and 60 characters.";
  }
  if (/\s{2,}/.test(trimmed)) {
    return "Course must not contain excessive consecutive spaces.";
  }
  if (!/[A-Za-z]/.test(trimmed)) {
    return "Please enter a valid course name.";
  }
  return "";
}

export function validateYear(rawValue) {
  if (typeof rawValue !== "string") {
    return "Please enter a valid year including an integer.";
  }
  const trimmed = sanitizeString(rawValue);
  if (!trimmed) {
    return "Please enter member year.";
  }
  if (trimmed.length > 30 || /\s{2,}/.test(trimmed) || /^-/.test(trimmed)) {
    return "Please enter a valid year including an integer.";
  }
  if (!/^[A-Za-z0-9\s.-]+$/.test(trimmed) || !/\d/.test(trimmed)) {
    return "Year must include an integer (e.g. 1, 2nd Year, or 2026).";
  }
  return "";
}

/**
 * Parse additionalMembers text (for Member 5 and Member 6) into structured entries.
 * Supports newline or semicolon-separated entries, e.g. "Riya Verma, B.Tech, 3rd Year".
 */
export function parseAdditionalMembers(rawValue) {
  const trimmed = sanitizeString(rawValue);
  if (!trimmed) return [];

  return trimmed
    .split(/\r?\n|;/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(",").map((p) => p.trim()).filter(Boolean);
      const nameCandidate = parts[0] || entry;
      return {
        raw: entry,
        name: nameCandidate,
        course: parts[1] || "",
        year: parts[2] || ""
      };
    });
}

export function getAdditionalRegistrationMembers(registration) {
  const legacyMembers = parseAdditionalMembers(registration?.additionalMembers || "");
  const teamSize = Number(registration?.teamSize) || 4;
  return ["5", "6"]
    .filter(number => Number(number) <= teamSize)
    .map(number => {
      const legacy = legacyMembers[Number(number) - 5] || {};
      return {
        number,
        name: sanitizeString(registration?.[`member${number}Name`]) || legacy.name || "",
        course: sanitizeString(registration?.[`member${number}Course`]) || legacy.course || "",
        year: sanitizeString(registration?.[`member${number}Year`]) || legacy.year || ""
      };
    });
}

/**
 * Validate and normalize the complete registration payload.
 * Returns { valid, errors, message, sanitized }.
 */
export function validateAndNormalizeRegistration(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      valid: false,
      errors: { form: "Invalid registration payload." },
      message: "Invalid registration payload."
    };
  }

  const errors = {};

  // Team & Leader
  const teamNameErr = validateTeamName(body.teamName);
  if (teamNameErr) errors.teamName = teamNameErr;

  const emailErr = validateEmailAddress(body.email);
  if (emailErr) errors.email = emailErr;

  const leadNameErr = validatePersonName(body.teamLeadName, { isLeader: true });
  if (leadNameErr) errors.teamLeadName = leadNameErr;

  const leadEmailErr = validateEmailAddress(body.teamLeadEmail);
  if (leadEmailErr) errors.teamLeadEmail = leadEmailErr;

  const leadPhoneErr = validateIndianPhone(body.teamLeadPhone);
  if (leadPhoneErr) errors.teamLeadPhone = leadPhoneErr;

  const teamSizeStr = sanitizeString(
    typeof body.teamSize === "number" ? String(body.teamSize) : body.teamSize
  );
  if (!ALLOWED_TEAM_SIZES.includes(teamSizeStr)) {
    errors.teamSize = "Please select a valid team size.";
  }

  const challengeTrack =
    body.challengeTrack === undefined || body.challengeTrack === ""
      ? "OPEN"
      : sanitizeString(body.challengeTrack);
  if (!ALLOWED_CHALLENGE_TRACKS.includes(challengeTrack)) {
    errors.challengeTrack = "Please select a valid challenge track.";
  }

  // College & Location
  const collegeErr = validatePlaceOrInstitution(body.collegeName, "college name", 150);
  if (collegeErr) errors.collegeName = collegeErr;

  const cityStateErr = validatePlaceOrInstitution(body.cityState, "city and state", 100);
  if (cityStateErr) errors.cityState = cityStateErr;

  const altPhoneErr = validateIndianPhone(body.alternatePhone);
  if (altPhoneErr) errors.alternatePhone = altPhoneErr;

  const collegeType = sanitizeString(body.collegeType);
  if (!ALLOWED_COLLEGE_TYPES.includes(collegeType)) {
    errors.collegeType = "Please select a valid institution type.";
  }

  const departmentStream = sanitizeString(body.departmentStream);
  if (!ALLOWED_DEPARTMENT_STREAMS.includes(departmentStream)) {
    errors.departmentStream = "Please select a valid department stream.";
  }

  const referralSource =
    body.referralSource === undefined || body.referralSource === ""
      ? "GADVASU"
      : sanitizeString(body.referralSource);
  if (!ALLOWED_REFERRAL_SOURCES.includes(referralSource)) {
    errors.referralSource = "Please select a valid referral source.";
  }

  // Members 2–4 are always required.
  for (const key of ["2", "3", "4"]) {
    const nameErr = validatePersonName(body[`member${key}Name`], { isLeader: false });
    if (nameErr) errors[`member${key}Name`] = nameErr;

    const courseErr = validateCourse(body[`member${key}Course`]);
    if (courseErr) errors[`member${key}Course`] = courseErr;

    const yearErr = validateYear(body[`member${key}Year`]);
    if (yearErr) errors[`member${key}Year`] = yearErr;
  }

  const expectedExtraCount = teamSizeStr === "5" ? 1 : teamSizeStr === "6" ? 2 : 0;
  const legacyAdditionalMembers = sanitizeString(body.additionalMembers);
  const parsedExtras = parseAdditionalMembers(body.additionalMembers);
  if (expectedExtraCount === 0 && legacyAdditionalMembers) {
    errors.additionalMembers = "Additional members should be empty when team size is 4.";
  } else if (legacyAdditionalMembers && parsedExtras.length !== expectedExtraCount) {
    errors.additionalMembers = expectedExtraCount === 1
      ? "Please enter Member 5 details (Name, Course, Year)."
      : "Please enter Member 5 and Member 6 details on separate lines (Name, Course, Year).";
  }

  const normalizedExtraMembers = [];
  for (let index = 0; index < 2; index += 1) {
    const number = index + 5;
    if (index >= expectedExtraCount) {
      normalizedExtraMembers.push({ name: "", course: "", year: "" });
      continue;
    }

    const legacy = parsedExtras[index];
    const name = sanitizeString(body[`member${number}Name`]) || legacy?.name || "";
    const course = sanitizeString(body[`member${number}Course`]) || legacy?.course || "";
    const year = sanitizeString(body[`member${number}Year`]) || legacy?.year || "";
    const nameError = validatePersonName(name, { isLeader: false });
    const courseError = validateCourse(course);
    const yearError = validateYear(year);
    if (nameError) errors[`member${number}Name`] = nameError;
    if (courseError) errors[`member${number}Course`] = courseError;
    if (yearError) errors[`member${number}Year`] = yearError;
    if (legacy?.raw.length > 150) {
      errors[`member${number}Name`] = `Member ${number} entry is too long.`;
    }
    normalizedExtraMembers.push({ name, course, year });
  }
  const normalizedAdditionalMembers = normalizedExtraMembers
    .slice(0, expectedExtraCount)
    .map(member => `${member.name}, ${member.course}, ${member.year}`)
    .join("\n");

  // Intra-team duplicate participant check (leader vs members, member vs member)
  if (
    !errors.teamLeadName &&
    !errors.member2Name &&
    !errors.member3Name &&
    !errors.member4Name &&
    !errors.member5Name &&
    !errors.member6Name
  ) {
    const seen = new Map();
    seen.set(normalizeNameKey(body.teamLeadName), "Team Leader");

    for (const key of ["2", "3", "4"]) {
      const mName = body[`member${key}Name`];
      const mKey = normalizeNameKey(mName);
      if (seen.has(mKey)) {
        errors[`member${key}Name`] =
          seen.get(mKey) === "Team Leader"
            ? "Team leader cannot be entered again as a team member."
            : "Duplicate team member detected. Each member must be unique.";
      } else {
        seen.set(mKey, `Member ${key}`);
      }
    }

    for (let i = 0; i < expectedExtraCount; i++) {
      const eKey = normalizeNameKey(normalizedExtraMembers[i].name);
      if (seen.has(eKey)) {
        errors[`member${i + 5}Name`] =
          seen.get(eKey) === "Team Leader"
            ? "Team leader cannot be entered again as a team member."
            : "Duplicate team member detected. Each member must be unique.";
        break;
      }
      seen.set(eKey, `Member ${5 + i}`);
    }
  }

  // Confirmations
  const detailsCorrect =
    body.detailsCorrect === undefined ? "Yes" : sanitizeString(body.detailsCorrect);
  const agreeParticipate =
    body.agreeParticipate === undefined ? "Yes" : sanitizeString(body.agreeParticipate);

  if (body.declarationAccepted !== true) {
    errors.declaration = "Please accept the participation declaration.";
  }
  if (detailsCorrect !== "Yes") {
    errors.detailsCorrect = "Please confirm that all details are correct.";
  }
  if (agreeParticipate !== "Yes") {
    errors.agreeParticipate = "Please confirm agreement to participate.";
  }

  // Optional idempotencyKey sanitization
  let idempotencyKey;
  if (body.idempotencyKey !== undefined && body.idempotencyKey !== null && body.idempotencyKey !== "") {
    const key = sanitizeString(body.idempotencyKey);
    if (!/^[A-Za-z0-9_-]{8,80}$/.test(key)) {
      errors.idempotencyKey = "Invalid submission token.";
    } else {
      idempotencyKey = key;
    }
  }

  if (Object.keys(errors).length > 0) {
    const firstMessage = Object.values(errors)[0] || "Please complete all mandatory fields.";
    return {
      valid: false,
      errors,
      message: firstMessage
    };
  }

  const sanitized = {
    email: normalizeEmail(body.email),
    teamName: sanitizeString(body.teamName),
    normalizedTeamName: normalizeTeamNameKey(body.teamName),
    teamLeadName: sanitizeString(body.teamLeadName),
    teamLeadPhone: normalizePhone(body.teamLeadPhone),
    teamLeadEmail: normalizeEmail(body.teamLeadEmail),
    teamSize: teamSizeStr,
    challengeTrack,
    collegeName: sanitizeString(body.collegeName),
    cityState: sanitizeString(body.cityState),
    alternatePhone: normalizePhone(body.alternatePhone),
    collegeType,
    departmentStream,
    referralSource,
    member2Name: sanitizeString(body.member2Name),
    member2Course: sanitizeString(body.member2Course),
    member2Year: sanitizeString(body.member2Year),
    member3Name: sanitizeString(body.member3Name),
    member3Course: sanitizeString(body.member3Course),
    member3Year: sanitizeString(body.member3Year),
    member4Name: sanitizeString(body.member4Name),
    member4Course: sanitizeString(body.member4Course),
    member4Year: sanitizeString(body.member4Year),
    member5Name: normalizedExtraMembers[0].name,
    member5Course: normalizedExtraMembers[0].course,
    member5Year: normalizedExtraMembers[0].year,
    member6Name: normalizedExtraMembers[1].name,
    member6Course: normalizedExtraMembers[1].course,
    member6Year: normalizedExtraMembers[1].year,
    additionalMembers: normalizedAdditionalMembers,
    detailsCorrect: "Yes",
    agreeParticipate: "Yes",
    declarationAccepted: true,
    ...(idempotencyKey ? { idempotencyKey } : {})
  };

  return {
    valid: true,
    errors: {},
    message: "",
    sanitized
  };
}
