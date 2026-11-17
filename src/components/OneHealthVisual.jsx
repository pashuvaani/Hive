import React, { useState } from 'react';
import { HeartPulse, PawPrint, Trees, Sparkles, Activity } from 'lucide-react';

const PILLARS = [
  {
    id: 'animal',
    name: 'Animal Health',
    icon: PawPrint,
    color: '#00C6FF',
    coords: 'top',
    desc: 'Zoonotic prevention, livestock epidemiology, antimicrobial stewardship & clinical welfare.',
    points: ['75% of emerging diseases originate in animals', 'Early animal surveillance prevents human epidemics']
  },
  {
    id: 'human',
    name: 'Human Health',
    icon: HeartPulse,
    color: '#6EC6FF',
    coords: 'left',
    desc: 'Public health, food safety, nutrition, and protecting rural agricultural communities.',
    points: ['Safe dairy and meat supplies', 'Preventing cross-species antimicrobial resistance']
  },
  {
    id: 'environmental',
    name: 'Environmental Health',
    icon: Trees,
    color: '#C5D4E6',
    coords: 'right',
    desc: 'Ecosystem balance, pasture quality, climate emissions, and water sanitation.',
    points: ['Methane reduction through smart feeding', 'Soil and groundwater pathogen control']
  }
];

