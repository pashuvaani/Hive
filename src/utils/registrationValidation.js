import { PROBLEM_STATEMENTS } from '../data/problemStatementsData.js';

export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const ALLOWED_TEAM_SIZES = ['4', '5', '6'];
export const ALLOWED_COLLEGE_TYPES = ['Government', 'Private', 'Deemed University', 'Other'];
export const ALLOWED_DEPARTMENT_STREAMS = [
  'Veterinary Science',
  'Engineering',
  'Computer Science / IT',
  'Biotechnology',
  'Life Sciences',
];
export const ALLOWED_CHALLENGE_TRACKS = [
  'OPEN',
  'OPEN-PROPOSAL',
  ...PROBLEM_STATEMENTS.map((ps) => ps.code),
];

export const PHONE_ERROR_MESSAGE =
  'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.';

export function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function normalizeNameKey(value) {
  return normalizeText(value).toLowerCase().replace(/\s+/g, ' ');
}

export function validatePersonName(rawValue, { isLeader = false } = {}) {
  const trimmed = normalizeText(rawValue);
  if (!trimmed) {
    return isLeader ? 'Please enter your full name.' : 'Please enter member name.';
  }
  if (trimmed.length < 2) {
    return 'Name must contain at least 2 characters.';
  }
  if (trimmed.length > 50) {
    return 'Name must not exceed 50 characters.';
  }
  if (/\s{2,}/.test(trimmed)) {
    return 'Name must not contain excessive consecutive spaces.';
  }
  if (!/^[A-Za-z\s.'-]+$/.test(trimmed)) {
    return 'Name may only contain letters, spaces, periods, apostrophes, or hyphens.';
  }
  if (/([.'-])\1/.test(trimmed)) {
    return 'Please enter a valid name without repeated punctuation.';
  }
  if ((trimmed.match(/[A-Za-z]/g) || []).length < 2) {
    return 'Name must contain at least 2 alphabetic characters.';
  }
  if (!/^[A-Za-z]/.test(trimmed)) {
    return 'Name must start with an alphabetic character.';
  }
  return '';
}

export function validateEmailAddress(rawValue) {
  const normalized = normalizeText(rawValue).toLowerCase();
  if (!normalized || normalized.length > 254 || /\s/.test(normalized)) {
    return 'Please enter a valid email address.';
  }
  if (normalized.includes('..')) {
    return 'Please enter a valid email address.';
  }
  if (!EMAIL_REGEX.test(normalized) || !/\.[a-z]{2,}$/i.test(normalized)) {
    return 'Please enter a valid email address.';
  }
  return '';
}

export function validateIndianPhone(rawValue) {
  const trimmed = normalizeText(rawValue);
  if (!INDIAN_MOBILE_REGEX.test(trimmed)) {
    return PHONE_ERROR_MESSAGE;
  }
  return '';
}

export function validateTeamName(rawValue) {
  const trimmed = normalizeText(rawValue);
  if (!trimmed) {
    return 'Please enter a team name.';
  }
  if (trimmed.length < 2) {
    return 'Team name must contain at least 2 characters.';
  }
  if (trimmed.length > 60) {
    return 'Team name must not exceed 60 characters.';
  }
  if (/\s{2,}/.test(trimmed)) {
    return 'Team name must not contain excessive consecutive spaces.';
  }
  if (!/^[A-Za-z0-9\s._&+-]+$/.test(trimmed)) {
    return 'Team name contains unsupported special characters.';
  }
  if ((trimmed.match(/[A-Za-z0-9]/g) || []).length < 2) {
    return 'Team name must contain at least 2 letters or numbers.';
  }
  return '';
}

export function validatePlaceOrInstitution(rawValue, label, maxLen = 150) {
  const trimmed = normalizeText(rawValue);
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
  if ((trimmed.match(/[A-Za-z]/g) || []).length < 2) {
    return `${label} must contain valid text.`;
  }
  return '';
}

export function validateCourse(rawValue) {
  const trimmed = normalizeText(rawValue);
  if (!trimmed) {
    return 'Please enter member course.';
  }
  if (trimmed.length < 2 || trimmed.length > 60) {
    return 'Course must be between 2 and 60 characters.';
  }
  if (/\s{2,}/.test(trimmed)) {
    return 'Course must not contain excessive consecutive spaces.';
  }
  if (!/[A-Za-z]/.test(trimmed)) {
    return 'Please enter a valid course name.';
  }
  return '';
}

export function validateYear(rawValue) {
  const trimmed = normalizeText(rawValue);
  if (!trimmed) {
    return 'Please enter member year.';
  }
  if (trimmed.length > 30 || /\s{2,}/.test(trimmed) || /^-/.test(trimmed)) {
    return 'Please enter a valid year including an integer.';
  }
  if (!/^[A-Za-z0-9\s.-]+$/.test(trimmed) || !/\d/.test(trimmed)) {
    return 'Year must include an integer (e.g. 1, 2nd Year, or 2026).';
  }
  return '';
}

export function parseAdditionalMembers(rawValue) {
  const trimmed = normalizeText(rawValue);
  if (!trimmed) return [];
  return trimmed
    .split(/\r?\n|;/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const parts = entry.split(',').map((p) => p.trim()).filter(Boolean);
      return {
        raw: entry,
        name: parts[0] || entry,
        course: parts[1] || '',
        year: parts[2] || '',
      };
    });
}

export function getRosterMembers(formData) {
  const legacyMembers = parseAdditionalMembers(formData.additionalMembers);
  return ['2', '3', '4', '5', '6']
    .filter((number) => Number(number) <= Number(formData.teamSize))
    .map((number) => {
      const legacy = Number(number) >= 5 ? legacyMembers[Number(number) - 5] : null;
      return {
        number,
        name: normalizeText(formData[`member${number}Name`]) || legacy?.name || '',
        course: normalizeText(formData[`member${number}Course`]) || legacy?.course || '',
        year: normalizeText(formData[`member${number}Year`]) || legacy?.year || '',
      };
    });
}

export function formatAdditionalMembers(formData) {
  return getRosterMembers(formData)
    .filter((member) => Number(member.number) >= 5)
    .map((member) => [member.name, member.course, member.year].join(', '))
    .join('\n');
}

export function validateStep1Fields(formData) {
  const errs = {};

  const teamNameErr = validateTeamName(formData.teamName);
  if (teamNameErr) errs.teamName = teamNameErr;

  const emailErr = validateEmailAddress(formData.email);
  if (emailErr) errs.email = emailErr;

  const leadNameErr = validatePersonName(formData.teamLeadName, { isLeader: true });
  if (leadNameErr) errs.teamLeadName = leadNameErr;

  const leadEmailErr = validateEmailAddress(formData.teamLeadEmail);
  if (leadEmailErr) errs.teamLeadEmail = leadEmailErr;

  const leadPhoneErr = validateIndianPhone(formData.teamLeadPhone);
  if (leadPhoneErr) errs.teamLeadPhone = leadPhoneErr;

  if (!ALLOWED_TEAM_SIZES.includes(String(formData.teamSize))) {
    errs.teamSize = 'Please select a valid team size.';
  }

  if (!ALLOWED_CHALLENGE_TRACKS.includes(formData.challengeTrack)) {
    errs.challengeTrack = 'Please select a valid challenge track.';
  }

  return errs;
}

export function validateStep2Fields(formData) {
  const errs = {};

  const collegeErr = validatePlaceOrInstitution(formData.collegeName, 'college name', 150);
  if (collegeErr) errs.collegeName = collegeErr;

  const cityErr = validatePlaceOrInstitution(formData.cityState, 'city and state', 100);
  if (cityErr) errs.cityState = cityErr;

  const altPhoneErr = validateIndianPhone(formData.alternatePhone);
  if (altPhoneErr) errs.alternatePhone = altPhoneErr;

  if (!ALLOWED_COLLEGE_TYPES.includes(formData.collegeType)) {
    errs.collegeType = 'Please select a valid institution type.';
  }

  if (!ALLOWED_DEPARTMENT_STREAMS.includes(formData.departmentStream)) {
    errs.departmentStream = 'Please select a valid department stream.';
  }

  return errs;
}

export function validateStep3Fields(formData) {
  const errs = {};

  const expectedExtra = Math.max(0, Math.min(2, Number(formData.teamSize) - 4));
  const parsedExtras = parseAdditionalMembers(formData.additionalMembers);
  if (
    normalizeText(formData.additionalMembers) &&
    parsedExtras.length !== expectedExtra
  ) {
    errs.additionalMembers = expectedExtra === 1
      ? 'Please enter Member 5 details (Name, Course, Year).'
      : expectedExtra === 2
        ? 'Please enter Member 5 and Member 6 on separate lines (Name, Course, Year).'
        : 'Additional members are not allowed for a team of 4.';
  }

  const activeNumbers = ['2', '3', '4', '5', '6']
    .filter((number) => Number(number) <= Number(formData.teamSize));
  const memberNames = new Map();
  for (const number of activeNumbers) {
    const legacy = Number(number) >= 5 ? parsedExtras[Number(number) - 5] : null;
    const name = normalizeText(formData[`member${number}Name`]) || legacy?.name || '';
    const course = normalizeText(formData[`member${number}Course`]) || legacy?.course || '';
    const year = normalizeText(formData[`member${number}Year`]) || legacy?.year || '';
    const nameErr = validatePersonName(name, { isLeader: false });
    const courseErr = validateCourse(course);
    const yearErr = validateYear(year);
    if (nameErr) errs[`member${number}Name`] = nameErr;
    if (courseErr) errs[`member${number}Course`] = courseErr;
    if (yearErr) errs[`member${number}Year`] = yearErr;
    if (!nameErr) memberNames.set(number, normalizeNameKey(name));
  }

  // Intra-team duplicate check (leader vs members, member vs member)
  const seen = new Map();
  const leadKey = normalizeNameKey(formData.teamLeadName);
  if (leadKey) seen.set(leadKey, 'Team Leader');
  for (const number of activeNumbers) {
    const nameKey = memberNames.get(number);
    if (!nameKey) continue;
    if (seen.has(nameKey)) {
      errs[`member${number}Name`] = seen.get(nameKey) === 'Team Leader'
        ? 'Team leader cannot be entered again as a team member.'
        : 'Duplicate team member detected. Each member must be unique.';
    } else {
      seen.set(nameKey, `Member ${number}`);
    }
  }

  return errs;
}

export function validateStep4Fields(formData) {
  const errs = {};
  if (!formData.declarationAccepted) {
    errs.declaration = 'Please accept the participation declaration.';
  }
  return errs;
}

export function getStepForField(field) {
  if (
    [
      'teamName',
      'email',
      'teamLeadName',
      'teamLeadEmail',
      'teamLeadPhone',
      'teamSize',
      'challengeTrack',
    ].includes(field)
  ) {
    return 1;
  }
  if (
    [
      'collegeName',
      'cityState',
      'alternatePhone',
      'collegeType',
      'departmentStream',
    ].includes(field)
  ) {
    return 2;
  }
  if (
    field?.startsWith('member') ||
    field === 'additionalMembers'
  ) {
    return 3;
  }
  return 4;
}
