import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Coffee,
  Sparkles,
  Terminal,
  Flame,
  Award,
  Play,
  Pause,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

const MILESTONES = [
  {
    hourNum: 0,
    hourRange: 'HOUR 00 — 06',
    shortLabel: 'Kickoff',
    phase: 'THE HIVE IGNITES',
    tag: 'DAY 1 · 09:00 AM',
    emoji: '🚀',
    quote: '"Vets know the problems. Tech minds know how to build."',
    desc: 'Official problem statements unveiled by PashuVaani & GADVASU veterinary scientists. Zero "that is not my department" allowed. Teams lock into tracks, unpack clinical constraints, and fire up laptops.',
    highlights: [
      'Official 16-statement mission briefing',
      'Clinical deep-dives with GADVASU faculty',
      'Cross-domain squad formation & alignment',
    ],
    metrics: { caffeine: 30, codeStability: 95, farmReadiness: 15 },
    icon: Sparkles,
    color: '#00F0FF',
    gradient: 'linear-gradient(145deg, #06B6D4 0%, #0284C7 55%, #0F172A 100%)',
  },
  {
    hourNum: 12,
    hourRange: 'HOUR 06 — 18',
    shortLabel: 'Blueprint',
    phase: 'WHITEBOARD CHAOS',
    tag: 'DAY 1 · 09:00 PM',
    emoji: '🧠',
    quote: '"Where is the evidence? (Source kya hai?)"',
    desc: 'Whiteboards fill with circuit schematics, anatomical sketches, and neural network layers. Vets explain rumen biology to engineers while researchers keep everyone scientifically honest.',
    highlights: [
      'Biology meets IoT & Edge AI architecture',
      'Hardware workbench & microcontroller setup',
      'Feasibility sanity-check with PashuVaani mentors',
    ],
    metrics: { caffeine: 68, codeStability: 72, farmReadiness: 38 },
    icon: Terminal,
    color: '#818CF8',
    gradient: 'linear-gradient(145deg, #6366F1 0%, #4338CA 55%, #0F172A 100%)',
  },
  {
    hourNum: 24,
    hourRange: 'HOUR 18 — 30',
    shortLabel: '2 AM Pivot',
    emoji: '💀',
    phase: 'THE 2 AM PIVOT',
    tag: 'DAY 2 · 03:00 AM',
    quote: '"Sleep is temporary. Debugging is forever."',
    desc: 'Built something, broke it, fixed it, then realized your first plan was, respectfully, not it. Teams strip away overcomplicated fluff and focus ruthlessly on what actually works on a muddy farm.',
    highlights: [
      'Midnight soldering, sensor calibration & model tuning',
      'Scrapping vanity features for rugged reliability',
      'Emergency coffee & chai synchronization loops',
    ],
    metrics: { caffeine: 99, codeStability: 44, farmReadiness: 64 },
    icon: Flame,
    color: '#FBBF24',
    gradient: 'linear-gradient(145deg, #F59E0B 0%, #DB2777 58%, #1E1035 100%)',
  },
  {
    hourNum: 36,
    hourRange: 'HOUR 30 — 42',
    shortLabel: 'Field Test',
    emoji: '🐄',
    phase: 'LIVE FARM VALIDATION',
    tag: 'DAY 2 · 03:00 PM',
    quote: '"A cow cannot fill out a feedback form."',
    desc: 'Prototypes leave the slides and face reality. Non-invasive dry-run testing with veterinary clinical advisors, realistic biological data checks, and stress-testing under rural connectivity limits.',
    highlights: [
      'Clinical safety & welfare review by vet advisors',
      'Simulated & real biological signal verification',
      'Pitch dry runs with industry practitioners',
    ],
    metrics: { caffeine: 86, codeStability: 88, farmReadiness: 92 },
    icon: Coffee,
    color: '#10B981',
    gradient: 'linear-gradient(145deg, #10B981 0%, #0D9488 55%, #042F2E 100%)',
  },
  {
    hourNum: 48,
    hourRange: 'HOUR 42 — 48',
    shortLabel: 'Demo Day',
    emoji: '🏆',
    phase: 'FINAL SHOWDOWN & INCUBATION',
    tag: 'DAY 3 · 01:00 PM',
    quote: '"The 48 hours end. The ideas do not."',
    desc: 'Live prototype demonstrations before the PashuVaani & GADVASU jury. Standout squads advance straight into formal incubation, university farm validation pilots, and product IP mentorship.',
    highlights: [
      'Live hardware/code demo before expert jury',
      'PashuVaani Incubation Pipeline selection',
      'GADVASU farm & hospital validation pathways',
    ],
    metrics: { caffeine: 75, codeStability: 100, farmReadiness: 100 },
    icon: Award,
    color: '#C084FC',
    gradient: 'linear-gradient(145deg, #A855F7 0%, #6366F1 55%, #0F172A 100%)',
  },
];

