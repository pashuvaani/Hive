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
  Code2,
  Cpu,
  Layers,
} from 'lucide-react';
import OneHealthVisual from '../components/OneHealthVisual';
import { PashuVaaniWordmark, NvidiaLogoMark, VliifLogoMark, XyzLogoMark } from '../components/BrandMarks';

const CONVERGENCE_STEPS = [
  {
    id: 'clinical',
    label: '01 · Clinical Reality',
    icon: Stethoscope,
    headline: 'Animals cannot explain what hurts.',
    body: 'Veterinarians at clinics and village farms diagnose mastitis, lameness, and heat stress under immense time pressure — often without automated triage, rugged sensors, or continuous monitoring tools.',
    highlight: 'GADVASU faculty & vet students anchor every team in biological truth.',
  },
  {
    id: 'tech',
    label: '02 · Engineering Velocity',
    icon: Cpu,
    headline: 'Brilliant code rarely touches real farms.',
    body: 'Developers build computer vision, acoustic models, and IoT hardware every weekend — yet without anatomical domain ground truth or clinical validation, promising apps stay stuck in pitch decks.',
    highlight: 'Builders partner directly with vets so prototypes work in real animal hospitals.',
  },
  {
    id: 'fusion',
    label: '03 · 48h Convergence',
    icon: Layers,
    headline: '48 hours where both worlds collide.',
    body: 'Inside Guru Angad Dev Veterinary & Animal Sciences University (Ludhiana), mixed squads of clinicians, coders, and researchers design, prototype, and test deployable solutions backed by PashuVaani.',
    highlight: 'Top teams enter post-hackathon incubation & university field pilot pathways.',
  },
];

const MANIFESTO_CARDS = [
  {
    tag: 'MISSION',
    title: 'Put Vets & Builders in One Room',
    desc: 'Break the wall between clinical medicine and software engineering so real animal-health challenges get practical, tested fixes in 48 hours.',
    icon: Compass,
    gradient: 'linear-gradient(145deg, #0284C7 0%, #0369A1 65%, #0F172A 100%)',
  },
  {
    tag: 'VISION',
    title: 'Preventive Care Across Every Herd & Home',
    desc: 'Make early diagnostic screening, smart nutrition, and zero-restraint hospital tooling accessible from campus clinics to rural smallholder dairies.',
    icon: Eye,
    gradient: 'linear-gradient(145deg, #7C3AED 0%, #4F46E5 65%, #1E1B4B 100%)',
  },
  {
    tag: 'PHILOSOPHY',
    title: 'Zero Hype. Build What Survives the Barn.',
    desc: 'No trendy buzzword wrappers or fragile slideware. Every project is judged on clinical validity, affordable hardware cost, and animal comfort.',
    icon: Lightbulb,
    gradient: 'linear-gradient(145deg, #059669 0%, #0D9488 65%, #042F2E 100%)',
  },
];

