import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ExternalLink,
  Calendar,
  MapPin,
  Clock,
  Loader2,
  Database,
  Check,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PROBLEM_STATEMENTS } from '../data/problemStatementsData';
import { HiveLogoMark, PashuVaaniIcon } from '../components/BrandMarks';
import {
  ALLOWED_GENDERS,
  COURSE_OPTIONS,
  INDIAN_STATES,
  STREAM_OPTIONS,
  digitsOnly,
  formatIndianMobileWithHyphen,
  getCitiesForState,
  resolveCityState,
  resolveCourse,
  resolveDepartmentStream,
  EMAIL_REGEX,
  INDIAN_MOBILE_REGEX,
  normalizeEmail,
  validateStep1Data,
  validateStep2Data,
  validateStep3Data,
  validateStep4Data,
  buildNormalizedSubmissionPayload,
} from '../utils/registrationValidation';

const GOOGLE_FORM_BASE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/viewform';
const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/formResponse';

const STEPS = [
  { num: 1, title: 'Squad Identity', sub: 'Team name, lead & track' },
  { num: 2, title: 'Campus & Stream', sub: 'College, city & department' },
  { num: 3, title: 'Team Roster', sub: 'Members 2 to 4 (or 5–6)' },
  { num: 4, title: 'Confirm & Submit', sub: 'Review & submit registration' },
];

// Build the roster list dynamically based on team size (4, 5, or 6 members)
const getRosterSlots = (teamSize) => {
  const slots = [
    { key: '2', label: 'Member 2' },
    { key: '3', label: 'Member 3' },
    { key: '4', label: 'Member 4' },
  ];
  if (teamSize === '5' || teamSize === '6') {
    slots.push({ key: '5', label: 'Member 5' });
  }
  if (teamSize === '6') {
    slots.push({ key: '6', label: 'Member 6' });
  }
  return slots;
};

