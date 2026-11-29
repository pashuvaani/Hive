import React, { useState } from 'react';
import { Clock, Coffee, Sparkles, Terminal, Flame, Award, ChevronRight } from 'lucide-react';

const MILESTONES = [
  {
    hour: '00:00',
    phase: 'THE HIVE IGNITES',
    tag: 'DAY 1 — 09:00 AM',
    quote: '"Vets know the problems. Tech minds know how to build."',
    desc: 'Official problem statements unveiled by PashuVaani & GADVASU veterinary scientists. Zero "that is not my department" allowed. Teams form, grab coffee, and open laptops.',
    icon: Sparkles,
    color: '#00F0FF'
  },
  {
    hour: '12:00',
    phase: '"WAIT... HEAR ME OUT"',
    tag: 'DAY 1 — 09:00 PM',
    quote: '"Where is the evidence? (Source kya hai?)"',
    desc: 'The whiteboard fills with circuit schematics, anatomical sketches, and neural net layers. Vets explain rumen biology to engineers. Researchers keep everyone honest.',
    icon: Terminal,
    color: '#818CF8'
  },
  {
    hour: '24:00',
    phase: 'THE 2 AM PIVOT 💀',
    tag: 'DAY 2 — 03:00 AM',
    quote: '"Sleep is temporary. Debugging is forever."',
    desc: 'Built something, broke it, fixed it, then realized your first plan was, respectfully, not it. Welcome to real innovation. Teams scrap overcomplicated features and focus on what actually works on a farm.',
    icon: Flame,
    color: '#FBBF24'
  },
  {
    hour: '36:00',
    phase: 'LIVE FARM VALIDATION',
    tag: 'DAY 2 — 03:00 PM',
    quote: '"A cow cannot fill out a feedback form."',
    desc: 'Prototypes move out of the presentation slides and into the field. Real testing at GADVASU animal hospital clinics and dairy farm units. Validating sensor accuracy on live subjects.',
    icon: Coffee,
    color: '#10B981'
  },
  {
    hour: '48:00',
    phase: 'THE FINAL SHOWDOWN & INCUBATION',
    tag: 'DAY 3 — 01:00 PM',
    quote: '"The 48 hours end. The ideas do not."',
    desc: 'Grand jury presentation to PashuVaani leadership, GADVASU professors, and venture evaluators. Winning prototypes advance to incubation, pilot grants, and commercial testing!',
    icon: Award,
    color: '#A78BFA'
  }
];

export default function TimelineScrubber() {
  const [activeIdx, setActiveIdx] = useState(2); // default to 24:00 (The 2 AM Pivot)
  const current = MILESTONES[activeIdx];
  const IconComponent = current.icon;

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
      <div className="rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-[#080C14] to-[#0F172A] border-2 border-[#00F0FF]/40 shadow-[0_0_50px_rgba(0,198,255,0.15)] relative overflow-hidden">
        
        {/* Glow Decors */}
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>48-HOUR SURVIVAL TIMELINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            WHAT ACTUALLY HAPPENS <span className="text-[#00F0FF] text-electric-glow">IN 48 HOURS?</span>
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Scrub through the authentic 48-hour emotional arc of veterinary innovation.
          </p>
        </div>

        {/* Horizontal Scrub Buttons */}
        <div className="relative mb-10">
          {/* Connector Line */}
          <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 relative z-10">
            {MILESTONES.map((m, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={m.hour}
                  onClick={() => setActiveIdx(idx)}
                  className={`p-3 rounded-2xl border transition-all text-center flex flex-col items-center gap-1 ${
                    isActive
                      ? 'bg-[#00F0FF] border-[#00F0FF] text-[#080C14] shadow-[0_0_25px_rgba(0,198,255,0.6)] scale-105 font-bold'
                      : 'bg-[#080C14] border-white/15 text-[#94A3B8] hover:border-white/30 hover:bg-[#0F172A]'
                  }`}
                >
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-[#080C14] text-[#00F0FF]' : 'bg-[#0F172A] text-white'}`}>
                    HOUR {m.hour}
                  </span>
                  <span className="text-xs font-bold font-display uppercase tracking-wider mt-1 truncate max-w-full">
                    {m.phase.split(' ')[0]} {m.phase.split(' ')[1] || ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Milestone Detail Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#051329] border border-[#00F0FF]/40 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: `${current.color}25`, color: current.color }}
              >
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-[#818CF8] uppercase">
                  {current.tag} • HOUR {current.hour}
                </span>
                <h3 className="text-2xl font-black font-display text-white">
                  {current.phase}
                </h3>
              </div>
            </div>

            <div className="px-3 py-1.5 rounded-xl bg-[#0F172A] border border-white/10 text-xs font-mono italic text-[#FBBF24]">
              {current.quote}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl">
            {current.desc}
          </p>

          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="text-[#00F0FF] font-bold">
              DATES TO BE ANNOUNCED (TBA) • GADVASU CAMPUS, LUDHIANA
            </div>
            <div className="text-[#94A3B8]/80 flex items-center gap-1">
              <span>Next Checkpoint:</span>
              <strong className="text-white">
                {MILESTONES[(activeIdx + 1) % MILESTONES.length].phase}
              </strong>
              <ChevronRight className="w-3.5 h-3.5 text-[#00F0FF]" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
