// Shared frontend rules: 10-digit Indian mobile (starts with 6-9), valid email, and letters/spaces for names
export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PERSONAL_NAME_REGEX = /^[A-Za-z\s]+$/;

export function cleanText(value) {
  return String(value ?? '').trim();
}

export function normalizePersonalName(value) {
  return cleanText(value).replace(/\s+/g, ' ').toLowerCase();
}

export function normalizeEmail(value) {
  return cleanText(value).toLowerCase();
}

// Every team and member name must be at least 2 characters; personal names allow letters and spaces only
export function validateTeamName(value) {
  const cleaned = cleanText(value);
  if (!cleaned) return 'Team name is required';
  if (cleaned.length < 2) return 'Minimum 2 characters required';
  return '';
}

export function validatePersonalName(value, label = 'Name') {
  const cleaned = cleanText(value);
  if (!cleaned) return `${label} is required`;
  if (cleaned.length < 2) return 'Minimum 2 characters required';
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

// Academic year must be non-empty and include at least one numeric digit (e.g. 1, 2nd Year)
export function validateAcademicYear(value, label = 'Year') {
  const cleaned = cleanText(value);
  if (!cleaned) return `${label} is required`;
  if (!/\d/.test(cleaned)) {
    return `${label} must contain at least one number (e.g. 1, 2nd Year)`;
  }
  return '';
}

export function validateIndianMobile(value) {
  const raw = String(value ?? '');
  if (!raw.trim()) return '10-digit mobile required';
  if (!INDIAN_MOBILE_REGEX.test(raw)) {
    return 'Enter valid 10-digit Indian mobile (starts with 6-9, digits only)';
  }
  return '';
}

export function validateEmailField(value) {
  const normalized = normalizeEmail(value);
  if (!normalized) return 'Email is required';
  if (!EMAIL_REGEX.test(normalized)) return 'Enter a valid email address';
  return '';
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

  if (!['4', '5', '6'].includes(String(formData.teamSize))) {
    errs.teamSize = 'Team size must be between 4 and 6';
  }

  return errs;
}

export function validateStep2Data(formData) {
  const errs = {};
  const collegeErr = validateMinText(formData.collegeName, 2, 'College name');
  if (collegeErr) errs.collegeName = collegeErr;

  const cityErr = validateMinText(formData.cityState, 2, 'City & state');
  if (cityErr) errs.cityState = cityErr;

  const altPhoneErr = validateIndianMobile(formData.alternatePhone);
  if (altPhoneErr) errs.alternatePhone = altPhoneErr;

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
    const courseField = `member${key}Course`;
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

    const courseErr = validateMinText(formData[courseField], 2, 'Course');
    if (courseErr) errs[courseField] = courseErr;

    const yearErr = validateAcademicYear(formData[yearField], 'Year');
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
  const payload = {
    ...formData,
    teamName: cleanText(formData.teamName),
    email: normalizeEmail(formData.email),
    teamLeadName: cleanText(formData.teamLeadName).replace(/\s+/g, ' '),
    teamLeadPhone: String(formData.teamLeadPhone ?? ''),
    teamLeadEmail: normalizeEmail(formData.teamLeadEmail),
    teamSize: size,
    challengeTrack: cleanText(formData.challengeTrack) || 'OPEN',
    collegeName: cleanText(formData.collegeName),
    cityState: cleanText(formData.cityState),
    alternatePhone: String(formData.alternatePhone ?? ''),
    member2Name: cleanText(formData.member2Name).replace(/\s+/g, ' '),
    member2Course: cleanText(formData.member2Course),
    member2Year: cleanText(formData.member2Year),
    member3Name: cleanText(formData.member3Name).replace(/\s+/g, ' '),
    member3Course: cleanText(formData.member3Course),
    member3Year: cleanText(formData.member3Year),
    member4Name: cleanText(formData.member4Name).replace(/\s+/g, ' '),
    member4Course: cleanText(formData.member4Course),
    member4Year: cleanText(formData.member4Year),
    member5Name: size === '5' || size === '6' ? cleanText(formData.member5Name).replace(/\s+/g, ' ') : '',
    member5Course: size === '5' || size === '6' ? cleanText(formData.member5Course) : '',
    member5Year: size === '5' || size === '6' ? cleanText(formData.member5Year) : '',
    member6Name: size === '6' ? cleanText(formData.member6Name).replace(/\s+/g, ' ') : '',
    member6Course: size === '6' ? cleanText(formData.member6Course) : '',
    member6Year: size === '6' ? cleanText(formData.member6Year) : '',
    additionalMembers: cleanText(computedAdditionalMembers),
  };
  return payload;
}
