import React, { useState, useEffect } from 'react';
import { Zap, Calendar, MapPin, Radio, Sparkles } from 'lucide-react';

export default function CyberCountdown() {
  const [millis, setMillis] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMillis((m) => (m + 7) % 100);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  const statusCards = [
    { label: 'HACKATHON DATES', value: 'TBA', sub: 'TO BE ANNOUNCED', textClass: 'text-[#00F0FF]' },
    { label: 'HACK DURATION', value: '48H', sub: 'NON-STOP INVENTING', textClass: 'text-[#818CF8]' },
    { label: 'VENUE PARTNER', value: 'GADVASU', sub: 'LUDHIANA, PUNJAB', textClass: 'text-emerald-400' },
    { label: 'SQUAD SLOTS', value: 'OPEN', sub: 'PRE-REGISTRATION LIVE', textClass: 'text-[#00F0FF]' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-6 p-5 sm:p-7 rounded-3xl bg-[#0F172A]/90 border border-[#00F0FF]/50 shadow-[0_0_40px_rgba(0,198,255,0.22)] backdrop-blur-xl relative overflow-hidden group">
      {/* Background glow and subtle circuit lines */}
      <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#00F0FF]/15 rounded-full blur-3xl pointer-events-none group-hover:bg-[#00F0FF]/25 transition-all"></div>
      <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#818CF8]/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-[#00F0FF]/25 pb-4 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00F0FF]"></span>
          </span>
          <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-[#00F0FF] uppercase flex items-center gap-1.5">
            <Radio className="w-4 h-4 animate-pulse text-[#00F0FF]" />
            <span>HIVE 2K27 STATUS · DATES TO BE ANNOUNCED</span>
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8]">
          <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span className="px-2.5 py-0.5 rounded-full bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/40 font-bold uppercase tracking-wider">
            Dates TBA
          </span>
          <span className="text-white/30">•</span>
          <span className="text-[#FFFFFF] font-semibold flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#818CF8]" />
            GADVASU, Ludhiana
          </span>
        </div>
      </div>

      {/* Telemetry Status Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
        {statusCards.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center p-3.5 sm:p-5 rounded-2xl bg-[#080C14]/90 border border-[#818CF8]/25 shadow-inner relative overflow-hidden hover:border-[#00F0FF] transition-all group/card"
          >
            {/* Corner cyber accent */}
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00F0FF]"></div>
            
            <span
              className={`text-2xl sm:text-3xl md:text-4xl font-black font-display tracking-tight drop-shadow-[0_0_12px_rgba(0,198,255,0.4)] ${item.textClass}`}
            >
              {item.value}
            </span>
            <span className="text-[10px] sm:text-xs font-mono tracking-wider text-white font-bold mt-1 uppercase">
              {item.label}
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#94A3B8]/80 mt-0.5 uppercase">
              {item.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Ticker: Announcement Telemetry & Pre-registration Pulse */}
      <div className="mt-5 pt-3.5 border-t border-[#00F0FF]/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-[#818CF8]/90">
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
          <span>48 HOURS • VETERINARY SCIENCE × ARTIFICIAL INTELLIGENCE</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#94A3B8] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#10B981]" />
            Official dates announcement soon
          </span>
          <span className="text-[#00F0FF] font-bold">.{String(millis).padStart(2, '0')}s</span>
        </div>
      </div>
    </div>
  );
}
