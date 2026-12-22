import { resolveAndValidateIndianLocation } from "./indiaLocations.js";

// Shared backend validation rules matching the frontend registration form
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const INDIAN_MOBILE_HYPHEN_REGEX = /^[6-9]\d{4}-\d{5}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PERSONAL_NAME_REGEX = /^[A-Za-z\s]+$/;
export const NUMERIC_YEAR_REGEX = /^(?:[1-6]|20[2-3]\d)$/;

export const ALLOWED_GENDERS = ["Male", "Female", "Other"];

export const COURSE_OPTIONS = [
  "BVSc & AH",
  "MVSc",
  "PhD (Veterinary)",
  "B.Tech",
  "M.Tech",
  "BCA",
  "MCA",
  "B.Sc",
  "M.Sc",
  "B.Pharm",
  "M.Pharm",
  "MBA",
  "BBA",
  "Diploma",
  "Other",
];

const ALLOWED_COLLEGE_TYPES = ["Government", "Private", "Deemed University", "Other"];
export const ALLOWED_STREAMS = [
  "Veterinary Science",
  "Dairy & Animal Husbandry",
  "Fisheries & Aquaculture",
  "Agriculture & Allied Sciences",
  "Biotechnology & Life Sciences",
  "Computer Science & IT",
  "Engineering & Electronics",
  "Pharmacy & Medical Sciences",
  "Data Science & AI",
  "Management & Entrepreneurship",
  // Legacy stream labels preserved for compatibility
  "Engineering",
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

export function normalizeIndianMobile(value) {
  const raw = String(value ?? "");
  if (INDIAN_MOBILE_REGEX.test(raw)) return raw;
  if (INDIAN_MOBILE_HYPHEN_REGEX.test(raw)) return raw.replace("-", "");
  return raw;
}

export function isValidAge(value) {
  const raw = cleanText(value);
  if (!/^\d+$/.test(raw)) return false;
  const age = Number(raw);
  return age >= 15 && age <= 80;
}

export function isValidNumericYear(value) {
  const raw = cleanText(value);
  return /^\d+$/.test(raw) && NUMERIC_YEAR_REGEX.test(raw);
}

export function resolveCourse(courseValue, customCourseValue) {
  const selected = collapseSpaces(courseValue);
  if (selected === "Other") {
    return collapseSpaces(customCourseValue);
  }
  return selected;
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

  const member2Course = resolveCourse(raw.member2Course, raw.member2CustomCourse);
  const member3Course = resolveCourse(raw.member3Course, raw.member3CustomCourse);
  const member4Course = resolveCourse(raw.member4Course, raw.member4CustomCourse);

  const member5Name = includeM5 ? collapseSpaces(raw.member5Name) : "";
  const member5Gender = includeM5 ? cleanText(raw.member5Gender) : "";
  const member5Age = includeM5 ? cleanText(raw.member5Age) : "";
  const member5Course = includeM5
    ? resolveCourse(raw.member5Course, raw.member5CustomCourse)
    : "";
  const member5Year = includeM5 ? cleanText(raw.member5Year) : "";

  const member6Name = includeM6 ? collapseSpaces(raw.member6Name) : "";
  const member6Gender = includeM6 ? cleanText(raw.member6Gender) : "";
  const member6Age = includeM6 ? cleanText(raw.member6Age) : "";
  const member6Course = includeM6
    ? resolveCourse(raw.member6Course, raw.member6CustomCourse)
    : "";
  const member6Year = includeM6 ? cleanText(raw.member6Year) : "";

  const extraParts = [];
  if (member5Name) {
    extraParts.push(
      `Member 5: ${member5Name} (${member5Gender || "-"}, ${member5Age || "-"}, ${member5Course || "-"}, Yr ${member5Year || "-"})`
    );
  }
  if (member6Name) {
    extraParts.push(
      `Member 6: ${member6Name} (${member6Gender || "-"}, ${member6Age || "-"}, ${member6Course || "-"}, Yr ${member6Year || "-"})`
    );
  }

  const normalizedTeamLeadEmail = normalizeEmail(raw.teamLeadEmail || raw.email);
  const normalizedPrimaryEmail = normalizeEmail(raw.email || raw.teamLeadEmail);
  const cleanedTeamName = cleanText(raw.teamName);
  const rawStream = cleanText(raw.departmentStream);
  const resolvedStream =
    rawStream === "Other" ? collapseSpaces(raw.customDepartmentStream) : collapseSpaces(rawStream);

  const locationCheck = resolveAndValidateIndianLocation({
    state: raw.state,
    city: raw.city,
    customCity: raw.customCity,
    cityState: raw.cityState,
  });

  return {
    ...raw,
    email: normalizedPrimaryEmail,
    teamName: cleanedTeamName,
    normalizedTeamName: cleanedTeamName.toLowerCase(),
    teamLeadName: collapseSpaces(raw.teamLeadName),
    teamLeadPhone: normalizeIndianMobile(raw.teamLeadPhone),
    teamLeadEmail: normalizedTeamLeadEmail,
    normalizedTeamLeadEmail,
    teamLeadGender: cleanText(raw.teamLeadGender),
    teamLeadAge: cleanText(raw.teamLeadAge),
    teamSize,
    challengeTrack: cleanText(raw.challengeTrack) || "OPEN",
    collegeName: cleanText(raw.collegeName),
    cityState: locationCheck.valid ? locationCheck.cityState : cleanText(raw.cityState),
    alternatePhone: normalizeIndianMobile(raw.alternatePhone),
    collegeType: cleanText(raw.collegeType),
    departmentStream: resolvedStream,
    referralSource: cleanText(raw.referralSource),
    member2Name: collapseSpaces(raw.member2Name),
    member2Gender: cleanText(raw.member2Gender),
    member2Age: cleanText(raw.member2Age),
    member2Course,
    member2Year: cleanText(raw.member2Year),
    member3Name: collapseSpaces(raw.member3Name),
    member3Gender: cleanText(raw.member3Gender),
    member3Age: cleanText(raw.member3Age),
    member3Course,
    member3Year: cleanText(raw.member3Year),
    member4Name: collapseSpaces(raw.member4Name),
    member4Gender: cleanText(raw.member4Gender),
    member4Age: cleanText(raw.member4Age),
    member4Course,
    member4Year: cleanText(raw.member4Year),
    member5Name,
    member5Gender,
    member5Age,
    member5Course,
    member5Year,
    member6Name,
    member6Gender,
    member6Age,
    member6Course,
    member6Year,
    additionalMembers: cleanText(raw.additionalMembers) || extraParts.join(" | "),
    detailsCorrect: raw.detailsCorrect || "Yes",
    agreeParticipate: raw.agreeParticipate || "Yes",
    declarationAccepted: raw.declarationAccepted === true,
  };
}

// Enforce min 4-char names, valid Indian mobile/state/city, gender/age, numeric year, courses/streams (+ Other), and no duplicates
export function validateRegistrationPayload(raw = {}) {
  const data = normalizeRegistrationPayload(raw);
  const errors = {};

  // 1. Team Name & Personal Lead Name (min 4 chars)
  if (!data.teamName) {
    errors.teamName = "Team name is required";
  } else if (data.teamName.length < 4) {
    errors.teamName = "Team name must be at least 4 characters";
  }

  if (!data.teamLeadName) {
    errors.teamLeadName = "Team lead name is required";
  } else if (data.teamLeadName.length < 4) {
    errors.teamLeadName = "Team lead name must be at least 4 characters";
  } else if (!PERSONAL_NAME_REGEX.test(data.teamLeadName)) {
    errors.teamLeadName = "Team lead name must contain only letters and spaces";
  }

  // Lead Gender & Age
  if (!ALLOWED_GENDERS.includes(data.teamLeadGender)) {
    errors.teamLeadGender = "Team lead gender must be Male, Female, or Other";
  }
  if (!isValidAge(data.teamLeadAge)) {
    errors.teamLeadAge = "Team lead age must be a valid number between 15 and 80";
  }

  // 2. Emails
  if (!data.email || !EMAIL_REGEX.test(data.email)) {
    errors.email = "Valid primary email is required";
  }
  if (!data.teamLeadEmail || !EMAIL_REGEX.test(data.teamLeadEmail)) {
    errors.teamLeadEmail = "Valid team lead email is required";
  }

  // 3. Indian Mobile Numbers (strict: 10 numeric digits starting with 6-9)
  if (!INDIAN_MOBILE_REGEX.test(data.teamLeadPhone)) {
    errors.teamLeadPhone =
      "Team lead mobile must be 10 digits starting with 6, 7, 8, or 9 (numeric only)";
  }
  if (!INDIAN_MOBILE_REGEX.test(data.alternatePhone)) {
    errors.alternatePhone =
      "Alternate mobile must be 10 digits starting with 6, 7, 8, or 9 (numeric only)";
  }

  // 4. Team Size
  if (!["4", "5", "6"].includes(data.teamSize)) {
    errors.teamSize = "Team size must be between 4 and 6";
  }

  // 5. College & Campus Fields (valid Indian State/City + custom stream when "Other")
  if (!data.collegeName || data.collegeName.length < 2) {
    errors.collegeName = "College name must be at least 2 characters";
  }

  const locationCheck = resolveAndValidateIndianLocation({
    state: raw.state,
    city: raw.city,
    customCity: raw.customCity,
    cityState: data.cityState,
  });
  if (!locationCheck.valid) {
    errors.cityState = locationCheck.error;
  }

  if (!ALLOWED_COLLEGE_TYPES.includes(data.collegeType)) {
    errors.collegeType = "Valid college type is required";
  }
  if (
    !data.departmentStream ||
    data.departmentStream.length < 2 ||
    data.departmentStream.toLowerCase() === "other"
  ) {
    errors.departmentStream = "Valid department / stream is required (specify if Other)";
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
    const genderKey = `member${key}Gender`;
    const ageKey = `member${key}Age`;
    const courseKey = `member${key}Course`;
    const yearKey = `member${key}Year`;

    const mName = data[nameKey];
    const mGender = data[genderKey];
    const mAge = data[ageKey];
    const mCourse = data[courseKey];
    const mYear = data[yearKey];

    if (!mName) {
      errors[nameKey] = `Member ${key} name is required`;
    } else if (mName.length < 4) {
      errors[nameKey] = `Member ${key} name must be at least 4 characters`;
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

    if (!ALLOWED_GENDERS.includes(mGender)) {
      errors[genderKey] = `Member ${key} gender must be Male, Female, or Other`;
    }
    if (!isValidAge(mAge)) {
      errors[ageKey] = `Member ${key} age must be a valid number between 15 and 80`;
    }
    if (!mCourse || mCourse.length < 2 || mCourse.toLowerCase() === "other") {
      errors[courseKey] = `Member ${key} course is required (specify if Other)`;
    }
    if (!isValidNumericYear(mYear)) {
      errors[yearKey] = `Member ${key} academic year must be numeric (1-6 or 4-digit year)`;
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
