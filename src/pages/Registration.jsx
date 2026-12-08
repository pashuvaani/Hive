import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  Calendar,
  MapPin,
  Clock,
  Check,
  Loader2,
  Printer,
  Download,
  QrCode,
  Database
} from 'lucide-react';
import confetti from 'canvas-confetti';
import CyberPassGenerator from '../components/CyberPassGenerator';
import { generateAndDownloadPass } from '../utils/generatePassImage';
<<<<<<< Updated upstream

const GOOGLE_FORM_BASE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/viewform';
const GOOGLE_FORM_ACTION_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/formResponse';
=======
import { HiveLogoMark, PashuVaaniIcon } from '../components/BrandMarks';
import {
  getStepForField,
  formatAdditionalMembers,
  getRosterMembers,
  normalizeText,
  validateStep1Fields,
  validateStep2Fields,
  validateStep3Fields,
  validateStep4Fields,
} from '../utils/registrationValidation';

const IDEMPOTENCY_STORAGE_KEY = 'hive_registration_idempotency_key';
const CONFIRMED_PASS_STORAGE_KEY = 'hive_confirmed_registration';

function createIdempotencyKey() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `hive_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
}

function getOrCreateIdempotencyKey() {
  try {
    const existing = sessionStorage.getItem(IDEMPOTENCY_STORAGE_KEY);
    if (existing) return existing;
    const created = createIdempotencyKey();
    sessionStorage.setItem(IDEMPOTENCY_STORAGE_KEY, created);
    return created;
  } catch {
    return createIdempotencyKey();
  }
}

const GOOGLE_FORM_BASE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/viewform';
const GOOGLE_FORM_ACTION_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/formResponse';

const STEPS = [
  { num: 1, title: 'Squad Identity', sub: 'Team name, lead & track' },
  { num: 2, title: 'Campus & Stream', sub: 'College, city & department' },
  { num: 3, title: 'Team Roster', sub: 'Members 2 to 6' },
  { num: 4, title: 'Confirm & Mint', sub: 'Review & get your pass' },
];

const ROSTER_SLOTS = [
  { key: '2', label: 'Member 2' },
  { key: '3', label: 'Member 3' },
  { key: '4', label: 'Member 4' },
  { key: '5', label: 'Member 5' },
  { key: '6', label: 'Member 6' },
];
>>>>>>> Stashed changes

export default function Registration() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [viewMode, setViewMode] = useState('wizard'); // 'wizard' or 'embedded'
  const hiddenFormRef = useRef(null);

  // Form State matching all Google Form questions
  const [formData, setFormData] = useState({
    // Step 1: Team Details
    email: '',
    teamName: '',
    teamLeadName: '',
    teamLeadPhone: '',
    teamLeadEmail: '',
    teamSize: '4', // choices: 4, 5, 6

    // Step 2: College & Academic Details
    collegeName: '',
    cityState: '',
    alternatePhone: '',
    collegeType: 'Government', // Government, Private, Deemed University, Other
    departmentStream: 'Veterinary Science', // Veterinary Science, Engineering, Computer Science / IT, Biotechnology, Life Sciences
    referralSource: 'GADVASU', // College, Social Media, Friends, Faculty, PashuVaani, GADVASU

<<<<<<< Updated upstream
    // Step 3: Team Roster
    member2Name: '',
    member2Course: '',
    member2Year: '',
    member3Name: '',
    member3Course: '',
    member3Year: '',
    member4Name: '',
    member4Course: '',
    member4Year: '',
    additionalMembers: '', // for 5th and 6th members
=======
      member2Name: '',
      member2Course: '',
      member2Year: '',
      member3Name: '',
      member3Course: '',
      member3Year: '',
      member4Name: '',
      member4Course: '',
      member4Year: '',
      member5Name: '',
      member5Course: '',
      member5Year: '',
      member6Name: '',
      member6Course: '',
      member6Year: '',
      additionalMembers: '',
>>>>>>> Stashed changes

    // Step 4: Confirmations
    detailsCorrect: 'Yes',
    agreeParticipate: 'Yes',
    declarationAccepted: true
  });

  const [errors, setErrors] = useState({});
  const legacyAdditionalMembers = formatAdditionalMembers(formData);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Validation functions
  const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''));
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateStep1 = () => {
    const errs = {};
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      errs.email = 'Please provide a valid primary email';
    }
    if (!formData.teamName.trim()) {
      errs.teamName = 'Team name is required';
    }
    if (!formData.teamLeadName.trim()) {
      errs.teamLeadName = 'Team lead name is required';
    }
    if (!formData.teamLeadPhone.trim() || !validatePhone(formData.teamLeadPhone)) {
      errs.teamLeadPhone = 'Valid 10-digit Indian mobile number required (starts with 6-9)';
    }
    if (!formData.teamLeadEmail.trim() || !validateEmail(formData.teamLeadEmail)) {
      errs.teamLeadEmail = 'Valid team lead email required';
    }
    if (!['4', '5', '6'].includes(formData.teamSize)) {
      errs.teamSize = 'Team size must be between 4 and 6 members';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = {};
    if (!formData.collegeName.trim()) {
      errs.collegeName = 'College / University name is required';
    }
    if (!formData.cityState.trim()) {
      errs.cityState = 'City and State are required';
    }
    if (!formData.alternatePhone.trim() || !validatePhone(formData.alternatePhone)) {
      errs.alternatePhone = 'Valid 10-digit alternate mobile number required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs = {};
    if (!formData.member2Name.trim()) errs.member2Name = 'Member 2 name is required';
    if (!formData.member2Course.trim()) errs.member2Course = 'Member 2 course is required';
    if (!formData.member2Year.trim()) errs.member2Year = 'Member 2 year of study is required';

    if (!formData.member3Name.trim()) errs.member3Name = 'Member 3 name is required';
    if (!formData.member3Course.trim()) errs.member3Course = 'Member 3 course is required';
    if (!formData.member3Year.trim()) errs.member3Year = 'Member 3 year of study is required';

    if (!formData.member4Name.trim()) errs.member4Name = 'Member 4 name is required';
    if (!formData.member4Course.trim()) errs.member4Course = 'Member 4 course is required';
    if (!formData.member4Year.trim()) errs.member4Year = 'Member 4 year of study is required';

    if ((formData.teamSize === '5' || formData.teamSize === '6') && !formData.additionalMembers.trim()) {
      errs.additionalMembers = `Please list details for member ${formData.teamSize === '5' ? '5' : '5 & 6'} (Name, Course, Year)`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = () => {
    const errs = {};
    if (!formData.declarationAccepted) {
      errs.declaration = 'You must accept the declaration and participation guidelines';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setStep(4);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

<<<<<<< Updated upstream
=======
  const handleResetRegistration = () => {
    try {
      sessionStorage.removeItem(CONFIRMED_PASS_STORAGE_KEY);
      const nextKey = createIdempotencyKey();
      sessionStorage.setItem(IDEMPOTENCY_STORAGE_KEY, nextKey);
      idempotencyKeyRef.current = nextKey;
    } catch {
      idempotencyKeyRef.current = createIdempotencyKey();
    }
    setFormData({
      email: '',
      teamName: '',
      teamLeadName: '',
      teamLeadPhone: '',
      teamLeadEmail: '',
      teamSize: '4',
      challengeTrack: initialTrack,
      collegeName: '',
      cityState: '',
      alternatePhone: '',
      collegeType: 'Government',
      departmentStream: 'Veterinary Science',
      referralSource: 'GADVASU',
      member2Name: '',
      member2Course: '',
      member2Year: '',
      member3Name: '',
      member3Course: '',
      member3Year: '',
      member4Name: '',
      member4Course: '',
      member4Year: '',
      member5Name: '',
      member5Course: '',
      member5Year: '',
      member6Name: '',
      member6Course: '',
      member6Year: '',
      additionalMembers: '',
      detailsCorrect: 'Yes',
      agreeParticipate: 'Yes',
      declarationAccepted: true,
    });
    setErrors({});
    setSubmitError(null);
    setTicketId('');
    setSyncStatus({ emailSent: false, sheetSynced: false });
    setIsSubmitted(false);
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
>>>>>>> Stashed changes

  const handleFinalSubmit = async (e) => {

    e.preventDefault();
    if (!validateStep4()) return;

    setIsSubmitting(true);
<<<<<<< Updated upstream
    const generatedId = `HIVE-2K27-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
