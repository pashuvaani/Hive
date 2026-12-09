import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Sparkles, Rocket, ArrowRight } from 'lucide-react';
import TimelineScrubber from '../components/TimelineScrubber';

export default function Experience() {
  const incubationPillars = [
    {
      num: '01',
      title: 'GADVASU Clinical Trials',
      desc: 'Test winning prototypes at university research farms and veterinary hospitals with faculty oversight.',
      accent: '#00F0FF',
    },
    {
      num: '02',
      title: 'PashuVaani Engineering',
      desc: 'Co-build production AI, firmware, and edge telemetry alongside PashuVaani’s core engineering team.',
      accent: '#818CF8',
    },
    {
      num: '03',
      title: 'Deployment & IP Path',
      desc: 'Guidance on patenting, regulatory approvals, and commercial rollout to dairy farms and vet clinics.',
      accent: '#10B981',
    },
  ];

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      {/* Compact Hero Header */}
      <section className="relative pt-10 pb-6 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>THE 48-HOUR JOURNEY</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
            48 Hours.{' '}
            <span className="text-[#00F0FF] text-electric-glow">What Actually Happens?</span>
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Scrub the interactive timeline below from Hour 00 to Demo Day — then see how standout teams continue into PashuVaani incubation.
          </p>

          <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5 text-xs font-mono text-[#818CF8]">
            <span className="px-3 py-1 rounded-full bg-[#0F172A] border border-white/10">48 Continuous Hours</span>
            <span className="px-3 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/30 text-[#00F0FF] font-bold">
              Dates TBA
            </span>
            <span className="px-3 py-1 rounded-full bg-[#0F172A] border border-white/10">GADVASU, Ludhiana</span>
          </div>
        </div>
      </section>

      {/* Interactive 48-Hour Timeline Scrubber (Replaces repetitive stacked boxes) */}
      <section className="py-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <TimelineScrubber />
      </section>

      {/* Compact Post-Hackathon Incubation Launchpad */}
      <section className="pt-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-6 sm:p-8 bg-[#0B1221]/90 border border-[#00F0FF]/30 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-1">
                <Rocket className="w-4 h-4 text-[#00F0FF]" />
                <span>BEYOND THE 48 HOURS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-display">
                The 48 Hours End. The Innovation Continues.
              </h2>
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs shrink-0 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-[#080C14]" />
              <span>Register Your Team</span>
              <ArrowRight className="w-4 h-4 text-[#080C14]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {incubationPillars.map((item) => (
              <div
                key={item.num}
                className="p-5 rounded-2xl bg-[#080C14]/85 border border-white/10 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-black" style={{ color: item.accent }}>
                    STAGE {item.num}
                  </span>
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.accent }} />
                </div>
                <h3 className="text-base sm:text-lg font-black text-white font-display">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
