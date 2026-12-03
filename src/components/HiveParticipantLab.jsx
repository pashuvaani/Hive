import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Stethoscope,
  Code2,
  Dna,
  Lightbulb,
  Briefcase,
  Sparkles,
  ArrowRight,
  Dices,
  Plus,
  X,
  Zap,
  CheckCircle2,
  Share2,
  Check,
} from 'lucide-react';

const SQUAD_MISSIONS = [
  'Pen-Side Diagnostics & Microfluidics',
  'Computer Vision Lameness & Pain Grimace',
  'Smart Dairy Rumen Bolus & IoT',
  'Rumen Ecology & Ration Optimizer',
  'Acoustic Cough & Barn Stress AI',
];

const HIVE_ARCHETYPES = [
  {
    id: 'vet',
    shortName: 'The Vet',
    title: 'Vets & Vet Students',
    subtitle: 'The Animal Whisperer',
    emoji: '🩺',
    icon: Stethoscope,
    badge: 'CLINICAL GROUND TRUTH',
    accent: '#00F0FF',
    gradient: 'linear-gradient(145deg, #06B6D4 0%, #0284C7 55%, #0F172A 100%)',
    catchphrase: '"No, you cannot diagnose mastitis from a blurry WhatsApp photo."',
    desc: "When everyone else is Googling 'why is the cow doing that?', you bring the biological ground truth, anatomy, and farm reality.",
    perks: [
      'Spots fake biology in 0.4 seconds flat',
      'Knows actual livestock & pet clinical pain points',
      'Zero coding needed — your brain is the domain engine',
    ],
    stats: { bio: 45, tech: 10, chaos: 20 },
  },
  {
    id: 'tech',
    shortName: 'The Techie',
    title: 'Techies & Engineers',
    subtitle: 'The 3 AM Compiler',
    emoji: '💻',
    icon: Code2,
    badge: 'AI · IOT · CODE',
    accent: '#818CF8',
    gradient: 'linear-gradient(145deg, #6366F1 0%, #4338CA 55%, #0F172A 100%)',
    catchphrase: '"Give me 4 coffees, an ESP32, and a Wi-Fi password. I got this."',
    desc: 'Code, AI, apps, sensors, CAD — someone says "what if we build this?" and your laptop is already open before they finish the sentence.',
    perks: [
      'Turns clinical symptoms into Vision/ML & IoT hardware',
      'Writes code faster than the vet can explain rumen pH',
      'Mandatory 1+ engineering mind per squad',
    ],
    stats: { bio: 10, tech: 48, chaos: 25 },
  },
  {
    id: 'research',
    shortName: 'The Scientist',
    title: 'Researchers & Bio Minds',
    subtitle: 'The Evidence Hound',
    emoji: '🧪',
    icon: Dna,
    badge: 'DATA & VALIDATION',
    accent: '#C084FC',
    gradient: 'linear-gradient(145deg, #A855F7 0%, #7E22CE 55%, #0F172A 100%)',
    catchphrase: '"Cool demo. Now show me the p-value and sample size."',
    desc: 'You ask questions. Then question the answers. You keep the squad from building cool-looking sci-fi that fails real clinical validation.',
    perks: [
      'Keeps "trust me bro" out of the final jury deck',
      'Designs realistic trials, controls & biomarker metrics',
      'Turns raw sensor noise into publishable proof',
    ],
    stats: { bio: 35, tech: 25, chaos: 15 },
  },
  {
    id: 'curious',
    shortName: 'The Maverick',
    title: 'The Curious & Creative',
    subtitle: 'Zero Branch Limits',
    emoji: '⚡',
    icon: Lightbulb,
    badge: 'UX · PRODUCT · STORY',
    accent: '#FBBF24',
    gradient: 'linear-gradient(145deg, #F59E0B 0%, #DB2777 58%, #1E1035 100%)',
    catchphrase: '"Wait... why don’t we just make it speak Punjabi to the farmer?"',
    desc: "Not a 9.9 CGPA topper? Not a hardcore coder? Perfect. You bring lateral ideas, UX design, empathy, and the pitch magic that wins juries.",
    perks: [
      'Asks the obvious question every expert missed',
      'Makes complex tools usable in muddy barns',
      'Turns a messy 3 AM prototype into an unforgettable story',
    ],
    stats: { bio: 20, tech: 22, chaos: 45 },
  },
  {
    id: 'industry',
    shortName: 'The Mentor',
    title: 'Industry & Field Mentors',
    subtitle: 'The Reality Check',
    emoji: '🧭',
    icon: Briefcase,
    badge: 'SCALE & INCUBATION',
    accent: '#10B981',
    gradient: 'linear-gradient(145deg, #10B981 0%, #0D9488 55%, #042F2E 100%)',
    catchphrase: '"Great tech — now cut the BOM cost by 80% so a village dairy buys it."',
    desc: 'You know how ideas survive outside a PowerPoint slide. You pressure-test unit economics, field adoption, and incubation potential.',
    perks: [
      'Spots real market demand vs. hackathon gimmicks',
      'Guides teams toward PashuVaani pilot pathways',
      'Brings real farm budgets & regulatory ground truth',
    ],
    stats: { bio: 30, tech: 25, chaos: 20 },
  },
];