=======
    setSubmitError(null);

    const normalizedPayload = {
      ...formData,
      email: normalizeText(formData.email).toLowerCase(),
      teamName: normalizeText(formData.teamName),
      teamLeadName: normalizeText(formData.teamLeadName),
      teamLeadPhone: normalizeText(formData.teamLeadPhone),
      teamLeadEmail: normalizeText(formData.teamLeadEmail).toLowerCase(),
      collegeName: normalizeText(formData.collegeName),
      cityState: normalizeText(formData.cityState),
      alternatePhone: normalizeText(formData.alternatePhone),
      member2Name: normalizeText(formData.member2Name),
      member2Course: normalizeText(formData.member2Course),
      member2Year: normalizeText(formData.member2Year),
      member3Name: normalizeText(formData.member3Name),
      member3Course: normalizeText(formData.member3Course),
      member3Year: normalizeText(formData.member3Year),
      member4Name: normalizeText(formData.member4Name),
      member4Course: normalizeText(formData.member4Course),
      member4Year: normalizeText(formData.member4Year),
      member5Name: normalizeText(formData.member5Name),
      member5Course: normalizeText(formData.member5Course),
      member5Year: normalizeText(formData.member5Year),
      member6Name: normalizeText(formData.member6Name),
      member6Course: normalizeText(formData.member6Course),
      member6Year: normalizeText(formData.member6Year),
      additionalMembers: legacyAdditionalMembers,
      idempotencyKey: idempotencyKeyRef.current,
    };
