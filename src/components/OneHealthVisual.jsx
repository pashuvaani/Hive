import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HeartPulse, PawPrint, Trees, Sparkles, Activity } from 'lucide-react';

const PILLARS = [
  {
    id: 'intersection',
    name: 'One Health Core',
    subtitle: 'Where Everything Intersects',
    badge: 'THE INTERSECTION',
    icon: Sparkles,
    gradient: 'linear-gradient(145deg, #0284C7 0%, #2563EB 55%, #1E1B4B 100%)',
    accent: '#38BDF8',
    desc: "Animal health doesn't stop at the barn door or veterinary clinic. It directly shapes human food safety, pandemic resilience, rural livelihoods, and climate balance.",
    quote: '“Zoom out, ask better questions, and engineer for the complete living triad.”',
    points: [
      'Clinicians & engineers co-designing deployable interventions',
      'Validated on real livestock, canine, and hospital workflows at GADVASU',
      'Built to survive real farms — not just pitch decks',
    ],
  },
  {
    id: 'animal',
    name: 'Animal Health',
    subtitle: 'Diagnostics & Welfare',
    badge: 'PILLAR 01 · ANIMAL',
    icon: PawPrint,
    gradient: 'linear-gradient(145deg, #0891B2 0%, #0369A1 55%, #0C4A6E 100%)',
    accent: '#22D3EE',
    desc: 'Early infectious-disease screening, assistive mobility hardware, clinical monitoring, and herd epidemiology for livestock, poultry, and companion animals.',
    quote: '“A cow cannot describe its fever; smart telemetry translates every silent signal.”',
    points: [
      '75% of emerging human infectious diseases originate in animals',
      'Real-time bio-acoustics & thermal imaging catch mastitis and respiratory distress early',
      'Zero-restraint assistive tools reduce surgical and clinical trauma',
    ],
  },
  {
    id: 'human',
    name: 'Human Health',
    subtitle: 'Zoonoses & Food Safety',
    badge: 'PILLAR 02 · HUMAN',
    icon: HeartPulse,
    gradient: 'linear-gradient(145deg, #7C3AED 0%, #4F46E5 55%, #1E1B4B 100%)',
    accent: '#A78BFA',
    desc: 'Protecting dairy farmers, veterinary practitioners, pet families, and food supply chains from zoonotic spillover and antimicrobial resistance.',
    quote: '“Healthier herds safeguard rural incomes and antibiotic efficacy for generations.”',
    points: [
      'Adulteration-free milk and cold-chain residue traceability',
      'Lowering cross-species antimicrobial resistance through precision dosing',
      'Early outbreak isolation before community transmission',
    ],
  },
  {
    id: 'environmental',
    name: 'Environmental Health',
    subtitle: 'Ecology & Climate',
    badge: 'PILLAR 03 · PLANET',
    icon: Trees,
    gradient: 'linear-gradient(145deg, #059669 0%, #0D9488 55%, #042F2E 100%)',
    accent: '#34D399',
    desc: 'Ration optimization to cut enteric methane, precision pasture telemetry, bio-waste biorefineries, and watershed pathogen control.',
    quote: '“Efficient nutrition cuts farm feed cost and greenhouse intensity together.”',
    points: [
      'Least-cost smart ration balancing trims methane per liter of milk',
      'Clean manure-to-energy and bio-waste valorization loops',
      'Heat-stress and air-quality sensing for resilient shelters',
    ],
  },
];

export default function OneHealthVisual() {
  const [selectedId, setSelectedId] = useState('intersection');
  const active = PILLARS.find((p) => p.id === selectedId) || PILLARS[0];
  const ActiveIcon = active.icon;

  return (
    <div className="w-full glass-card rounded-3xl p-5 sm:p-8 border border-[#818CF8]/20 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Triad Selector Matrix (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#00F0FF]">
              ONE HEALTH TRIAD · CLICK A NODE
            </span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#080C14]/80 border border-white/10 text-[#94A3B8]">
              4 Views
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 my-auto">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = selectedId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-[#0F172A] border-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.22)] -translate-y-0.5'
                      : 'bg-[#080C14]/70 border-white/10 hover:border-[#00F0FF]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: `${pillar.accent}1F`,
                        border: `1px solid ${pillar.accent}55`,
                        color: pillar.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                        isSelected
                          ? 'bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/40'
                          : 'bg-white/5 text-[#94A3B8] border-white/10'
                      }`}
                    >
                      {isSelected ? 'ACTIVE' : 'INSPECT'}
                    </span>
                  </div>

                  <div className="text-sm font-black font-display text-white">
                    {pillar.name}
                  </div>
                  <div className="text-[11px] font-mono text-[#94A3B8] mt-0.5">
                    {pillar.subtitle}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-mono text-[#94A3B8]">
            Every HIVE 2K27 problem statement links animal telemetry, clinical care, and sustainable real-world impact.
          </p>
        </div>

        {/* Right: Vibrant Live Detail Dossier (6 cols) */}
        <div className="lg:col-span-6 flex">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              style={{ background: active.gradient }}
              className="preserve-white w-full rounded-3xl p-6 sm:p-8 text-white border border-white/25 shadow-xl flex flex-col justify-between gap-5 relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-[10px] font-mono font-bold uppercase tracking-wider">
                    {active.badge}
                  </span>
                  <ActiveIcon className="w-6 h-6 text-white/90" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-black font-display leading-tight">
                  {active.name}
                </h3>

                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {active.desc}
                </p>

                <div className="p-3.5 rounded-2xl bg-black/25 border border-white/15 text-xs font-mono text-cyan-100 italic">
                  {active.quote}
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-white/20 relative z-10">
                {active.points.map((pt, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-white/95">
                    <Activity className="w-3.5 h-3.5 text-cyan-200 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
