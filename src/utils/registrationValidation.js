import {
  INDIA_STATES_AND_CITIES,
  INDIAN_STATES,
  getCitiesForState,
  isValidCustomIndianCity,
  normalizeCityForState,
  normalizeIndianState,
} from '../data/indiaLocations.js';

export {
  INDIA_STATES_AND_CITIES,
  INDIAN_STATES,
  getCitiesForState,
  isValidCustomIndianCity,
  normalizeCityForState,
  normalizeIndianState,
};

// Shared frontend rules: 10-digit Indian mobile (6-9, supports XXXXX-XXXXX hyphen), email, min 4-char names, numeric year/age, courses, streams & Indian state/city
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const INDIAN_MOBILE_HYPHEN_REGEX = /^[6-9]\d{4}-\d{5}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PERSONAL_NAME_REGEX = /^[A-Za-z\s]+$/;
export const NUMERIC_YEAR_REGEX = /^(?:[1-6]|20[2-3]\d)$/;

export const ALLOWED_GENDERS = ['Male', 'Female', 'Other'];

export const STREAM_OPTIONS = [
  'Veterinary Science',
  'Dairy & Animal Husbandry',
  'Fisheries & Aquaculture',
  'Agriculture & Allied Sciences',
  'Biotechnology & Life Sciences',
  'Computer Science & IT',
  'Engineering & Electronics',
  'Pharmacy & Medical Sciences',
  'Data Science & AI',
  'Management & Entrepreneurship',
  'Other',
];

export const COURSE_OPTIONS = [
  'BVSc & AH',
  'MVSc',
  'PhD (Veterinary)',
  'B.Tech',
  'M.Tech',
  'BCA',
  'MCA',
  'B.Sc',
  'M.Sc',
  'B.Pharm',
  'M.Pharm',
  'MBA',
  'BBA',
  'Diploma',
  'Other',
];

export function cleanText(value) {
  return String(value ?? '').trim();
}

export function digitsOnly(value, maxLength) {
  const digits = String(value ?? '').replace(/\D/g, '');
  return typeof maxLength === 'number' ? digits.slice(0, maxLength) : digits;
}

// Formats digits into Indian 5+5 hyphenated style (e.g., 98765-43210)
export function formatIndianMobileWithHyphen(value) {
  const digits = digitsOnly(value, 10);
  if (digits.length > 5) {
    return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  }
  return digits;
}

export function normalizeIndianMobileDigits(value) {
  const raw = String(value ?? '');
  if (INDIAN_MOBILE_REGEX.test(raw)) return raw;
  if (INDIAN_MOBILE_HYPHEN_REGEX.test(raw)) return raw.replace('-', '');
  return raw;
}

export function normalizePersonalName(value) {
  return cleanText(value).replace(/\s+/g, ' ').toLowerCase();
}

export function normalizeEmail(value) {
  return cleanText(value).toLowerCase();
}

// Every team and personal name must be at least 4 characters; personal names allow letters and spaces only
export function validateTeamName(value) {
  const cleaned = cleanText(value);
  if (!cleaned) return 'Team name is required';
  if (cleaned.length < 4) return 'Minimum 4 characters required';
  return '';
}

export function validatePersonalName(value, label = 'Name') {
  const cleaned = cleanText(value).replace(/\s+/g, ' ');
  if (!cleaned) return `${label} is required`;
  if (cleaned.length < 4) return 'Minimum 4 characters required';
  if (!PERSONAL_NAME_REGEX.test(cleaned)) {
    return 'Only letters and spaces allowed';
  }
  return '';
}

export function validateMinText(value, minLength = 2, label = 'Field') {
  const cleaned = cleanText(value);
  if (!cleaned) return `${label} is required`;
  if (cleaned.length < minLength) return `Minimum ${minLength} characters required`;
  return '';
}

export function validateIndianMobile(value) {
  const raw = String(value ?? '');
  if (!raw.trim()) return '10-digit mobile required';
  if (!INDIAN_MOBILE_REGEX.test(raw) && !INDIAN_MOBILE_HYPHEN_REGEX.test(raw)) {
    return 'Enter valid 10-digit Indian mobile (e.g. 98765-43210, starts with 6-9)';
  }
  return '';
}

export function validateEmailField(value) {
  const normalized = normalizeEmail(value);
  if (!normalized) return 'Email is required';
  if (!EMAIL_REGEX.test(normalized)) return 'Enter a valid email address';
  return '';
}

export function validateGender(value, label = 'Gender') {
  const cleaned = cleanText(value);
  if (!ALLOWED_GENDERS.includes(cleaned)) {
    return `${label} must be Male, Female, or Other`;
  }
  return '';
}

export function validateAge(value, label = 'Age') {
  const raw = cleanText(value);
  if (!raw) return `${label} is required`;
  if (!/^\d+$/.test(raw)) return `${label} must be numeric`;
  const age = Number(raw);
  if (age < 15 || age > 80) return `${label} must be between 15 and 80`;
  return '';
}