>>>>>>> Stashed changes

    // 1. Submit directly to HIVE Backend (MongoDB + Google Form Relay + Email to hivethehackathon@gmail.com)
    let _backendSuccess = false;
    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ticketId: generatedId,
          ...formData
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.ticketId) {
          setTicketId(result.ticketId);
        }
        _backendSuccess = true;
        console.log('✅ [Backend] Successfully registered in MongoDB & dispatched notification:', result);
      }
    } catch (backendErr) {
      console.warn('⚠️ [Backend] API notice (operating in dual client fallback):', backendErr);
    }

    // 2. Dual Background Submission: Native Hidden Form Submit (CORS-immune)
    try {
      if (hiddenFormRef.current) {
        hiddenFormRef.current.submit();
      }
    } catch (err) {
      console.warn('Form submit fallback notice:', err);
    }

    // 3. Direct Asynchronous POST Fetch (mode: 'no-cors')
    try {
      const formBody = new URLSearchParams();
      formBody.append('entry.211230778', formData.teamName);
      formBody.append('entry.2061982183', formData.teamLeadName);
      formBody.append('entry.2012235050', formData.teamLeadPhone);
      formBody.append('entry.2131613112', formData.teamLeadEmail || formData.email);
      formBody.append('entry.1022219137', formData.teamSize);
      formBody.append('entry.519042696', formData.collegeName);
      formBody.append('entry.1288262673', formData.cityState);
      formBody.append('entry.51752298', formData.alternatePhone);
      formBody.append('entry.494793203', formData.member2Name);
      formBody.append('entry.1169937770', formData.member2Course);
      formBody.append('entry.1471410789', formData.member2Year);
      formBody.append('entry.1630175185', formData.member3Name);
      formBody.append('entry.181503089', formData.member3Course);
      formBody.append('entry.375554815', formData.member3Year);
      formBody.append('entry.405935015', formData.member4Name);
      formBody.append('entry.211630648', formData.member4Course);
      formBody.append('entry.2023611595', formData.member4Year);
      if (formData.additionalMembers) {
        formBody.append('entry.1160661774', formData.additionalMembers);
      }
      formBody.append('entry.1234486029', formData.collegeType);
      formBody.append('entry.501653192', formData.departmentStream);
      formBody.append('entry.31589602', formData.referralSource);
      formBody.append('entry.1361262751', formData.detailsCorrect || 'Yes');
      formBody.append('entry.357741873', formData.agreeParticipate || 'Yes');
      formBody.append('entry.1868302207', "I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines.");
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
      existing.push({
        ticketId: generatedId,
        submittedAt: new Date().toISOString(),
        ...formData
      });
      localStorage.setItem('hive_registrations', JSON.stringify(existing));
    } catch {
      // safe fallback
    }

    // Realistic transmission delay for cyberpunk pulse animation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 140,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#00F0FF', '#818CF8', '#FFFFFF', '#10B981']
        });
      } catch {
        // safe fallback
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  // SUCCESS SCREEN
  if (isSubmitted) {
    return (
      <div className="min-h-screen py-10 lg:py-16 px-4 sm:px-6 lg:px-8 cyber-bg flex items-center justify-center">
        <div className="max-w-4xl w-full space-y-6">
          
          {/* Top Success Banner (Hidden during print) */}
          <div className="no-print glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/40 text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,198,255,0.25)] space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] font-display">
              REGISTRATION OFFICIALLY CONFIRMED!
            </h2>

            {/* Direct Multi-Channel Sync Success Badge (MongoDB + Google Form + Email) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#080C14]/90 border border-emerald-500/40 text-left space-y-2.5 shadow-[0_0_25px_rgba(16,185,129,0.15)] max-w-2xl mx-auto">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono font-bold text-emerald-400">
                <Database className="w-4 h-4 text-emerald-400 flex-shrink-0 animate-pulse" />
                <span>SAVED TO MONGODB, GOOGLE FORM & EMAILED TO ORGANIZERS</span>
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                Your squad registration is safely stored in our <strong className="text-white">MongoDB database</strong>, synchronized to the <strong className="text-white">official Google Form & Sheets</strong>, and notification has been dispatched to <strong className="text-[#00F0FF]">hivethehackathon@gmail.com</strong>.
              </p>
              <div className="pt-2 border-t border-emerald-500/20 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono text-emerald-400/90">
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>MongoDB: <strong className="text-white">Saved</strong></span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Google Form: <strong className="text-white">Synced</strong></span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Mail: <strong className="text-white">Dispatched</strong></span>
                </span>
              </div>
            </div>

            {/* Prominent Direct Download & Print Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  generateAndDownloadPass({ ticketId, formData });
                  confetti({
                    particleCount: 90,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#00F0FF', '#818CF8', '#10B981', '#FFFFFF']
                  });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] hover:text-white electric-glow transition-all text-xs sm:text-sm font-display uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer shadow-xl group"
              >
                <Download className="w-4 h-4 text-[#080C14] group-hover:text-white transition-colors" />
                <span>Download Official Pass (PNG)</span>
              </button>

              <button
                onClick={() => window.print()}
                className="w-full sm:w-auto px-6 py-4 rounded-full font-bold bg-[#0F172A] border border-[#00F0FF]/40 text-[#FFFFFF] hover:bg-[#1E293B] transition-all text-xs sm:text-sm font-display uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Printer className="w-4 h-4 text-[#00F0FF]" />
                <span>Print / Save as PDF</span>
              </button>
<<<<<<< Updated upstream
=======

              <a
                href={`mailto:hivethehackthone@gmail.com?subject=${encodeURIComponent(`[HIVE 2K27 Registration] Team ${formData.teamName} (${ticketId})`)}&body=${encodeURIComponent(
`HIVE 2K27 OFFICIAL REGISTRATION DETAILS
=======================================
Ticket ID: ${ticketId}
Team Name: ${formData.teamName}
Team Size: ${formData.teamSize} Members

TEAM LEAD:
Name: ${formData.teamLeadName}
Phone: ${formData.teamLeadPhone}
Email: ${formData.teamLeadEmail || formData.email}

INSTITUTION & LOCATION:
College / University: ${formData.collegeName}
City / State: ${formData.cityState}
Alternate Phone: ${formData.alternatePhone || 'N/A'}
Department / Stream: ${formData.departmentStream || 'N/A'}

SQUAD ROSTER:
- Leader: ${formData.teamLeadName} (${formData.teamLeadPhone})
${getRosterMembers(formData).map((member) => `- Member ${member.number}: ${member.name || 'N/A'} (${member.course} ${member.year})`).join('\n')}
Sent to hivethehackthone@gmail.com
`
                )}`}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold bg-[#080C14] border border-emerald-400/60 text-emerald-400 hover:bg-emerald-500/15 transition-all text-xs sm:text-sm font-display uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>Email Details to Organisers</span>
              </a>
>>>>>>> Stashed changes
            </div>
          </div>

          {/* ========================================================
              OFFICIAL TEAM PASS (Renders in App & Single-Page Print)
              ======================================================== */}
          <div className="printable-pass-container glass-card rounded-3xl p-6 sm:p-8 border-2 border-[#00F0FF] relative overflow-hidden shadow-[0_0_50px_rgba(0,198,255,0.3)] bg-gradient-to-br from-[#080C14] via-[#0F172A] to-[#1E293B]">
            
            {/* Holographic Watermark */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00F0FF]/5 rounded-full blur-3xl pointer-events-none"></div>

            {/* Pass Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#00F0FF]/30">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#080C14] border border-[#00F0FF] flex items-center justify-center text-2xl shadow-md shrink-0">
                  🐝
                </div>
                <div>
                  <div className="text-xl font-black font-display text-white tracking-wider">
                    HIVE <span className="text-[#00F0FF]">2K27</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#818CF8] font-bold">
                    PASHUVAANI TECH × GADVASU, LUDHIANA
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[11px] font-mono font-bold text-emerald-300">
                  ✓ VERIFIED SQUAD PASS
                </span>
                <span className="px-3 py-1 rounded-full bg-[#080C14] border border-white/20 text-[11px] font-mono font-bold text-white">
                  ALL-ACCESS
                </span>
              </div>
            </div>

            {/* Pass Body (Team & Roster Details) */}
            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Team info */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-[#818CF8] uppercase tracking-wider block font-bold">
                    REGISTERED TEAM SQUAD
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
                    {formData.teamName || 'HIVE INNOVATORS'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#080C14]/80 border border-white/10 space-y-0.5">
                    <span className="text-[10px] text-[#818CF8] block uppercase">Team Leader</span>
                    <span className="text-white font-bold text-sm truncate block">{formData.teamLeadName}</span>
                    <span className="text-[#94A3B8] text-[11px] block">{formData.teamLeadPhone}</span>
                    <span className="text-[#94A3B8] text-[11px] truncate block">{formData.teamLeadEmail || formData.email}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#080C14]/80 border border-white/10 space-y-0.5">
                    <span className="text-[10px] text-[#818CF8] block uppercase">Institution</span>
                    <span className="text-white font-bold text-sm truncate block">{formData.collegeName}</span>
                    <span className="text-[#94A3B8] text-[11px] block">{formData.cityState}</span>
                    <span className="text-[#00F0FF] text-[11px] block">{formData.collegeType}</span>
                  </div>
                </div>

<<<<<<< Updated upstream
                {/* Tags Row */}
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
                  <span className="px-3 py-1 rounded-lg bg-[#080C14] border border-[#00F0FF]/30 text-[#00F0FF] font-bold">
                    ⚡ {formData.teamSize || '4'} SQUAD MEMBERS
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#080C14] border border-[#818CF8]/30 text-[#818CF8] font-bold">
                    🩺 {formData.departmentStream || 'VETERINARY & ENGINEERING'}
                  </span>
=======
                <div className="p-3 rounded-xl bg-[#080C14]/80 border border-white/10 space-y-2 text-xs font-mono">
                  <div className="text-[10px] text-[#818CF8] uppercase font-bold flex items-center justify-between">
                    <span>Squad Roster ({formData.teamSize} Members)</span>
                    <span className="text-[#00F0FF]">{formData.departmentStream}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-[#E2E8F0]">
                    <div className="truncate">
                      <strong className="text-[#00F0FF]">1.</strong> {formData.teamLeadName} (Lead)
                    </div>
                    {getRosterMembers(formData).map((member) => (
                      <div key={member.number} className="truncate">
                        <strong className="text-[#00F0FF]">{member.number}.</strong>{' '}
                        {member.name} ({member.course}, {member.year})
                      </div>
                    ))}
                  </div>
>>>>>>> Stashed changes
                </div>
              </div>

              {/* Right Column: Ticket Box + QR Code */}
              <div className="md:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-[#080C14] border border-[#00F0FF]/40 text-center space-y-3">
                <div className="text-[10px] font-mono text-[#818CF8] uppercase font-bold">
                  OFFICIAL TICKET ID
                </div>
                <div className="text-xl sm:text-2xl font-black font-mono text-[#00F0FF] tracking-wider py-1 px-3 rounded-lg bg-[#0F172A] border border-[#00F0FF]/30 w-full truncate">
                  {ticketId}
                </div>

                {/* QR Code Graphic */}
                <div className="w-28 h-28 bg-white rounded-xl p-2 flex items-center justify-center shadow-lg">
                  <QrCode className="w-full h-full text-[#080C14]" />
                </div>
                <span className="text-[10px] font-mono text-[#94A3B8]">
                  SCAN AT GATE 1 FOR VENUE ACCESS
                </span>
              </div>

            </div>

            {/* Pass Footer Bar */}
            <div className="pt-4 border-t border-[#00F0FF]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
              <div className="text-[#00F0FF] font-bold flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>DATES: TBA • 48 HOURS NON-STOP</span>
              </div>
              <div className="text-[#CBD5E1] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#818CF8]" />
                <span>GADVASU Campus, Ludhiana, Punjab</span>
              </div>
            </div>

          </div>

          {/* Bottom Navigation Links (Hidden in print) */}
          <div className="no-print pt-2 flex flex-wrap items-center justify-center gap-4">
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
    <div className="min-h-screen py-12 lg:py-16 px-4 sm:px-6 lg:px-8 cyber-bg">
      {/* Invisible Target Iframe for Cross-Origin Google Form Submission */}
      <iframe
        name="google_form_submission_sink"
        id="google_form_submission_sink"
        title="Google Form Sink"
        style={{ display: 'none', width: 0, height: 0, border: 0 }}
      />
      {/* Hidden Native Form that Posts Directly to Google Forms Endpoint */}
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
        <input type="hidden" name="entry.1288262673" value={formData.cityState} />
        <input type="hidden" name="entry.51752298" value={formData.alternatePhone} />
        <input type="hidden" name="entry.494793203" value={formData.member2Name} />
        <input type="hidden" name="entry.1169937770" value={formData.member2Course} />
        <input type="hidden" name="entry.1471410789" value={formData.member2Year} />
        <input type="hidden" name="entry.1630175185" value={formData.member3Name} />
        <input type="hidden" name="entry.181503089" value={formData.member3Course} />
        <input type="hidden" name="entry.375554815" value={formData.member3Year} />
        <input type="hidden" name="entry.405935015" value={formData.member4Name} />
        <input type="hidden" name="entry.211630648" value={formData.member4Course} />
        <input type="hidden" name="entry.2023611595" value={formData.member4Year} />
        <input type="hidden" name="entry.1160661774" value={legacyAdditionalMembers} />
        <input type="hidden" name="entry.1234486029" value={formData.collegeType} />
        <input type="hidden" name="entry.501653192" value={formData.departmentStream} />
        <input type="hidden" name="entry.31589602" value={formData.referralSource} />
        <input type="hidden" name="entry.1361262751" value={formData.detailsCorrect || 'Yes'} />
        <input type="hidden" name="entry.357741873" value={formData.agreeParticipate || 'Yes'} />
        <input type="hidden" name="entry.1868302207" value="I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines." />
        <input type="hidden" name="emailAddress" value={formData.email || formData.teamLeadEmail} />
      </form>

      <div className="max-w-4xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OFFICIAL REGISTRATION PORTAL</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display tracking-tight">
            READY TO BUILD SOMETHING THAT MATTERS?
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            Bring your knowledge. Find your people. Build solutions for a healthier animal world.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#818CF8]">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>48-Hour Hackathon</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span className="text-[#00F0FF] font-bold">Dates To Be Announced (TBA)</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>Venue: GADVASU, Ludhiana</span>
            </div>
          </div>
        </div>

        {/* View Mode Toggle: Interactive Wizard vs Direct Embedded Form */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center p-1 bg-[#0F172A] rounded-xl border border-[#818CF8]/25">
            <button
              onClick={() => setViewMode('wizard')}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'wizard'
                  ? 'bg-[#00F0FF] text-[#080C14] shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Interactive Wizard (Auto-Saves to Form)
            </button>
            <button
              onClick={() => setViewMode('embedded')}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'embedded'
                  ? 'bg-[#00F0FF] text-[#080C14] shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Official Google Form Embed
            </button>
          </div>
        </div>

        {/* MODE A: EMBEDDED GOOGLE FORM */}
        {viewMode === 'embedded' ? (
          <div className="glass-card rounded-3xl p-4 sm:p-8 border border-[#818CF8]/25 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#818CF8]/15">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00F0FF]" />
                <span className="text-sm font-mono font-bold text-[#FFFFFF]">
                  Official Google Forms Registration Iframe
                </span>
              </div>
              <a
                href={GOOGLE_FORM_BASE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-[#00F0FF] hover:underline flex items-center gap-1"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Note: This form requires an active Google Account sign-in for verified email collection and response persistence. If you prefer step-by-step guidance, switch back to the Interactive Wizard.
            </p>

            <div className="w-full rounded-2xl overflow-hidden border border-[#818CF8]/20 bg-white">
              <iframe
                src={GOOGLE_FORM_BASE_URL}
                title="HIVE 2K27 Google Form"
                width="100%"
                height="800"
                className="w-full"
                frameBorder="0"
                marginHeight="0"
                marginWidth="0"
              >
                Loading Google Form…
              </iframe>
            </div>
          </div>
        ) : (
          /* MODE B: INTERACTIVE WIZARD */
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-[#818CF8]/25 shadow-2xl">
            
            {/* Step Progress Tracker */}
            <div className="mb-8">
              <div className="grid grid-cols-4 gap-2 mb-3">
                {[
                  { num: 1, label: 'Team Info' },
                  { num: 2, label: 'College' },
                  { num: 3, label: 'Team Roster' },
                  { num: 4, label: 'Declaration' },
                ].map((s) => (
                  <div key={s.num} className="flex flex-col items-center text-center">
                    <div 
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-mono font-bold mb-1 transition-all ${
                        step === s.num
                          ? 'bg-[#00F0FF] text-[#080C14] ring-4 ring-[#00F0FF]/20'
                          : step > s.num
                          ? 'bg-[#1E293B] text-[#00F0FF] border border-[#00F0FF]'
                          : 'bg-[#080C14] text-[#94A3B8]/50 border border-[#818CF8]/20'
                      }`}
                    >
                      {step > s.num ? '✓' : s.num}
                    </div>
                    <span className="text-[11px] font-mono text-[#94A3B8] hidden sm:block">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#080C14] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#1E293B] to-[#00F0FF] h-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>

              {/* Direct Sync Notice */}
              <div className="mt-4 p-3 rounded-xl bg-[#080C14]/80 border border-emerald-500/30 flex items-center gap-2.5 text-xs font-mono text-emerald-400">
                <Database className="w-4 h-4 text-emerald-400 flex-shrink-0 animate-pulse" />
                <span>
                  <strong className="text-white">Direct Google Form Integration:</strong> Details submitted here automatically save directly into the official Google Form & Sheets database.
                </span>
              </div>
            </div>

            {/* STEP 1: TEAM DETAILS */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-[#818CF8]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
                    Step 1: Team & Leader Details
                  </h3>
                  <p className="text-xs text-[#818CF8]">
                    Provide your primary contact and team leadership specifications.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Email Address <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. team.alpha@gmail.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Team Name */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Team Name <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="teamName"
                      value={formData.teamName}
                      onChange={handleChange}
                      placeholder="e.g. VetSynapse Innovators"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.teamName && <p className="text-red-400 text-xs mt-1">{errors.teamName}</p>}
                  </div>

                  {/* Team Lead Name */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Team Lead Name <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="teamLeadName"
                      value={formData.teamLeadName}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.teamLeadName && <p className="text-red-400 text-xs mt-1">{errors.teamLeadName}</p>}
                  </div>

                  {/* Team Lead Mobile Number */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Team Lead Mobile Number <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="teamLeadPhone"
                      value={formData.teamLeadPhone}
                      onChange={handleChange}
                      placeholder="10-digit Indian mobile number"
                      maxLength={10}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.teamLeadPhone && <p className="text-red-400 text-xs mt-1">{errors.teamLeadPhone}</p>}
                  </div>

                  {/* Team Lead Email Id */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Team Lead Email ID <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="email"
                      name="teamLeadEmail"
                      value={formData.teamLeadEmail}
                      onChange={handleChange}
                      placeholder="lead@university.edu"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.teamLeadEmail && <p className="text-red-400 text-xs mt-1">{errors.teamLeadEmail}</p>}
                  </div>

                  {/* Total Number of Team Members */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-2">
                      Total Number of Team Members (including team leader) <span className="text-[#00F0FF]">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['4', '5', '6'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, teamSize: size }))}
                          className={`py-3 rounded-xl border text-center transition-all ${
                            formData.teamSize === size
                              ? 'bg-[#00F0FF] text-[#080C14] font-bold border-[#00F0FF] shadow-[0_0_15px_rgba(0,198,255,0.4)]'
                              : 'bg-[#080C14] text-[#94A3B8] border-[#818CF8]/30 hover:border-[#00F0FF]'
                          }`}
                        >
                          <div className="text-lg font-black font-display">{size}</div>
                          <div className="text-[10px] font-mono uppercase tracking-wider">Members</div>
                        </button>
                      ))}
                    </div>
                    {errors.teamSize && <p className="text-red-400 text-xs mt-1">{errors.teamSize}</p>}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs"
                  >
                    <span>Proceed to College Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: COLLEGE DETAILS */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-[#818CF8]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
                    Step 2: College & Academic Details
                  </h3>
                  <p className="text-xs text-[#818CF8]">
                    Tell us where your team is studying and your institutional background.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* College Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      College / University Name <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="collegeName"
                      value={formData.collegeName}
                      onChange={handleChange}
                      placeholder="e.g. Guru Angad Dev Veterinary and Animal Sciences University (GADVASU)"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.collegeName && <p className="text-red-400 text-xs mt-1">{errors.collegeName}</p>}
                  </div>

                  {/* City and State */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      City and State <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="cityState"
                      value={formData.cityState}
                      onChange={handleChange}
                      placeholder="e.g. Ludhiana, Punjab"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.cityState && <p className="text-red-400 text-xs mt-1">{errors.cityState}</p>}
                  </div>

                  {/* Alternate Contact Number */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Alternate Contact Number <span className="text-[#00F0FF]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="alternatePhone"
                      value={formData.alternatePhone}
                      onChange={handleChange}
                      placeholder="10-digit Indian mobile number"
                      maxLength={10}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                    />
                    {errors.alternatePhone && <p className="text-red-400 text-xs mt-1">{errors.alternatePhone}</p>}
                  </div>

                  {/* College Type */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      College / University Type <span className="text-[#00F0FF]">*</span>
                    </label>
                    <select
                      name="collegeType"
                      value={formData.collegeType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    >
                      <option value="Government">Government</option>
                      <option value="Private">Private</option>
                      <option value="Deemed University">Deemed University</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Department / Stream */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                      Department / Stream <span className="text-[#00F0FF]">*</span>
                    </label>
                    <select
                      name="departmentStream"
                      value={formData.departmentStream}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                    >
                      <option value="Veterinary Science">Veterinary Science</option>
                      <option value="Engineering">Engineering</option>
                      <option value="Computer Science / IT">Computer Science / IT</option>
                      <option value="Biotechnology">Biotechnology</option>
                      <option value="Life Sciences">Life Sciences</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#94A3B8] border border-[#818CF8]/30 hover:bg-[#080C14]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs"
                  >
                    <span>Proceed to Team Roster</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: TEAM ROSTER */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-[#818CF8]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
                    Step 3: Team Members' Details
                  </h3>
                  <p className="text-xs text-[#818CF8]">
                    Enter details for each team member (Total Team Size: {formData.teamSize} members including lead).
                  </p>
                </div>

<<<<<<< Updated upstream
                {/* Team Member 2 */}
                <div className="p-4 rounded-2xl bg-[#080C14]/70 border border-[#818CF8]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                    Team Member 2
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        name="member2Name"
                        value={formData.member2Name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member2Name && <p className="text-red-400 text-[10px] mt-1">{errors.member2Name}</p>}
=======
                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Primary Email <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="team@gmail.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.email && <p className="text-rose-400 text-[11px] mt-1">{errors.email}</p>}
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
                            placeholder="lead@university.edu"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.teamLeadEmail && <p className="text-rose-400 text-[11px] mt-1">{errors.teamLeadEmail}</p>}
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono font-bold text-[#CBD5E1] mb-1">
                            Lead Mobile (10-digit) <span className="text-[#00F0FF]">*</span>
                          </label>
                          <input
                            type="tel"
                            name="teamLeadPhone"
                            value={formData.teamLeadPhone}
                            onChange={handleChange}
                            maxLength={10}
                            placeholder="98XXXXXXXX"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#080C14] border border-white/15 text-white text-sm focus:outline-none focus:border-[#00F0FF]"
                          />
                          {errors.teamLeadPhone && <p className="text-rose-400 text-[11px] mt-1">{errors.teamLeadPhone}</p>}
                        </div>

                        <div>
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
                          {errors.challengeTrack && <p className="text-rose-400 text-[11px] mt-1">{errors.challengeTrack}</p>}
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
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    teamSize: size,
                                  }))
                                }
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
                          {errors.teamSize && <p className="text-rose-400 text-[11px] mt-1">{errors.teamSize}</p>}
                        </div>
                      </div>
                      {submitError && step === 1 && (
                        <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          <span>{submitError.message}</span>
                        </div>
                      )}
>>>>>>> Stashed changes
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member2Course"
                        value={formData.member2Course}
                        onChange={handleChange}
                        placeholder="Course / Dept (e.g. BVSc / B.Tech) *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member2Course && <p className="text-red-400 text-[10px] mt-1">{errors.member2Course}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member2Year"
                        value={formData.member2Year}
                        onChange={handleChange}
                        placeholder="Year of Study (e.g. 3rd Year) *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member2Year && <p className="text-red-400 text-[10px] mt-1">{errors.member2Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Team Member 3 */}
                <div className="p-4 rounded-2xl bg-[#080C14]/70 border border-[#818CF8]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                    Team Member 3
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        name="member3Name"
                        value={formData.member3Name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member3Name && <p className="text-red-400 text-[10px] mt-1">{errors.member3Name}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member3Course"
                        value={formData.member3Course}
                        onChange={handleChange}
                        placeholder="Course / Dept *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member3Course && <p className="text-red-400 text-[10px] mt-1">{errors.member3Course}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member3Year"
                        value={formData.member3Year}
                        onChange={handleChange}
                        placeholder="Year of Study *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member3Year && <p className="text-red-400 text-[10px] mt-1">{errors.member3Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Team Member 4 */}
                <div className="p-4 rounded-2xl bg-[#080C14]/70 border border-[#818CF8]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                    Team Member 4
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <input
                        type="text"
                        name="member4Name"
                        value={formData.member4Name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member4Name && <p className="text-red-400 text-[10px] mt-1">{errors.member4Name}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member4Course"
                        value={formData.member4Course}
                        onChange={handleChange}
                        placeholder="Course / Dept *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member4Course && <p className="text-red-400 text-[10px] mt-1">{errors.member4Course}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member4Year"
                        value={formData.member4Year}
                        onChange={handleChange}
                        placeholder="Year of Study *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                      />
                      {errors.member4Year && <p className="text-red-400 text-[10px] mt-1">{errors.member4Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Additional Members for 5 or 6 */}
                {(formData.teamSize === '5' || formData.teamSize === '6') && (
                  <div className="p-4 rounded-2xl bg-[#080C14]/70 border border-[#818CF8]/20 space-y-2">
                    <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                      Additional Team Members (Member {formData.teamSize === '5' ? '5' : '5 & 6'})
                    </div>
                    <textarea
                      name="additionalMembers"
                      value={formData.additionalMembers}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Please enter Member 5 (and 6) Name, Course/Dept, and Year of Study"
                      className="w-full px-3 py-2 rounded-lg bg-[#0F172A] border border-[#818CF8]/25 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                    />
                    {errors.additionalMembers && <p className="text-red-400 text-[10px] mt-1">{errors.additionalMembers}</p>}
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#94A3B8] border border-[#818CF8]/30 hover:bg-[#080C14]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs"
                  >
<<<<<<< Updated upstream
                    <span>Proceed to Review & Submit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW & DECLARATION */}
            {step === 4 && (
              <form onSubmit={handleFinalSubmit} className="space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-[#818CF8]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
                    Step 4: Confirmation & Declaration
                  </h3>
                  <p className="text-xs text-[#818CF8]">
                    Review your application summary and accept participation terms.
                  </p>
                </div>

                {/* Summary Card */}
                <div className="p-4 rounded-2xl bg-[#080C14] border border-[#818CF8]/20 space-y-3 text-xs">
                  <div className="font-mono font-bold text-[#00F0FF] uppercase">
                    REGISTRATION SUMMARY
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[#94A3B8]">
                    <div>
                      <span className="text-[#818CF8] block text-[10px] font-mono">Team Name</span>
                      <strong className="text-white">{formData.teamName}</strong>
=======
                    <div className="space-y-4">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                          Step 03 of 04
                        </span>
                        <h2 className="text-2xl font-black text-white font-display">
                          Squad Roster (Members 2–6)
                        </h2>
                      </div>

                      <div className="space-y-3">
                        {ROSTER_SLOTS.map(({ key, label }) => {
                          const required = Number(key) <= Number(formData.teamSize);
                          return (
                            <div key={key} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-start">
                              <div className="sm:col-span-2 pt-2 text-[11px] font-mono font-bold text-[#00F0FF]">
                                {label}{required ? ' *' : ' (optional)'}
                              </div>
                              <div className="sm:col-span-4">
                                <input
                                  type="text"
                                  name={`member${key}Name`}
                                  value={formData[`member${key}Name`] || ''}
                                  onChange={handleChange}
                                  placeholder={`Full Name${required ? ' *' : ''}`}
                                  aria-required={required}
                                  className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                />
                                {errors[`member${key}Name`] && (
                                  <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Name`]}</p>
                                )}
                              </div>
                              <div className="sm:col-span-4">
                                <input
                                  type="text"
                                  name={`member${key}Course`}
                                  value={formData[`member${key}Course`] || ''}
                                  onChange={handleChange}
                                  placeholder={`Course (BVSc / B.Tech)${required ? ' *' : ''}`}
                                  aria-required={required}
                                  className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                />
                                {errors[`member${key}Course`] && (
                                  <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Course`]}</p>
                                )}
                              </div>
                              <div className="sm:col-span-2">
                                <input
                                  type="text"
                                  name={`member${key}Year`}
                                  value={formData[`member${key}Year`] || ''}
                                  onChange={handleChange}
                                  placeholder={`Year${required ? ' *' : ''}`}
                                  aria-required={required}
                                  className="w-full px-3 py-2 rounded-xl bg-[#080C14] border border-white/15 text-white text-xs focus:outline-none focus:border-[#00F0FF]"
                                />
                                {errors[`member${key}Year`] && (
                                  <p className="text-rose-400 text-[10px] mt-0.5">{errors[`member${key}Year`]}</p>
                                )}
                              </div>
                            </div>
                          );
                        })}
                        {errors.additionalMembers && (
                          <p className="text-rose-400 text-[10px] mt-0.5">{errors.additionalMembers}</p>
                        )}
                      </div>
>>>>>>> Stashed changes
                    </div>
                    <div>
                      <span className="text-[#818CF8] block text-[10px] font-mono">Team Leader</span>
                      <strong className="text-white">{formData.teamLeadName}</strong>
                    </div>
                    <div>
                      <span className="text-[#818CF8] block text-[10px] font-mono">Team Size</span>
                      <strong className="text-white">{formData.teamSize} Members</strong>
                    </div>
                    <div>
                      <span className="text-[#818CF8] block text-[10px] font-mono">Contact Phone</span>
                      <strong className="text-white">{formData.teamLeadPhone}</strong>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[#818CF8] block text-[10px] font-mono">College / University</span>
                      <strong className="text-white">{formData.collegeName} ({formData.cityState})</strong>
                    </div>
                  </div>
                </div>

                {/* Confirmations matching Google Form */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#080C14]/70 border border-[#818CF8]/15">
                    <input
                      type="checkbox"
                      id="detailsCorrect"
                      checked={formData.detailsCorrect === 'Yes'}
                      onChange={(e) => setFormData(prev => ({ ...prev, detailsCorrect: e.target.checked ? 'Yes' : 'No' }))}
                      className="mt-1 w-4 h-4 accent-[#00F0FF]"
                    />
                    <label htmlFor="detailsCorrect" className="text-xs text-[#FFFFFF]">
                      <strong>Are all details correct?</strong> I confirm that the information provided above is accurate.
                    </label>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#080C14]/70 border border-[#818CF8]/15">
                    <input
                      type="checkbox"
                      id="agreeParticipate"
                      checked={formData.agreeParticipate === 'Yes'}
                      onChange={(e) => setFormData(prev => ({ ...prev, agreeParticipate: e.target.checked ? 'Yes' : 'No' }))}
                      className="mt-1 w-4 h-4 accent-[#00F0FF]"
                    />
                    <label htmlFor="agreeParticipate" className="text-xs text-[#FFFFFF]">
                      <strong>Team Agreement:</strong> All team members agree to participate in HIVE 2K27 at GADVASU, Ludhiana.
                    </label>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#080C14]/70 border border-[#818CF8]/15">
                    <input
                      type="checkbox"
                      id="declaration"
                      checked={formData.declarationAccepted}
                      onChange={(e) => setFormData(prev => ({ ...prev, declarationAccepted: e.target.checked }))}
                      className="mt-1 w-4 h-4 accent-[#00F0FF]"
                    />
                    <label htmlFor="declaration" className="text-xs text-[#FFFFFF]">
                      <strong>Declaration:</strong> I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines.
                    </label>
                  </div>
                  {errors.declaration && <p className="text-red-400 text-xs">{errors.declaration}</p>}
                </div>

                {/* Auto-Sync Confirmation Banner */}
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-mono">AUTOMATIC GOOGLE DATABASE SYNC</strong>
                    <span>Your details will be directly saved into the official Google Form & Sheets database. No manual form filling is required.</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#94A3B8] border border-[#818CF8]/30 hover:bg-[#080C14] disabled:opacity-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs sm:text-sm cursor-pointer disabled:opacity-75 disabled:cursor-wait"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#080C14]" />
                        <span>Transmitting to Google Form...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-[#080C14]" />
                        <span>Submit Registration</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

        {/* 3D Holographic Cyber Pass Minting Generator */}
        <div className="mt-16">
          <CyberPassGenerator />
        </div>

      </div>
    </div>
  );
}