export default function TimelineScrubber() {
  const [hour, setHour] = useState(24);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Map continuous 0..48h slider to nearest milestone
  const activeIdx = useMemo(() => {
    let best = 0;
    let minDiff = Infinity;
    MILESTONES.forEach((m, i) => {
      const diff = Math.abs(m.hourNum - hour);
      if (diff < minDiff) {
        minDiff = diff;
        best = i;
      }
    });
    return best;
  }, [hour]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setHour((prev) => {
        const nextIdx = (MILESTONES.findIndex((m) => Math.abs(m.hourNum - prev) <= 6) + 1) % MILESTONES.length;
        return MILESTONES[nextIdx].hourNum;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const current = MILESTONES[activeIdx];
  const IconComponent = current.icon;

  return (
    <div className="rounded-3xl p-5 sm:p-8 bg-[#0B1221]/95 border border-[#00F0FF]/35 shadow-[0_25px_60px_rgba(0,0,0,0.65)] relative overflow-hidden">
      {/* Top Bar: Continuous Scrubber Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-[#00F0FF] uppercase">
            <Clock className="w-3.5 h-3.5" />
            <span>INTERACTIVE 48-HOUR TIMELINE</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white font-display">
            Scrub Through the 48-Hour Sprint
          </h2>
        </div>

        <button
          onClick={() => setIsAutoPlaying((p) => !p)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer shrink-0 ${
            isAutoPlaying
              ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
              : 'bg-[#080C14] text-white border-white/20 hover:border-[#00F0FF]'
          }`}
        >
          {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isAutoPlaying ? 'Pause Journey' : 'Auto-Play 48h'}</span>
        </button>
      </div>

      {/* Continuous Time Slider + 5 Checkpoint Pills */}
      <div className="py-5 space-y-4">
        <div className="px-1">
          <input
            type="range"
            min="0"
            max="48"
            step="1"
            value={hour}
            onChange={(e) => {
              setIsAutoPlaying(false);
              setHour(Number(e.target.value));
            }}
            style={{ accentColor: current.color }}
            className="w-full cursor-pointer h-2 rounded-lg"
            aria-label="Scrub 48-hour hackathon timeline"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {MILESTONES.map((m, idx) => {
            const isActive = activeIdx === idx;
            const MilestoneIcon = m.icon;
            return (
              <button
                key={m.hourNum}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setHour(m.hourNum);
                }}
                style={isActive ? { background: m.gradient } : undefined}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                  isActive
                    ? 'preserve-white border-white/50 text-white shadow-lg scale-[1.03]'
                    : 'bg-[#080C14]/80 border-white/10 text-[#94A3B8] hover:border-white/30 hover:text-white'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white/5 text-[#00F0FF]'
                  }`}
                >
                  <MilestoneIcon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold opacity-85">
                    {String(m.hourNum).padStart(2, '0')}H
                  </div>
                  <div className="text-sm font-display font-black truncate">{m.shortLabel}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Active Phase Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.hourNum}
          initial={{ opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.985 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          style={{ background: current.gradient }}
          className="preserve-white rounded-[26px] p-6 sm:p-8 border border-white/25 text-white relative overflow-hidden shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            {/* Left Main Narrative */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-white/25 text-[11px] font-mono font-bold">
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{current.hourRange}</span>
                </span>
                <span className="text-xs font-mono font-bold text-white/85">{current.tag}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/15 border border-white/30 backdrop-blur-md flex items-center justify-center shrink-0 shadow-lg">
                  <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 text-white stroke-[1.75]" />
                </div>
                <h3 className="text-2xl sm:text-4xl font-black font-display leading-tight">
                  {current.phase}
                </h3>
              </div>

              <div className="p-3.5 rounded-xl bg-black/30 border border-white/20 text-xs sm:text-sm font-mono italic text-amber-200 inline-block">
                {current.quote}
              </div>

              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-2xl">
                {current.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {current.highlights.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#080C14]/55 border border-white/15 flex items-start gap-2 text-xs text-white/95"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Live Squad Telemetry */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-[#080C14]/65 border border-white/20 backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-200 uppercase border-b border-white/15 pb-2">
                <span>Squad Telemetry</span>
                <span>Hour {String(current.hourNum).padStart(2, '0')}</span>
              </div>

              {[
                { label: 'Caffeine Level', val: current.metrics.caffeine, color: '#FBBF24' },
                { label: 'Code Stability', val: current.metrics.codeStability, color: '#00F0FF' },
                { label: 'Farm Readiness', val: current.metrics.farmReadiness, color: '#10B981' },
              ].map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-white/90">{stat.label}</span>
                    <span className="font-black" style={{ color: stat.color }}>
                      {stat.val}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      animate={{ width: `${stat.val}%` }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: stat.color }}
                    />
                  </div>
                </div>
              ))}

              <button
                onClick={() => {
                  setIsAutoPlaying(false);
                  const next = MILESTONES[(activeIdx + 1) % MILESTONES.length];
                  setHour(next.hourNum);
                }}
                className="w-full py-2.5 px-3 rounded-xl bg-white text-[#080C14] font-display font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 hover:scale-[1.02] transition-transform cursor-pointer"
              >
                <span>Next: {MILESTONES[(activeIdx + 1) % MILESTONES.length].shortLabel}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
