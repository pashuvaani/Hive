import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  MapPin,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Navigation,
  Building2,
  MessageSquare
} from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from '../components/SocialIcons';
import { PashuVaaniIcon } from '../components/BrandMarks';

const OFFICIAL_EMAIL = 'hivethehackathon@gmail.com';

const CONTACT_PERSONAS = [
  {
    id: 'student',
    label: '🎓 Student / Squad',
    subject: 'Student & Team Formation Query',
    placeholder: 'Ask us about team size (4-6), B.Tech requirement, problem tracks, or registration...',
  },
  {
    id: 'mentor',
    label: '🩺 Vet / Mentor',
    subject: 'Veterinary Mentorship & Jury Enquiry',
    placeholder: 'Interested in mentoring squads or joining the clinical evaluation panel at GADVASU...',
  },
  {
    id: 'partner',
    label: '🤝 Partner / Sponsor',
    subject: 'Partnership & Institutional Support',
    placeholder: 'Let’s collaborate on hardware kits, incubation grants, or institutional participation...',
  },
];

export default function Contact() {
  const [persona, setPersona] = useState(CONTACT_PERSONAS[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(OFFICIAL_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Enter your name';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Enter a valid email';
    }
    if (!formData.message.trim()) errs.message = 'Write a short message';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSent(true);
    try {
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#00F0FF', '#818CF8', '#10B981'],
      });
    } catch {
      // safe no-op
    }
  };

  const mailtoHref = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
    persona.subject
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-16 text-[#94A3B8] relative overflow-hidden">
      {/* Compact Header */}
      <section className="relative pt-10 pb-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-3">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>HIVE 2K27 DESK</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display leading-tight">
          Let&apos;s Talk{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
            Animal Tech.
          </span>
        </h1>
        <p className="mt-2 text-sm text-[#94A3B8] max-w-lg mx-auto">
          Fast answers for squads, mentors, and partners heading to GADVASU, Ludhiana.
        </p>
      </section>

      {/* Top 3 Vibrant Action Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Direct Email */}
          <div
            style={{ background: 'linear-gradient(145deg, #0284C7 0%, #2563EB 60%, #1E1B4B 100%)' }}
            className="preserve-white rounded-3xl p-5 border border-white/25 text-white flex flex-col justify-between gap-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                Direct Email
              </span>
              <Mail className="w-5 h-5 text-cyan-200" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-black font-display truncate">{OFFICIAL_EMAIL}</div>
              <div className="text-xs text-white/80 mt-0.5">Typical reply within 24–48 hrs</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-full bg-white text-[#080C14] text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer hover:scale-105 transition-transform"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
              </button>
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="px-3.5 py-1.5 rounded-full bg-black/25 border border-white/25 text-xs font-mono font-bold text-white hover:bg-black/40 transition-colors"
              >
                Mail App →
              </a>
            </div>
          </div>

          {/* Card 2: Venue */}
          <div
            style={{ background: 'linear-gradient(145deg, #7C3AED 0%, #4F46E5 60%, #1E1B4B 100%)' }}
            className="preserve-white rounded-3xl p-5 border border-white/25 text-white flex flex-col justify-between gap-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                Venue Partner
              </span>
              <MapPin className="w-5 h-5 text-violet-200" />
            </div>
            <div>
              <div className="text-base font-black font-display">GADVASU Campus</div>
              <div className="text-xs text-white/80 mt-0.5">Ferozepur Rd, Ludhiana, Punjab 141004</div>
            </div>
            <a
              href="https://maps.google.com/?q=Guru+Angad+Dev+Veterinary+and+Animal+Sciences+University+Ludhiana"
              target="_blank"
              rel="noreferrer"
              className="w-fit px-3.5 py-1.5 rounded-full bg-white text-[#080C14] text-xs font-mono font-bold inline-flex items-center gap-1.5 hover:scale-105 transition-transform"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Card 3: Organiser & Socials */}
          <div
            style={{ background: 'linear-gradient(145deg, #059669 0%, #0D9488 60%, #042F2E 100%)' }}
            className="preserve-white rounded-3xl p-5 border border-white/25 text-white flex flex-col justify-between gap-4 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                Organised By
              </span>
              <div className="w-8 h-8 rounded-xl bg-black/25 border border-white/20 p-1 flex items-center justify-center">
                <PashuVaaniIcon className="w-full h-full object-contain" alt="PashuVaani" />
              </div>
            </div>
            <div>
              <div className="text-base font-black font-display">PashuVaani Tech Pvt. Ltd.</div>
              <a
                href="https://pashuvaani.com/"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-emerald-100 hover:underline inline-flex items-center gap-1 mt-0.5"
              >
                <span>pashuvaani.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/pashuvaani.ai?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-black/25 border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#080C14] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://share.google/V77pZZ2ULfXzuzRHy"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-black/25 border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#080C14] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 2-Column Interactive Split: Smart Message Composer + Live Campus Map */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Smart Persona Message Composer */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                  Send a Quick Note
                </h2>
                <p className="text-xs text-[#94A3B8] mt-0.5">
                  Choose who you&apos;re reaching out as so we route it fast.
                </p>
              </div>

              {/* Persona Switcher */}
              <div className="flex flex-wrap gap-2">
                {CONTACT_PERSONAS.map((item) => {
                  const active = persona.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setPersona(item);
                        setIsSent(false);
                      }}
                      className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-md'
                          : 'bg-[#080C14] text-[#CBD5E1] border-white/15 hover:border-[#00F0FF]/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {isSent ? (
                  <motion.div
                    key="sent-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 rounded-2xl bg-[#080C14] border border-[#00F0FF]/40 text-center space-y-4"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-black text-white font-display">
                        Ready to Dispatch!
                      </h3>
                      <p className="text-xs text-[#94A3B8]">
                        Launch your mail app to send directly to <strong className="text-[#00F0FF]">{OFFICIAL_EMAIL}</strong>.
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      <a
                        href={mailtoHref}
                        className="px-5 py-2.5 rounded-full text-xs font-mono font-bold bg-[#00F0FF] text-[#080C14] inline-flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Send via Mail App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSent(false);
                          setFormData({ name: '', email: '', message: '' });
                        }}
                        className="px-4 py-2.5 rounded-full text-xs font-mono font-bold bg-[#0F172A] border border-white/15 text-[#94A3B8] cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-3.5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your Name *"
                          className="w-full px-4 py-3 rounded-2xl bg-[#080C14] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                        />
                        {errors.name && <p className="text-rose-400 text-[11px] mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Your Email *"
                          className="w-full px-4 py-3 rounded-2xl bg-[#080C14] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                        />
                        {errors.email && <p className="text-rose-400 text-[11px] mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <textarea
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder={persona.placeholder}
                        className="w-full px-4 py-3 rounded-2xl bg-[#080C14] border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all resize-none"
                      />
                      {errors.message && <p className="text-rose-400 text-[11px] mt-1">{errors.message}</p>}
                    </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Venue & Organisation Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* Organiser Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
                <Building2 className="w-4 h-4" />
                <span>ORGANISER</span>
              </div>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display">
                PashuVaani Tech Private Limited
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Pioneering technology that transforms animal healthcare, disease surveillance, and dairy farmer economics.
              </p>
              <div className="pt-1 flex flex-col space-y-2 text-xs font-mono">
                <a
                  href="https://pashuvaani.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#00F0FF] hover:underline flex items-center gap-1.5"
                >
                  <span>Website: https://pashuvaani.com/</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Live Embedded GADVASU Campus Map */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-4 sm:p-5 border border-white/15 flex flex-col justify-between gap-3">
            <div className="relative flex-1 min-h-[280px] rounded-2xl overflow-hidden border border-white/10 bg-[#080C14]">
              <iframe
                title="GADVASU Ludhiana Campus Map"
                src="https://maps.google.com/maps?q=Guru%20Angad%20Dev%20Veterinary%20and%20Animal%20Sciences%20University%20Ludhiana&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-mono">
              <span className="text-[#CBD5E1] font-semibold">
                📍 GADVASU Auditorium · Ludhiana, Punjab
              </span>
              <span className="text-[#00F0FF] font-bold">
                🚆 ~15 min from Ludhiana Jn
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
