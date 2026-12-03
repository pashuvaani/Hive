import React from 'react';
import { ExternalLink, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PashuVaaniWordmark, NvidiaLogoMark, VliifLogoMark, XyzLogoMark } from '../components/BrandMarks';

export default function Team() {
  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Header Banner */}
      <section className="relative pt-12 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Users className="w-3.5 h-3.5" />
            <span>THE ORGANIZING COMMITTEE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
            The Minds Behind HIVE 2K27
          </h1>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            A dedicated group of veterinary scientists, software engineers, and university innovators working together under PashuVaani Tech and GADVASU to build a healthier tomorrow.
          </p>
        </div>
      </section>

      {/* Partners Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-card rounded-3xl p-7 border border-[#00F0FF]/40 space-y-4">
            <span className="text-xs font-mono font-bold text-[#00F0FF] uppercase block">LEAD ORGANISER</span>
            <PashuVaaniWordmark className="h-11 w-auto object-contain" alt="PashuVaani Tech" />
            <h3 className="text-xl font-black text-white font-display">PashuVaani Tech Private Limited</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Driving veterinary innovation, animal healthcare diagnostics, and farmer-connect technology. Organising team leads the technical problem statements, industry mentorship, and post-hackathon incubation pipeline.
            </p>
            <div className="pt-1">
              <a 
                href="https://pashuvaani.com/" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00F0FF] hover:underline"
              >
                <span>Visit PashuVaani Tech</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-7 border border-[#818CF8]/40 space-y-4">
            <span className="text-xs font-mono font-bold text-[#818CF8] uppercase block">INCUBATION &amp; VENUE PARTNER</span>
            <VliifLogoMark className="h-12 w-auto object-contain" alt="VLIIF" />
            <h3 className="text-xl font-black text-white font-display">VLIIF · GADVASU, Ludhiana</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Vety &amp; Livestock Innovation and Incubation Foundation hosts clinical validation at Guru Angad Dev Veterinary &amp; Animal Sciences University, opening animal hospital facilities and livestock testbeds.
            </p>
            <div className="pt-1 text-xs font-mono text-[#818CF8]">
              Ludhiana, Punjab, India
            </div>
          </div>

          <div className="glass-card rounded-3xl p-7 border border-lime-500/40 space-y-4">
            <span className="text-xs font-mono font-bold text-lime-500 uppercase block">TECH ECOSYSTEM</span>
            <NvidiaLogoMark className="h-11 w-auto object-contain" alt="NVIDIA" />
            <h3 className="text-xl font-black text-white font-display">NVIDIA AI Ecosystem</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Supporting accelerated AI &amp; edge inference workflows for real-time veterinary imaging, animal health diagnostics, and scalable research prototypes.
            </p>
            <div className="pt-1 text-xs font-mono text-lime-500">
              AI &amp; Edge Compute
            </div>
          </div>

          <div className="glass-card rounded-3xl p-7 border border-purple-500/40 space-y-4">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase block">DOMAIN PARTNER</span>
            <XyzLogoMark className="h-10 w-auto object-contain" alt=".xyz" />
            <h3 className="text-xl font-black text-white font-display">.xyz Domains</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Empowering builders and student innovators at HIVE 2K27 to ship live web prototypes and animal-health platforms online.
            </p>
            <div className="pt-1 text-xs font-mono text-purple-400">
              Web &amp; Launch Identity
            </div>
          </div>

        </div>

        <div className="text-center pt-8">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs"
          >
            <Sparkles className="w-4 h-4 text-[#080C14]" />
            <span>Join As A Participant Team</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
