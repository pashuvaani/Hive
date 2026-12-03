import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Activity,
  Stethoscope,
  Clock,
  Calendar,
  MapPin,
  Lightbulb,
  Users,
  HelpCircle,
  Cpu,
} from 'lucide-react';
import NeuralCanvas from '../components/NeuralCanvas';
import LogoMarquee from '../components/LogoMarquee';
import BioScanner from '../components/BioScanner';
import PashuTrustStrip from '../components/PashuTrustStrip';

const TRACK_SPOTLIGHTS = [
  {
    id: 'cat-01',
    code: 'CAT-01',
    title: 'Innovation & Assistive Tech',
    shortDesc: 'Zero-restraint hospital & field hardware.',
    icon: Activity,
    gradient: 'linear-gradient(135deg, #0284C7 0%, #0369A1 55%, #0F172A 100%)',
    accent: '#38BDF8',
    count: '4 Official Statements (INN-01..04)',
    headline: 'Mechanical & IoT Care Without Clinical Trauma',
    summary:
      'Reimagine how vets lift recumbent cattle, stabilize equine fractures, monitor shelter comfort, and adjust canine wheelchairs as pets recover.',
    featuredMission: 'Low-Stress Mechanical Dairy Cattle Lifter & Smart Hospital Harness',
    tags: ['Biomechanics', 'Actuators', 'ESP32 Sensors', 'Smart Shelter'],
  },
  {
    id: 'cat-02',
    code: 'CAT-02',
    title: 'Diagnostics & IoT Screening',
    shortDesc: 'Edge vision, thermal & acoustic triage.',
    icon: Stethoscope,
    gradient: 'linear-gradient(135deg, #7C3AED 0%, #4F46E5 55%, #1E1B4B 100%)',
    accent: '#A78BFA',
    count: '4 Official Statements (DIA-01..04)',
    headline: 'Spot Outbreaks 48 Hours Before Fever Breaks',
    summary:
      'Build smartphone vision screeners for Lumpy Skin Disease, thermal mastitis triage, continuous estrus wearables, and gait lameness AI.',
    featuredMission: 'Offline Smartphone Lumpy Skin & Mastitis Edge-Vision Triage',
    tags: ['Computer Vision', 'Edge AI', 'Thermal IR', 'Wearables'],
  },
  {
    id: 'cat-03',
    code: 'CAT-03',
    title: 'Nutrition & Feed Systems',
    shortDesc: 'Precision rations, intake & milk safety.',
    icon: Lightbulb,
    gradient: 'linear-gradient(135deg, #059669 0%, #0D9488 55%, #042F2E 100%)',
    accent: '#34D399',
    count: '4 Official Statements (NUT-01..04)',
    headline: 'Cut Farm Feed Waste & Boost Herd Resilience',
    summary:
      'Engineer regional least-cost ration optimizers, RFID bunk intake controllers, transition-cow ketosis alerts, and custom pet nutrition engines.',
    featuredMission: 'Regional Least-Cost Dairy Ration & Methane Optimizer',
    tags: ['Optimization', 'RFID Hardware', 'Biomarkers', 'Agri-Supply'],
  },
  {
    id: 'cat-04',
    code: 'CAT-04',
    title: 'Open Category & Moonshots',
    shortDesc: 'Bio-acoustics, biorefineries & wildcards.',
    icon: Sparkles,
    gradient: 'linear-gradient(135deg, #DB2777 0%, #9333EA 55%, #1E1B4B 100%)',
    accent: '#F472B6',
    count: '4 Core + 6 Moonshots',
    headline: 'Uncharted Frontiers Across One Health',
    summary:
      'Pitch wild interdisciplinary breakthroughs — from barn cough acoustic radar and manure biorefineries to Indigenous breed genomics.',
    featuredMission: 'Bio-Acoustic Barn Cough Radar + Zero-Waste Dairy Biorefinery',
    tags: ['Audio FFT', 'One Health', 'Biorefinery', 'Genomics'],
  },
];

const TELEMETRY_ITEMS = [
  { label: 'DATES', value: 'TBA', sub: 'Announcing Soon' },
  { label: 'SPRINT DURATION', value: '48 Hours', sub: 'Non-Stop Build' },
  { label: 'HOST CAMPUS', value: 'GADVASU', sub: 'Ludhiana, Punjab' },
  { label: 'REGISTRATION', value: 'Open Now', sub: '4–6 Member Squads' },
];

