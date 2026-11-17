import React from 'react';
import { X, Play, Volume2, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl rounded-2xl border border-[#00C6FF]/40 bg-[#071A3D] shadow-[0_0_50px_rgba(0,198,255,0.25)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#6EC6FF]/20 bg-[#040E22]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00C6FF] animate-ping"></span>
            <span className="text-sm font-bold text-white tracking-wide font-display">
              HIVE 2K27 Official Teaser Trailer
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#00C6FF]/15 text-[#00C6FF] border border-[#00C6FF]/30 font-mono">
              48 HOURS • GADVASU
            </span>
          </div>
          
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Simulation Box */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
          <img 
            src="/images/events-auditorium.jpg" 
            alt="HIVE 2K27 Trailer Preview" 
            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A3D] via-transparent to-transparent"></div>

          {/* Holographic Play Button Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-20 h-20 rounded-full border-2 border-[#00C6FF] bg-[#00C6FF]/20 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(0,198,255,0.6)] cursor-pointer hover:scale-110 active:scale-95 transition-all">
              <Play className="w-8 h-8 text-[#00C6FF] ml-1 fill-[#00C6FF]" />
            </div>
            <div className="text-center px-4">
              <p className="text-lg font-bold text-white drop-shadow-md font-display">
                WHERE CODE MEETS CARE
              </p>
              <p className="text-xs text-[#00C6FF] font-mono mt-1">
                48-Hour Interdisciplinary Hackathon • GADVASU, Ludhiana
              </p>
            </div>
          </div>

          {/* Video Control Bar Simulation */}
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-[#00C6FF]" />
              <span className="font-mono text-[11px] text-[#6EC6FF]">01:45 / 02:30</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#00C6FF]">
              <span>PashuVaani Tech Pvt. Ltd.</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Callout */}
        <div className="p-4 sm:p-5 bg-[#0A2148] border-t border-[#6EC6FF]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[#C5D4E6]">
            <ShieldCheck className="w-4 h-4 text-[#00C6FF]" />
            <span>PashuVaani Tech Private Limited & GADVASU</span>
          </div>
          <Link
            to="/register"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Register Your Team</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
