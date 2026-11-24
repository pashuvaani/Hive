import React from 'react';
import { X, BookOpen } from 'lucide-react';
import { LinkedinIcon, XTwitterIcon } from './SocialIcons';

export default function MemberModal({ member, onClose }) {
  if (!member) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg rounded-2xl border border-[#00F0FF]/40 bg-[#080C14] shadow-[0_0_50px_rgba(0,198,255,0.25)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div className="relative p-6 bg-gradient-to-b from-[#0F172A] to-[#080C14] border-b border-[#818CF8]/20 flex flex-col items-center text-center">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/40 border border-[#818CF8]/30 text-white hover:bg-[#00F0FF]/20 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#00F0FF] p-0.5 shadow-[0_0_20px_rgba(0,198,255,0.4)] mb-4">
            <img 
              src={member.image} 
              alt={member.name} 
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          <h3 className="text-xl font-bold text-white font-display">
            {member.name}
          </h3>
          <p className="text-[#00F0FF] text-sm font-semibold mt-0.5">
            {member.role}
          </p>
          <p className="text-xs text-[#818CF8] mt-1 font-mono">
            {member.department}
          </p>
        </div>

        {/* Bio Body */}
        <div className="p-6 space-y-5 text-sm text-[#94A3B8]">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#818CF8] mb-2 font-mono flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#00F0FF]" />
              Biography & Contributions
            </h4>
            <p className="leading-relaxed text-slate-300 bg-[#0F172A] p-4 rounded-xl border border-[#818CF8]/15">
              {member.bio}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400 font-mono">CONNECT:</span>
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-full bg-[#0F172A] border border-[#818CF8]/20 text-[#00F0FF]">
                <LinkedinIcon className="w-4 h-4" />
              </span>
              <span className="p-2 rounded-full bg-[#0F172A] border border-[#818CF8]/20 text-[#00F0FF]">
                <XTwitterIcon className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
