// Shared backend validation rules matching the frontend registration form
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PERSONAL_NAME_REGEX = /^[A-Za-z\s]+$/;

const ALLOWED_COLLEGE_TYPES = ["Government", "Private", "Deemed University", "Other"];
const ALLOWED_DEPARTMENTS = [
  "Veterinary Science",
  "Engineering",
  "Computer Science / IT",
  "Biotechnology",
  "Life Sciences",
];
const ALLOWED_REFERRALS = [
  "College",
  "Social Media",
  "Friends",
  "Faculty",
  "PashuVaani",
  "GADVASU",
];

export function cleanText(value) {
  return String(value ?? "").trim();
}

export function collapseSpaces(value) {
  return cleanText(value).replace(/\s+/g, " ");
}

export function normalizeEmail(value) {
  return cleanText(value).toLowerCase();
}

export function normalizePersonalName(value) {
  return collapseSpaces(value).toLowerCase();
}

export function getActiveMemberKeys(teamSize) {
  const size = String(teamSize);
  if (size === "6") return ["2", "3", "4", "5", "6"];
  if (size === "5") return ["2", "3", "4", "5"];
  return ["2", "3", "4"];
}

// Clean and standardize incoming registration fields before validation and saving
export function normalizeRegistrationPayload(raw = {}) {
  const teamSize = String(raw.teamSize ?? "4").trim();
  const includeM5 = teamSize === "5" || teamSize === "6";
  const includeM6 = teamSize === "6";

  const member5Name = includeM5 ? collapseSpaces(raw.member5Name) : "";
  const member5Course = includeM5 ? cleanText(raw.member5Course) : "";
  const member5Year = includeM5 ? cleanText(raw.member5Year) : "";

  const member6Name = includeM6 ? collapseSpaces(raw.member6Name) : "";
  const member6Course = includeM6 ? cleanText(raw.member6Course) : "";
  const member6Year = includeM6 ? cleanText(raw.member6Year) : "";

  const extraParts = [];
  if (member5Name) {
    extraParts.push(
      `Member 5: ${member5Name} (${member5Course || "-"}, ${member5Year || "-"})`
    );
  }
  if (member6Name) {
    extraParts.push(
      `Member 6: ${member6Name} (${member6Course || "-"}, ${member6Year || "-"})`
    );
  }

  const normalizedTeamLeadEmail = normalizeEmail(raw.teamLeadEmail || raw.email);
  const normalizedPrimaryEmail = normalizeEmail(raw.email || raw.teamLeadEmail);
  const cleanedTeamName = cleanText(raw.teamName);

  return {
    ...raw,
    email: normalizedPrimaryEmail,
    teamName: cleanedTeamName,
    normalizedTeamName: cleanedTeamName.toLowerCase(),
    teamLeadName: collapseSpaces(raw.teamLeadName),
    teamLeadPhone: String(raw.teamLeadPhone ?? ""),
    teamLeadEmail: normalizedTeamLeadEmail,
    normalizedTeamLeadEmail,
    teamSize,
    challengeTrack: cleanText(raw.challengeTrack) || "OPEN",
    collegeName: cleanText(raw.collegeName),
    cityState: cleanText(raw.cityState),
    alternatePhone: String(raw.alternatePhone ?? ""),
    collegeType: cleanText(raw.collegeType),
    departmentStream: cleanText(raw.departmentStream),
    referralSource: cleanText(raw.referralSource),
    member2Name: collapseSpaces(raw.member2Name),
    member2Course: cleanText(raw.member2Course),
    member2Year: cleanText(raw.member2Year),
    member3Name: collapseSpaces(raw.member3Name),
    member3Course: cleanText(raw.member3Course),
    member3Year: cleanText(raw.member3Year),
    member4Name: collapseSpaces(raw.member4Name),
    member4Course: cleanText(raw.member4Course),
    member4Year: cleanText(raw.member4Year),
    member5Name,
    member5Course,
    member5Year,
    member6Name,
    member6Course,
    member6Year,
    additionalMembers: cleanText(raw.additionalMembers) || extraParts.join(" | "),
    detailsCorrect: raw.detailsCorrect || "Yes",
    agreeParticipate: raw.agreeParticipate || "Yes",
    declarationAccepted: raw.declarationAccepted === true,
  };
}

