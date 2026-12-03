import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Activity,
  Stethoscope,
  Clock,
  Calendar,
  MapPin,
  Lightbulb,
  Cpu,
  Users,
  Compass,
  HelpCircle,
} from 'lucide-react';
import NeuralCanvas from '../components/NeuralCanvas';
import LogoMarquee from '../components/LogoMarquee';
import BioScanner from '../components/BioScanner';
import PashuTrustStrip from '../components/PashuTrustStrip';

const TELEMETRY_ITEMS = [
  { label: 'DATES', value: 'TBA', sub: 'Announcing Soon' },
  { label: 'SPRINT DURATION', value: '48 Hours', sub: 'Non-Stop Build' },
  { label: 'HOST CAMPUS', value: 'GADVASU', sub: 'Ludhiana, Punjab' },
  { label: 'REGISTRATION', value: 'Open Now', sub: '4–6 Member Squads' },
];

const DOMAINS = [
  {
    code: '01 · HARDWARE',
    title: 'Innovation & Assistive',
    desc: 'Affordable large-animal lifters, adjustable pet wheelchairs, fracture aids & smart shelters.',
    icon: Activity,
    count: 'INN-01 to INN-04',
    accent: '#00F0FF',
  },
  {
    code: '02 · VISION & IOT',
    title: 'Diagnostics & Screening',
    desc: 'Edge-AI Lumpy Skin & mastitis triage, vitals telemetry, heatstroke alerts & lameness scoring.',
    icon: Stethoscope,
    count: 'DIA-01 to DIA-04',
    accent: '#818CF8',
  },
  {
    code: '03 · NUTRITION',
    title: 'Nutrition & Feed Systems',
    desc: 'Least-cost dairy ration optimization, RFID feed control, ketosis alerts & pet diet sync.',
    icon: Lightbulb,
    count: 'NUT-01 to NUT-04',
    accent: '#10B981',
  },
  {
    code: '04 · MOONSHOTS',
    title: 'Open & Bio-Acoustics',
    desc: 'Barn cough AI, non-invasive thermal triage, circular manure biorefineries & native breeds.',
    icon: Sparkles,
    count: '4 Core + 6 Moonshots',
    accent: '#F59E0B',
  },
];

const QUICK_PORTALS = [
  {
    to: '/about',
    title: 'Why HIVE & One Health',
    sub: 'Vision, campus & PashuVaani',
    icon: Compass,
  },
  {
    to: '/experience',
    title: '48h Sprint Timeline',
    sub: 'From kickoff to incubation',
    icon: Clock,
  },
  {
    to: '/participants',
    title: 'Build Your Squad',
    sub: 'Vets + Engineers + Creators',
    icon: Users,
  },
  {
    to: '/faq',
    title: 'Unfiltered FAQ',
    sub: 'Honest rules & survival tips',
    icon: HelpCircle,
  },
];

export default function Home() {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const activeDomain = DOMAINS[activeDomainIdx] || DOMAINS[0];
  const ActiveDomainIcon = activeDomain.icon;

  return (
    <div className="relative min-h-screen bg-[#080C14] cyber-bg overflow-hidden text-[#94A3B8]">
      {/* Top Continuous Partner & Ecosystem Logo Marquee */}
      <LogoMarquee />

      {/* ========================================================
          1. HERO STAGE + BIO-SCANNER + KEY-STATS TELEMETRY RIBBON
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
          2. COMPACT INTERACTIVE TRACK DECK + EXPLORATION PORTALS
          ======================================================== */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

        {/* Interactive 4-Domain Deck Selector + Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {DOMAINS.map((domain, idx) => {
              const Icon = domain.icon;
              const isSelected = idx === activeDomainIdx;
              return (
                <button
                  key={domain.code}
                  type="button"
                  onClick={() => setActiveDomainIdx(idx)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#0F172A] border-[#00F0FF]/60 shadow-[0_0_20px_rgba(0,240,255,0.14)]'
                      : 'bg-[#0F172A]/45 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${domain.accent}18`,
                        color: domain.accent,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold text-[#94A3B8] uppercase">
                        {domain.code}
                      </div>
                      <div className="text-sm font-bold text-white font-display truncate">
                        {domain.title}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#00F0FF] translate-x-0.5' : 'text-[#64748B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/30 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[11px] font-mono font-bold text-[#00F0FF]">
                  {activeDomain.count}
                </span>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${activeDomain.accent}20`,
                    color: activeDomain.accent,
                  }}
                >
                  <ActiveDomainIcon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
                {activeDomain.title}
              </h3>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {activeDomain.desc}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-[#94A3B8]">
                Vets + Engineers + Creators collaborate live for 48 hours.
              </span>
              <Link
                to="/challenges"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F0FF] hover:underline"
              >
                <span>Inspect Problem Statements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Quick Exploration Portals to Dedicated Pages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
          {QUICK_PORTALS.map((portal) => {
            const PortalIcon = portal.icon;
            return (
              <Link
                key={portal.to}
                to={portal.to}
                className="glass-card glass-card-hover rounded-2xl p-4 border border-white/10 flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/25 flex items-center justify-center text-[#00F0FF] shrink-0">
                    <PortalIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white font-display group-hover:text-[#00F0FF] transition-colors truncate">
                      {portal.title}
                    </div>
                    <div className="text-xs text-[#94A3B8] truncate">{portal.sub}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#00F0FF] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          3. ORGANISERS & INCUBATION TRUST STRIP
          ======================================================== */}
      <PashuTrustStrip />

      {/* ========================================================
          4. COMPACT FINAL CTA
          ======================================================== */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1E293B]/60 via-[#080C14] to-[#0F172A] p-8 sm:p-14 border border-[#00F0FF]/45 text-center shadow-[0_0_50px_rgba(0,198,255,0.22)]">
          <div className="max-w-2xl mx-auto space-y-5 relative z-10">
            <h2 className="text-2xl sm:text-5xl font-black text-[#FFFFFF] font-display leading-[1.08]">
              THE FUTURE OF ANIMAL HEALTH NEEDS YOU.
            </h2>

            <p className="text-sm sm:text-lg text-[#00F0FF] font-medium italic">
              Ideas that heal. Technology that transforms. People who make it happen.
            </p>

            <div className="pt-1">
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all duration-300 font-display uppercase tracking-widest text-xs sm:text-sm transform hover:-translate-y-0.5 shadow-[0_0_25px_rgba(0,198,255,0.45)] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#080C14]" />
                <span>JOIN THE HIVE</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