export function validateNumericYear(value, label = 'Year') {
  const raw = cleanText(value);
  if (!raw) return `${label} is required`;
  if (!/^\d+$/.test(raw)) return `${label} must be numeric`;
  if (!NUMERIC_YEAR_REGEX.test(raw)) return 'Enter year 1-6 (or 4-digit year)';
  return '';
}

export function resolveDepartmentStream(formData) {
  const selected = cleanText(formData?.departmentStream);
  if (selected === 'Other') {
    return cleanText(formData?.customDepartmentStream);
  }
  return selected;
}

export function resolveCourse(courseValue, customCourseValue) {
  const selected = cleanText(courseValue);
  if (selected === 'Other') {
    return cleanText(customCourseValue);
  }
  return selected;
}

export function resolveCityState(formData) {
  const canonicalState = normalizeIndianState(formData?.state);
  const rawCity =
    cleanText(formData?.city) === 'Other'
      ? cleanText(formData?.customCity)
      : cleanText(formData?.city);

  if (canonicalState && rawCity) {
    const normalizedCity = normalizeCityForState(canonicalState, rawCity) || rawCity;
    return `${normalizedCity}, ${canonicalState}`;
  }

  return cleanText(formData?.cityState);
}

export function getActiveMemberKeys(teamSize) {
  const size = String(teamSize);
  if (size === '6') return ['2', '3', '4', '5', '6'];
  if (size === '5') return ['2', '3', '4', '5'];
  return ['2', '3', '4'];
}

export function validateStep1Data(formData) {
  const errs = {};
  const teamNameErr = validateTeamName(formData.teamName);
  if (teamNameErr) errs.teamName = teamNameErr;

  const emailErr = validateEmailField(formData.email);
  if (emailErr) errs.email = emailErr;

  const leadNameErr = validatePersonalName(formData.teamLeadName, 'Team lead name');
  if (leadNameErr) errs.teamLeadName = leadNameErr;

  const leadPhoneErr = validateIndianMobile(formData.teamLeadPhone);
  if (leadPhoneErr) errs.teamLeadPhone = leadPhoneErr;

  const leadEmailErr = validateEmailField(formData.teamLeadEmail);
  if (leadEmailErr) errs.teamLeadEmail = leadEmailErr;

  const leadGenderErr = validateGender(formData.teamLeadGender, 'Gender');
  if (leadGenderErr) errs.teamLeadGender = leadGenderErr;

  const leadAgeErr = validateAge(formData.teamLeadAge, 'Age');
  if (leadAgeErr) errs.teamLeadAge = leadAgeErr;

  if (!['4', '5', '6'].includes(String(formData.teamSize))) {
    errs.teamSize = 'Team size must be between 4 and 6';
  }

  return errs;
}

export function validateStep2Data(formData) {
  const errs = {};
  const collegeErr = validateMinText(formData.collegeName, 2, 'College name');
  if (collegeErr) errs.collegeName = collegeErr;

  const hasSplitFields = Boolean(
    cleanText(formData.state) || cleanText(formData.city) || !cleanText(formData.cityState)
  );
  if (hasSplitFields) {
    const canonicalState = normalizeIndianState(formData.state);
    if (!canonicalState) {
      errs.state = 'Please select a valid Indian State / UT';
    }

    const selectedCity = cleanText(formData.city);
    if (!selectedCity) {
      errs.city = 'Please select a city in India';
    } else if (selectedCity === 'Other') {
      if (!normalizeCityForState(canonicalState || 'India', formData.customCity) &&
          !isValidCustomIndianCity(formData.customCity)) {
        errs.customCity = 'Enter a valid city / town name (letters only, min 2 chars)';
      }
    } else if (canonicalState && !normalizeCityForState(canonicalState, selectedCity)) {
      errs.city = 'Select a valid city for the chosen Indian state';
    }
  } else {
    const parts = cleanText(formData.cityState)
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);
    const parsedState = parts.length >= 2 ? normalizeIndianState(parts[parts.length - 1]) : '';
    const parsedCity = parts.length >= 2 ? parts.slice(0, -1).join(', ') : '';
    if (!parsedState || !normalizeCityForState(parsedState, parsedCity)) {
      errs.cityState = 'Enter a valid Indian City, State (e.g. Ludhiana, Punjab)';
    }
  }

  const altPhoneErr = validateIndianMobile(formData.alternatePhone);
  if (altPhoneErr) errs.alternatePhone = altPhoneErr;

  if (cleanText(formData.departmentStream) === 'Other') {
    const customErr = validateMinText(formData.customDepartmentStream, 2, 'Stream name');
    if (customErr) errs.customDepartmentStream = customErr;
    else if (cleanText(formData.customDepartmentStream).toLowerCase() === 'other') {
      errs.customDepartmentStream = 'Please write your actual stream name';
    }
  } else {
    const streamErr = validateMinText(formData.departmentStream, 2, 'Stream');
    if (streamErr) errs.departmentStream = streamErr;
  }

  return errs;
}

