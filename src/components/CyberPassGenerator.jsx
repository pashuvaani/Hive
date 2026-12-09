import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, QrCode } from 'lucide-react';
import Perspective3DCard from './Perspective3DCard';
import { HiveLogoMark } from './BrandMarks';

export default function CyberPassGenerator() {
  const [name, setName] = useState('Dr. Priya Sharma');
  const [college, setCollege] = useState('GADVASU Ludhiana');
  const [role, setRole] = useState('🩺 Clinical Veterinary Lead');
  const [ticketId, setTicketId] = useState('HIVE26-VET-7842');
  const [claimed, setClaimed] = useState(false);
  const cardRef = useRef(null);

  const handleClaim = () => {
    // Generate new random ID
    const randomId = 'HIVE26-' + Math.floor(1000 + Math.random() * 9000);
    setTicketId(randomId);
    setClaimed(true);

    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00F0FF', '#10B981', '#FBBF24', '#FFFFFF']
    });

    setTimeout(() => setClaimed(false), 4000);
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
      <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-b from-[#0F172A] to-[#080C14] border-2 border-[#00F0FF]/40 shadow-[0_0_60px_rgba(0,198,255,0.2)] overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
            <span>VIRAL COMMUNITY ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            CLAIM YOUR <span className="text-[#00F0FF] text-electric-glow">HOLOGRAPHIC PASS</span>
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Generate your personalized official HIVE 2K27 Cyber Pass to showcase on LinkedIn, WhatsApp, and Twitter!
          </p>
        </div>

        {/* 2-Column Layout: Form on Left, Hologram Badge on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Controls Form */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-[#080C14]/80 border border-white/10 space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#818CF8] font-bold uppercase mb-1.5">
                  Your Name / Lead Handle
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-[#00F0FF]/30 text-white font-mono text-sm focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#818CF8] font-bold uppercase mb-1.5">
                  College / University / Company
                </label>
                <input
                  type="text"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-[#00F0FF]/30 text-white font-mono text-sm focus:outline-none focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]"
                  placeholder="e.g. GADVASU, IIT, Thapar, LPU"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#818CF8] font-bold uppercase mb-1.5">
                  Your Primary Archetype
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0F172A] border border-[#00F0FF]/30 text-white font-mono text-sm focus:outline-none focus:border-[#00F0FF]"
                >
                  <option value="🩺 Clinical Veterinary Lead">🩺 Clinical Veterinary Lead</option>
                  <option value="💻 AI & Edge Computing Engineer">💻 AI & Edge Computing Engineer</option>
                  <option value="🔬 Biomedical & Evidence Researcher">🔬 Biomedical & Evidence Researcher</option>
                  <option value="🎓 Curious Creative Maverick">🎓 Curious Creative Maverick</option>
                  <option value="🚀 Industry Mentor & Evaluator">🚀 Industry Mentor & Evaluator</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleClaim}
                  className="w-full py-3.5 px-6 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all flex items-center justify-center gap-2 font-display uppercase tracking-wider text-xs shadow-lg"
                >
                  <Sparkles className="w-4 h-4 text-[#080C14]" />
                  <span>{claimed ? 'PASS MINTED & VERIFIED! 🎉' : 'MINT YOUR PASS & CELEBRATE'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Holographic Badge Card in 3D */}
          <div className="lg:col-span-6 flex justify-center">
            <Perspective3DCard maxTilt={14} className="w-full max-w-sm">
              <div
                ref={cardRef}
                className="preserve-white relative w-full rounded-3xl p-6 bg-gradient-to-br from-[#080C14] via-[#0F172A] to-[#1E293B] border-2 border-[#00F0FF] shadow-[0_0_40px_rgba(0,198,255,0.4)] text-white overflow-hidden transition-all duration-300"
              >
                {/* Holographic Rainbow Foil Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#00F0FF]/10 to-[#10B981]/15 pointer-events-none"></div>
                
                {/* Top Row: Co-Brand Seal */}
                <div className="flex items-center justify-between border-b border-[#00F0FF]/20 pb-3 mb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#080C14]/90 border border-[#00F0FF]/50 p-1.5 flex items-center justify-center shadow-md flex-shrink-0">
                      <HiveLogoMark onDark alt="HIVE" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <div className="text-xs font-black font-display tracking-wider text-[#FFFFFF]">
                        HIVE <span className="text-[#00F0FF]">2K27</span>
                      </div>
                      <div className="text-[9px] font-mono text-[#818CF8]">PashuVaani × GADVASU</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-[#10B981]/20 text-[#A7F3D0] border border-[#10B981]/40">
                      ACCESS: ALL ACCESS
                    </span>
                  </div>
                </div>

                {/* Middle: Attendee Info */}
                <div className="space-y-3 relative z-10 my-4">
                  <div>
                    <div className="text-[10px] font-mono text-[#818CF8] uppercase">Hacker Name</div>
                    <div className="text-xl font-bold font-display text-white tracking-wide truncate">
                      {name || 'HIVE Innovator'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono text-[#818CF8] uppercase">Institution</div>
                    <div className="text-sm font-mono text-[#94A3B8] font-semibold truncate">
                      {college || 'Guru Angad Dev VAU'}
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono text-[#818CF8] uppercase">Discipline Track</div>
                    <div className="inline-block mt-0.5 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30">
                      {role}
                    </div>
                  </div>
                </div>

                {/* Bottom: Barcode & Date */}
                <div className="pt-4 border-t border-[#00F0FF]/20 flex items-center justify-between relative z-10">
                  <div>
                    <div className="text-[10px] font-mono text-[#00F0FF] font-bold">
                      DATES TBA • 48H
                    </div>
                    <div className="text-[9px] font-mono text-[#94A3B8]/70">
                      GADVASU Campus, Ludhiana
                    </div>
                    <div className="text-[10px] font-mono tracking-widest text-white/50 mt-1 font-bold">
                      {ticketId}
                    </div>
                  </div>

                  {/* Simulated QR Code */}
                  <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center">
                    <QrCode className="w-full h-full text-[#080C14]" />
                  </div>
                </div>

                {/* Holographic Watermark Eye */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 opacity-25 pointer-events-none">
                  <HiveLogoMark onDark alt="HIVE Watermark" className="w-full h-full object-contain" />
                </div>
              </div>
            </Perspective3DCard>
          </div>

        </div>

      </div>
    </section>
  );
}
