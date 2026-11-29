import React from 'react';
import { ExternalLink, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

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
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="glass-card rounded-3xl p-8 border border-[#00F0FF]/40 space-y-4">
            <span className="text-xs font-mono font-bold text-[#00F0FF] uppercase">LEAD ORGANISER</span>
            <h3 className="text-2xl font-black text-white font-display">PashuVaani Tech Private Limited</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Driving veterinary innovation, animal healthcare diagnostics, and farmer-connect technology. Organising team leads the technical problem statements, industry mentorship, and post-hackathon incubation pipeline.
            </p>
            <div className="pt-2">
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

          <div className="glass-card rounded-3xl p-8 border border-[#818CF8]/40 space-y-4">
            <span className="text-xs font-mono font-bold text-[#818CF8] uppercase">VENUE & CLINICAL PARTNER</span>
            <h3 className="text-2xl font-black text-white font-display">GADVASU, Ludhiana</h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Guru Angad Dev Veterinary and Animal Sciences University hosts the 48-hour hackathon, opening its animal hospital facilities, veterinary clinical faculty mentorship, and livestock research testbeds.
            </p>
            <div className="pt-2 text-xs font-mono text-[#818CF8]">
              Ludhiana, Punjab, India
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