export default function About() {
  const [stepId, setStepId] = useState('clinical');
  const activeStep = CONVERGENCE_STEPS.find((s) => s.id === stepId) || CONVERGENCE_STEPS[0];
  const StepIcon = activeStep.icon;

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      {/* 1. Crisp Editorial Centered Hero */}
      <section className="relative pt-10 pb-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ABOUT HIVE 2K27 · GADVASU LUDHIANA</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05] tracking-tight max-w-4xl mx-auto">
          Ideas that Heal.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8]">
            Tech that Transforms.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
          India’s interdisciplinary 48-hour animal health hackathon uniting veterinary scientists, AI builders, and hardware makers at GADVASU.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            to="/register"
            className="preserve-dark-ink inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
          >
            <span>Register Your Squad</span>
            <ArrowRight className="w-4 h-4 text-[#080C14]" />
          </Link>
          <Link
            to="/challenges"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold bg-[#0F172A] border border-white/15 text-[#FFFFFF] hover:border-[#00F0FF] transition-all text-xs sm:text-sm font-display uppercase tracking-wider"
          >
            <span>Browse 16 Challenges</span>
          </Link>
        </div>
      </section>

      {/* 2. Unified Interactive Feature Showcase (Image Left + Convergence Tabs Right) */}
      <section className="py-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-[32px] border border-white/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
          {/* Left Visual Poster (5 cols) */}
          <div className="preserve-white lg:col-span-5 relative min-h-[300px] lg:min-h-[430px] bg-[#080C14]">
            <img
              src="/images/hero-dog.jpg"
              alt="HIVE Veterinary Innovation Showcase"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/25 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#080C14]/85 backdrop-blur-md border border-white/20 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
                  PASHUVAANI × GADVASU
                </div>
                <div className="text-base font-black text-white font-display">
                  Where Code Meets Care
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-xs font-mono font-bold text-emerald-300 shrink-0">
                48H
              </span>
            </div>
          </div>

          {/* Right Interactive Convergence Story (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Clickable Tabs */}
              <div className="flex flex-wrap gap-2">
                {CONVERGENCE_STEPS.map((s) => {
                  const active = s.id === stepId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setStepId(s.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border ${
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#00F0FF]/15 border border-[#00F0FF]/35 flex items-center justify-center text-[#00F0FF]">
                      <StepIcon className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white font-display leading-tight">
                      {activeStep.headline}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {activeStep.body}
                  </p>

                  <div className="p-4 rounded-2xl bg-[#080C14]/70 border border-[#00F0FF]/25 text-xs sm:text-sm font-mono text-[#00F0FF]">
                    {activeStep.highlight}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Inline Key Stats */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-lg font-black text-white font-display">48 Hours</div>
                <div className="text-xs font-mono text-[#94A3B8]">Live Campus Sprint</div>
              </div>
              <div>
                <div className="text-lg font-black text-white font-display">16 Tracks</div>
                <div className="text-xs font-mono text-[#94A3B8]">Real Problems</div>
              </div>
              <div>
                <div className="text-lg font-black text-white font-display">4–6 Seats</div>
                <div className="text-xs font-mono text-[#94A3B8]">Mixed Teams</div>
              </div>
              <div>
                <div className="text-lg font-black text-[#00F0FF] font-display">Incubation</div>
                <div className="text-xs font-mono text-[#94A3B8]">Pilot Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive One Health Triad */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF] mb-1">
              INTERACTIVE MANIFESTO
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] font-display">
              The One Health Triad
            </h2>
          </div>
          <p className="text-sm text-[#94A3B8] max-w-md">
            Explore how animal health innovation connects directly to public health, safer food, and a sustainable planet.
          </p>
        </div>

        <OneHealthVisual />
      </section>

      {/* 4. Mission, Vision, Philosophy Gradient Cards */}
      <section className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MANIFESTO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.tag}
                style={{ background: card.gradient }}
                className="preserve-white rounded-3xl p-7 border border-white/25 text-white shadow-xl flex flex-col justify-between gap-5 relative overflow-hidden"
              >
                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-xs font-mono font-bold uppercase tracking-wider">
                      {card.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black font-display leading-snug">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm text-white/90 leading-relaxed relative z-10 pt-3 border-t border-white/20">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Collaborative Synergy — Why HIVE? */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            COLLABORATIVE SYNERGY
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            WHY HIVE? WHY NOT JUST DO YOUR OWN THING?
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Because a vet can't be expected to know every line of code. And a coder can't be expected to know everything about animal health. But put them together, add a researcher who keeps asking "Where's the evidence?", and suddenly, the conversation gets interesting.
          </p>
          <p className="text-xs font-mono text-[#818CF8] font-semibold uppercase tracking-wider">
            Different brains. Different skills. One shared mission.
          </p>
        </div>

        {/* 3 Visual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Pillar 1 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#818CF8]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#080C14] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] mb-5 shadow-[0_0_15px_rgba(0,198,255,0.2)]">
                <Stethoscope className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                PILLAR 01
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Veterinary Knowledge
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Understand the problems. Bring clinical ground truth, pathology insight, herd behavior, and the real friction points that farmers and veterinarians encounter daily.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#818CF8] font-semibold">
              → Identifying what actually matters
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#00F0FF]/40 flex flex-col justify-between bg-gradient-to-b from-[#0F172A] to-[#080C14]">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] mb-5 electric-glow">
                <Code2 className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                PILLAR 02
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Technology & AI
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Build innovative solutions. Neural networks, embedded IoT sensors, computer vision, mobile diagnostic workflows, and low-power hardware that turns theory into real functioning prototypes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#00F0FF] font-semibold">
              → Transforming ideas into execution
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#818CF8]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#080C14] border border-[#818CF8]/40 flex items-center justify-center text-[#818CF8] mb-5 shadow-[0_0_15px_rgba(110,198,255,0.2)]">
                <Compass className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#818CF8] tracking-wider uppercase">
                PILLAR 03
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Research & Engineering
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Validate and improve ideas. Ask the critical "where's the evidence?", design statistical field trials, ensure biocompatibility, and test solutions under realistic agricultural conditions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#818CF8] font-semibold">
              → Ensuring scientific validity
            </div>
          </div>

        </div>
      </section>

      {/* 5. Organisers & Ecosystem Partners */}
      <section className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            ORGANISERS &amp; ECOSYSTEM
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] font-display">
            Backed By Leaders in Animal Health &amp; AI
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <div className="glass-card glass-card-hover rounded-3xl p-7 border border-[#00F0FF]/30 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
                <Building2 className="w-4 h-4 shrink-0" />
                <span>ORGANISER</span>
              </div>
              <div className="h-12 flex items-center">
                <PashuVaaniWordmark className="h-11 w-auto object-contain" alt="PashuVaani Tech Pvt. Ltd." />
              </div>
              <h3 className="text-lg font-bold text-[#FFFFFF] font-display leading-snug">
                PashuVaani Tech Private Limited
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Animal healthcare technology enterprise modernizing livestock health, disease surveillance, veterinary diagnostic telemetry, and farmer advisory across India.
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

          <div className="glass-card glass-card-hover rounded-3xl p-7 border border-[#818CF8]/30 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#818CF8] uppercase">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>INCUBATION &amp; VENUE</span>
              </div>
              <div className="h-12 flex items-center">
                <VliifLogoMark className="h-12 w-auto object-contain" alt="VLIIF" />
              </div>
              <h3 className="text-lg font-bold text-[#FFFFFF] font-display leading-snug">
                VLIIF · GADVASU, Ludhiana
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Vety &amp; Livestock Innovation and Incubation Foundation supporting clinical validation, veterinary mentorship, and livestock testbeds at Ludhiana.
              </p>
            </div>
            <div className="text-xs font-mono text-[#818CF8] pt-1">
              Ludhiana, Punjab, India
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-3xl p-7 border border-lime-500/30 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-lime-500 uppercase">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>TECH ECOSYSTEM</span>
              </div>
              <div className="h-12 flex items-center">
                <NvidiaLogoMark className="h-11 w-auto object-contain" alt="NVIDIA" />
              </div>
              <h3 className="text-lg font-bold text-[#FFFFFF] font-display leading-snug">
                NVIDIA AI Ecosystem
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Accelerated computing and edge-AI intelligence supporting real-time veterinary imaging, bio-acoustics, and livestock telemetry innovation built at HIVE 2K27.
              </p>
            </div>
            <div className="text-xs font-mono text-lime-500 pt-1">
              Edge AI · Accelerated Compute
            </div>
          </div>

          <div className="glass-card glass-card-hover rounded-3xl p-7 border border-purple-500/30 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-400 uppercase">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>DOMAIN PARTNER</span>
              </div>
              <div className="h-12 flex items-center">
                <XyzLogoMark className="h-10 w-auto object-contain" alt=".xyz" />
              </div>
              <h3 className="text-lg font-bold text-[#FFFFFF] font-display leading-snug">
                .xyz Domains
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Supporting builders and innovators at HIVE 2K27 to ship live digital platforms and animal-health prototypes onto the web.
              </p>
            </div>
            <div className="text-xs font-mono text-purple-400 pt-1">
              Digital Identity · Builder Stack
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