export function validateStep3Data(formData) {
  const errs = {};
  const keys = getActiveMemberKeys(formData.teamSize);
  // Track entered names in lowercase so the same person cannot be added twice in one squad
  const seenNames = new Map();

  const leadNormalized = normalizePersonalName(formData.teamLeadName);
  if (leadNormalized) {
    seenNames.set(leadNormalized, 'Team Leader');
  }

  keys.forEach((key) => {
    const nameField = `member${key}Name`;
    const genderField = `member${key}Gender`;
    const ageField = `member${key}Age`;
    const courseField = `member${key}Course`;
    const customCourseField = `member${key}CustomCourse`;
    const yearField = `member${key}Year`;

    const nameErr = validatePersonalName(formData[nameField], `Member ${key} name`);
    if (nameErr) {
      errs[nameField] = nameErr;
    } else {
      const normalized = normalizePersonalName(formData[nameField]);
      if (seenNames.has(normalized)) {
        const existingRole = seenNames.get(normalized);
        errs[nameField] = `Duplicate member (already entered as ${existingRole})`;
      } else {
        seenNames.set(normalized, `Member ${key}`);
      }
    }

    const genderErr = validateGender(formData[genderField], 'Gender');
    if (genderErr) errs[genderField] = genderErr;

    const ageErr = validateAge(formData[ageField], 'Age');
    if (ageErr) errs[ageField] = ageErr;

    const selectedCourse = cleanText(formData[courseField]);
    if (selectedCourse === 'Other') {
      const customErr = validateMinText(formData[customCourseField], 2, 'Course name');
      if (customErr) errs[customCourseField] = customErr;
      else if (cleanText(formData[customCourseField]).toLowerCase() === 'other') {
        errs[customCourseField] = 'Please write your course name';
      }
    } else {
      const courseErr = validateMinText(selectedCourse, 2, 'Course');
      if (courseErr) errs[courseField] = courseErr;
    }

    const yearErr = validateNumericYear(formData[yearField], 'Year');
    if (yearErr) errs[yearField] = yearErr;
  });

  return errs;
}

export function validateStep4Data(formData) {
  const errs = {};
  if (!formData.declarationAccepted) {
    errs.declaration = 'Please accept the participation declaration';
  }
  return errs;
}

export function buildNormalizedSubmissionPayload(formData, computedAdditionalMembers) {
  const size = String(formData.teamSize);
  const resolvedStream = resolveDepartmentStream(formData);
  const resolvedCityState = resolveCityState(formData);
  const includeM5 = size === '5' || size === '6';
  const includeM6 = size === '6';

  const payload = {
    ...formData,
    teamName: cleanText(formData.teamName),
    email: normalizeEmail(formData.email),
    teamLeadName: cleanText(formData.teamLeadName).replace(/\s+/g, ' '),
    teamLeadPhone: normalizeIndianMobileDigits(formData.teamLeadPhone),
    teamLeadEmail: normalizeEmail(formData.teamLeadEmail),
    teamLeadGender: cleanText(formData.teamLeadGender),
    teamLeadAge: cleanText(formData.teamLeadAge),
    teamSize: size,
    challengeTrack: cleanText(formData.challengeTrack) || 'OPEN',
    collegeName: cleanText(formData.collegeName),
    cityState: resolvedCityState,
    alternatePhone: normalizeIndianMobileDigits(formData.alternatePhone),
    departmentStream: resolvedStream,
    member2Name: cleanText(formData.member2Name).replace(/\s+/g, ' '),
    member2Gender: cleanText(formData.member2Gender),
    member2Age: cleanText(formData.member2Age),
    member2Course: resolveCourse(formData.member2Course, formData.member2CustomCourse),
    member2Year: cleanText(formData.member2Year),
    member3Name: cleanText(formData.member3Name).replace(/\s+/g, ' '),
    member3Gender: cleanText(formData.member3Gender),
    member3Age: cleanText(formData.member3Age),
    member3Course: resolveCourse(formData.member3Course, formData.member3CustomCourse),
    member3Year: cleanText(formData.member3Year),
    member4Name: cleanText(formData.member4Name).replace(/\s+/g, ' '),
    member4Gender: cleanText(formData.member4Gender),
    member4Age: cleanText(formData.member4Age),
    member4Course: resolveCourse(formData.member4Course, formData.member4CustomCourse),
    member4Year: cleanText(formData.member4Year),
    member5Name: includeM5 ? cleanText(formData.member5Name).replace(/\s+/g, ' ') : '',
    member5Gender: includeM5 ? cleanText(formData.member5Gender) : '',
    member5Age: includeM5 ? cleanText(formData.member5Age) : '',
    member5Course: includeM5
      ? resolveCourse(formData.member5Course, formData.member5CustomCourse)
      : '',
    member5Year: includeM5 ? cleanText(formData.member5Year) : '',
    member6Name: includeM6 ? cleanText(formData.member6Name).replace(/\s+/g, ' ') : '',
    member6Gender: includeM6 ? cleanText(formData.member6Gender) : '',
    member6Age: includeM6 ? cleanText(formData.member6Age) : '',
    member6Course: includeM6
      ? resolveCourse(formData.member6Course, formData.member6CustomCourse)
      : '',
    member6Year: includeM6 ? cleanText(formData.member6Year) : '',
    additionalMembers: cleanText(computedAdditionalMembers),
  };
  return payload;
}