const QUICK_PORTALS = [
  {
    title: '48-Hour Experience',
    sub: 'Scrub Hour 00 kickoff through Demo Day & incubation',
    to: '/experience',
    icon: Clock,
    cta: 'Scrub Timeline',
    pill: '00H → 48H',
  },
  {
    title: 'Squad Reactor Lab',
    sub: 'Mix Vets, AI Engineers, IoT Makers & Product Designers',
    to: '/participants',
    icon: Users,
    cta: 'Test Squad Fit',
    pill: '4–6 SEATS',
  },
  {
    title: 'Unfiltered FAQ Deck',
    sub: '15 honest answers on Wi-Fi, food, hardware & judging',
    to: '/faq',
    icon: HelpCircle,
    cta: 'Pick a Card',
    pill: '15 CARDS',
  },
];

export default function Home() {
  const [activeTrackIdx, setActiveTrackIdx] = useState(0);
  const activeTrack = TRACK_SPOTLIGHTS[activeTrackIdx];
  const ActiveTrackIcon = activeTrack.icon;

  return (
    <div className="relative min-h-screen bg-[#080C14] cyber-bg overflow-hidden text-[#94A3B8]">
      {/* ========================================================
          TOP CONTINUOUS PARTNER & ECOSYSTEM LOGO MARQUEE
          ======================================================== */}
      <LogoMarquee />

      {/* ========================================================
          1. HERO STAGE + BIO-SCANNER + LIVE TELEMETRY BAR
          ======================================================== */}
      <section className="relative pt-7 pb-10 lg:pt-10 lg:pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <NeuralCanvas />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F172A]/90 border border-[#00F0FF]/45 shadow-[0_0_20px_rgba(0,198,255,0.18)] text-[10px] sm:text-xs font-mono font-bold tracking-widest text-[#00F0FF] uppercase whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse shrink-0" />
              <span>INNOVATE • COLLABORATE • BUILD</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-black tracking-tight text-white font-display leading-[1.01]">
              WHERE CODE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
                MEETS CARE.
              </span>
            </h1>

            <div className="space-y-2.5 max-w-xl">
              <p className="text-base sm:text-xl font-bold text-white leading-snug">
                Vets know the clinical reality. Engineers know how to build.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#818CF8]">
                  48 hours inside India’s premier veterinary campus.
                </span>
              </p>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Organised by <strong className="text-white">PashuVaani Tech Pvt. Ltd.</strong> in collaboration with <strong className="text-white">GADVASU, Ludhiana</strong> — turning real animal-health challenges into field-ready prototypes.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/register"
                className="preserve-dark-ink px-7 py-3.5 rounded-full text-xs sm:text-sm font-extrabold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_28px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2 font-display uppercase tracking-wider hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-[#080C14]" />
                <span>Register Your Squad</span>
                <ArrowRight className="w-4 h-4 text-[#080C14]" />
              </Link>

              <Link
                to="/challenges"
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#0F172A] border border-white/15 text-white hover:border-[#00F0FF] transition-all flex items-center gap-2 font-display uppercase tracking-wider group"
              >
                <span>Explore 16 Challenges</span>
                <ArrowRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick inline facts row */}
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#94A3B8] pt-1">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#00F0FF]" /> 48h Sprint
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#818CF8]" /> Dates: TBA
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#10B981]" /> GADVASU, Ludhiana
              </span>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <BioScanner />
          </div>
        </div>

        {/* Open Architectural Key-Stats Ribbon */}
        <div className="mt-10 pt-6 border-t border-white/10 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {TELEMETRY_ITEMS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#94A3B8]">
                {item.label}
              </div>
              <div className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight">
                {item.value}
              </div>
              <div className="text-xs font-mono text-[#00F0FF]">{item.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================
          2. INTERACTIVE BENTO TRACK SPOTLIGHT + EXPLORATION PORTALS
          ======================================================== */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF] mb-1 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>INTERACTIVE TRACK DECK · 16 PROBLEM STATEMENTS</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] font-display">
              4 Domains. Pick Your Arena.
            </h2>
          </div>

          <Link
            to="/challenges"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider shrink-0 w-fit"
          >
            <span>Open Full Dossiers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 12-Col Interactive Split Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch mb-6">
          {/* Left: 4 Interactive Domain Tabs (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {TRACK_SPOTLIGHTS.map((track, idx) => {
              const Icon = track.icon;
              const active = activeTrackIdx === idx;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrackIdx(idx)}
                  onMouseEnter={() => setActiveTrackIdx(idx)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-center justify-between gap-3 group ${
                    active
                      ? 'bg-[#0F172A] border-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.2)]'
                      : 'glass-card border-white/10 hover:border-[#00F0FF]/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${track.accent}20`,
                        border: `1px solid ${track.accent}55`,
                        color: track.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-[#00F0FF]">
                          {track.code}
                        </span>
                        <span className="text-[10px] font-mono text-[#94A3B8]">
                          · {track.count}
                        </span>
                      </div>
                      <div className="text-sm sm:text-base font-black text-white font-display truncate">
                        {track.title}
                      </div>
                      <div className="text-xs sm:text-sm text-[#94A3B8] truncate">{track.shortDesc}</div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active ? 'text-[#00F0FF] translate-x-1' : 'text-[#94A3B8] group-hover:text-[#00F0FF]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Vibrant Living Track Spotlight Card (7 cols) */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                style={{ background: activeTrack.gradient }}
                className="preserve-white w-full rounded-3xl p-6 sm:p-8 border border-white/25 text-white shadow-2xl flex flex-col justify-between gap-6 relative overflow-hidden"
              >
                <div className="absolute -top-16 -right-16 w-52 h-52 rounded-full bg-white/10 blur-3xl pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-[10px] font-mono font-bold uppercase tracking-wider">
                      {activeTrack.code} · {activeTrack.count}
                    </span>
                    <ActiveTrackIcon className="w-6 h-6 text-white/90" />
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black font-display leading-tight">
                      {activeTrack.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-white/90 leading-relaxed mt-2">
                      {activeTrack.summary}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/25 border border-white/20 space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-cyan-200 font-bold">
                      FEATURED OFFICIAL CHALLENGE
                    </div>
                    <div className="text-base font-bold font-display text-white">
                      {activeTrack.featuredMission}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/20 relative z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {activeTrack.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-xs font-mono font-semibold text-white/95"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/challenges"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#080C14] font-display font-extrabold text-xs uppercase tracking-wider hover:scale-105 transition-transform shrink-0 w-fit shadow-lg"
                  >
                    <span>Inspect Track</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive Hub Portals Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {QUICK_PORTALS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="glass-card glass-card-hover rounded-2xl p-5 border border-white/10 flex flex-col justify-between gap-4 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#080C14] border border-[#00F0FF]/35 flex items-center justify-center text-[#00F0FF] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-[10px] font-mono font-bold text-[#00F0FF]">
                    {item.pill}
                  </span>
                </div>

                <div>
                  <h4 className="text-base sm:text-lg font-black text-white font-display group-hover:text-[#00F0FF] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#94A3B8] mt-1 leading-relaxed">{item.sub}</p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#00F0FF]">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          3. PARTNERS & INCUBATION GUARANTEE
          ======================================================== */}
      <PashuTrustStrip />

      {/* ========================================================
          4. HIGH-CONTRAST FINAL GRADIENT CTA POSTER
          ======================================================== */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          style={{ background: 'linear-gradient(135deg, #0284C7 0%, #4F46E5 55%, #1E1B4B 100%)' }}
          className="preserve-white rounded-3xl p-8 sm:p-12 border border-white/25 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="space-y-2 text-center md:text-left relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-black/25 border border-white/20 text-[10px] font-mono font-bold uppercase tracking-widest">
              48 HOURS · PASHUVAANI × GADVASU
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-display leading-tight">
              THE FUTURE OF ANIMAL HEALTH NEEDS YOU.
            </h2>
            <p className="text-xs sm:text-sm text-cyan-100 font-medium">
              Bring your clinical insight, AI stack, or hardware rig to Ludhiana. Leave with validated real-world impact.
            </p>
          </div>

          <Link
            to="/register"
            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-full font-extrabold bg-white text-[#080C14] hover:scale-105 transition-transform shadow-xl font-display uppercase tracking-widest text-xs sm:text-sm shrink-0"
          >
            <Sparkles className="w-4 h-4 text-[#0284C7]" />
            <span>JOIN THE HIVE</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
