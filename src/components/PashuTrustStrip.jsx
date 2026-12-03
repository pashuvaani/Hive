import React from 'react';
import { ShieldCheck, Sparkles, ArrowUpRight, Cpu } from 'lucide-react';
import { PashuVaaniWordmark, NvidiaLogoMark, VliifLogoMark, XyzLogoMark } from './BrandMarks';

export default function PashuTrustStrip() {
  return (
    <section className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/25 shadow-2xl relative overflow-hidden">
        {/* Subtle Ambient Backing */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          {/* Left: PashuVaani Tech Ecosystem (5 cols) */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 uppercase">
                CO-ORGANISER &amp; INCUBATOR
              </span>
              <span className="text-[10px] font-mono text-[#818CF8]">Startup India Recognized</span>
            </div>

            <a
              href="https://pashuvaani.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-fit py-1"
            >
              <PashuVaaniWordmark
                className="h-12 sm:h-14 w-auto object-contain"
                alt="PashuVaani — The Voice of Animal Health"
              />
            </a>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              PashuVaani Tech Pvt. Ltd. — creators of Gopu.AI, bringing preventive veterinary intelligence to dairy farmers, poultry keepers, and pet parents across India.
            </p>

            <a
              href="https://pashuvaani.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F0FF] hover:underline"
            >
              <span>Explore pashuvaani.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Center: VLIIF Incubation & Clinical Campus (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5 lg:border-l lg:border-white/10 lg:pl-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/35 uppercase">
                INCUBATION &amp; VENUE PARTNER
              </span>
            </div>

            <div className="py-0.5">
              <VliifLogoMark
                className="h-12 sm:h-14 w-auto object-contain"
                alt="VLIIF — Vety & Livestock Innovation and Incubation Foundation"
              />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-black text-white font-display leading-tight">
                VLIIF · GADVASU Campus, Ludhiana
              </h3>
            </div>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Vety &amp; Livestock Innovation and Incubation Foundation offering clinical veterinary mentorship, hospital validation, and livestock farm testbeds.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Real Animal Hospital &amp; Farm Infrastructure</span>
            </div>
          </div>

          {/* Right: NVIDIA & .xyz Ecosystem (3 cols) */}
          <div className="lg:col-span-3 space-y-4 lg:border-l lg:border-white/10 lg:pl-7">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-lime-500/15 text-lime-500 border border-lime-500/35 uppercase">
                TECH &amp; DOMAIN ECOSYSTEM
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5 py-1">
              <NvidiaLogoMark className="h-10 sm:h-11 w-auto object-contain" alt="NVIDIA" />
              <XyzLogoMark className="h-9 sm:h-10 w-auto object-contain" alt=".xyz" />
            </div>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Accelerated AI compute and digital domain infrastructure supporting teams building at HIVE 2K27.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-lime-500">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Edge-AI &amp; Builder Ecosystem</span>
            </div>
          </div>
        </div>

        {/* Bottom Trust Guarantee */}
        <div className="mt-7 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#94A3B8] relative z-10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FBBF24] shrink-0" />
            <span className="text-white font-semibold">Post-Hackathon Guarantee:</span>
            <span>Viable prototypes advance into PashuVaani incubation &amp; university pilot trials.</span>
          </div>
          <div className="text-[#00F0FF] font-bold whitespace-nowrap">
            DATES TO BE ANNOUNCED (TBA)
          </div>
        </div>
      </div>
    </section>
  );
}
