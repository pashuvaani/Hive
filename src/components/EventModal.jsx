import React from 'react';
import { X, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EventModal({ event, onClose }) {
  const navigate = useNavigate();

  if (!event) return null;

  const handleRegister = () => {
    onClose();
    navigate(`/register?event=${event.id}`);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl rounded-2xl border border-[#00F0FF]/40 bg-[#080C14] shadow-[0_0_50px_rgba(0,198,255,0.25)] overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Event Banner Image Header */}
        <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-slate-900">
          <img 
            src={event.image} 
            alt={event.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/50 to-transparent"></div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-[#818CF8]/30 text-white hover:bg-[#00F0FF]/20 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#00F0FF] text-[#080C14] shadow-md tracking-wider uppercase mb-2">
              {event.badge || event.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display">
              {event.title}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#94A3B8]">
          {/* Key Info Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0F172A] border border-[#818CF8]/20">
              <Calendar className="w-4 h-4 text-[#00F0FF] shrink-0" />
              <div className="text-xs">
                <span className="text-slate-400 block">Date</span>
                <span className="font-semibold text-white">{event.date}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0F172A] border border-[#818CF8]/20">
              <MapPin className="w-4 h-4 text-[#00F0FF] shrink-0" />
              <div className="text-xs">
                <span className="text-slate-400 block">Location</span>
                <span className="font-semibold text-white">{event.venue}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#818CF8] mb-2 font-mono">
              Overview
            </h4>
            <p className="leading-relaxed text-slate-300">
              {event.longDescription || event.description}
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleRegister}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider"
            >
              <span>Register For Track</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