export default function OneHealthVisual() {
  const [selectedPillar, setSelectedPillar] = useState('intersection');

  return (
    <div className="w-full glass-card rounded-3xl p-6 sm:p-10 border border-[#6EC6FF]/20 relative overflow-hidden">
      {/* Background radial ambient lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#00C6FF]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left: Interactive Diagram Graphic */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative min-h-[380px] sm:min-h-[420px]">
          
          {/* SVG Connection Lines & Orbit */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
            {/* Triangular Network Links */}
            <line x1="200" y1="90" x2="110" y2="280" stroke="#00C6FF" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
            <line x1="200" y1="90" x2="290" y2="280" stroke="#00C6FF" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
            <line x1="110" y1="280" x2="290" y2="280" stroke="#00C6FF" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />

            {/* Pulsing center circle */}
            <circle cx="200" cy="220" r="45" fill="none" stroke="#00C6FF" strokeWidth="1.5" opacity="0.6" className="radar-pulse" />
          </svg>

          {/* Top Circle: Animal Health */}
          <button
            onClick={() => setSelectedPillar('animal')}
            className={`absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 p-4 sm:p-5 rounded-2xl transition-all duration-300 z-10 flex flex-col items-center group cursor-pointer ${
              selectedPillar === 'animal'
                ? 'bg-[#0A2148] border-2 border-[#00C6FF] shadow-[0_0_25px_rgba(0,198,255,0.4)] scale-105'
                : 'bg-[#0A2148]/80 border border-[#6EC6FF]/30 hover:border-[#00C6FF] hover:scale-105'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-[#00C6FF]/20 flex items-center justify-center text-[#00C6FF] mb-2 group-hover:scale-110 transition-transform">
              <PawPrint className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold font-display text-[#F4F8FF]">
              Animal Health
            </span>
            <span className="text-[10px] font-mono text-[#00C6FF]">
              Diagnostics & Welfare
            </span>
          </button>

          {/* Bottom Left Circle: Human Health */}
          <button
            onClick={() => setSelectedPillar('human')}
            className={`absolute bottom-4 sm:bottom-6 left-4 sm:left-12 p-4 sm:p-5 rounded-2xl transition-all duration-300 z-10 flex flex-col items-center group cursor-pointer ${
              selectedPillar === 'human'
                ? 'bg-[#0A2148] border-2 border-[#00C6FF] shadow-[0_0_25px_rgba(0,198,255,0.4)] scale-105'
                : 'bg-[#0A2148]/80 border border-[#6EC6FF]/30 hover:border-[#00C6FF] hover:scale-105'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-[#6EC6FF]/20 flex items-center justify-center text-[#6EC6FF] mb-2 group-hover:scale-110 transition-transform">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold font-display text-[#F4F8FF]">
              Human Health
            </span>
            <span className="text-[10px] font-mono text-[#6EC6FF]">
              Zoonoses & Food Safety
            </span>
          </button>

          {/* Bottom Right Circle: Environmental Health */}
          <button
            onClick={() => setSelectedPillar('environmental')}
            className={`absolute bottom-4 sm:bottom-6 right-4 sm:right-12 p-4 sm:p-5 rounded-2xl transition-all duration-300 z-10 flex flex-col items-center group cursor-pointer ${
              selectedPillar === 'environmental'
                ? 'bg-[#0A2148] border-2 border-[#00C6FF] shadow-[0_0_25px_rgba(0,198,255,0.4)] scale-105'
                : 'bg-[#0A2148]/80 border border-[#6EC6FF]/30 hover:border-[#00C6FF] hover:scale-105'
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-[#C5D4E6]/20 flex items-center justify-center text-[#F4F8FF] mb-2 group-hover:scale-110 transition-transform">
              <Trees className="w-5 h-5" />
            </div>
            <span className="text-xs sm:text-sm font-bold font-display text-[#F4F8FF]">
              Environmental Health
            </span>
            <span className="text-[10px] font-mono text-[#C5D4E6]">
              Ecology & Climate
            </span>
          </button>

          {/* Center Intersection: ONE HEALTH */}
          <button
            onClick={() => setSelectedPillar('intersection')}
            className={`p-5 rounded-full z-20 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
              selectedPillar === 'intersection'
                ? 'bg-gradient-to-tr from-[#0B3D91] to-[#00C6FF] text-[#071A3D] shadow-[0_0_35px_rgba(0,198,255,0.7)] scale-110'
                : 'bg-[#071A3D] border-2 border-[#00C6FF] text-[#00C6FF] hover:scale-105 shadow-[0_0_15px_rgba(0,198,255,0.3)]'
            }`}
          >
            <Sparkles className="w-6 h-6 mb-1 text-[#F4F8FF]" />
            <span className="text-xs font-black font-display uppercase tracking-widest text-[#F4F8FF]">
              ONE HEALTH
            </span>
            <span className="text-[9px] font-mono font-bold text-[#F4F8FF]">
              INTERSECTION
            </span>
          </button>

        </div>

        {/* Right: Explanatory Details Card */}
        <div className="lg:col-span-5 bg-[#071A3D]/90 p-6 rounded-2xl border border-[#6EC6FF]/20 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#00C6FF] uppercase tracking-wider">
              {selectedPillar === 'intersection' ? 'CORE INTERSECTION' : 'DOMAIN FOCUS'}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0A2148] text-[#6EC6FF]">
              CLICK CIRCLES TO EXPLORE
            </span>
          </div>

          {selectedPillar === 'intersection' ? (
            <div className="space-y-3">
              <h3 className="text-xl font-black text-[#F4F8FF] font-display">
                The One Health Paradigm
              </h3>
              <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                Animal health doesn't stop with animals. It directly impacts our food security, human longevity, and the ecosystem. At HIVE 2K27, we build solutions that look at the complete interconnected triad.
              </p>
              <div className="p-3 rounded-xl bg-[#0A2148] border border-[#00C6FF]/30 text-xs text-[#00C6FF] font-mono">
                "Zoom out, ask better questions, and engineer for the whole ecosystem."
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {(() => {
                const pillar = PILLARS.find(p => p.id === selectedPillar);
                const Icon = pillar.icon;
                return (
                  <>
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-[#00C6FF]" />
                      <h3 className="text-lg font-bold text-[#F4F8FF] font-display">
                        {pillar.name}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#C5D4E6] leading-relaxed">
                      {pillar.desc}
                    </p>
                    <div className="space-y-1.5 pt-2">
                      {pillar.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#F4F8FF]">
                          <Activity className="w-3.5 h-3.5 text-[#00C6FF] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={() => setSelectedPillar('intersection')}
              className="text-xs font-mono text-[#00C6FF] hover:underline flex items-center gap-1"
            >
              <span>Reset to Central One Health View</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
