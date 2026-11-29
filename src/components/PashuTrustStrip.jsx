import React from 'react';
import { ShieldCheck, Sparkles, ArrowUpRight } from 'lucide-react';

export default function PashuTrustStrip() {
  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-8">
      <div className="rounded-3xl p-6 sm:p-8 bg-[#080C14]/90 border border-[#00F0FF]/30 shadow-2xl relative overflow-hidden backdrop-blur-xl">
        
        {/* Subtle Ambient Backing */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left: PashuVaani Tech Ecosystem */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#10B981]/20 text-[#A7F3D0] border border-[#10B981]/40 uppercase">
                CO-ORGANISER & INCUBATOR
              </span>
              <span className="text-[10px] font-mono text-[#818CF8]">Startup India Recognized</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1F6559] to-[#10B981] flex items-center justify-center text-white font-black text-xl shadow-lg border border-white/20">
                PV
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white font-display">
                  PashuVaani Tech Pvt. Ltd.
                </h3>
                <p className="text-xs font-mono text-[#818CF8]">
                  The Voice of Animal Health • Creators of Gopu.AI
                </p>
              </div>
            </div>

            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-lg">
              AI-driven animal health platform dedicated to making preventive veterinary intelligence accessible to millions of dairy farmers, poultry keepers, and pet parents across India in Hindi & English.
            </p>

            <a
              href="https://pashuvaani.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F0FF] hover:underline"
            >
              <span>Explore PashuVaani & Gopu.AI Platform</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-[1px] h-36 bg-gradient-to-b from-transparent via-[#00F0FF]/40 to-transparent"></div>

          {/* Right: GADVASU University Authority */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-[#00F0FF]/20 text-[#818CF8] border border-[#00F0FF]/40 uppercase">
                VENUE & CLINICAL PARTNER
              </span>
              <span className="text-[10px] font-mono text-[#94A3B8]">Premier Veterinary University</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1E293B] to-[#00F0FF] flex items-center justify-center text-white font-black text-lg shadow-lg border border-white/20 font-display">
                GAD
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white font-display">
                  GADVASU, Ludhiana
                </h3>
                <p className="text-xs font-mono text-[#818CF8]">
                  Guru Angad Dev Veterinary and Animal Sciences University
                </p>
              </div>
            </div>

            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-lg">
              One of India's leading institutions in veterinary clinical medicine, livestock genetics, and animal epidemiology. Participating teams gain clinical mentorship and direct pilot testing access on live university farm units.
            </p>

            <div className="flex items-center gap-3 text-xs font-mono text-[#10B981]">
              <ShieldCheck className="w-4 h-4" />
              <span>Real Animal Hospital & Dairy Research Infrastructure</span>
            </div>
          </div>

        </div>

        {/* Bottom Trust Guarantee */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FBBF24]" />
            <span className="text-white font-semibold">Post-Hackathon Guarantee:</span>
            <span>Promising prototypes don’t die on Sunday evening — PashuVaani incubates viable ideas into live pilots!</span>
          </div>
          <div className="text-[#00F0FF] font-bold whitespace-nowrap">
            DATES TO BE ANNOUNCED (TBA)
          </div>
        </div>

      </div>
    </section>
  );
}
