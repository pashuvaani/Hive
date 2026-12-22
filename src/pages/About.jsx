import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  MapPin,
  Sparkles,
  Compass,
  Eye,
  Lightbulb,
  ArrowRight,
  ExternalLink,
  Stethoscope,
  Cpu,
  Layers,
  HeartPulse,
} from 'lucide-react';
import { PashuVaaniWordmark, NvidiaLogoMark, VliifLogoMark, XyzLogoMark } from '../components/BrandMarks';

const CONVERGENCE_STEPS = [
  {
    id: 'clinical',
    label: '01 · Clinical Reality',
    icon: Stethoscope,
    headline: 'Animals cannot explain what hurts.',
    body: 'Veterinarians diagnose mastitis, lameness, and heat stress under immense time pressure. GADVASU faculty & vet students anchor every squad in biological truth.',
    highlight: 'Real hospital & farm friction points guide every prototype.',
  },
  {
    id: 'tech',
    label: '02 · Tech & Research',
    icon: Cpu,
    headline: 'Code & science built for real barns.',
    body: 'Builders pair edge-AI, vision, acoustics, and IoT sensors with veterinary researchers who validate evidence and animal comfort in clinical environments.',
    highlight: 'Vets + Engineers + Researchers collaborating in one squad.',
  },
  {
    id: 'one-health',
    label: '03 · One Health',
    icon: HeartPulse,
    headline: 'Animal, human & planet health are one.',
    body: '75% of emerging human infectious diseases originate in animals. Smarter livestock telemetry protects farmers, food safety, antibiotic efficacy, and climate balance.',
    highlight: 'Healthy herds · Safer food · Sustainable ecosystems.',
  },
  {
    id: 'fusion',
    label: '04 · 48h Sprint',
    icon: Layers,
    headline: '48 hours from idea to field-ready MVP.',
    body: 'Inside GADVASU Ludhiana, mixed teams prototype, test, and pitch deployable animal-health solutions backed by PashuVaani and VLIIF incubation pathways.',
    highlight: 'Top teams unlock university field pilots & incubation support.',
  },
];

const MANIFESTO_CARDS = [
  {
    tag: 'MISSION',
    title: 'Put Vets & Builders in One Room',
    desc: 'Bridge clinical medicine and engineering so real animal-health problems get practical, tested fixes in 48 hours.',
    icon: Compass,
    gradient: 'linear-gradient(145deg, #0284C7 0%, #0369A1 65%, #0F172A 100%)',
  },
  {
    tag: 'VISION',
    title: 'Preventive Care Across Every Herd & Home',
    desc: 'Make early diagnostic screening, smart nutrition, and gentle clinical tooling accessible from campus hospitals to rural farms.',
    icon: Eye,
    gradient: 'linear-gradient(145deg, #7C3AED 0%, #4F46E5 65%, #1E1B4B 100%)',
  },
  {
    tag: 'PHILOSOPHY',
    title: 'Zero Hype. Build What Survives the Barn.',
    desc: 'No fragile slideware. Every solution is judged on clinical validity, affordability, and real animal welfare.',
    icon: Lightbulb,
    gradient: 'linear-gradient(145deg, #059669 0%, #0D9488 65%, #042F2E 100%)',
  },
];

