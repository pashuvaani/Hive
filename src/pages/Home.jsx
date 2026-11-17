import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Activity, 
  Stethoscope, 
  Cpu, 
  Code2, 
  Clock, 
  Calendar, 
  MapPin, 
  ChevronDown, 
  Building2, 
  CheckCircle2, 
  Compass, 
  Layers, 
  Lightbulb, 
  Eye, 
  Network,
  ArrowUpRight
} from 'lucide-react';
import NeuralCanvas from '../components/NeuralCanvas';
import BioScanner from '../components/BioScanner';
import CodeCareEngine from '../components/CodeCareEngine';
import OneHealthVisual from '../components/OneHealthVisual';

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqList = [
    {
      q: "What is HIVE 2K27?",
      a: "HIVE 2K27 (Health Innovation Veterinary Engineering) is a premier 48-hour interdisciplinary hackathon bringing together veterinary professionals, students, developers, AI enthusiasts, researchers, and engineers to solve real-world animal health challenges through technology."
    },
    {
      q: "Who can participate?",
      a: "Anyone with passion and curiosity! Veterinary students, computer science and engineering students, biotech & life science researchers, design thinkers, data scientists, and industry mentors are all encouraged to participate. Zero 'that’s not my department' attitude required!"
    },
    {
      q: "Is this event only for veterinary students?",
      a: "No! In fact, HIVE thrives on cross-disciplinary collaboration. Veterinary students bring the animal health problems and biological domain knowledge; engineers and coders bring technical development and AI capabilities; researchers validate evidence."
    },
    {
      q: "Can engineering and computer science students participate?",
      a: "Absolutely! Engineering and tech students are an essential pillar of HIVE. You will work on real datasets, computer vision for animal health, embedded IoT sensors, smart feeding systems, and rapid prototyping."
    },
    {
      q: "Do I need a ready-made idea before joining?",
      a: "No prior idea is required! Official problem statements and challenge tracks will be presented at the start of the 48 hours. You will brainstorm, team up, and build solutions during the hackathon."
    },
    {
      q: "How many members can be in one team?",
      a: "Teams must consist of 4 to 6 members. We strongly recommend interdisciplinary teams combining both veterinary/biological sciences and engineering/technology backgrounds."
    },
    {
      q: "What is the duration of the hackathon?",
      a: "48 continuous hours of brainstorming, prototyping, testing, and mentorship."
    },
    {
      q: "Where will HIVE 2K27 take place?",
      a: "At the prestigious campus of Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana, Punjab, India."
    },
    {
      q: "When will the event happen?",
      a: "The official dates are To Be Announced. Registered teams will receive early notification and schedule updates."
    },
    {
      q: "What happens after the hackathon?",
      a: "The 48 hours may end, but the ideas don't have to. PashuVaani Tech Private Limited will help incubate and explore promising solutions beyond HIVE, providing opportunities to refine, field-validate at GADVASU farms, and develop into viable products."
    },
    {
      q: "How can I register?",
      a: "You can register your team directly through our online registration portal on this website, which maps directly to the official Google Form registry. Team registration requires details of 4 to 6 members."
    }
  ];

  const domains = [
    {
      title: "Animal Health",
      desc: "Chronic condition monitoring, clinical therapeutics, and preventative care systems for livestock and companion animals.",
      icon: Activity
    },
    {
      title: "Veterinary Diagnostics",
      desc: "Point-of-care bio-sensors, rapid diagnostic kits, acoustic auscultation analysis, and field pathology tools.",
      icon: Stethoscope
    },
    {
      title: "Artificial Intelligence",
      desc: "Computer vision for lesion detection, thermal camera analytics, bio-acoustic pattern classification, and predictive health models.",
      icon: Cpu
    },
    {
      title: "Animal Nutrition",
      desc: "Precision ration formulation, ruminal fermentation optimization, metabolic monitoring, and smart feed dispensers.",
      icon: Lightbulb
    },
    {
      title: "Livestock Management",
      desc: "Automated dairy telemetry, estrus detection, herd movement mapping, and RFID/LoRaWAN sensor integration.",
      icon: Layers
    },
    {
      title: "Animal Welfare",
      desc: "Behavioral stress quantification, pain scoring algorithms, shelter robotics, and ethical humane tracking.",
      icon: CheckCircle2
    },
    {
      title: "Veterinary Technology",
      desc: "Smart surgical instruments, tele-veterinary platforms, remote farm diagnostics, and automated drug delivery.",
      icon: Network
    }
  ];

  const profileCards = [
    {
      role: "CARD 1 — THE VETS & VET STUDENTS",
      title: "The Animal Experts",
      color: "#00C6FF",
      tag: "CLINICAL & BIOLOGICAL KNOWLEDGE",
      body: "You know animals and the problems they face. When everyone else is Googling 'why is the cow doing that?', you bring the animal-health knowledge. You're the animal experts."
    },
    {
      role: "CARD 2 — THE TECHIES & ENGINEERING STUDENTS",
      title: "The Builders & Coders",
      color: "#6EC6FF",
      tag: "AI, EMBEDDED & SOFTWARE",
      body: "Code, AI, apps, gadgets — if you love figuring out how things work, you're in. Someone says, 'What if we build this?' You're already opening your laptop."
    },
    {
      role: "CARD 3 — THE RESEARCHERS & SCIENCE STUDENTS",
      title: "The Evidence Seekers",
      color: "#C5D4E6",
      tag: "DATA & SCIENTIFIC RIGOR",
      body: "You ask questions. Then more questions. Then question the answer. 'Where's the evidence?' is basically your catchphrase."
    },
    {
      role: "CARD 4 — THE CURIOUS ONES",
      title: "The Creative Mavericks",
      color: "#00C6FF",
      tag: "OUT-OF-THE-BOX THINKERS",
      body: "You don't have to be a topper, a coding genius or the person who always has their life together. Maybe you're creative. Maybe you think differently. Maybe you have an idea that sounds a little crazy — but could be worth exploring. No superpowers required. Just show up ready to learn."
    },
    {
      role: "CARD 5 — THE INDUSTRY FOLKS & MENTORS",
      title: "The Reality Check",
      color: "#6EC6FF",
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
    <div className="relative min-h-screen bg-[#071A3D] cyber-bg overflow-hidden text-[#C5D4E6]">
      
      {/* ========================================================
          SECTION 2 — HERO SECTION (WITH "CRAZY THINGS")
          ======================================================== */}
      <section className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Neural Canvas Background */}
        <NeuralCanvas />

        {/* Top Kicker Label */}
        <div className="relative z-10 flex flex-col items-center text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A2148]/90 border border-[#00C6FF]/50 shadow-[0_0_20px_rgba(0,198,255,0.25)] text-xs font-mono font-bold tracking-widest text-[#00C6FF] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#00C6FF] animate-pulse"></span>
            <span>INNOVATE • COLLABORATE • BUILD</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          
          {/* Left Column: Headlines & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[74px] font-black tracking-tight text-[#F4F8FF] font-display leading-[1.04]">
              WHERE CODE <br />
              <span className="text-[#00C6FF] text-electric-glow">MEETS CARE.</span>
            </h1>

            {/* Supporting Text */}
            <div className="space-y-3 max-w-xl">
              <p className="text-lg sm:text-xl font-bold text-[#F4F8FF] leading-snug">
                Vets know the problems. Tech minds know how to build. <br className="hidden sm:block" />
                <span className="text-[#6EC6FF]">What happens when they team up?</span>
              </p>
              
              <p className="text-sm sm:text-base text-[#C5D4E6] leading-relaxed">
                48 hours. Different minds. Real animal-health challenges. One big hive of ideas.
              </p>

              <div className="inline-block text-xs font-mono font-semibold text-[#00C6FF] bg-[#0A2148] px-3 py-1 rounded-md border border-[#00C6FF]/30">
                Different degrees. Same mission. Zero "that's not my department."
              </div>
            </div>

            {/* Event Information Pill */}
            <div className="p-4 rounded-2xl bg-[#0A2148]/85 backdrop-blur-md border border-[#6EC6FF]/25 shadow-lg w-full max-w-lg space-y-2">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold text-[#F4F8FF]">
                <div className="flex items-center gap-1.5 text-[#00C6FF]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>48 HOURS</span>
                </div>
                <span>|</span>
                <div className="flex items-center gap-1.5 text-[#6EC6FF]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>DATE: TO BE ANNOUNCED</span>
                </div>
                <span>|</span>
                <div className="flex items-center gap-1.5 text-[#F4F8FF]">
                  <MapPin className="w-3.5 h-3.5 text-[#00C6FF]" />
                  <span>GADVASU, LUDHIANA</span>
                </div>
              </div>
              <div className="text-[11px] text-[#C5D4E6]/90 border-t border-[#6EC6FF]/15 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span>Organised by <strong className="text-white">PashuVaani Tech Pvt. Ltd.</strong></span>
                <span className="text-[#00C6FF]">Venue Partner: <strong>GADVASU</strong></span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
              <a
                href="#what-is-hive"
                className="px-6 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#0A2148] border border-[#00C6FF]/40 text-[#F4F8FF] hover:border-[#00C6FF] hover:bg-[#071A3D] transition-all flex items-center gap-2 font-display uppercase tracking-wider"
              >
                <span>Explore HIVE</span>
                <ChevronDown className="w-4 h-4 text-[#00C6FF]" />
              </a>

              <Link
                to="/register"
                className="px-7 py-3.5 rounded-full text-xs sm:text-sm font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-0.5 font-display uppercase tracking-wider shadow-[0_0_20px_rgba(0,198,255,0.4)]"
              >
                <Sparkles className="w-4 h-4 text-[#071A3D]" />
                <span>Register Your Team</span>
              </Link>
            </div>

          </div>

          {/* Right Column: CRAZY THING #1 — Interactive Holographic Bio-Scanner */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <BioScanner />
          </div>

        </div>

        {/* CRAZY THING #2: Interactive "Code Meets Care" Dual-Engine live matrix */}
        <div className="mt-12 relative z-10">
          <CodeCareEngine />
        </div>

        {/* Trust Strip */}
        <div className="mt-12 py-5 border-y border-[#6EC6FF]/20 relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-mono tracking-widest text-[#F4F8FF] uppercase font-bold text-center">
            <span className="text-[#00C6FF]">Veterinary Science</span>
            <span className="text-[#6EC6FF]">•</span>
            <span className="text-[#F4F8FF]">Artificial Intelligence</span>
            <span className="text-[#6EC6FF]">•</span>
            <span className="text-[#00C6FF]">Engineering</span>
            <span className="text-[#6EC6FF]">•</span>
            <span className="text-[#F4F8FF]">Innovation</span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex flex-col items-center justify-center text-center relative z-10">
          <a href="#problem" className="flex flex-col items-center text-[10px] font-mono text-[#6EC6FF] hover:text-[#00C6FF] transition-colors">
            <span className="uppercase tracking-widest mb-1 font-semibold">Scroll To Explore</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#00C6FF]" />
          </a>
        </div>

      </section>

      {/* ========================================================
          SECTION 3 — THE PROBLEM
          ======================================================== */}
      <section id="problem" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Editorial Text with large typography */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
              THE MISSING PIECE
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display leading-[1.1]">
              ANIMALS HAVE PROBLEMS. <br />
              <span className="text-[#00C6FF]">WE HAVE IDEAS.</span> <br />
              LET'S CONNECT THE TWO.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#C5D4E6] leading-relaxed">
              <p>
                A cow can't fill out a feedback form. A dog can't explain what's hurting. And animal-health problems don't always come with an instruction manual.
              </p>
              <p>
                Meanwhile, we've got people building AI, writing code, designing technology and asking some pretty big questions.
              </p>
              <p className="text-[#F4F8FF] font-semibold">
                So here's an idea: what if we put these people in the same room as the people who understand animal health?
              </p>
              <p className="border-l-2 border-[#00C6FF] pl-4 italic text-[#6EC6FF]">
                Because sometimes, the missing piece isn't more technology. It's getting the right minds together.
              </p>
              <p className="text-base font-black text-[#F4F8FF] font-display">
                That's HIVE.
              </p>
            </div>
          </div>

          {/* Right: Visual Composition Vet + Animal + Developer connected through AI Network */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden glass-card p-6 border border-[#00C6FF]/30 shadow-2xl">
              
              <div className="relative h-80 rounded-2xl overflow-hidden bg-slate-900">
                <img 
                  src="/images/vet-dog.jpg" 
                  alt="Veterinarian with animal and technology" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A3D] via-[#071A3D]/40 to-transparent"></div>
                
                {/* Glowing AI Network Overlay */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 300">
                  <line x1="80" y1="60" x2="200" y2="150" stroke="#00C6FF" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                  <line x1="320" y1="60" x2="200" y2="150" stroke="#00C6FF" strokeWidth="2" strokeDasharray="5 5" className="animate-pulse" />
                  <line x1="200" y1="150" x2="200" y2="260" stroke="#6EC6FF" strokeWidth="2" />
                  <circle cx="200" cy="150" r="12" fill="#00C6FF" opacity="0.3" className="radar-pulse" />
                  <circle cx="200" cy="150" r="5" fill="#F4F8FF" />
                </svg>

                {/* Floating Chips */}
                <div className="absolute top-4 left-4 p-2 rounded-lg bg-[#071A3D]/90 border border-[#00C6FF]/40 text-[10px] font-mono text-[#00C6FF] font-bold">
                  VET: CLINICAL PATHOLOGY
                </div>
                <div className="absolute top-4 right-4 p-2 rounded-lg bg-[#071A3D]/90 border border-[#00C6FF]/40 text-[10px] font-mono text-[#6EC6FF] font-bold">
                  TECH: NEURAL VISION
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 rounded-lg bg-[#071A3D]/95 border border-[#00C6FF] text-xs font-mono text-[#F4F8FF] font-bold text-center">
                  HIVE: INTEGRATED DIAGNOSTIC SOLUTION
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-[#071A3D]/90 border border-[#6EC6FF]/20 flex items-center justify-between text-xs">
                <span className="text-[#C5D4E6]">Cross-disciplinary convergence in 48 hours</span>
                <span className="font-mono text-[#00C6FF] font-bold">100% COLLABORATIVE</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 4 — WHAT EXACTLY IS HIVE?
          ======================================================== */}
      <section id="what-is-hive" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            THE HACKATHON BLUEPRINT
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            OKAY, BUT WHAT EXACTLY IS HIVE?
          </h2>
          <p className="text-base sm:text-lg text-[#F4F8FF] font-medium leading-relaxed">
            Imagine 48 hours of veterinary science, engineering, AI and a bunch of people saying, <span className="text-[#00C6FF]">"Wait… hear me out."</span> That's HIVE 2K27.
          </p>
          <p className="text-sm text-[#C5D4E6] leading-relaxed">
            We're bringing together vet students, engineers, developers, researchers and curious minds to tackle real challenges across seven mission-critical domains:
          </p>
        </div>

        {/* 7 Challenge Domain Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-14">
          {domains.map((dom, i) => {
            const Icon = dom.icon;
            return (
              <div 
                key={i}
                className="glass-card glass-card-hover rounded-2xl p-5 border border-[#6EC6FF]/20 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#071A3D] border border-[#00C6FF]/40 flex items-center justify-center text-[#00C6FF] group-hover:bg-[#00C6FF] group-hover:text-[#071A3D] transition-all mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F4F8FF] font-display mb-2 group-hover:text-[#00C6FF] transition-colors">
                    {dom.title}
                  </h3>
                  <p className="text-xs text-[#C5D4E6] leading-relaxed">
                    {dom.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#6EC6FF]/15 flex items-center justify-between text-[11px] font-mono text-[#6EC6FF]">
                  <span>Track 0{i + 1}</span>
                  <Link to="/challenges" className="flex items-center gap-1 hover:text-[#00C6FF]">
                    <span>Learn More</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* 8th Card: The Innovation Culture */}
          <div className="glass-card rounded-2xl p-5 border border-[#00C6FF]/40 bg-gradient-to-br from-[#0A2148] to-[#071A3D] flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[#00C6FF]/20 border border-[#00C6FF] flex items-center justify-center text-[#00C6FF] mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#F4F8FF] font-display mb-2">
                Trial, Error & Breakthroughs
              </h3>
              <p className="text-xs text-[#C5D4E6] leading-relaxed">
                Got an idea? Great. Changed your mind halfway through? Also great. Built something, broke it, fixed it, then broke it again? Welcome to innovation.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#6EC6FF]/15 text-[11px] font-mono text-[#00C6FF]">
              48 Hours • Real Problems • Different Minds
            </div>
          </div>
        </div>

        {/* Narrative Box */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#0A2148]/80 border border-[#6EC6FF]/25 max-w-4xl mx-auto text-center space-y-4">
          <p className="text-sm sm:text-base text-[#F4F8FF] leading-relaxed">
            "You might create a prototype. You might test a fresh idea. You might realise your first plan needs improvement. And that's okay. That's how you learn. You don't need all the answers. You just need to show up, think together and be ready to try."
          </p>
          <div className="text-xs font-mono font-bold text-[#00C6FF] uppercase tracking-widest">
            48 HOURS • REAL PROBLEMS • DIFFERENT MINDS • LET'S SEE WHAT HAPPENS
          </div>
        </div>

      </section>

      {/* ========================================================
          SECTION 5 — WHY HIVE?
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            COLLABORATIVE SYNERGY
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            WHY HIVE? WHY NOT JUST DO YOUR OWN THING?
          </h2>
          <p className="text-sm sm:text-base text-[#C5D4E6] leading-relaxed">
            Because a vet can't be expected to know every line of code. And a coder can't be expected to know everything about animal health. But put them together, add a researcher who keeps asking "But why?", and suddenly, the conversation gets interesting.
          </p>
          <p className="text-xs font-mono text-[#6EC6FF] font-semibold uppercase tracking-wider">
            Different brains. Different skills. One shared mission.
          </p>
        </div>

        {/* 3 Visual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#6EC6FF]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#071A3D] border border-[#00C6FF]/40 flex items-center justify-center text-[#00C6FF] mb-5 shadow-[0_0_15px_rgba(0,198,255,0.2)]">
                <Stethoscope className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider uppercase">
                PILLAR 01
              </span>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display mt-1 mb-3">
                Veterinary Knowledge
              </h3>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                Understand the problems. Bring clinical ground truth, pathology insight, herd behavior, and the real friction points that farmers and veterinarians encounter daily.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 text-xs font-mono text-[#6EC6FF] font-semibold">
              → Identifying what actually matters
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#00C6FF]/40 flex flex-col justify-between bg-gradient-to-b from-[#0A2148] to-[#071A3D]">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#00C6FF]/20 border border-[#00C6FF] flex items-center justify-center text-[#00C6FF] mb-5 electric-glow">
                <Code2 className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider uppercase">
                PILLAR 02
              </span>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display mt-1 mb-3">
                Technology & AI
              </h3>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                Build innovative solutions. Neural networks, embedded IoT sensors, computer vision, mobile diagnostic workflows, and low-power hardware that turns theory into real functioning prototypes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 text-xs font-mono text-[#00C6FF] font-semibold">
              → Transforming ideas into execution
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#6EC6FF]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/40 flex items-center justify-center text-[#6EC6FF] mb-5 shadow-[0_0_15px_rgba(110,198,255,0.2)]">
                <Compass className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#6EC6FF] tracking-wider uppercase">
                PILLAR 03
              </span>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display mt-1 mb-3">
                Research & Engineering
              </h3>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                Validate and improve ideas. Ask the critical "where's the evidence?", design statistical field trials, ensure biocompatibility, and test solutions under realistic agricultural conditions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 text-xs font-mono text-[#6EC6FF] font-semibold">
              → Ensuring scientific validity
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 6 — ONE HEALTH
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            SYSTEMS THINKING
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            ONE HEALTH. <br />
            <span className="text-[#00C6FF]">BECAUSE EVERYTHING IS CONNECTED.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#C5D4E6] leading-relaxed">
            Animal health doesn't stop with animals. It connects to the food we eat, the people we live with, the farms we depend on and the environment we all share. That's the idea behind One Health — human health, animal health and environmental health are all connected.
          </p>
          <p className="text-xs text-[#6EC6FF] font-mono">
            At HIVE, we want you to zoom out, ask better questions and think about the bigger picture. Think beyond one animal. Look at the whole ecosystem.
          </p>
        </div>

        {/* Interactive One Health Venn Visual */}
        <OneHealthVisual />
      </section>

      {/* ========================================================
          SECTION 7 — WHO CAN JOIN THE HIVE?
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            INTERDISCIPLINARY COHORT
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            YOUR PEOPLE ARE IN THE HIVE.
          </h2>
          <p className="text-base sm:text-lg text-[#6EC6FF] font-medium">
            Different courses. Different brains. One big challenge.
          </p>
        </div>

        {/* 5 Premium Interactive Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {profileCards.map((card, i) => (
            <div 
              key={i}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-[#6EC6FF]/20 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider uppercase">
                    {card.role}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#00C6FF]"></span>
                </div>
                <h3 className="text-xl font-black text-[#F4F8FF] font-display mb-1 group-hover:text-[#00C6FF] transition-colors">
                  {card.title}
                </h3>
                <div className="text-[10px] font-mono text-[#6EC6FF] font-bold uppercase mb-4">
                  {card.tag}
                </div>
                <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                  {card.body}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#6EC6FF]/15 flex items-center justify-between text-xs font-mono text-[#6EC6FF]">
                <span>Welcome to HIVE</span>
                <span className="text-white font-bold">100% ELIGIBLE</span>
              </div>
            </div>
          ))}

          {/* 6th Card: Closing Manifesto Callout */}
          <div className="glass-card rounded-2xl p-6 border border-[#00C6FF]/40 bg-gradient-to-br from-[#0A2148] to-[#071A3D] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider uppercase">
                THE HIVE MANIFESTO
              </span>
              <h3 className="text-lg font-black text-[#F4F8FF] font-display">
                You Belong Here.
              </h3>
              <div className="text-xs text-[#C5D4E6] space-y-1 font-mono">
                <div>• Not a vet? You're welcome.</div>
                <div>• Not a coder? You're welcome.</div>
                <div>• Still figuring out what you're good at? Same energy. You're welcome.</div>
              </div>
              <p className="text-xs text-[#F4F8FF] font-semibold pt-1">
                Bring your skills. Bring your questions. Bring your slightly unhinged 2 AM ideas. Just don't bring the "not my department" attitude.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#6EC6FF]/20">
              <Link 
                to="/register"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all text-xs font-display uppercase tracking-wider text-center"
              >
                <span>Find Your Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* ========================================================
          SECTION 8 — THE 48-HOUR EXPERIENCE
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            THE HACKATHON TIMELINE
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            48 HOURS. WHAT COULD WE ACTUALLY DO?
          </h2>
          <p className="text-sm sm:text-base text-[#C5D4E6]">
            From the initial problem reveal to post-hackathon incubation with PashuVaani — here is how your journey unfolds.
          </p>
        </div>

        {/* 5-Step Animated Experience Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-14">
          {steps.map((st, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-2xl p-5 border border-[#6EC6FF]/20 relative flex flex-col justify-between group hover:border-[#00C6FF] transition-all"
            >
              <div>
                <div className="text-3xl font-black font-tech text-[#00C6FF] mb-3 group-hover:scale-110 transition-transform">
                  {st.num}
                </div>
                <h3 className="text-sm font-black text-[#F4F8FF] font-display uppercase tracking-wider mb-2">
                  {st.title}
                </h3>
                <p className="text-xs text-[#C5D4E6] leading-relaxed">
                  {st.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#6EC6FF]/15 text-[10px] font-mono text-[#6EC6FF]">
                Phase {st.num}
              </div>
            </div>
          ))}
        </div>

        {/* Experience CTA */}
        <div className="text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-black text-[#F4F8FF] font-display">
            YOUR NEXT BIG IDEA STARTS HERE.
          </h3>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-xs sm:text-sm"
          >
            <Sparkles className="w-4 h-4 text-[#071A3D]" />
            <span>Register Your Team</span>
          </Link>
        </div>
      </section>

      {/* ========================================================
          SECTION 9 — OUR MISSION, VISION & PHILOSOPHY
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            CORE VALUES
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            MISSION, VISION & PHILOSOPHY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Mission */}
          <div className="glass-card rounded-2xl p-7 border border-[#6EC6FF]/20 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#071A3D] border border-[#00C6FF]/40 flex items-center justify-center text-[#00C6FF]">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                OUR MISSION
              </h3>
              <p className="text-sm font-semibold text-[#00C6FF]">
                Get vets and tech nerds in the same room and see what happens.
              </p>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                We bring veterinary science, engineering and AI together to tackle real animal-health challenges. Because "someone should do something about this" is a great start — but actually doing something is better.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[#6EC6FF]/15 text-[11px] font-mono text-[#6EC6FF]">
              Action-Oriented Innovation
            </div>
          </div>

          {/* Card 2: Vision */}
          <div className="glass-card rounded-2xl p-7 border border-[#00C6FF]/40 flex flex-col justify-between bg-gradient-to-b from-[#0A2148] to-[#071A3D]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00C6FF]/20 border border-[#00C6FF] flex items-center justify-center text-[#00C6FF] electric-glow">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                OUR VISION
              </h3>
              <p className="text-sm font-semibold text-[#6EC6FF]">
                A world with healthier animals, healthier humans and a healthier planet.
              </p>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                A future where innovation and veterinary expertise work together to make animal healthcare smarter, preventative, and universally accessible across rural farming communities and clinical hospitals.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[#6EC6FF]/15 text-[11px] font-mono text-[#00C6FF]">
              One Health Ecosystem
            </div>
          </div>

          {/* Card 3: Philosophy */}
          <div className="glass-card rounded-2xl p-7 border border-[#6EC6FF]/20 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#071A3D] border border-[#6EC6FF]/40 flex items-center justify-center text-[#6EC6FF]">
                <Lightbulb className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                OUR PHILOSOPHY
              </h3>
              <div className="text-xs text-[#C5D4E6] space-y-1.5 font-mono">
                <div>• Not building AI just because AI is trending.</div>
                <div>• Not making an app that nobody asked for.</div>
                <div>• Not calling every idea "revolutionary" before testing it.</div>
              </div>
              <p className="text-xs sm:text-sm text-[#F4F8FF] font-semibold leading-relaxed pt-1">
                Real problems. Thoughtful ideas. Solutions that actually make sense. Because innovation isn't about looking cool on a pitch deck. It's about making a difference outside of one.
              </p>
            </div>
            <div className="mt-6 pt-3 border-t border-[#6EC6FF]/15 text-[11px] font-mono text-[#6EC6FF]">
              Substance Over Hype
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 10 — YOUR DEGREE IS YOUR STARTING POINT
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
              BEYOND ACADEMIC SILOS
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display leading-[1.1]">
              YOUR DEGREE IS YOUR STARTING POINT. <br />
              <span className="text-[#00C6FF]">YOUR BRAIN HAS NO BRANCH LIMIT.</span>
            </h2>

            <p className="text-base font-bold text-[#6EC6FF]">
              Vet student? Engineer? Researcher? Professional overthinker? You're invited.
            </p>

            <div className="space-y-3 text-sm text-[#C5D4E6] leading-relaxed">
              <p>Picture this.</p>
              <div className="p-4 rounded-xl bg-[#0A2148] border border-[#6EC6FF]/20 space-y-2 text-xs font-mono">
                <div className="text-[#00C6FF]">→ A vet student walks in with an animal-health problem.</div>
                <div className="text-[#6EC6FF]">→ An engineer says, "We can build something for that."</div>
                <div className="text-[#C5D4E6]">→ A researcher asks, "But does the data support it?"</div>
                <div className="text-white font-bold">→ And someone in the corner says, "Guys… what if we use AI?"</div>
              </div>
              <p className="text-[#F4F8FF] font-semibold">
                Congratulations. You've just witnessed the beginning of a HIVE team.
              </p>
              <p>
                For 48 hours, you'll team up with people who may speak completely different academic languages — but are here to tackle the same challenge. Vets, bring the animal-health knowledge. Engineers, bring your coding skills. Researchers, bring your "source kya hai?" energy. And everyone, please bring your curiosity.
              </p>
              <p className="text-[#00C6FF] font-bold font-mono">
                You don't need to know everything. That's why it's a team.
              </p>
            </div>
          </div>

          {/* Dynamic Discipline Network Visual */}
          <div className="lg:col-span-5 relative">
            <div className="p-6 rounded-3xl glass-card border border-[#00C6FF]/35 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#6EC6FF]/15">
                <span className="text-xs font-mono font-bold text-[#00C6FF] uppercase">
                  TEAM ARCHETYPE MATRIX
                </span>
                <span className="text-[10px] font-mono text-[#6EC6FF]">4-6 MEMBERS</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { role: "Veterinary Science", roleDesc: "Clinical etiology, physiology, field pain points" },
                  { role: "Computer Science & AI", roleDesc: "Neural networks, backend APIs, edge vision" },
                  { role: "Hardware & IoT Engineering", roleDesc: "Sensors, microcontrollers, embedded telemetry" },
                  { role: "Biotechnology & Research", roleDesc: "Assay design, statistical validation, trials" },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#071A3D]/90 border border-[#6EC6FF]/20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-[#F4F8FF] font-display">{item.role}</div>
                      <div className="text-[10px] text-[#C5D4E6]/80">{item.roleDesc}</div>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00C6FF] shadow-[0_0_8px_#00C6FF]"></span>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-[#0B3D91]/40 border border-[#00C6FF]/40 text-center">
                <div className="text-xs font-mono font-bold text-[#00C6FF]">
                  SYNTHESIS = 48-HOUR BREAKTHROUGH
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 11 — REGISTRATION TEASER / CTA
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="relative rounded-3xl overflow-hidden glass-card p-8 sm:p-14 border border-[#00C6FF]/40 shadow-[0_0_50px_rgba(0,198,255,0.2)] text-center">
          
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#071A3D] border border-[#00C6FF]/50 text-xs font-mono font-bold text-[#00C6FF] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>REGISTRATION IS LIVE</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display tracking-tight">
              READY TO BUILD SOMETHING THAT MATTERS?
            </h2>

            <p className="text-sm sm:text-base text-[#C5D4E6] leading-relaxed">
              Bring your knowledge. Find your people. Build solutions for a healthier animal world.
            </p>

            <div className="py-3 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#6EC6FF]">
              <span>HIVE 2K27 — 48-Hour Hackathon</span>
              <span>•</span>
              <span>Date: To Be Announced</span>
              <span>•</span>
              <span>Venue: GADVASU, Ludhiana</span>
            </div>

            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all duration-300 font-display uppercase tracking-wider text-sm transform hover:-translate-y-1"
              >
                <Sparkles className="w-4 h-4 text-[#071A3D]" />
                <span>REGISTER YOUR TEAM</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 12 — FAQ (ACCORDION)
          ======================================================== */}
      <section id="faq" className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center mb-12 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#F4F8FF] font-display">
            EVERYTHING YOU NEED TO KNOW
          </h2>
          <p className="text-xs sm:text-sm text-[#C5D4E6]">
            Clear, accurate answers for participants, mentors, and institutions.
          </p>
        </div>

        <div className="space-y-3">
          {faqList.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div 
                key={index}
                className="glass-card rounded-2xl border border-[#6EC6FF]/20 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-[#F4F8FF] font-display flex items-center gap-2">
                    <span className="text-xs font-mono text-[#00C6FF]">0{index + 1}.</span>
                    <span>{item.q}</span>
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-[#071A3D] border border-[#6EC6FF]/30 flex items-center justify-center text-[#00C6FF] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#C5D4E6] leading-relaxed border-t border-[#6EC6FF]/15 bg-[#071A3D]/40 animate-in fade-in duration-200">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          SECTION 13 — ORGANISERS & PARTNERS
          ======================================================== */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
            STRATEGIC COLLABORATION
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#F4F8FF] font-display">
            POWERED BY COLLABORATION. DRIVEN BY INNOVATION.
          </h2>
          <p className="text-xs sm:text-sm text-[#C5D4E6]">
            HIVE 2K27 brings together technology and veterinary expertise to encourage practical innovation in animal healthcare.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Organiser Card */}
          <div className="glass-card rounded-2xl p-7 border border-[#00C6FF]/35 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider uppercase">
                  ORGANISER
                </span>
                <span className="px-2 py-0.5 rounded bg-[#071A3D] text-[10px] font-mono text-[#6EC6FF]">
                  LEAD DRIVER
                </span>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#071A3D] border border-[#00C6FF]/40 flex items-center justify-center text-[#00C6FF] shadow-[0_0_15px_rgba(0,198,255,0.2)]">
                <Building2 className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                PashuVaani Tech Private Limited
              </h3>

              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                PashuVaani is an animal-health and veterinary technology company pioneering AI, telemedicine, diagnostics, and farmer-connect solutions for livestock health and rural agricultural transformation.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 flex items-center justify-between">
              <a 
                href="https://pashuvaani.com/" 
                target="_blank" 
                rel="noreferrer"
                className="text-xs font-mono text-[#00C6FF] hover:underline flex items-center gap-1.5"
              >
                <span>https://pashuvaani.com/</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[11px] font-mono text-[#6EC6FF]">PashuVaani Tech</span>
            </div>
          </div>

          {/* Venue Partner Card */}
          <div className="glass-card rounded-2xl p-7 border border-[#6EC6FF]/35 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold text-[#6EC6FF] tracking-wider uppercase">
                  VENUE PARTNER
                </span>
                <span className="px-2 py-0.5 rounded bg-[#071A3D] text-[10px] font-mono text-[#C5D4E6]">
                  PREMIER UNIVERSITY
                </span>
              </div>

              <div className="w-14 h-14 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/40 flex items-center justify-center text-[#6EC6FF] shadow-[0_0_15px_rgba(110,198,255,0.2)]">
                <MapPin className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                Guru Angad Dev Veterinary and Animal Sciences University (GADVASU)
              </h3>

              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                GADVASU is one of India's premier veterinary institutions, renowned for clinical excellence, state-of-the-art animal hospitals, livestock research farms, and veterinary education in Ludhiana, Punjab.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 flex items-center justify-between">
              <span className="text-xs font-mono text-[#6EC6FF]">Ludhiana, Punjab, India</span>
              <span className="text-[11px] font-mono text-[#00C6FF]">Campus Host</span>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          SECTION 14 — FINAL CTA
          ======================================================== */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#6EC6FF]/20 relative overflow-hidden">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B3D91]/60 via-[#071A3D] to-[#0A2148] p-10 sm:p-20 border border-[#00C6FF]/50 text-center shadow-[0_0_60px_rgba(0,198,255,0.3)]">
          
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-6xl font-black text-[#F4F8FF] font-display leading-[1.05]">
              THE FUTURE OF ANIMAL HEALTH NEEDS YOU.
            </h2>

            <p className="text-base sm:text-xl text-[#00C6FF] font-medium italic">
              Ideas that heal. Technology that transforms. People who make it happen.
            </p>

            <div className="pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-10 py-4 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all duration-300 font-display uppercase tracking-widest text-sm sm:text-base transform hover:-translate-y-1 shadow-[0_0_25px_rgba(0,198,255,0.5)] cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#071A3D]" />
                <span>JOIN THE HIVE</span>
              </Link>
            </div>

            <p className="text-xs font-mono text-[#6EC6FF] tracking-widest uppercase font-semibold">
              48 HOURS. REAL PROBLEMS. LIMITLESS POSSIBILITIES.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