// Enforce minimum 2-character names, valid emails/phones, and no duplicate members inside a team
export function validateRegistrationPayload(raw = {}) {
  const data = normalizeRegistrationPayload(raw);
  const errors = {};

  // 1. Team Name & Personal Lead Name
  if (!data.teamName) {
    errors.teamName = "Team name is required";
  } else if (data.teamName.length < 2) {
    errors.teamName = "Team name must be at least 2 characters";
  }

  if (!data.teamLeadName) {
    errors.teamLeadName = "Team lead name is required";
  } else if (data.teamLeadName.length < 2) {
    errors.teamLeadName = "Team lead name must be at least 2 characters";
  } else if (!PERSONAL_NAME_REGEX.test(data.teamLeadName)) {
    errors.teamLeadName = "Team lead name must contain only letters and spaces";
  }

  // 2. Emails
  if (!data.email || !EMAIL_REGEX.test(data.email)) {
    errors.email = "Valid primary email is required";
  }
  if (!data.teamLeadEmail || !EMAIL_REGEX.test(data.teamLeadEmail)) {
    errors.teamLeadEmail = "Valid team lead email is required";
  }

  // 3. Indian Mobile Numbers (strict: no letters, spaces, or special chars)
  if (!INDIAN_MOBILE_REGEX.test(data.teamLeadPhone)) {
    errors.teamLeadPhone =
      "Team lead mobile must be 10 digits starting with 6, 7, 8, or 9 (digits only)";
  }
  if (!INDIAN_MOBILE_REGEX.test(data.alternatePhone)) {
    errors.alternatePhone =
      "Alternate mobile must be 10 digits starting with 6, 7, 8, or 9 (digits only)";
  }

  // 4. Team Size
  if (!["4", "5", "6"].includes(data.teamSize)) {
    errors.teamSize = "Team size must be between 4 and 6";
  }

  // 5. College & Campus Fields
  if (!data.collegeName || data.collegeName.length < 2) {
    errors.collegeName = "College name must be at least 2 characters";
  }
  if (!data.cityState || data.cityState.length < 2) {
    errors.cityState = "City and state must be at least 2 characters";
  }
  if (!ALLOWED_COLLEGE_TYPES.includes(data.collegeType)) {
    errors.collegeType = "Valid college type is required";
  }
  if (!ALLOWED_DEPARTMENTS.includes(data.departmentStream)) {
    errors.departmentStream = "Valid department / stream is required";
  }
  if (!ALLOWED_REFERRALS.includes(data.referralSource)) {
    errors.referralSource = "Valid referral source is required";
  }

  // 6. Team Members (including 5th & 6th when selected) + no duplicate person in team
  const seenPeople = new Map();
  if (data.teamLeadName && !errors.teamLeadName) {
    seenPeople.set(normalizePersonalName(data.teamLeadName), "Team Leader");
  }

  for (const key of getActiveMemberKeys(data.teamSize)) {
    const nameKey = `member${key}Name`;
    const courseKey = `member${key}Course`;
    const yearKey = `member${key}Year`;

    const mName = data[nameKey];
    const mCourse = data[courseKey];
    const mYear = data[yearKey];

    if (!mName) {
      errors[nameKey] = `Member ${key} name is required`;
    } else if (mName.length < 2) {
      errors[nameKey] = `Member ${key} name must be at least 2 characters`;
    } else if (!PERSONAL_NAME_REGEX.test(mName)) {
      errors[nameKey] = `Member ${key} name must contain only letters and spaces`;
    } else {
      const norm = normalizePersonalName(mName);
      if (seenPeople.has(norm)) {
        errors[nameKey] = `Duplicate team member: matches ${seenPeople.get(norm)}`;
      } else {
        seenPeople.set(norm, `Member ${key}`);
      }
    }

    if (!mCourse || mCourse.length < 2) {
      errors[courseKey] = `Member ${key} course must be at least 2 characters`;
    }
    if (!mYear) {
      errors[yearKey] = `Member ${key} academic year is required`;
    } else if (!/\d/.test(mYear)) {
      errors[yearKey] = `Member ${key} academic year must contain at least one number`;
    }
  }

  // 7. Declaration
  if (data.declarationAccepted !== true) {
    errors.declarationAccepted = "Declaration must be accepted";
  }

  const errorKeys = Object.keys(errors);
  return {
    valid: errorKeys.length === 0,
    errors,
    firstError: errorKeys.length > 0 ? errors[errorKeys[0]] : "",
    data,
  };
}