export default function HiveParticipantLab() {
  const [selectedId, setSelectedId] = useState('vet');
  const [squadIds, setSquadIds] = useState(['vet', 'tech', 'research', 'curious']);
  const [selectedMission, setSelectedMission] = useState(SQUAD_MISSIONS[1]);
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  const activeRole = useMemo(
    () => HIVE_ARCHETYPES.find((a) => a.id === selectedId) || HIVE_ARCHETYPES[0],
    [selectedId]
  );

  // Calculate live squad chemistry & hilarious diagnostic verdict
  const squadAnalysis = useMemo(() => {
    const members = squadIds.map((id) => HIVE_ARCHETYPES.find((a) => a.id === id)).filter(Boolean);
    const bioRaw = members.reduce((sum, m) => sum + m.stats.bio, 0);
    const techRaw = members.reduce((sum, m) => sum + m.stats.tech, 0);
    const chaosRaw = members.reduce((sum, m) => sum + m.stats.chaos, 0);

    const bio = Math.min(100, Math.round((bioRaw / 130) * 100));
    const tech = Math.min(100, Math.round((techRaw / 130) * 100));
    const chaos = Math.min(100, Math.round((chaosRaw / 120) * 100));

    const uniqueCount = new Set(squadIds).size;
    const hasVet = squadIds.includes('vet');
    const hasTech = squadIds.includes('tech');

    let verdictTitle = 'OPTIMAL BIO-TECH STRIKE FORCE';
    let verdictNote = 'Elite multidisciplinary balance. Your prototype actually understands the cow AND compiles on time.';
    let verdictTone = 'text-[#00F0FF] border-[#00F0FF]/40 bg-[#00F0FF]/10';

    if (squadIds.length < 4) {
      verdictTitle = `RECRUITING (${squadIds.length}/4 SEATS FILLED)`;
      verdictNote = 'Tap "+ Add to Squad" on any archetype or hit Spin Random Squad to complete your 4-seat dream team!';
      verdictTone = 'text-amber-300 border-amber-400/40 bg-amber-400/10';
    } else if (!hasVet) {
      verdictTitle = 'ZERO VETS DETECTED';
      verdictNote = 'Your code looks slick, but nobody knows why the buffalo is glaring at you. Add a Vet ASAP!';
      verdictTone = 'text-rose-300 border-rose-400/40 bg-rose-500/10';
    } else if (!hasTech) {
      verdictTitle = 'ZERO TECHIES DETECTED';
      verdictNote = 'Phenomenal clinical diagnosis! Slight problem: who is writing the Python and wiring the sensors?';
      verdictTone = 'text-rose-300 border-rose-400/40 bg-rose-500/10';
    } else if (uniqueCount === 4) {
      verdictTitle = 'UNSTOPPABLE 4-BRAIN DREAM SQUAD';
      verdictNote = 'Zero "not my department" excuses. Clinical biology, real code, hard proof & creative magic unlocked.';
      verdictTone = 'text-emerald-300 border-emerald-400/40 bg-emerald-500/10';
    } else if (squadIds.filter((id) => id === 'curious').length >= 2) {
      verdictTitle = 'PURE 2 AM CHAOS LAB';
      verdictNote = 'Wild ideas, killer slides, questionable sleep schedule — honestly, the judges might love this energy.';
      verdictTone = 'text-amber-300 border-amber-400/40 bg-amber-500/10';
    }

    return { bio, tech, chaos, verdictTitle, verdictNote, verdictTone, isOptimal: hasVet && hasTech && uniqueCount >= 3 && squadIds.length === 4 };
  }, [squadIds]);

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 45,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#00F0FF', '#818CF8', '#10B981', '#FBBF24'],
      });
    } catch {
      // safe no-op
    }
  };

  const handleAddSeat = (roleId) => {
    setSquadIds((prev) => {
      const next = prev.length >= 4 ? [...prev.slice(1), roleId] : [...prev, roleId];
      if (new Set(next).size >= 3 && next.includes('vet') && next.includes('tech')) {
        fireConfetti();
      }
      return next;
    });
  };

  const handleRemoveSeat = (idxToRemove) => {
    setSquadIds((prev) => prev.filter((_, i) => i !== idxToRemove));
  };

  const handleSpinChaosSquad = () => {
    setIsSpinning(true);
    const pool = HIVE_ARCHETYPES.map((a) => a.id);
    const randomPick = Array.from({ length: 4 }, () => pool[Math.floor(Math.random() * pool.length)]);
    setTimeout(() => {
      setSquadIds(randomPick);
      setSelectedId(randomPick[0]);
      setIsSpinning(false);
      fireConfetti();
    }, 260);
  };

  const handleShareSquad = () => {
    const names = squadIds
      .map((id) => HIVE_ARCHETYPES.find((a) => a.id === id)?.shortName)
      .filter(Boolean)
      .join(' + ');
    const text = `Join my HIVE 2K27 Squad! Roles: ${names || 'Open'} | Mission: "${selectedMission}" | Verdict: ${squadAnalysis.verdictTitle}. Build with us at GADVASU Ludhiana!`;
    navigator.clipboard.writeText(text);
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 2400);
  };

  return (
    <div className="space-y-8">
      {/* Top 5 Playable Archetype Selector Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {HIVE_ARCHETYPES.map((arch) => {
          const isSelected = arch.id === selectedId;
          const ArchIcon = arch.icon;
          return (
            <button
              key={arch.id}
              onClick={() => setSelectedId(arch.id)}
              className={`group relative px-4 py-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                isSelected
                  ? 'preserve-dark-ink bg-white text-[#080C14] border-white shadow-[0_0_25px_rgba(0,240,255,0.35)] scale-[1.02]'
                  : 'bg-[#0F172A]/85 text-[#CBD5E1] border-white/15 hover:border-[#00F0FF]/50 hover:text-white'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected ? 'bg-[#080C14]/10 text-[#0284C7]' : 'bg-white/10 text-[#00F0FF]'
                }`}
              >
                <ArchIcon className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div
                  className="text-sm font-black leading-tight"
                  style={{ color: isSelected ? '#080C14' : undefined }}
                >
                  {arch.shortName}
                </div>
                <div
                  className={`text-[11px] font-mono tracking-wide ${
                    isSelected ? 'text-[#334155] font-semibold' : 'text-[#94A3B8]'
                  }`}
                >
                  {arch.subtitle}
                </div>
              </div>
            </button>
          );
        })}

        <button
          onClick={handleSpinChaosSquad}
          className="preserve-dark-ink px-5 py-3 rounded-2xl bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#080C14] font-display font-black text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 shadow-[0_8px_24px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <Dices className={`w-4 h-4 text-[#080C14] ${isSpinning ? 'animate-spin' : ''}`} />
          <span>Spin Random Squad</span>
        </button>
      </div>

      {/* Main 12-Column Interactive Split: Left Character Spotlight / Right 4-Seat Squad Reactor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT: Animated Character Card Spotlight */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              style={{ background: activeRole.gradient }}
              className="preserve-white h-full rounded-[28px] p-6 sm:p-8 border border-white/25 text-white flex flex-col justify-between relative overflow-hidden shadow-[0_25px_55px_-15px_rgba(0,0,0,0.7)]"
            >
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/15 blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-black px-3.5 py-1 rounded-full bg-black/30 border border-white/25 uppercase tracking-wider">
                    {activeRole.badge}
                  </span>
                  <span className="text-xs font-mono font-bold px-3.5 py-1 rounded-full bg-white text-[#080C14]">
                    100% Eligible
                  </span>
                </div>

                {/* Avatar + Title */}
                <div className="flex items-center gap-4">
                  {(() => {
                    const ActiveIcon = activeRole.icon;
                    return (
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                        className="relative w-20 h-20 rounded-3xl bg-white/15 border border-white/35 backdrop-blur-md flex items-center justify-center shadow-xl shrink-0 overflow-hidden"
                      >
                        <svg
                          viewBox="0 0 80 80"
                          fill="none"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="40"
                            cy="40"
                            r="31"
                            stroke="rgba(255,255,255,0.24)"
                            strokeWidth="1"
                            strokeDasharray="3 3"
                          />
                        </svg>
                        <ActiveIcon className="relative z-10 w-9 h-9 text-white stroke-[1.75] drop-shadow-md" />
                      </motion.div>
                    );
                  })()}
                  <div>
                    <div className="text-xs sm:text-sm font-mono text-white/85 uppercase font-bold">
                      {activeRole.title}
                    </div>
                    <h3 className="text-2xl sm:text-4xl font-black font-display leading-tight">
                      {activeRole.subtitle}
                    </h3>
                  </div>
                </div>

                {/* 2 AM Catchphrase Quote */}
                <div className="p-4 rounded-2xl bg-black/30 border border-white/20 text-sm sm:text-base font-mono italic text-cyan-100">
                  {activeRole.catchphrase}
                </div>

                <p className="text-sm sm:text-base text-white/95 leading-relaxed font-medium">
                  {activeRole.desc}
                </p>

                {/* Perks */}
                <div className="space-y-3 pt-1">
                  {activeRole.perks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-white/95">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-1" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-white/20 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => handleAddSeat(activeRole.id)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#080C14] font-display font-black text-xs sm:text-sm uppercase tracking-wider hover:scale-105 active:scale-95 transition-transform cursor-pointer shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add {activeRole.shortName} to Squad</span>
                </button>

                <Link
                  to="/register"
                  className="text-sm font-mono font-bold text-white/95 hover:text-white underline underline-offset-4"
                >
                  Apply Now →
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: Live 4-Seat Squad Chemistry Reactor */}
        <div className="lg:col-span-6 rounded-[28px] p-6 sm:p-8 glass-card border border-[#00F0FF]/35 flex flex-col justify-between space-y-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                  LIVE 4-SEAT SQUAD REACTOR
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-[#00F0FF]">
                {squadIds.length}/4 Slots Filled
              </span>
            </div>

            {/* 4 Interactive Squad Slots */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((slotIdx) => {
                const memberId = squadIds[slotIdx];
                const member = HIVE_ARCHETYPES.find((a) => a.id === memberId);

                if (!member) {
                  return (
                    <button
                      key={slotIdx}
                      onClick={() => handleAddSeat(activeRole.id)}
                      className="h-28 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#00F0FF]/60 bg-[#080C14]/60 flex flex-col items-center justify-center gap-1.5 text-[#94A3B8] hover:text-[#00F0FF] transition-all cursor-pointer p-2"
                    >
                      <Plus className="w-5 h-5" />
                      <span className="text-xs font-mono font-bold uppercase">
                        Seat 0{slotIdx + 1}
                      </span>
                    </button>
                  );
                }

                return (
                  <motion.div
                    key={`${slotIdx}-${member.id}`}
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    onClick={() => setSelectedId(member.id)}
                    className="preserve-white relative h-28 rounded-2xl border border-white/25 p-3 flex flex-col items-center justify-center text-center cursor-pointer group overflow-hidden"
                    style={{ background: member.gradient }}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveSeat(slotIdx);
                      }}
                      className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/45 hover:bg-black/80 text-white flex items-center justify-center opacity-75 group-hover:opacity-100 transition-opacity cursor-pointer"
                      aria-label={`Remove ${member.shortName}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                    {(() => {
                      const MemberIcon = member.icon;
                      return (
                        <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center mb-1.5 shadow-md">
                          <MemberIcon className="w-5 h-5 text-white stroke-[1.8]" />
                        </div>
                      );
                    })()}
                    <span className="text-xs sm:text-sm font-display font-black text-white leading-tight">
                      {member.shortName}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Dynamic Chemistry Verdict */}
            <div className={`p-4 rounded-2xl border space-y-1.5 transition-colors ${squadAnalysis.verdictTone}`}>
              <div className="text-sm font-mono font-black uppercase tracking-wider">
                {squadAnalysis.verdictTitle}
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                {squadAnalysis.verdictNote}
              </p>
            </div>

            {/* 3 Animated Stat Gauges */}
            <div className="space-y-3.5 pt-1">
              {[
                { label: 'Animal Biology & Clinical Depth', val: squadAnalysis.bio, color: '#00F0FF' },
                { label: 'Code, AI & Hardware Firepower', val: squadAnalysis.tech, color: '#818CF8' },
                { label: '2 AM Lateral Chaos & Pitch Energy', val: squadAnalysis.chaos, color: '#FBBF24' },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs sm:text-sm font-mono">
                    <span className="text-[#CBD5E1] font-medium">{bar.label}</span>
                    <span className="font-black" style={{ color: bar.color }}>
                      {bar.val}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#080C14] overflow-hidden border border-white/5">
                    <motion.div
                      animate={{ width: `${bar.val}%` }}
                      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Target Mission Selector + Culture Manifesto Footer + CTAs */}
          <div className="pt-4 border-t border-white/10 space-y-3.5">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[#818CF8] uppercase tracking-wider">
                TARGET MISSION TRACK:
              </div>
              <div className="flex flex-wrap gap-2">
                {SQUAD_MISSIONS.map((mission) => (
                  <button
                    key={mission}
                    onClick={() => setSelectedMission(mission)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
                      selectedMission === mission
                        ? 'bg-[#00F0FF]/20 text-[#00F0FF] border-[#00F0FF]/60 font-bold'
                        : 'bg-[#080C14]/70 text-[#94A3B8] border-white/10 hover:text-white'
                    }`}
                  >
                    {mission}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs font-mono text-[#94A3B8] leading-relaxed">
              <strong className="text-white">Zero Gatekeeping:</strong> Not a vet? Welcome. Not a coder? Welcome. Still figuring out what you&apos;re good at? Same energy. Just don&apos;t bring &quot;that&apos;s not my department.&quot;
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/register"
                className="flex-1 py-3.5 px-5 rounded-full font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all flex items-center justify-center gap-2 text-xs sm:text-sm font-display uppercase tracking-wider shadow-lg"
              >
                <Sparkles className="w-4 h-4 text-[#080C14]" />
                <span>Lock In Squad &amp; Register</span>
                <ArrowRight className="w-4 h-4 text-[#080C14]" />
              </Link>

              <button
                onClick={handleShareSquad}
                className="px-5 py-3.5 rounded-full font-mono font-bold text-xs bg-[#080C14] border border-white/15 hover:border-[#00F0FF] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                {copiedSpec ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-[#00F0FF]" />
                    <span>Share Squad</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
