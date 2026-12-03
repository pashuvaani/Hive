import React from 'react';
import {
  HiveLogoMark,
  NvidiaLogoMark,
  PashuVaaniIcon,
  PashuVaaniWordmark,
  VliifLogoMark,
  XyzLogoMark,
} from './BrandMarks';

function LogoSequence({ prefix }) {
  const items = [
    (
      <div key={`${prefix}-hive`} className="flex items-center gap-3 shrink-0 px-2">
        <div className="w-10 h-10 rounded-xl bg-[#0F172A]/85 border border-[#00F0FF]/30 p-1.5 flex items-center justify-center">
          <HiveLogoMark className="w-full h-full object-contain" alt="HIVE 2K27" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-black font-display tracking-wider text-white">
            HIVE <span className="text-[#00F0FF]">2K27</span>
          </div>
          <div className="text-[10px] font-mono text-[#94A3B8] uppercase">
            Where Code Meets Care
          </div>
        </div>
      </div>
    ),
    (
      <a
        key={`${prefix}-pashuvaani-wordmark`}
        href="https://pashuvaani.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center shrink-0 px-2 hover:opacity-90 transition-opacity"
      >
        <PashuVaaniWordmark
          className="h-11 sm:h-12 w-auto object-contain"
          alt="PashuVaani — The Voice of Animal Health"
        />
      </a>
    ),
    (
      <div key={`${prefix}-vliif`} className="flex items-center shrink-0 px-2">
        <VliifLogoMark
          className="h-12 sm:h-14 w-auto object-contain"
          alt="VLIIF — Vety & Livestock Innovation and Incubation Foundation"
        />
      </div>
    ),
    (
      <div key={`${prefix}-nvidia`} className="flex items-center gap-2.5 shrink-0 px-2">
        <NvidiaLogoMark className="h-10 sm:h-11 w-auto object-contain" alt="NVIDIA" />
      </div>
    ),
    (
      <div key={`${prefix}-xyz`} className="flex items-center gap-2.5 shrink-0 px-2">
        <XyzLogoMark className="h-9 sm:h-10 w-auto object-contain" alt=".xyz" />
      </div>
    ),
    (
      <a
        key={`${prefix}-pashuvaani-icon`}
        href="https://pashuvaani.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 shrink-0 px-2 hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 flex items-center justify-center">
          <PashuVaaniIcon className="w-full h-full object-contain" alt="PashuVaani Icon" />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-black font-display text-white">
            PashuVaani Tech
          </div>
          <div className="text-[10px] font-mono text-[#10B981] uppercase">
            Organiser &amp; Incubator
          </div>
        </div>
      </a>
    ),
  ];

  return (
    <div className="flex items-center gap-7 sm:gap-14 pr-7 sm:pr-14">
      {items.map((node, i) => (
        <React.Fragment key={`${prefix}-wrap-${i}`}>
          {node}
          <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]/45 shrink-0" aria-hidden="true" />
        </React.Fragment>
      ))}
    </div>
  );
}

export default function LogoMarquee() {
  return (
    <section
      aria-label="Organisers and Ecosystem Logos"
      className="relative z-10 py-3 border-b border-white/10 overflow-hidden"
    >
      <div className="relative group overflow-hidden select-none">
        {/* Left & Right edge fades matching Dark & Light theme backgrounds */}
        <div className="marquee-edge-left pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10" />
        <div className="marquee-edge-right pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10" />

        {/* Two identical tracks moving smoothly at constant speed */}
        <div className="animate-logo-marquee items-center py-0.5">
          <LogoSequence prefix="a" />
          <LogoSequence prefix="b" />
        </div>
      </div>
    </section>
  );
}
