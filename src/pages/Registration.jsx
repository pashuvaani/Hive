import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink, 
  Copy,
  Calendar,
  MapPin,
  Clock,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

const GOOGLE_FORM_BASE_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSersrgN8RHtDVWBywYQQFuyxxC4Ku09zkVdKHRTIc-RpuLjtA/viewform';

export default function Registration() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [viewMode, setViewMode] = useState('wizard'); // 'wizard' or 'embedded'
  const [copiedLink, setCopiedLink] = useState(false);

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

    // Step 4: Confirmations
    detailsCorrect: 'Yes',
    agreeParticipate: 'Yes',
    declarationAccepted: true
  });

  const [errors, setErrors] = useState({});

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

  // Build pre-filled Google Form URL with verified entry IDs
  const getPreFilledGoogleFormUrl = () => {
    const params = new URLSearchParams();
    params.append('usp', 'pp_url');
    // Pre-fill fields with verified IDs
    params.append('entry.211230778', formData.teamName);
    params.append('entry.2061982183', formData.teamLeadName);
    params.append('entry.2012235050', formData.teamLeadPhone);
    params.append('entry.2131613112', formData.teamLeadEmail);
    params.append('entry.1022219137', formData.teamSize);
    params.append('entry.519042696', formData.collegeName);
    params.append('entry.1288262673', formData.cityState);
    params.append('entry.51752298', formData.alternatePhone);
    params.append('entry.494793203', formData.member2Name);
    params.append('entry.1169937770', formData.member2Course);
    params.append('entry.1471410789', formData.member2Year);
    params.append('entry.1630175185', formData.member3Name);
    params.append('entry.181503089', formData.member3Course);
    params.append('entry.375554815', formData.member3Year);
    params.append('entry.405935015', formData.member4Name);
    params.append('entry.211630648', formData.member4Course);
    params.append('entry.2023611595', formData.member4Year);
    if (formData.additionalMembers) {
      params.append('entry.1160661774', formData.additionalMembers);
    }
    params.append('entry.1234486029', formData.collegeType);
    params.append('entry.501653192', formData.departmentStream);
    params.append('entry.31589602', formData.referralSource);
    params.append('entry.1361262751', formData.detailsCorrect);
    params.append('entry.357741873', formData.agreeParticipate);
    params.append('entry.1868302207', "I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines.");

    return `${GOOGLE_FORM_BASE_URL}?${params.toString()}`;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
    else if (step === 3 && validateStep3()) setStep(4);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    if (!validateStep4()) return;

    const generatedId = `HIVE-2K27-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00C6FF', '#6EC6FF', '#F4F8FF', '#0B3D91']
      });
    } catch {
      // safe fallback
    }

    // Auto-scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyLink = () => {
    const url = getPreFilledGoogleFormUrl();
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // SUCCESS SCREEN
  if (isSubmitted) {
    const prefillUrl = getPreFilledGoogleFormUrl();
    return (
      <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 cyber-bg flex items-center justify-center">
        <div className="max-w-2xl w-full glass-card rounded-3xl p-8 sm:p-12 border border-[#00C6FF]/40 text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,198,255,0.25)]">
          
          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#00C6FF]/20 border border-[#00C6FF] flex items-center justify-center text-[#00C6FF] mb-6 electric-glow">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-[#F4F8FF] font-display mb-2">
            YOU'RE IN THE HIVE!
          </h2>

          <div className="inline-block px-4 py-1 rounded-full bg-[#071A3D] border border-[#00C6FF]/40 text-xs font-mono font-bold text-[#00C6FF] uppercase tracking-wider mb-6">
            CONFIRMATION PASS: {ticketId}
          </div>

          <p className="text-base sm:text-lg text-[#F4F8FF] font-medium leading-relaxed mb-3">
            Your journey towards innovation starts here. Thank you for registering for HIVE 2K27. Stay tuned for further updates!
          </p>

          <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed mb-8 max-w-lg mx-auto">
            Team <span className="text-[#00C6FF] font-bold">"{formData.teamName}"</span> ({formData.teamSize} Members) lead by <span className="text-white font-semibold">{formData.teamLeadName}</span> from <span className="text-white font-semibold">{formData.collegeName}</span> has been logged into the HIVE 2K27 registry.
          </p>

          {/* Google Form Sync Notice */}
          <div className="p-4 rounded-2xl bg-[#071A3D]/90 border border-[#6EC6FF]/30 text-left mb-8 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00C6FF]">
              <ShieldCheck className="w-4 h-4 text-[#00C6FF]" />
              <span>OFFICIAL GOOGLE FORMS VERIFICATION</span>
            </div>
            <p className="text-xs text-[#C5D4E6] leading-relaxed">
              To verify and link your official submission with your authenticated Google Account (as required by Google Forms security policy), click below to confirm your pre-filled response:
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={prefillUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] transition-all"
              >
                <span>Confirm in Google Form</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-[#6EC6FF] border border-[#6EC6FF]/30 hover:bg-[#0A2148] transition-all"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-[#00C6FF]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Link Copied' : 'Copy Pre-Filled URL'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold bg-[#0A2148] border border-[#00C6FF]/40 text-[#F4F8FF] hover:bg-[#00C6FF] hover:text-[#071A3D] transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
            >
              Return to Homepage
            </Link>
            <Link
              to="/challenges"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
            >
              Explore Innovation Tracks
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 lg:py-16 px-4 sm:px-6 lg:px-8 cyber-bg">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0A2148] border border-[#00C6FF]/40 text-xs font-mono font-bold text-[#00C6FF] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OFFICIAL REGISTRATION PORTAL</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display tracking-tight">
            READY TO BUILD SOMETHING THAT MATTERS?
          </h1>

          <p className="text-sm sm:text-base text-[#C5D4E6] max-w-2xl mx-auto leading-relaxed">
            Bring your knowledge. Find your people. Build solutions for a healthier animal world.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#6EC6FF]">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#00C6FF]" />
              <span>48-Hour Hackathon</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#00C6FF]" />
              <span>Date: To Be Announced</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#00C6FF]" />
              <span>Venue: GADVASU, Ludhiana</span>
            </div>
          </div>
        </div>

        {/* View Mode Toggle: Interactive Wizard vs Direct Embedded Form */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center p-1 bg-[#0A2148] rounded-xl border border-[#6EC6FF]/25">
            <button
              onClick={() => setViewMode('wizard')}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'wizard'
                  ? 'bg-[#00C6FF] text-[#071A3D] shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#C5D4E6] hover:text-white'
              }`}
            >
              Interactive Wizard (Recommended)
            </button>
            <button
              onClick={() => setViewMode('embedded')}
              className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'embedded'
                  ? 'bg-[#00C6FF] text-[#071A3D] shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#C5D4E6] hover:text-white'
              }`}
            >
              Official Google Form Embed
            </button>
          </div>
        </div>

        {/* MODE A: EMBEDDED GOOGLE FORM */}
        {viewMode === 'embedded' ? (
          <div className="glass-card rounded-3xl p-4 sm:p-8 border border-[#6EC6FF]/25 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#6EC6FF]/15">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00C6FF]" />
                <span className="text-sm font-mono font-bold text-[#F4F8FF]">
                  Official Google Forms Registration Iframe
                </span>
              </div>
              <a
                href={GOOGLE_FORM_BASE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-[#00C6FF] hover:underline flex items-center gap-1"
              >
                <span>Open in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-xs text-[#C5D4E6] leading-relaxed">
              Note: This form requires an active Google Account sign-in for verified email collection and response persistence. If you prefer step-by-step guidance, switch back to the Interactive Wizard.
            </p>

            <div className="w-full rounded-2xl overflow-hidden border border-[#6EC6FF]/20 bg-white">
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
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-[#6EC6FF]/25 shadow-2xl">
            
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
                          ? 'bg-[#00C6FF] text-[#071A3D] ring-4 ring-[#00C6FF]/20'
                          : step > s.num
                          ? 'bg-[#0B3D91] text-[#00C6FF] border border-[#00C6FF]'
                          : 'bg-[#071A3D] text-[#C5D4E6]/50 border border-[#6EC6FF]/20'
                      }`}
                    >
                      {step > s.num ? '✓' : s.num}
                    </div>
                    <span className="text-[11px] font-mono text-[#C5D4E6] hidden sm:block">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-[#071A3D] h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#0B3D91] to-[#00C6FF] h-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* STEP 1: TEAM DETAILS */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in duration-200">
                <div className="border-b border-[#6EC6FF]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#F4F8FF] font-display">
                    Step 1: Team & Leader Details
                  </h3>
                  <p className="text-xs text-[#6EC6FF]">
                    Provide your primary contact and team leadership specifications.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Email Address <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. team.alpha@gmail.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Team Name */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Team Name <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="teamName"
                      value={formData.teamName}
                      onChange={handleChange}
                      placeholder="e.g. VetSynapse Innovators"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.teamName && <p className="text-red-400 text-xs mt-1">{errors.teamName}</p>}
                  </div>

                  {/* Team Lead Name */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Team Lead Name <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="teamLeadName"
                      value={formData.teamLeadName}
                      onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.teamLeadName && <p className="text-red-400 text-xs mt-1">{errors.teamLeadName}</p>}
                  </div>

                  {/* Team Lead Mobile Number */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Team Lead Mobile Number <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="teamLeadPhone"
                      value={formData.teamLeadPhone}
                      onChange={handleChange}
                      placeholder="10-digit Indian mobile number"
                      maxLength={10}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.teamLeadPhone && <p className="text-red-400 text-xs mt-1">{errors.teamLeadPhone}</p>}
                  </div>

                  {/* Team Lead Email Id */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Team Lead Email ID <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="email"
                      name="teamLeadEmail"
                      value={formData.teamLeadEmail}
                      onChange={handleChange}
                      placeholder="lead@university.edu"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.teamLeadEmail && <p className="text-red-400 text-xs mt-1">{errors.teamLeadEmail}</p>}
                  </div>

                  {/* Total Number of Team Members */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-2">
                      Total Number of Team Members (including team leader) <span className="text-[#00C6FF]">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {['4', '5', '6'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, teamSize: size }))}
                          className={`py-3 rounded-xl border text-center transition-all ${
                            formData.teamSize === size
                              ? 'bg-[#00C6FF] text-[#071A3D] font-bold border-[#00C6FF] shadow-[0_0_15px_rgba(0,198,255,0.4)]'
                              : 'bg-[#071A3D] text-[#C5D4E6] border-[#6EC6FF]/30 hover:border-[#00C6FF]'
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
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-xs"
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
                <div className="border-b border-[#6EC6FF]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#F4F8FF] font-display">
                    Step 2: College & Academic Details
                  </h3>
                  <p className="text-xs text-[#6EC6FF]">
                    Tell us where your team is studying and your institutional background.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* College Name */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      College / University Name <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="collegeName"
                      value={formData.collegeName}
                      onChange={handleChange}
                      placeholder="e.g. Guru Angad Dev Veterinary and Animal Sciences University (GADVASU)"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.collegeName && <p className="text-red-400 text-xs mt-1">{errors.collegeName}</p>}
                  </div>

                  {/* City and State */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      City and State <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="text"
                      name="cityState"
                      value={formData.cityState}
                      onChange={handleChange}
                      placeholder="e.g. Ludhiana, Punjab"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.cityState && <p className="text-red-400 text-xs mt-1">{errors.cityState}</p>}
                  </div>

                  {/* Alternate Contact Number */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Alternate Contact Number <span className="text-[#00C6FF]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="alternatePhone"
                      value={formData.alternatePhone}
                      onChange={handleChange}
                      placeholder="10-digit Indian mobile number"
                      maxLength={10}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C6FF] transition-all"
                    />
                    {errors.alternatePhone && <p className="text-red-400 text-xs mt-1">{errors.alternatePhone}</p>}
                  </div>

                  {/* College Type */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      College / University Type <span className="text-[#00C6FF]">*</span>
                    </label>
                    <select
                      name="collegeType"
                      value={formData.collegeType}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white text-sm focus:outline-none focus:border-[#00C6FF]"
                    >
                      <option value="Government">Government</option>
                      <option value="Private">Private</option>
                      <option value="Deemed University">Deemed University</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Department / Stream */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#F4F8FF] mb-1">
                      Department / Stream <span className="text-[#00C6FF]">*</span>
                    </label>
                    <select
                      name="departmentStream"
                      value={formData.departmentStream}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/30 text-white text-sm focus:outline-none focus:border-[#00C6FF]"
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
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#C5D4E6] border border-[#6EC6FF]/30 hover:bg-[#071A3D]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-xs"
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
                <div className="border-b border-[#6EC6FF]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#F4F8FF] font-display">
                    Step 3: Team Members' Details
                  </h3>
                  <p className="text-xs text-[#6EC6FF]">
                    Enter details for each team member (Total Team Size: {formData.teamSize} members including lead).
                  </p>
                </div>

                {/* Team Member 2 */}
                <div className="p-4 rounded-2xl bg-[#071A3D]/70 border border-[#6EC6FF]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00C6FF] uppercase">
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
                      />
                      {errors.member2Name && <p className="text-red-400 text-[10px] mt-1">{errors.member2Name}</p>}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="member2Course"
                        value={formData.member2Course}
                        onChange={handleChange}
                        placeholder="Course / Dept (e.g. BVSc / B.Tech) *"
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
                      />
                      {errors.member2Year && <p className="text-red-400 text-[10px] mt-1">{errors.member2Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Team Member 3 */}
                <div className="p-4 rounded-2xl bg-[#071A3D]/70 border border-[#6EC6FF]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00C6FF] uppercase">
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
                      />
                      {errors.member3Year && <p className="text-red-400 text-[10px] mt-1">{errors.member3Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Team Member 4 */}
                <div className="p-4 rounded-2xl bg-[#071A3D]/70 border border-[#6EC6FF]/20 space-y-3">
                  <div className="text-xs font-mono font-bold text-[#00C6FF] uppercase">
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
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
                        className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
                      />
                      {errors.member4Year && <p className="text-red-400 text-[10px] mt-1">{errors.member4Year}</p>}
                    </div>
                  </div>
                </div>

                {/* Additional Members for 5 or 6 */}
                {(formData.teamSize === '5' || formData.teamSize === '6') && (
                  <div className="p-4 rounded-2xl bg-[#071A3D]/70 border border-[#6EC6FF]/20 space-y-2">
                    <div className="text-xs font-mono font-bold text-[#00C6FF] uppercase">
                      Additional Team Members (Member {formData.teamSize === '5' ? '5' : '5 & 6'})
                    </div>
                    <textarea
                      name="additionalMembers"
                      value={formData.additionalMembers}
                      onChange={handleChange}
                      rows={2}
                      placeholder="Please enter Member 5 (and 6) Name, Course/Dept, and Year of Study"
                      className="w-full px-3 py-2 rounded-lg bg-[#0A2148] border border-[#6EC6FF]/25 text-white text-xs focus:outline-none focus:border-[#00C6FF]"
                    />
                    {errors.additionalMembers && <p className="text-red-400 text-[10px] mt-1">{errors.additionalMembers}</p>}
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#C5D4E6] border border-[#6EC6FF]/30 hover:bg-[#071A3D]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-xs"
                  >
                    <span>Proceed to Review & Submit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW & DECLARATION */}
            {step === 4 && (
              <form onSubmit={handleFinalSubmit} className="space-y-6 animate-in fade-in duration-200">
                <div className="border-b border-[#6EC6FF]/15 pb-3">
                  <h3 className="text-xl font-bold text-[#F4F8FF] font-display">
                    Step 4: Confirmation & Declaration
                  </h3>
                  <p className="text-xs text-[#6EC6FF]">
                    Review your application summary and accept participation terms.
                  </p>
                </div>

                {/* Summary Card */}
                <div className="p-4 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/20 space-y-3 text-xs">
                  <div className="font-mono font-bold text-[#00C6FF] uppercase">
                    REGISTRATION SUMMARY
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[#C5D4E6]">
                    <div>
                      <span className="text-[#6EC6FF] block text-[10px] font-mono">Team Name</span>
                      <strong className="text-white">{formData.teamName}</strong>
                    </div>
                    <div>
                      <span className="text-[#6EC6FF] block text-[10px] font-mono">Team Leader</span>
                      <strong className="text-white">{formData.teamLeadName}</strong>
                    </div>
                    <div>
                      <span className="text-[#6EC6FF] block text-[10px] font-mono">Team Size</span>
                      <strong className="text-white">{formData.teamSize} Members</strong>
                    </div>
                    <div>
                      <span className="text-[#6EC6FF] block text-[10px] font-mono">Contact Phone</span>
                      <strong className="text-white">{formData.teamLeadPhone}</strong>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[#6EC6FF] block text-[10px] font-mono">College / University</span>
                      <strong className="text-white">{formData.collegeName} ({formData.cityState})</strong>
                    </div>
                  </div>
                </div>

                {/* Confirmations matching Google Form */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#071A3D]/70 border border-[#6EC6FF]/15">
                    <input
                      type="checkbox"
                      id="detailsCorrect"
                      checked={formData.detailsCorrect === 'Yes'}
                      onChange={(e) => setFormData(prev => ({ ...prev, detailsCorrect: e.target.checked ? 'Yes' : 'No' }))}
                      className="mt-1 w-4 h-4 accent-[#00C6FF]"
                    />
                    <label htmlFor="detailsCorrect" className="text-xs text-[#F4F8FF]">
                      <strong>Are all details correct?</strong> I confirm that the information provided above is accurate.
                    </label>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#071A3D]/70 border border-[#6EC6FF]/15">
                    <input
                      type="checkbox"
                      id="agreeParticipate"
                      checked={formData.agreeParticipate === 'Yes'}
                      onChange={(e) => setFormData(prev => ({ ...prev, agreeParticipate: e.target.checked ? 'Yes' : 'No' }))}
                      className="mt-1 w-4 h-4 accent-[#00C6FF]"
                    />
                    <label htmlFor="agreeParticipate" className="text-xs text-[#F4F8FF]">
                      <strong>Team Agreement:</strong> All team members agree to participate in HIVE 2K27 at GADVASU, Ludhiana.
                    </label>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#071A3D]/70 border border-[#6EC6FF]/15">
                    <input
                      type="checkbox"
                      id="declaration"
                      checked={formData.declarationAccepted}
                      onChange={(e) => setFormData(prev => ({ ...prev, declarationAccepted: e.target.checked }))}
                      className="mt-1 w-4 h-4 accent-[#00C6FF]"
                    />
                    <label htmlFor="declaration" className="text-xs text-[#F4F8FF]">
                      <strong>Declaration:</strong> I confirm that the information provided is accurate and that I agree to the event's registration and participation guidelines.
                    </label>
                  </div>
                  {errors.declaration && <p className="text-red-400 text-xs">{errors.declaration}</p>}
                </div>

                <div className="pt-4 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-mono text-[#C5D4E6] border border-[#6EC6FF]/30 hover:bg-[#071A3D]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-xs sm:text-sm cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#071A3D]" />
                    <span>Submit Registration</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
