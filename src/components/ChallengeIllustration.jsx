import React from 'react';
import {
  ShieldPlus,
  Dog,
  Bone,
  Thermometer,
  Microscope,
  HeartPulse,
  Flame,
  ScanEye,
  Wheat,
  Radio,
  ChartColumnIncreasing,
  PawPrint,
  AudioLines,
  Sprout,
  Recycle,
  Dna,
  Cpu,
} from 'lucide-react';

const ICON_MAP = {
  'INN-01': ShieldPlus,
  'INN-02': Dog,
  'INN-03': Bone,
  'INN-04': Thermometer,
  'DIA-01': Microscope,
  'DIA-02': HeartPulse,
  'DIA-03': Flame,
  'DIA-04': ScanEye,
  'NUT-01': Wheat,
  'NUT-02': Radio,
  'NUT-03': ChartColumnIncreasing,
  'NUT-04': PawPrint,
  'OPEN-01': AudioLines,
  'OPEN-02': Sprout,
  'OPEN-03': Recycle,
  'OPEN-04': Dna,
};

export default function ChallengeIllustration({ code, categoryIcon, size = 'card' }) {
  const VectorIcon = ICON_MAP[code] || Cpu;
  const isHero = size === 'hero';

  return (
    <div
      className={`relative flex items-center justify-center ${
        isHero
          ? 'w-36 h-36 sm:w-52 sm:h-52 rounded-[32px] sm:rounded-[40px]'
          : 'w-28 h-28 rounded-[28px] group-hover:scale-105 transition-transform duration-300'
      } bg-white/12 border border-white/30 backdrop-blur-md shadow-[0_18px_38px_rgba(0,0,0,0.28)] overflow-hidden`}
    >
      {/* Fine Architectural Orbit & Reticle SVG */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="60"
          cy="60"
          r="46"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx="60"
          cy="60"
          r="33"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="0.9"
        />
        <line x1="60" y1="6" x2="60" y2="16" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
        <line x1="60" y1="104" x2="60" y2="114" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
        <line x1="6" y1="60" x2="16" y2="60" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
        <line x1="104" y1="60" x2="114" y2="60" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
      </svg>

      {/* Soft Inner Radial Highlight */}
      <div className="absolute inset-3 rounded-full bg-white/12 blur-md pointer-events-none" />

      {/* Crisp Technical Vector Emblem */}
      <VectorIcon
        className={`relative z-10 text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)] ${
          isHero ? 'w-20 h-20 sm:w-24 sm:h-24 stroke-[1.5]' : 'w-12 h-12 stroke-[1.7]'
        }`}
      />

      {/* Subtle Category Badge */}
      {categoryIcon && !isHero && (
        <div className="absolute bottom-2 right-2 w-7 h-7 rounded-xl bg-[#080C14]/80 border border-white/25 flex items-center justify-center shadow-md z-10">
          {categoryIcon}
        </div>
      )}
    </div>
  );
}
