import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Rocket
} from 'lucide-react';
import TimelineScrubber from '../components/TimelineScrubber';

export default function Experience() {
  const phases = [
    {
      hour: "HOUR 00 — 06",
      step: "01",
      title: "UNDERSTAND THE CHALLENGE & REVEAL",
      desc: "We bring the real-world problem statements. You bring your curiosity. Unpack the challenge, explore which animal species and farming communities it impacts, and map the constraints.",
      bullets: [
        "Official problem statement briefing",
        "Clinical insight briefs by GADVASU veterinary faculty",
        "Interdisciplinary team formation and alignment"
      ]
    },
    {
      hour: "HOUR 06 — 14",
      step: "02",
      title: "FIND YOUR PEOPLE & ARCHITECTURE",
      desc: "Team up with people who see the problem differently. Your next big idea might come from someone outside your field. Architects, coders, and vet researchers align on a technical specification.",
      bullets: [
        "Cross-domain whiteboarding: Biology meets Algorithms",
        "Selecting hardware sensors, ML architectures, or diagnostic assays",
        "Initial feasibility review with PashuVaani engineering mentors"
      ]
    },
    {
      hour: "HOUR 14 — 28",
      step: "03",
      title: "THE MIDNIGHT SPRINT & QUESTION EVERYTHING",
      desc: "Why do we do it this way? Could it work better? What are we missing? Rapid prototyping commences through the night with full hardware workbench and cloud compute access.",
      bullets: [
        "Hardware workbench: soldering, microcontrollers, IoT sensor calibration",
        "Model training: Computer vision, bio-acoustics, predictive analytics",
        "Midnight code and diagnostic iteration: build, test, fix, repeat"
      ]
    },
    {
      hour: "HOUR 28 — 40",
      step: "04",
      title: "MAKE SOMETHING & FIELD VALIDATION",
      desc: "Build a concept, prototype or proof of concept. Test an idea. Learn what works and what doesn't. Teams validate prototypes against realistic clinical and farm scenarios.",
      bullets: [
        "Dry-run testing with veterinary clinical advisors",
        "Simulated biological data verification",
        "Pitch deck and live demonstration dry runs with industry mentors"
      ]
    },
    {
      hour: "HOUR 40 — 48",
      step: "05",
      title: "GRAND DEMO DAY & TAKE IT FURTHER",
      desc: "The 48 hours may end, but the ideas don't have to. PashuVaani will help explore promising solutions beyond HIVE and identify opportunities to refine, develop and validate them further.",
      bullets: [
        "Live prototype demonstrations before expert jury",
        "PashuVaani Incubation Pipeline announcement",
        "Post-hackathon validation pathways at GADVASU animal farms"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Header */}
      <section className="relative pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>THE 48-HOUR JOURNEY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
            48 Hours. <br />
            <span className="text-[#00F0FF] text-electric-glow">What Could We Actually Do?</span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            From the initial challenge reveal to building working prototypes and securing incubation support from PashuVaani Tech — here is your 48-hour roadmap at GADVASU, Ludhiana.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#818CF8]">
            <span>48 Continuous Hours</span>
            <span>•</span>
            <span className="text-[#00F0FF] font-bold">Dates To Be Announced (TBA)</span>
            <span>•</span>
            <span>GADVASU Campus, Ludhiana</span>
          </div>
        </div>
      </section>

      {/* Timeline Phases */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {phases.map((phase, idx) => (
          <div 
            key={idx}
            className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-[#818CF8]/20 relative overflow-hidden group"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              
              {/* Step & Time Badge */}
              <div className="flex items-center md:flex-col md:items-start gap-4 shrink-0">
                <div className="text-4xl sm:text-5xl font-black font-tech text-[#00F0FF] group-hover:scale-105 transition-transform">
                  {phase.step}
                </div>
                <div className="px-3 py-1 rounded-full bg-[#080C14] border border-[#00F0FF]/30 text-[11px] font-mono font-bold text-[#818CF8] uppercase">
                  {phase.hour}
                </div>
              </div>

              {/* Main Content */}
              <div className="flex-1 space-y-3">
                <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-display">
                  {phase.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {phase.desc}
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {phase.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-[#FFFFFF]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* 48-Hour Interactive Survival Timeline Scrubber */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TimelineScrubber />
      </section>

      {/* Incubation Beyond 48 Hours */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#00F0FF]/40 bg-gradient-to-br from-[#0F172A] via-[#080C14] to-[#1E293B]/40 space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Rocket className="w-4 h-4 text-[#00F0FF]" />
            <span>POST-HACKATHON INCUBATION</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-[#FFFFFF] font-display">
            The 48 Hours End. <br />The Innovation Continues.
          </h2>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-2xl">
            Too many hackathon projects die when the weekend finishes. At HIVE 2K27, PashuVaani Tech Private Limited actively evaluates standout teams for real-world incubation:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#080C14] border border-[#818CF8]/20 space-y-2">
              <div className="text-xs font-bold text-[#00F0FF] font-mono">01. GADVASU Trials</div>
              <p className="text-xs text-[#94A3B8]">
                Access to university research farms and veterinary clinical hospitals for formal validation.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#080C14] border border-[#818CF8]/20 space-y-2">
              <div className="text-xs font-bold text-[#00F0FF] font-mono">02. Engineering Incubation</div>
              <p className="text-xs text-[#94A3B8]">
                Direct mentorship from PashuVaani's AI and IoT engineering team to advance prototypes.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#080C14] border border-[#818CF8]/20 space-y-2">
              <div className="text-xs font-bold text-[#00F0FF] font-mono">03. Deployment & IP</div>
              <p className="text-xs text-[#94A3B8]">
                Guidance on patenting, product commercialization, and deployment to dairy farms and clinics.
              </p>
            </div>
          </div>

          <div className="pt-4 text-center">
            <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-display mb-3">
              YOUR NEXT BIG IDEA STARTS HERE.
            </h3>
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

    </div>
  );
}