export default function About() {
  const [stepId, setStepId] = useState('clinical');
  const activeStep = CONVERGENCE_STEPS.find((s) => s.id === stepId) || CONVERGENCE_STEPS[0];
  const StepIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-14 text-[#94A3B8] relative overflow-hidden">
      {/* 1. Compact Hero */}
      <section className="relative pt-8 pb-5 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ABOUT HIVE 2K27 &amp; ONE HEALTH · GADVASU, LUDHIANA</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display leading-[1.06] tracking-tight max-w-3xl mx-auto">
          Ideas that Heal.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
            Tech that Transforms.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          India’s 48-hour interdisciplinary animal health hackathon uniting veterinary scientists, AI builders, and hardware makers at GADVASU.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            to="/register"
            className="preserve-dark-ink inline-flex items-center gap-2 px-6 py-3 rounded-full font-extrabold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
          >
            <span>Register Your Squad</span>
            <ArrowRight className="w-4 h-4 text-[#080C14]" />
          </Link>
          <Link
            to="/challenges"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold bg-[#0F172A] border border-white/15 text-[#FFFFFF] hover:border-[#00F0FF] transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
          >
            <span>Browse 16 Challenges</span>
          </Link>
        </div>
      </section>

      {/* 2. Interactive Convergence & One Health Showcase */}
      <section className="py-5 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[28px] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
          {/* Left Visual Poster (5 cols) */}
          <div className="preserve-white lg:col-span-5 relative min-h-[250px] lg:min-h-[370px] bg-[#080C14]">
            <img
              src="/images/hero-dog.jpg"
              alt="HIVE Veterinary Innovation Showcase"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#080C14]/85 backdrop-blur-md border border-white/20 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                  PASHUVAANI × GADVASU
                </div>
                <div className="text-sm sm:text-base font-black text-white font-display">
                  Where Code Meets Care
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-mono font-bold text-emerald-300 shrink-0">
                48H
              </span>
            </div>
          </div>

          {/* Right Interactive Tabs (7 cols) */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {CONVERGENCE_STEPS.map((s) => {
                  const active = s.id === stepId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStepId(s.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-bold transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-md'
                          : 'bg-[#080C14]/60 text-[#94A3B8] border-white/10 hover:text-white hover:border-[#00F0FF]/40'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00F0FF]/15 border border-[#00F0FF]/35 flex items-center justify-center text-[#00F0FF] shrink-0">
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white font-display leading-tight">
                      {activeStep.headline}
                    </h2>
                  </div>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {activeStep.body}
                  </p>

                  <div className="px-4 py-3 rounded-xl bg-[#080C14]/70 border border-[#00F0FF]/25 text-xs sm:text-sm font-mono text-[#00F0FF]">
                    {activeStep.highlight}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Inline Key Stats */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <div className="text-base sm:text-lg font-black text-white font-display">48 Hours</div>
                <div className="text-[11px] font-mono text-[#94A3B8]">Campus Sprint</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-black text-white font-display">16 Tracks</div>
                <div className="text-[11px] font-mono text-[#94A3B8]">Real Problems</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-black text-white font-display">4–6 Seats</div>
                <div className="text-[11px] font-mono text-[#94A3B8]">Mixed Teams</div>
              </div>
              <div>
                <div className="text-base sm:text-lg font-black text-[#00F0FF] font-display">Incubation</div>
                <div className="text-[11px] font-mono text-[#94A3B8]">Pilot Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission, Vision, Philosophy */}
      <section className="py-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MANIFESTO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.tag}
                style={{ background: card.gradient }}
                className="preserve-white rounded-2xl p-5 sm:p-6 border border-white/25 text-white shadow-xl flex flex-col justify-between gap-4 relative overflow-hidden"
              >
                <div className="space-y-2.5 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/25 border border-white/20 text-[11px] font-mono font-bold uppercase tracking-wider">
                      {card.tag}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black font-display leading-snug">
                    {card.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed relative z-10 pt-2.5 border-t border-white/20">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Organisers & Ecosystem Partners */}
      <section className="py-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 space-y-1.5">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            ORGANISERS &amp; ECOSYSTEM
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-display">
            Backed By Leaders in Animal Health &amp; AI
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-[#00F0FF]/30 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>ORGANISER</span>
              </div>
              <div className="h-10 flex items-center">
                <PashuVaaniWordmark className="h-9 w-auto object-contain" alt="PashuVaani Tech Pvt. Ltd." />
              </div>
              <h3 className="text-base font-bold text-[#FFFFFF] font-display leading-snug">
                PashuVaani Tech Pvt. Ltd.
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Animal healthcare tech enterprise modernizing livestock telemetry, diagnostics, and farmer advisory.
              </p>
            </div>
            <a
              href="https://pashuvaani.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F0FF] hover:underline pt-1"
            >
              <span>Visit pashuvaani.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-[#818CF8]/30 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#818CF8] uppercase">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>INCUBATION &amp; VENUE</span>
              </div>
              <div className="h-10 flex items-center">
                <VliifLogoMark className="h-10 w-auto object-contain" alt="VLIIF" />
              </div>
              <h3 className="text-base font-bold text-[#FFFFFF] font-display leading-snug">
                VLIIF · GADVASU
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Vety &amp; Livestock Innovation and Incubation Foundation enabling clinical validation and testbeds.
              </p>
            </div>
            <div className="text-xs font-mono text-[#818CF8] pt-1">
              Ludhiana, Punjab
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-lime-500/30 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-lime-500 uppercase">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>TECH ECOSYSTEM</span>
              </div>
              <div className="h-10 flex items-center">
                <NvidiaLogoMark className="h-9 w-auto object-contain" alt="NVIDIA" />
              </div>
              <h3 className="text-base font-bold text-[#FFFFFF] font-display leading-snug">
                NVIDIA AI Ecosystem
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Accelerated computing and edge AI for veterinary imaging, bio-acoustics, and livestock telemetry.
              </p>
            </div>
            <div className="text-xs font-mono text-lime-500 pt-1">
              Edge AI · Compute
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-2xl p-5 border border-purple-500/30 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-purple-400 uppercase">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>DOMAIN PARTNER</span>
              </div>
              <div className="h-10 flex items-center">
                <XyzLogoMark className="h-8 w-auto object-contain" alt=".xyz" />
              </div>
              <h3 className="text-base font-bold text-[#FFFFFF] font-display leading-snug">
                .xyz Domains
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Empowering builders at HIVE 2K27 to launch live digital platforms and animal-health prototypes online.
              </p>
            </div>
            <div className="text-xs font-mono text-purple-400 pt-1">
              Digital Identity
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
