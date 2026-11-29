import React from 'react';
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
          SECTION 1 — HERO SECTION
          ======================================================== */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Neural Canvas Background */}
        <NeuralCanvas />

        {/* Top Kicker Label */}
        <div className="relative z-10 flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A]/90 border border-[#00F0FF]/50 shadow-[0_0_20px_rgba(0,198,255,0.25)] text-xs font-mono font-bold tracking-widest text-[#00F0FF] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
            <span>INNOVATE • COLLABORATE • BUILD</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-black tracking-tight text-white font-display leading-[1.04]">
              WHERE CODE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
                MEETS CARE.
              </span>
            </h1>

            {/* Supporting Text */}
            <div className="space-y-3 max-w-xl">
              <p className="text-lg sm:text-xl font-bold text-white leading-snug">
                Vets know the problems. Tech minds know how to build. <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#818CF8]">
                  What happens when they team up?
                </span>
              </p>
              
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                48 hours. Different minds. Real animal-health challenges. One big hive of ideas.
              </p>

              <div className="inline-block text-xs font-mono font-semibold text-[#00F0FF] bg-[#0F172A] px-3.5 py-1.5 rounded-lg border border-[#00F0FF]/30 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                Different degrees. Same mission. Zero "that's not my department."
              </div>
            </div>

            {/* Event Information Pill */}
            <div className="p-4 rounded-2xl bg-[#0F172A]/90 backdrop-blur-xl border border-white/10 shadow-2xl w-full max-w-lg space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold text-white">
                <div className="flex items-center gap-1.5 text-[#00F0FF]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>48 HOURS</span>
                </div>
                <span className="text-white/20">|</span>
                <div className="flex items-center gap-1.5 text-[#818CF8]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-[#00F0FF] font-bold">DATES: TO BE ANNOUNCED (TBA)</span>
                </div>
                <span className="text-white/20">|</span>
                <div className="flex items-center gap-1.5 text-white">
                  <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>GADVASU, LUDHIANA</span>
                </div>
              </div>
              <div className="text-[11px] text-[#94A3B8] border-t border-white/10 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span>Organised by <strong className="text-white">PashuVaani Tech Pvt. Ltd.</strong></span>
                <span className="text-[#00F0FF]">Venue Partner: <strong>GADVASU</strong></span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
              <a
                href="#what-is-hive"
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#0F172A] border border-white/15 text-white hover:border-[#00F0FF] hover:bg-[#1E293B] transition-all flex items-center gap-2 font-display uppercase tracking-wider group cursor-pointer"
              >
                <span>Explore HIVE</span>
                <ArrowRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-1 transition-transform" />
              </a>

              <Link
                to="/register"
                className="px-8 py-3.5 rounded-full text-xs sm:text-sm font-extrabold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_25px_rgba(0,240,255,0.45)] transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5 font-display uppercase tracking-wider cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#080C14]" />
                <span>Register Your Team</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Interactive Holographic Bio-Scanner */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <BioScanner />
          </div>

        </div>

        {/* Real-time Cyber Radar & Dates TBA Status */}
        <div className="mt-8 relative z-10">
          <CyberCountdown />
        </div>

        {/* Trust Strip */}
        <div className="mt-12 py-5 border-y border-[#818CF8]/20 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-mono tracking-widest text-[#FFFFFF] uppercase font-bold text-center">
            <span className="text-[#00F0FF]">Veterinary Science</span>
            <span className="text-[#818CF8]">•</span>
            <span className="text-[#FFFFFF]">Artificial Intelligence</span>
            <span className="text-[#818CF8]">•</span>
            <span className="text-[#00F0FF]">Engineering</span>
            <span className="text-[#818CF8]">•</span>
            <span className="text-[#FFFFFF]">Innovation</span>
          </div>
        </div>

      </section>

      {/* ========================================================
          SECTION 2 — THE PROBLEM
          ======================================================== */}
      <section id="problem" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Editorial Text with large typography */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
              THE MISSING PIECE
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display leading-[1.1]">
              ANIMALS HAVE PROBLEMS. <br />
              <span className="text-[#00F0FF]">WE HAVE IDEAS.</span> <br />
              LET'S CONNECT THE TWO.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              <p>
                A cow can't fill out a feedback form. A dog can't explain what's hurting. And animal-health problems don't always come with an instruction manual.
              </p>
              <p>
                Meanwhile, we've got people building AI, writing code, designing technology and asking some pretty big questions.
              </p>
              <p className="text-[#FFFFFF] font-semibold">
                So here's an idea: what if we put these people in the same room as the people who understand animal health?
              </p>
              <p className="border-l-2 border-[#00F0FF] pl-4 italic text-[#818CF8]">
                Because sometimes, the missing piece isn't more technology. It's getting the right minds together.
              </p>
              <p className="text-base font-black text-[#FFFFFF] font-display">
                That's HIVE.
              </p>
            </div>
          </div>

          {/* Right: Visual Composition Vet + Animal + Developer connected through AI Network */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden glass-card p-6 border border-[#00F0FF]/30 shadow-2xl">
              
              <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-slate-900">
                <img 
                  src="/images/vet-dog.jpg" 
                  alt="Veterinarian with animal and technology" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/40 to-transparent"></div>
                
                {/* Glowing AI Network Overlay */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                  <line x1="80" y1="60" x2="200" y2="150" stroke="#00F0FF" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                  <line x1="320" y1="60" x2="200" y2="150" stroke="#00F0FF" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                  <line x1="200" y1="150" x2="200" y2="260" stroke="#818CF8" strokeWidth="2" />
                  <circle cx="200" cy="150" r="12" fill="#00F0FF" opacity="0.3" className="radar-pulse" />
                  <circle cx="200" cy="150" r="5" fill="#FFFFFF" />
                </svg>

                {/* Floating Chips */}
                <div className="absolute top-4 left-4 p-2 rounded-lg bg-[#080C14]/90 border border-[#00F0FF]/40 text-[10px] font-mono text-[#00F0FF] font-bold">
                  VET: CLINICAL PATHOLOGY
                </div>
                <div className="absolute top-4 right-4 p-2 rounded-lg bg-[#080C14]/90 border border-[#818CF8]/40 text-[10px] font-mono text-[#818CF8] font-bold">
                  TECH: NEURAL VISION
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 rounded-lg bg-[#080C14]/95 border border-[#00F0FF] text-xs font-mono text-[#FFFFFF] font-bold text-center">
                  HIVE: INTEGRATED DIAGNOSTIC SOLUTION
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-[#080C14]/90 border border-[#818CF8]/20 flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">Cross-disciplinary convergence in 48 hours</span>
                <span className="font-mono text-[#00F0FF] font-bold">100% COLLABORATIVE</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 3 — WHAT EXACTLY IS HIVE?
          ======================================================== */}
      <section id="what-is-hive" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            THE HACKATHON BLUEPRINT
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            OKAY, BUT WHAT EXACTLY IS HIVE?
          </h2>
          <p className="text-base sm:text-lg text-[#FFFFFF] font-medium leading-relaxed">
            Imagine 48 hours of veterinary science, engineering, AI and a bunch of people saying, <span className="text-[#00F0FF]">"Wait… hear me out."</span> That's HIVE 2K27.
          </p>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            We're bringing together vet students, engineers, developers, researchers and curious minds to tackle real challenges across four official categories:
          </p>
        </div>

        {/* 4 Official Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {domains.map((dom, i) => {
            const Icon = dom.icon;
            return (
              <div 
                key={i}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-[#818CF8]/20 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#080C14] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:text-[#080C14] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-[#00F0FF] font-bold px-2 py-0.5 rounded-full bg-[#080C14] border border-[#00F0FF]/30">
                      {dom.code}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#FFFFFF] font-display mb-2 group-hover:text-[#00F0FF] transition-colors">
                    {dom.title}
                  </h3>
                  
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                    {dom.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#818CF8]/15 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#818CF8] font-bold">{dom.count}</span>
                  <Link to="/challenges" className="flex items-center gap-1 text-[#00F0FF] hover:underline font-bold">
                    <span>View Track</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore all 16 statements callout */}
        <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#00F0FF]/30 max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left mb-10">
          <div>
            <h4 className="text-base font-bold text-white font-display">16 Official Problem Statements Released</h4>
            <p className="text-xs text-[#94A3B8]">Browse detailed briefs, expected deliverables, veterinary vs. engineering roles, and evaluation criteria.</p>
          </div>
          <Link
            to="/challenges"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider shrink-0"
          >
            <span>Explore All 16 Statements</span>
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

            <div className="mt-4 pt-3 border-t border-[#818CF8]/20">
              <Link 
                to="/participants"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider text-center cursor-pointer"
              >
                <span>Explore Participant Tracks</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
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

        {/* 5-Step Animated Experience Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-14">
          {steps.map((st, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-2xl p-5 border border-[#818CF8]/20 relative flex flex-col justify-between group hover:border-[#00F0FF] transition-all"
            >
              <div>
                <div className="text-3xl font-black font-tech text-[#00F0FF] mb-3 group-hover:scale-110 transition-transform">
                  {st.num}
                </div>
                <h3 className="text-sm font-black text-[#FFFFFF] font-display uppercase tracking-wider mb-2">
                  {st.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {st.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#818CF8]/15 text-[10px] font-mono text-[#818CF8]">
                Phase {st.num}
              </div>
            </div>
          ))}
        </div>

        {/* Experience CTA */}
        <div className="text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-display">
            YOUR NEXT BIG IDEA STARTS HERE.
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/experience"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold bg-[#0F172A] border border-[#00F0FF]/40 text-white hover:border-[#00F0FF] transition-all font-display uppercase tracking-wider text-xs sm:text-sm"
            >
              <span>View Full 48h Timeline</span>
              <ArrowRight className="w-4 h-4 text-[#00F0FF]" />
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 text-[#080C14]" />
              <span>Register Your Team</span>
            </Link>
          </div>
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
