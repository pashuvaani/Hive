import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Activity,
  Stethoscope,
  Code2,
  Clock,
  Calendar,
  MapPin,
  Compass,
  Lightbulb
} from 'lucide-react';
import NeuralCanvas from '../components/NeuralCanvas';
import LogoMarquee from '../components/LogoMarquee';
import BioScanner from '../components/BioScanner';
import CyberCountdown from '../components/CyberCountdown';
import FunnyFAQ from '../components/FunnyFAQ';
import PashuTrustStrip from '../components/PashuTrustStrip';

export default function Home() {
  const domains = [
    {
      code: "CATEGORY 1",
      title: "Innovation & Assistive Devices",
      desc: "Affordable large-animal lifters, universal adjustable pet wheelchairs, external fracture-support aids, and climate-responsive smart shelters.",
      icon: Activity,
      count: "4 Problem Statements (INN-01 to INN-04)",
      tag: "HARDWARE & ROBOTICS"
    },
    {
      code: "CATEGORY 2",
      title: "Diagnostics & IoT Screening",
      desc: "Edge-AI Lumpy Skin Disease & subclinical mastitis detection, moving animal vital-sign monitoring, heatstroke alerts, and computer-vision lameness scoring.",
      icon: Stethoscope,
      count: "4 Problem Statements (DIA-01 to DIA-04)",
      tag: "VISION, SENSORS & AI"
    },
    {
      code: "CATEGORY 3",
      title: "Nutrition & Feed Systems",
      desc: "Least-cost livestock ration balancing optimization, RFID individualized feed-dominance control, ketosis prediction, and activity-linked pet nutrition.",
      icon: Lightbulb,
      count: "4 Problem Statements (NUT-01 to NUT-04)",
      tag: "OPTIMIZATION & IOT"
    },
    {
      code: "CATEGORY 4",
      title: "Open Category & Moonshots",
      desc: "Bio-acoustic barn respiratory illness detection, non-invasive thermal intelligence, circular manure biorefineries, and indigenous breed conservation.",
      icon: Sparkles,
      count: "4 Core + 6 Moonshot Themes",
      tag: "INTERDISCIPLINARY MOONSHOTS"
    }
  ];

  const profileCards = [
    {
      role: "CARD 1 — THE VETS & VET STUDENTS",
      title: "The Animal Experts",
      color: "#00F0FF",
      tag: "CLINICAL & BIOLOGICAL KNOWLEDGE",
      body: "You know animals and the problems they face. When everyone else is Googling 'why is the cow doing that?', you bring the animal-health knowledge. You're the animal experts."
    },
    {
      role: "CARD 2 — THE TECHIES & ENGINEERING STUDENTS",
      title: "The Builders & Coders",
      color: "#818CF8",
      tag: "AI, EMBEDDED & SOFTWARE",
      body: "Code, AI, apps, gadgets — if you love figuring out how things work, you're in. Someone says, 'What if we build this?' You're already opening your laptop."
    },
    {
      role: "CARD 3 — THE RESEARCHERS & SCIENCE STUDENTS",
      title: "The Evidence Seekers",
      color: "#94A3B8",
      tag: "DATA & SCIENTIFIC RIGOR",
      body: "You ask questions. Then more questions. Then question the answer. 'Where's the evidence?' is basically your catchphrase."
    },
    {
      role: "CARD 4 — THE CURIOUS ONES",
      title: "The Creative Mavericks",
      color: "#00F0FF",
      tag: "OUT-OF-THE-BOX THINKERS",
      body: "You don't have to be a topper, a coding genius or the person who always has their life together. Maybe you're creative. Maybe you think differently. Maybe you have an idea that sounds a little crazy — but could be worth exploring. No superpowers required. Just show up ready to learn."
    },
    {
      role: "CARD 5 — THE INDUSTRY FOLKS & MENTORS",
      title: "The Reality Check",
      color: "#818CF8",
      tag: "SCALE & VALIDATION",
      body: "You've seen how ideas work in the real world. Help teams figure out whether their brilliant idea has potential beyond a PowerPoint slide."
    }
  ];

  const steps = [
    {
      num: "01",
      title: "UNDERSTAND THE CHALLENGE",
      desc: "We bring the problem statement. You bring your curiosity. Understand the challenge, explore who it affects and figure out what a better solution could look like."
    },
    {
      num: "02",
      title: "FIND YOUR PEOPLE",
      desc: "Team up with people who see the problem differently. Your next big idea might come from someone outside your field."
    },
    {
      num: "03",
      title: "QUESTION EVERYTHING",
      desc: "Why do we do it this way? Could it work better? What are we missing?"
    },
    {
      num: "04",
      title: "MAKE SOMETHING",
      desc: "Build a concept, prototype or proof of concept. Test an idea. Learn what works and what doesn't."
    },
    {
      num: "05",
      title: "TAKE IT FURTHER",
      desc: "The 48 hours may end, but the ideas don't have to. PashuVaani will help explore promising solutions beyond HIVE and identify opportunities to refine, develop and validate them further."
    }
  ];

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

        {/* Narrative Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0F172A]/80 border border-[#818CF8]/25 max-w-4xl mx-auto text-center space-y-4">
          <p className="text-sm sm:text-base text-[#FFFFFF] leading-relaxed">
            "You might create a prototype. You might test a fresh idea. You might realise your first plan needs improvement. And that's okay. That's how you learn. You don't need all the answers. You just need to show up, think together and be ready to try."
          </p>
          <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-widest">
            48 HOURS • REAL PROBLEMS • DIFFERENT MINDS • LET'S SEE WHAT HAPPENS
          </div>
        </div>

      </section>

      {/* ========================================================
          SECTION 4 — WHY HIVE?
          ======================================================== */}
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

        {/* 3 Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Card 1 */}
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

          {/* Card 2 */}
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

          {/* Card 3 */}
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

      {/* ========================================================
          SECTION 5 — WHO CAN JOIN THE HIVE?
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            INTERDISCIPLINARY COHORT
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            YOUR PEOPLE ARE IN THE HIVE.
          </h2>
          <p className="text-base sm:text-lg text-[#818CF8] font-medium">
            Different courses. Different brains. One big challenge.
          </p>
        </div>

        {/* 5 Premium Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {profileCards.map((card, i) => (
            <div
              key={i}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-[#818CF8]/20 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                    {card.role}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF]"></span>
                </div>
                <h3 className="text-xl font-black text-[#FFFFFF] font-display mb-1 group-hover:text-[#00F0FF] transition-colors">
                  {card.title}
                </h3>
                <div className="text-[10px] font-mono text-[#818CF8] font-bold uppercase mb-4">
                  {card.tag}
                </div>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {card.body}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#818CF8]/15 flex items-center justify-between text-xs font-mono text-[#818CF8]">
                <span>Welcome to HIVE</span>
                <span className="text-white font-bold">100% ELIGIBLE</span>
              </div>
            </div>
          ))}

          {/* 6th Card: Closing Manifesto Callout */}
          <div className="glass-card rounded-2xl p-6 border border-[#00F0FF]/40 bg-gradient-to-br from-[#0F172A] to-[#080C14] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                THE HIVE MANIFESTO
              </span>
              <h3 className="text-lg font-black text-[#FFFFFF] font-display">
                You Belong Here.
              </h3>
              <div className="text-xs text-[#94A3B8] space-y-1 font-mono">
                <div>• Not a vet? You're welcome.</div>
                <div>• Not a coder? You're welcome.</div>
                <div>• Still figuring out what you're good at? Same energy. You're welcome.</div>
              </div>
              <p className="text-xs text-[#FFFFFF] font-semibold pt-1">
                Bring your skills. Bring your questions. Bring your slightly unhinged 2 AM ideas. Just don't bring the "not my department" attitude.
              </p>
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

      </section>

      {/* ========================================================
          SECTION 6 — THE 48-HOUR EXPERIENCE
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            THE HACKATHON TIMELINE
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            48 HOURS. WHAT COULD WE ACTUALLY DO?
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            From the initial problem reveal to post-hackathon incubation with PashuVaani — here is how your journey unfolds.
          </p>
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
          SECTION 7 — THE UNFILTERED HIVE FAQ (FUNNY, UNIQUE, INTERACTIVE)
          ======================================================== */}
      <div className="border-t border-[#818CF8]/15">
        <FunnyFAQ />
      </div>

      {/* ========================================================
          SECTION 8 — ORGANISERS & INCUBATION TRUST STRIP
          ======================================================== */}
      <PashuTrustStrip />

      {/* ========================================================
          SECTION 9 — FINAL CTA
          ======================================================== */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/20 relative overflow-hidden">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1E293B]/60 via-[#080C14] to-[#0F172A] p-10 sm:p-20 border border-[#00F0FF]/50 text-center shadow-[0_0_60px_rgba(0,198,255,0.3)]">

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
              THE FUTURE OF ANIMAL HEALTH NEEDS YOU.
            </h2>

            <p className="text-base sm:text-xl text-[#00F0FF] font-medium italic">
              Ideas that heal. Technology that transforms. People who make it happen.
            </p>

            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all duration-300 font-display uppercase tracking-widest text-sm sm:text-base transform hover:-translate-y-1 shadow-[0_0_25px_rgba(0,198,255,0.5)] cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#080C14]" />
                <span>JOIN THE HIVE</span>
              </Link>
            </div>

            <p className="text-xs font-mono text-[#818CF8] tracking-widest uppercase font-semibold">
              48 HOURS. REAL PROBLEMS. LIMITLESS POSSIBILITIES.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