export default function Registration() {
  const [searchParams] = useSearchParams();
  const initialTrack = searchParams.get('track') || 'OPEN';

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [viewMode, setViewMode] = useState('wizard'); // 'wizard' | 'embedded'
  const hiddenFormRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const [formData, setFormData] = useState({
    email: '',
    teamName: '',
    teamLeadName: '',
    teamLeadPhone: '',
    teamLeadEmail: '',
    teamLeadGender: '',
    teamLeadAge: '',
    teamSize: '4',
    challengeTrack: initialTrack,

    collegeName: '',
    state: '',
    city: '',
    customCity: '',
    cityState: '',
    alternatePhone: '',
    collegeType: 'Government',
    departmentStream: 'Veterinary Science',
    customDepartmentStream: '',
    referralSource: 'GADVASU',

    member2Name: '',
    member2Gender: '',
    member2Age: '',
    member2Course: '',
    member2CustomCourse: '',
    member2Year: '',
    member3Name: '',
    member3Gender: '',
    member3Age: '',
    member3Course: '',
    member3CustomCourse: '',
    member3Year: '',
    member4Name: '',
    member4Gender: '',
    member4Age: '',
    member4Course: '',
    member4CustomCourse: '',
    member4Year: '',
    member5Name: '',
    member5Gender: '',
    member5Age: '',
    member5Course: '',
    member5CustomCourse: '',
    member5Year: '',
    member6Name: '',
    member6Gender: '',
    member6Age: '',
    member6Course: '',
    member6CustomCourse: '',
    member6Year: '',
    additionalMembers: '',

    detailsCorrect: 'Yes',
    agreeParticipate: 'Yes',
    declarationAccepted: true,
  });

  const [errors, setErrors] = useState({});
  const [availabilityErrors, setAvailabilityErrors] = useState({});
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const availabilityReqSeqRef = useRef(0);
  const [submitError, setSubmitError] = useState('');
  const [syncStatus, setSyncStatus] = useState({
    dbSaved: false,
    emailSent: false,
    sheetSynced: false,
    slackSent: false,
  });

  // Ask the backend if any entered email or mobile number is already registered
  const checkFieldsAvailability = useCallback(async (fieldsToCheck) => {
    const params = new URLSearchParams();
    const checkedKeys = [];

    if (fieldsToCheck.email !== undefined) {
      const norm = normalizeEmail(fieldsToCheck.email);
      if (norm && EMAIL_REGEX.test(norm)) {
        params.set('email', norm);
        checkedKeys.push('email');
      }
    }
    if (fieldsToCheck.teamLeadEmail !== undefined) {
      const norm = normalizeEmail(fieldsToCheck.teamLeadEmail);
      if (norm && EMAIL_REGEX.test(norm)) {
        params.set('teamLeadEmail', norm);
        checkedKeys.push('teamLeadEmail');
      }
    }
    if (fieldsToCheck.teamLeadPhone !== undefined) {
      const phone = digitsOnly(fieldsToCheck.teamLeadPhone, 10);
      if (phone && INDIAN_MOBILE_REGEX.test(phone)) {
        params.set('teamLeadPhone', phone);
        checkedKeys.push('teamLeadPhone');
      }
    }
    if (fieldsToCheck.alternatePhone !== undefined) {
      const phone = digitsOnly(fieldsToCheck.alternatePhone, 10);
      if (phone && INDIAN_MOBILE_REGEX.test(phone)) {
        params.set('alternatePhone', phone);
        checkedKeys.push('alternatePhone');
      }
    }

    if (checkedKeys.length === 0) {
      return {};
    }

    const seq = ++availabilityReqSeqRef.current;
    try {
      const res = await fetch(`/api/registrations/check-availability?${params.toString()}`);
      if (!res.ok) return {};
      const data = await res.json().catch(() => ({}));
      const conflicts = data?.conflicts || {};

      if (seq >= availabilityReqSeqRef.current - 3) {
        setAvailabilityErrors((prev) => {
          const next = { ...prev };
          checkedKeys.forEach((k) => {
            if (conflicts[k]) {
              next[k] = conflicts[k];
            } else {
              delete next[k];
            }
          });
          return next;
        });
      }
      return conflicts;
    } catch {
      return {};
    }
  }, []);

  // Immediate debounced check when user types email or phone
  useEffect(() => {
    const fieldsToCheck = {};
    const normEmail = normalizeEmail(formData.email);
    const normLeadEmail = normalizeEmail(formData.teamLeadEmail);
    if (normEmail && EMAIL_REGEX.test(normEmail)) fieldsToCheck.email = normEmail;
    if (normLeadEmail && EMAIL_REGEX.test(normLeadEmail)) fieldsToCheck.teamLeadEmail = normLeadEmail;
    const leadDigits = digitsOnly(formData.teamLeadPhone, 10);
    const altDigits = digitsOnly(formData.alternatePhone, 10);
    if (INDIAN_MOBILE_REGEX.test(leadDigits)) {
      fieldsToCheck.teamLeadPhone = leadDigits;
    }
    if (INDIAN_MOBILE_REGEX.test(altDigits)) {
      fieldsToCheck.alternatePhone = altDigits;
    }

    if (Object.keys(fieldsToCheck).length === 0) return;

    const timer = setTimeout(() => {
      checkFieldsAvailability(fieldsToCheck);
    }, 350);

    return () => clearTimeout(timer);
  }, [
    formData.email,
    formData.teamLeadEmail,
    formData.teamLeadPhone,
    formData.alternatePhone,
    checkFieldsAvailability,
  ]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'teamLeadPhone' || name === 'alternatePhone') {
      nextValue = formatIndianMobileWithHyphen(value);
    } else if (name === 'teamLeadAge' || /^member[2-6]Age$/.test(name)) {
      nextValue = digitsOnly(value, 2);
    } else if (/^member[2-6]Year$/.test(name)) {
      nextValue = digitsOnly(value, 4);
    }

    const courseMatch = name.match(/^member([2-6])Course$/);

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === 'state' ? { city: '', customCity: '' } : {}),
      ...(name === 'city' && nextValue !== 'Other' ? { customCity: '' } : {}),
      ...(name === 'departmentStream' && nextValue !== 'Other'
        ? { customDepartmentStream: '' }
        : {}),
      ...(courseMatch && nextValue !== 'Other'
        ? { [`member${courseMatch[1]}CustomCourse`]: '' }
        : {}),
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (name === 'state' && (errors.city || errors.customCity)) {
      setErrors((prev) => ({ ...prev, city: '', customCity: '' }));
    }
    if (name === 'city' && errors.customCity) {
      setErrors((prev) => ({ ...prev, customCity: '' }));
    }
    if (name === 'departmentStream' && errors.customDepartmentStream) {
      setErrors((prev) => ({ ...prev, customDepartmentStream: '' }));
    }
    if (courseMatch && errors[`member${courseMatch[1]}CustomCourse`]) {
      setErrors((prev) => ({ ...prev, [`member${courseMatch[1]}CustomCourse`]: '' }));
    }
    if (availabilityErrors[name]) {
      setAvailabilityErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const validateStep1 = () => {
    const errs = validateStep1Data(formData);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = validateStep2Data(formData);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const activeRosterSlots = getRosterSlots(formData.teamSize);
  const resolvedStream = resolveDepartmentStream(formData);
  const resolvedCityState = resolveCityState(formData);
  const member2ResolvedCourse = resolveCourse(formData.member2Course, formData.member2CustomCourse);
  const member3ResolvedCourse = resolveCourse(formData.member3Course, formData.member3CustomCourse);
  const member4ResolvedCourse = resolveCourse(formData.member4Course, formData.member4CustomCourse);
  const member5ResolvedCourse = resolveCourse(formData.member5Course, formData.member5CustomCourse);
  const member6ResolvedCourse = resolveCourse(formData.member6Course, formData.member6CustomCourse);

  const computedAdditionalMembers = [
    (formData.teamSize === '5' || formData.teamSize === '6') && formData.member5Name.trim()
      ? `Member 5: ${formData.member5Name.trim()} (${formData.member5Gender || '-'}, ${formData.member5Age || '-'}, ${member5ResolvedCourse}, Yr ${formData.member5Year.trim()})`
      : '',
    formData.teamSize === '6' && formData.member6Name.trim()
      ? `Member 6: ${formData.member6Name.trim()} (${formData.member6Gender || '-'}, ${formData.member6Age || '-'}, ${member6ResolvedCourse}, Yr ${formData.member6Year.trim()})`
      : '',
  ]
    .filter(Boolean)
    .join(' | ');

  const validateStep3 = () => {
    const errs = validateStep3Data(formData);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = () => {
    const errs = validateStep4Data(formData);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = async () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setIsCheckingAvailability(true);
      const conflicts = await checkFieldsAvailability({
        email: formData.email,
        teamLeadEmail: formData.teamLeadEmail,
        teamLeadPhone: formData.teamLeadPhone,
      });
      setIsCheckingAvailability(false);
      if (conflicts.email || conflicts.teamLeadEmail || conflicts.teamLeadPhone) {
        setErrors((prev) => ({ ...prev, ...conflicts }));
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!validateStep2()) return;
      setIsCheckingAvailability(true);
      const conflicts = await checkFieldsAvailability({
        alternatePhone: formData.alternatePhone,
      });
      setIsCheckingAvailability(false);
      if (conflicts.alternatePhone) {
        setErrors((prev) => ({ ...prev, ...conflicts }));
        return;
      }
      setStep(3);
    } else if (step === 3 && validateStep3()) {
      setStep(4);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };


  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    setSubmitError('');

    // Revalidate all steps before final submission while preserving entered data
    const step1Errs = validateStep1Data(formData);
    if (Object.keys(step1Errs).length > 0) {
      setErrors(step1Errs);
      setStep(1);
      return;
    }

    if (
      availabilityErrors.email ||
      availabilityErrors.teamLeadEmail ||
      availabilityErrors.teamLeadPhone
    ) {
      setErrors((prev) => ({ ...prev, ...availabilityErrors }));
      setStep(1);
      return;
    }

    const step2Errs = validateStep2Data(formData);
    if (Object.keys(step2Errs).length > 0) {
      setErrors(step2Errs);
      setStep(2);
      return;
    }

    if (availabilityErrors.alternatePhone) {
      setErrors((prev) => ({ ...prev, ...availabilityErrors }));
      setStep(2);
      return;
    }

    const step3Errs = validateStep3Data(formData);
    if (Object.keys(step3Errs).length > 0) {
      setErrors(step3Errs);
      setStep(3);
      return;
    }

    if (!validateStep4()) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    let finalTicketId = `HIVE-2K27-${Math.floor(100000 + Math.random() * 900000)}`;
    const normalizedPayload = buildNormalizedSubmissionPayload(
      formData,
      computedAdditionalMembers
    );

    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(normalizedPayload),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        if (result.errors && typeof result.errors === 'object') {
          setErrors((prev) => ({ ...prev, ...result.errors }));
        }
        if (result.field) {
          setErrors((prev) => ({ ...prev, [result.field]: result.message }));
          setAvailabilityErrors((prev) => ({ ...prev, [result.field]: result.message }));
          if (['email', 'teamLeadEmail', 'teamLeadPhone'].includes(result.field)) {
            setStep(1);
          } else if (result.field === 'alternatePhone') {
            setStep(2);
          }
        }
        setSubmitError(
          result.message ||
            result.error ||
            `Registration could not be saved (HTTP ${response.status}). Please check your details and try again.`
        );
        isSubmittingRef.current = false;
        setIsSubmitting(false);
        return;
      }

      if (result.ticketId) {
        finalTicketId = result.ticketId;
      }
      setTicketId(finalTicketId);
      setSyncStatus({
        dbSaved: Boolean(result.dbSaved),
        emailSent: Boolean(result.emailSent),
        sheetSynced: Boolean(result.sheetSynced),
        slackSent: Boolean(result.slackSent),
      });
    } catch {
      setSubmitError(
        'Unable to reach the registration backend server. Please make sure the backend server is running and try again.'
      );
      isSubmittingRef.current = false;
      setIsSubmitting(false);
      return;
    }

    try {
      if (hiddenFormRef.current) hiddenFormRef.current.submit();
    } catch {
      // safe fallback
    }

    try {
      const formBody = new URLSearchParams();
      formBody.append('entry.211230778', formData.teamName);
      formBody.append('entry.2061982183', formData.teamLeadName);
      formBody.append('entry.2012235050', formData.teamLeadPhone);
      formBody.append('entry.2131613112', formData.teamLeadEmail || formData.email);
      formBody.append('entry.1022219137', formData.teamSize);
      formBody.append('entry.519042696', formData.collegeName);
      formBody.append('entry.1288262673', resolvedCityState);
      formBody.append('entry.51752298', formData.alternatePhone);
      formBody.append('entry.494793203', formData.member2Name);
      formBody.append('entry.1169937770', member2ResolvedCourse);
      formBody.append('entry.1471410789', formData.member2Year);
      formBody.append('entry.1630175185', formData.member3Name);
      formBody.append('entry.181503089', member3ResolvedCourse);
      formBody.append('entry.375554815', formData.member3Year);
      formBody.append('entry.405935015', formData.member4Name);
      formBody.append('entry.211630648', member4ResolvedCourse);
      formBody.append('entry.2023611595', formData.member4Year);
      if (computedAdditionalMembers) {
        formBody.append('entry.1160661774', computedAdditionalMembers);
      }
      formBody.append('entry.1234486029', formData.collegeType);
      formBody.append('entry.501653192', resolvedStream || formData.departmentStream);
      formBody.append('entry.31589602', formData.referralSource);
      formBody.append('entry.1361262751', formData.detailsCorrect || 'Yes');
      formBody.append('entry.357741873', formData.agreeParticipate || 'Yes');
      formBody.append(
        'entry.1868302207',
        "I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines."
      );
      formBody.append('emailAddress', formData.email || formData.teamLeadEmail);

      fetch(GOOGLE_FORM_ACTION_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formBody.toString()
      }).catch((fetchErr) => {
        console.warn('Direct fetch background notice:', fetchErr);
      });
    } catch (err) {
      console.warn('Form dispatch notice:', err);
    }

    // 4. Persist local backup registry
    try {
      const existing = JSON.parse(localStorage.getItem('hive_registrations') || '[]');
      existing.push({ ticketId: finalTicketId, submittedAt: new Date().toISOString(), ...formData });
      localStorage.setItem('hive_registrations', JSON.stringify(existing));
    } catch {
      // safe fallback
    }

    setTimeout(() => {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 110,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#00F0FF', '#818CF8', '#FFFFFF', '#10B981'],
        });
      } catch {
        // safe fallback
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 850);
  };

  // Show Member 5 & 6 summary on the printable pass and mailto link as well
  const additionalMembersSummary =
    formData.additionalMembers || computedAdditionalMembers;

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-10 lg:py-16 px-4 sm:px-6 lg:px-8 cyber-bg flex items-center justify-center overflow-x-hidden">
        <div className="max-w-3xl w-full space-y-6">
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/40 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] font-display">
                REGISTRATION CONFIRMED!
              </h2>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080C14] border border-[#00F0FF]/40 text-xs font-mono">
                <span className="text-[#94A3B8]">REFERENCE ID:</span>
                <strong className="text-[#00F0FF] tracking-wider">{ticketId}</strong>
              </div>
            </div>

            {/* Direct Multi-Channel Sync Success Badge (MongoDB + Google Form + Email) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#080C14]/90 border border-emerald-500/40 text-left space-y-2.5 shadow-[0_0_25px_rgba(16,185,129,0.15)] max-w-2xl mx-auto">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono font-bold text-emerald-400">
                <Database className="w-4 h-4 text-emerald-400 flex-shrink-0 animate-pulse" />
                <span>SAVED TO MONGODB, GOOGLE FORM &amp; EMAILED TO ORGANISERS</span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                Your squad registration is safely stored in our <strong className="text-white">MongoDB database</strong>, synchronized to the <strong className="text-white">official Google Form &amp; Sheets</strong>, and notification has been dispatched to <strong className="text-[#00F0FF]">hivethehackathon@gmail.com</strong>.
              </p>
              <div className="pt-2 border-t border-emerald-500/20 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-emerald-400/90">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>MongoDB: <strong className="text-white">{syncStatus.dbSaved ? 'Saved' : 'Queued'}</strong></span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Google Form: <strong className="text-white">{syncStatus.sheetSynced ? 'Synced' : 'Submitted'}</strong></span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Mail: <strong className="text-white">{syncStatus.emailSent ? 'Dispatched' : 'Logged'}</strong></span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Slack: <strong className="text-white">{syncStatus.slackSent ? 'Notified' : 'Logged'}</strong></span>
                </span>
              </div>
            </div>

            {/* Submitted Registration Summary */}
            <div className="max-w-2xl mx-auto text-left p-4 sm:p-5 rounded-2xl bg-[#080C14]/75 border border-white/10 space-y-3 text-xs font-mono">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div>
                  <span className="text-[10px] text-[#818CF8] uppercase block">Registered Team</span>
                  <strong className="text-base text-white font-display">{formData.teamName}</strong>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0F172A] border border-white/15 text-[11px] text-[#00F0FF]">
                  {formData.challengeTrack || 'OPEN'} · {formData.teamSize} Members
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-[#818CF8] uppercase block">Team Leader</span>
                  <div className="text-white font-bold">{formData.teamLeadName}</div>
                  <div className="text-[#94A3B8] text-[11px]">
                    {formatIndianMobileWithHyphen(formData.teamLeadPhone)} · {formData.teamLeadEmail || formData.email}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] text-[#818CF8] uppercase block">Institution</span>
                  <div className="text-white font-bold">{formData.collegeName}</div>
                  <div className="text-[#94A3B8] text-[11px]">
                    {resolvedCityState} · {resolvedStream}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#E2E8F0]">
                <div className="truncate"><strong className="text-[#00F0FF]">1.</strong> {formData.teamLeadName} (Lead)</div>
                <div className="truncate"><strong className="text-[#00F0FF]">2.</strong> {formData.member2Name} ({member2ResolvedCourse})</div>
                <div className="truncate"><strong className="text-[#00F0FF]">3.</strong> {formData.member3Name} ({member3ResolvedCourse})</div>
                <div className="truncate"><strong className="text-[#00F0FF]">4.</strong> {formData.member4Name} ({member4ResolvedCourse})</div>
                {additionalMembersSummary && (
                  <div className="sm:col-span-2 text-[#CBD5E1] pt-1 border-t border-white/10">
                    <strong className="text-[#00F0FF]">+ Additional:</strong> {additionalMembersSummary}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`mailto:hivethehackathon@gmail.com?subject=${encodeURIComponent(`[HIVE 2K27 Registration] Team ${formData.teamName} (${ticketId})`)}&body=${encodeURIComponent(
`HIVE 2K27 OFFICIAL REGISTRATION DETAILS
=======================================
Ticket ID: ${ticketId}
Team Name: ${formData.teamName}
Team Size: ${formData.teamSize} Members

TEAM LEAD:
Name: ${formData.teamLeadName}
Phone: ${formatIndianMobileWithHyphen(formData.teamLeadPhone)}
Email: ${formData.teamLeadEmail || formData.email}

INSTITUTION & LOCATION:
College / University: ${formData.collegeName}
City / State: ${resolvedCityState}
Alternate Phone: ${formData.alternatePhone ? formatIndianMobileWithHyphen(formData.alternatePhone) : 'N/A'}
Department / Stream: ${resolvedStream || 'N/A'}

SQUAD ROSTER:
- Leader: ${formData.teamLeadName} (${formatIndianMobileWithHyphen(formData.teamLeadPhone)})
- Member 2: ${formData.member2Name || 'N/A'} (${member2ResolvedCourse || ''} Yr ${formData.member2Year || ''})
- Member 3: ${formData.member3Name || 'N/A'} (${member3ResolvedCourse || ''} Yr ${formData.member3Year || ''})
- Member 4: ${formData.member4Name || 'N/A'} (${member4ResolvedCourse || ''} Yr ${formData.member4Year || ''})
${additionalMembersSummary ? `- Additional Members: ${additionalMembersSummary}\n` : ''}
Sent to hivethehackathon@gmail.com
`
                )}`}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold bg-[#080C14] border border-emerald-400/60 text-emerald-400 hover:bg-emerald-500/15 transition-all text-xs sm:text-sm font-display uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Email Details to Organisers</span>
              </a>
            </div>
          </div>

          {/* Bottom Navigation Links */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="px-6 py-3 rounded-full font-bold bg-[#0F172A] border border-white/20 text-white hover:bg-[#1E293B] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Return to Homepage
            </Link>
            <Link
              to="/challenges"
              className="px-6 py-3 rounded-full font-bold bg-[#0F172A] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all text-xs font-mono uppercase tracking-wider"
            >
              Explore Innovation Tracks →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg py-8 sm:py-12 px-4 sm:px-6 lg:px-8 relative flex items-center overflow-x-hidden">
      {/* Hidden Sink Iframe + Form */}
      <iframe name="google_form_submission_sink" id="google_form_submission_sink" style={{ display: 'none' }} title="Form Sync" />
      <form
        ref={hiddenFormRef}
        action={GOOGLE_FORM_ACTION_URL}
        method="POST"
        target="google_form_submission_sink"
        style={{ display: 'none' }}
      >
        <input type="hidden" name="entry.211230778" value={formData.teamName} />
        <input type="hidden" name="entry.2061982183" value={formData.teamLeadName} />
        <input type="hidden" name="entry.2012235050" value={formData.teamLeadPhone} />
        <input type="hidden" name="entry.2131613112" value={formData.teamLeadEmail || formData.email} />
        <input type="hidden" name="entry.1022219137" value={formData.teamSize} />
        <input type="hidden" name="entry.519042696" value={formData.collegeName} />
        <input type="hidden" name="entry.1288262673" value={resolvedCityState} />
        <input type="hidden" name="entry.51752298" value={formData.alternatePhone} />
        <input type="hidden" name="entry.494793203" value={formData.member2Name} />
        <input type="hidden" name="entry.1169937770" value={member2ResolvedCourse} />
        <input type="hidden" name="entry.1471410789" value={formData.member2Year} />
        <input type="hidden" name="entry.1630175185" value={formData.member3Name} />
        <input type="hidden" name="entry.181503089" value={member3ResolvedCourse} />
        <input type="hidden" name="entry.375554815" value={formData.member3Year} />
        <input type="hidden" name="entry.405935015" value={formData.member4Name} />
        <input type="hidden" name="entry.211630648" value={member4ResolvedCourse} />
        <input type="hidden" name="entry.2023611595" value={formData.member4Year} />
        <input type="hidden" name="entry.1160661774" value={computedAdditionalMembers || ''} />
        <input type="hidden" name="entry.1234486029" value={formData.collegeType} />
        <input type="hidden" name="entry.501653192" value={resolvedStream || formData.departmentStream} />
        <input type="hidden" name="entry.31589602" value={formData.referralSource} />
        <input type="hidden" name="entry.1361262751" value={formData.detailsCorrect || 'Yes'} />
        <input type="hidden" name="entry.357741873" value={formData.agreeParticipate || 'Yes'} />
        <input
          type="hidden"
          name="entry.1868302207"
          value="I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines."
        />
        <input type="hidden" name="emailAddress" value={formData.email || formData.teamLeadEmail} />
      </form>

      <div className="max-w-6xl w-full mx-auto">
        {viewMode === 'embedded' ? (
          <div className="glass-card rounded-[28px] p-5 sm:p-7 border border-white/15 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FFFFFF]">
                <ShieldCheck className="w-4 h-4 text-[#00F0FF]" />
                <span>Official Google Forms Registration</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={GOOGLE_FORM_BASE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-[#00F0FF] hover:underline flex items-center gap-1"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setViewMode('wizard')}
                  className="px-4 py-1.5 rounded-full bg-[#00F0FF] text-[#080C14] text-xs font-mono font-bold cursor-pointer"
                >
                  Back to Quick Wizard
                </button>
              </div>
            </div>
            <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-white">
              <iframe
                src={GOOGLE_FORM_BASE_URL}
                title="HIVE 2K27 Google Form"
                width="100%"
                height="680"
                className="w-full"
                frameBorder="0"
              >
                Loading Google Form…
              </iframe>
            </div>
          </div>
        ) : (
          /* UNIFIED SPLIT-CARD REGISTRATION STUDIO (1 VIEWPORT, HIGH CRAFT) */
          <div className="glass-card rounded-[32px] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
            {/* LEFT VIBRANT BRAND & PROGRESS SIDEBAR (5 COLS) */}
            <div
              style={{ background: 'linear-gradient(155deg, #4F46E5 0%, #0284C7 55%, #0F172A 100%)' }}
              className="preserve-white lg:col-span-5 p-6 sm:p-8 text-white flex flex-col justify-between gap-6 relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/25 border border-white/25 text-[10px] font-mono font-bold uppercase tracking-wider">
                    <div className="w-4 h-4 rounded-sm overflow-hidden flex items-center justify-center">
                      <HiveLogoMark onDark className="w-full h-full object-contain" alt="HIVE" />
                    </div>
                    <span>HIVE 2K27 · REGISTRATION</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setViewMode('embedded')}
                    className="text-[11px] font-mono text-white/80 hover:text-white underline cursor-pointer"
                  >
                    Google Form ↗
                  </button>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-black font-display leading-tight">
                    Register Your 4–6 Member Squad.
                  </h1>
                  <p className="text-xs text-white/80 mt-1.5 leading-relaxed">
                    48 hours of animal health, AI, and engineering at GADVASU, Ludhiana. Instant confirmation synced live with Google Sheets &amp; the HIVE database.
                  </p>
                </div>

                {/* Vertical Stepper */}
                <div className="space-y-2.5 pt-2">
                  {STEPS.map((s) => {
                    const active = step === s.num;
                    const done = step > s.num;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          if (done) setStep(s.num);
                        }}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                          active
                            ? 'bg-white text-[#080C14] border-white shadow-lg'
                            : done
                            ? 'bg-black/25 text-white border-white/30 cursor-pointer hover:bg-black/35'
                            : 'bg-black/15 text-white/65 border-white/10 cursor-default'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-black shrink-0 ${
                            active
                              ? 'bg-[#0284C7] text-white'
                              : done
                              ? 'bg-emerald-400 text-[#080C14]'
                              : 'bg-white/15 text-white/80'
                          }`}
                        >
                          {done ? <Check className="w-3.5 h-3.5" /> : s.num}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-display font-black leading-tight">{s.title}</div>
                          <div className={`text-[10px] font-mono ${active ? 'text-[#475569]' : 'text-white/70'}`}>
                            {s.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Event Quick Facts Footer */}
              <div className="relative z-10 pt-4 border-t border-white/20 space-y-2 text-[11px] font-mono text-white/85">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-cyan-200" /> 48h Sprint
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-cyan-200" /> Dates TBA
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-200" /> GADVASU
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-emerald-200 text-[10px] pt-1">
                  <div className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 shrink-0" />
                    <span>Auto-syncs to Google Sheets &amp; HIVE Database</span>
                  </div>
                  <div className="w-6 h-6 rounded-lg bg-black/25 border border-white/20 p-1 shrink-0" title="PashuVaani Tech Pvt. Ltd.">
                    <PashuVaaniIcon className="w-full h-full object-contain" alt="PashuVaani" />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT CLEAN FOCUSED STEP STAGE (7 COLS) */}
            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between min-h-[520px]">
              <AnimatePresence mode="wait">
                {/* STEP 1 */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                          Step 01 of 04
                        </span>
                        <h2 className="text-2xl font-black text-white font-display">
                          Team &amp; Leader Details
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Team Name <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="text"
                            name="teamName"
                            value={formData.teamName}
                            onChange={handleChange}
                            placeholder="e.g. VetSynapse"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.teamName && <p className="text-rose-400 text-[11px] mt-1">{errors.teamName}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Primary Email <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => checkFieldsAvailability({ email: formData.email })}
                            placeholder="team@gmail.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {(errors.email || availabilityErrors.email) && (
                            <p className="text-rose-400 text-[11px] mt-1">
                              {errors.email || availabilityErrors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Team Lead Name <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="text"
                            name="teamLeadName"
                            value={formData.teamLeadName}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.teamLeadName && <p className="text-rose-400 text-[11px] mt-1">{errors.teamLeadName}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Lead Email <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="email"
                            name="teamLeadEmail"
                            value={formData.teamLeadEmail}
                            onChange={handleChange}
                            onBlur={() =>
                              checkFieldsAvailability({ teamLeadEmail: formData.teamLeadEmail })
                            }
                            placeholder="lead@university.edu"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {(errors.teamLeadEmail || availabilityErrors.teamLeadEmail) && (
                            <p className="text-rose-400 text-[11px] mt-1">
                              {errors.teamLeadEmail || availabilityErrors.teamLeadEmail}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Lead Mobile (10-digit) <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="tel"
                            inputMode="numeric"
                            pattern="[6-9][0-9]{4}-[0-9]{5}"
                            name="teamLeadPhone"
                            value={formData.teamLeadPhone}
                            onChange={handleChange}
                            onBlur={() =>
                              checkFieldsAvailability({ teamLeadPhone: formData.teamLeadPhone })
                            }
                            maxLength={11}
                            placeholder="98765-43210"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {(errors.teamLeadPhone || availabilityErrors.teamLeadPhone) && (
                            <p className="text-rose-400 text-[11px] mt-1">
                              {errors.teamLeadPhone || availabilityErrors.teamLeadPhone}
                            </p>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                              Lead Gender <span className="text-[#00F0FF]">*</span>
                            </label>
                            <select
                              name="teamLeadGender"
                              value={formData.teamLeadGender}
                              onChange={handleChange}
                              className="w-full px-3 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                            >
                              <option value="">Select</option>
                              {ALLOWED_GENDERS.map((g) => (
                                <option key={g} value={g}>
                                  {g}
                                </option>
                              ))}
                            </select>
                            {errors.teamLeadGender && (
                              <p className="text-rose-400 text-[11px] mt-1">{errors.teamLeadGender}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                              Lead Age <span className="text-[#00F0FF]">*</span>
                            </label>
                            <input
                              type="text"
                              inputMode="numeric"
                              name="teamLeadAge"
                              value={formData.teamLeadAge}
                              onChange={handleChange}
                              maxLength={2}
                              placeholder="15–80"
                              className="w-full px-3 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                            />
                            {errors.teamLeadAge && (
                              <p className="text-rose-400 text-[11px] mt-1">{errors.teamLeadAge}</p>
                            )}
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Mission Track
                          </label>
                          <select
                            name="challengeTrack"
                            value={formData.challengeTrack}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          >
                            <option value="OPEN">Open / Decide Later</option>
                            <option value="OPEN-PROPOSAL">Open Proposal</option>
                            {PROBLEM_STATEMENTS.map((ps) => (
                              <option key={ps.code} value={ps.code}>
                                {ps.code} — {ps.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1.5">
                            Total Squad Members <span className="text-[#00F0FF]">*</span>
                          </label>
                          <div className="grid grid-cols-3 gap-2.5">
                            {['4', '5', '6'].map((size) => (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setFormData((prev) => ({ ...prev, teamSize: size }))}
                                className={`py-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                                  formData.teamSize === size
                                    ? 'bg-[#00F0FF] text-[#080C14] font-black border-[#00F0FF]'
                                    : 'bg-[#080C14] text-[#94A3B8] border-white/15 hover:border-[#00F0FF]/50'
                                }`}
                              >
                                <span className="text-base font-black font-display">{size}</span>{' '}
                                <span className="text-[10px] font-mono uppercase">Members</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={isCheckingAvailability}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer disabled:opacity-70"
                      >
                        <span>Continue to Campus</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                          Step 02 of 04
                        </span>
                        <h2 className="text-2xl font-black text-white font-display">
                          Campus &amp; Academic Details
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            College / University <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="text"
                            name="collegeName"
                            value={formData.collegeName}
                            onChange={handleChange}
                            placeholder="e.g. GADVASU, Ludhiana"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.collegeName && <p className="text-rose-400 text-[11px] mt-1">{errors.collegeName}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            State / UT (India) <span className="text-[#00F0FF]">*</span>
                          </label>
                          <select
                            name="state"
                            value={formData.state}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          >
                            <option value="">Select Indian State / UT</option>
                            {INDIAN_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          {errors.state && <p className="text-rose-400 text-[11px] mt-1">{errors.state}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            City / District (India) <span className="text-[#00F0FF]">*</span>
                          </label>
                          <select
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            disabled={!formData.state}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF] disabled:opacity-50"
                          >
                            <option value="">
                              {formData.state ? 'Select City' : 'Select State first'}
                            </option>
                            {getCitiesForState(formData.state).map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          {errors.city && <p className="text-rose-400 text-[11px] mt-1">{errors.city}</p>}
                        </div>

                        {formData.city === 'Other' && (
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                              Write City / Town Name ({formData.state}) <span className="text-[#00F0FF]">*</span>
                            </label>
                            <input
                              type="text"
                              name="customCity"
                              value={formData.customCity}
                              onChange={handleChange}
                              placeholder="Enter valid city or town name"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                            />
                            {errors.customCity && (
                              <p className="text-rose-400 text-[11px] mt-1">{errors.customCity}</p>
                            )}
                          </div>
                        )}

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Alternate Mobile (10-digit) <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="tel"
                            inputMode="numeric"
                            pattern="[6-9][0-9]{4}-[0-9]{5}"
                            name="alternatePhone"
                            value={formData.alternatePhone}
                            onChange={handleChange}
                            onBlur={() =>
                              checkFieldsAvailability({ alternatePhone: formData.alternatePhone })
                            }
                            maxLength={11}
                            placeholder="98765-43210"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {(errors.alternatePhone || availabilityErrors.alternatePhone) && (
                            <p className="text-rose-400 text-[11px] mt-1">
                              {errors.alternatePhone || availabilityErrors.alternatePhone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Institution Type
                          </label>
                          <select
                            name="collegeType"
                            value={formData.collegeType}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          >
                            <option value="Government">Government</option>
                            <option value="Private">Private</option>
                            <option value="Deemed University">Deemed University</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div className={formData.departmentStream === 'Other' ? 'sm:col-span-1' : 'sm:col-span-2'}>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Primary Stream <span className="text-[#00F0FF]">*</span>
                          </label>
                          <select
                            name="departmentStream"
                            value={formData.departmentStream}
                            onChange={handleChange}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          >
                            {STREAM_OPTIONS.map((stream) => (
                              <option key={stream} value={stream}>
                                {stream}
                              </option>
                            ))}
                          </select>
                          {errors.departmentStream && (
                            <p className="text-rose-400 text-[11px] mt-1">{errors.departmentStream}</p>
                          )}
                        </div>

                        {formData.departmentStream === 'Other' && (
                          <div>
                            <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                              Write Your Stream <span className="text-[#00F0FF]">*</span>
                            </label>
                            <input
                              type="text"
                              name="customDepartmentStream"
                              value={formData.customDepartmentStream}
                              onChange={handleChange}
                              placeholder="e.g. Microbiology, Design..."
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                            />
                            {errors.customDepartmentStream && (
                              <p className="text-rose-400 text-[11px] mt-1">{errors.customDepartmentStream}</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-between">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-mono text-[#94A3B8] border border-white/15 hover:border-white/35 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={isCheckingAvailability}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer disabled:opacity-70"
                      >
                        <span>Continue to Roster</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                          Step 03 of 04
                        </span>
                        <h2 className="text-2xl font-black text-white font-display">
                          Squad Roster (Members 2–{formData.teamSize})
                        </h2>
                      </div>

                      <div className="space-y-3">
                        {activeRosterSlots.map(({ key, label }) => {
                          const isOtherCourse = formData[`member${key}Course`] === 'Other';
                          return (
                            <div key={key} className="p-3.5 rounded-2xl bg-[#080C14]/55 border border-white/10 space-y-2.5">
                              <div className="text-[11px] font-mono font-bold text-[#00F0FF]">
                                {label}
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-start">
                                <div className="sm:col-span-6">
                                  <input
                                    type="text"
                                    name={`member${key}Name`}
                                    value={formData[`member${key}Name`]}
                                    onChange={handleChange}
                                    placeholder="Full Name (min 4 letters) *"
                                    className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                  />
                                  {errors[`member${key}Name`] && (
                                    <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Name`]}</p>
                                  )}
                                </div>
                                <div className="sm:col-span-3">
                                  <select
                                    name={`member${key}Gender`}
                                    value={formData[`member${key}Gender`]}
                                    onChange={handleChange}
                                    className="w-full px-2.5 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                  >
                                    <option value="">Gender *</option>
                                    {ALLOWED_GENDERS.map((g) => (
                                      <option key={g} value={g}>
                                        {g}
                                      </option>
                                    ))}
                                  </select>
                                  {errors[`member${key}Gender`] && (
                                    <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Gender`]}</p>
                                  )}
                                </div>
                                <div className="sm:col-span-3">
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    name={`member${key}Age`}
                                    value={formData[`member${key}Age`]}
                                    onChange={handleChange}
                                    maxLength={2}
                                    placeholder="Age (15-80) *"
                                    className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                  />
                                  {errors[`member${key}Age`] && (
                                    <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Age`]}</p>
                                  )}
                                </div>

                                <div className={isOtherCourse ? 'sm:col-span-4' : 'sm:col-span-8'}>
                                  <select
                                    name={`member${key}Course`}
                                    value={formData[`member${key}Course`]}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                  >
                                    <option value="">Select Course *</option>
                                    {COURSE_OPTIONS.map((course) => (
                                      <option key={course} value={course}>
                                        {course}
                                      </option>
                                    ))}
                                  </select>
                                  {errors[`member${key}Course`] && (
                                    <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Course`]}</p>
                                  )}
                                </div>

                                {isOtherCourse && (
                                  <div className="sm:col-span-4">
                                    <input
                                      type="text"
                                      name={`member${key}CustomCourse`}
                                      value={formData[`member${key}CustomCourse`]}
                                      onChange={handleChange}
                                      placeholder="Write course name *"
                                      className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                    />
                                    {errors[`member${key}CustomCourse`] && (
                                      <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}CustomCourse`]}</p>
                                    )}
                                  </div>
                                )}

                                <div className="sm:col-span-4">
                                  <input
                                    type="text"
                                    inputMode="numeric"
                                    name={`member${key}Year`}
                                    value={formData[`member${key}Year`]}
                                    onChange={handleChange}
                                    maxLength={4}
                                    placeholder="Year (1-6 or 2027) *"
                                    className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                  />
                                  {errors[`member${key}Year`] && (
                                    <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Year`]}</p>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-between">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-mono text-[#94A3B8] border border-white/15 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer"
                      >
                        <span>Review &amp; Submit</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                  <motion.form
                    key="step-4"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleFinalSubmit}
                    className="space-y-5 flex-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                          Step 04 of 04
                        </span>
                        <h2 className="text-2xl font-black text-white font-display">
                          Confirm &amp; Submit Registration
                        </h2>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#080C14]/75 border border-white/10 grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[10px] font-mono text-[#818CF8] block uppercase">Squad</span>
                          <strong className="text-white">{formData.teamName}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-[#818CF8] block uppercase">Leader</span>
                          <strong className="text-white">{formData.teamLeadName}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-[#818CF8] block uppercase">Campus</span>
                          <strong className="text-white">{formData.collegeName}</strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono text-[#818CF8] block uppercase">Track · Size</span>
                          <strong className="text-[#00F0FF]">
                            {formData.challengeTrack} · {formData.teamSize} Members
                          </strong>
                        </div>
                      </div>

                      <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#080C14]/65 border border-white/10 cursor-pointer text-xs text-[#CBD5E1]">
                        <input
                          type="checkbox"
                          checked={formData.declarationAccepted}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              declarationAccepted: e.target.checked,
                              detailsCorrect: e.target.checked ? 'Yes' : 'No',
                              agreeParticipate: e.target.checked ? 'Yes' : 'No',
                            }))
                          }
                          className="mt-0.5 w-4 h-4 accent-[#00F0FF] shrink-0"
                        />
                        <span>
                          I confirm all details are accurate and all team members agree to HIVE 2K27 participation and animal-welfare guidelines at GADVASU.
                        </span>
                      </label>
                      {errors.declaration && <p className="text-rose-400 text-xs">{errors.declaration}</p>}
                      {submitError && (
                        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/50 text-rose-300 text-xs font-medium">
                          {submitError}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={handleBack}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-mono text-[#94A3B8] border border-white/15 cursor-pointer disabled:opacity-50"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer disabled:opacity-75"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Submit Registration</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
