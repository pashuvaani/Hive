import React, { useState } from 'react';
import { Stethoscope, Code2, Sparkles, Zap, CheckCircle2 } from 'lucide-react';

const MODES = [
  {
    id: 'vet',
    title: 'The Vet’s Problem',
    icon: Stethoscope,
    badge: 'VETERINARY MEDICINE',
    color: '#6EC6FF',
    headline: 'Animals can’t explain where it hurts.',
    quote: '“By the time a dairy cow shows overt fever or drops milk production by 35%, clinical mastitis or pneumonia has already caused permanent tissue damage. We need pre-symptomatic detection.”',
    bullets: [
      'Subclinical symptoms invisible to human eyes',
      'Diagnostic labs are miles away from rural farms',
      'Farmers lack 24/7 continuous health tracking'
    ]
  },
  {
    id: 'tech',
    title: 'The Techie’s Code',
    icon: Code2,
    badge: 'AI & EMBEDDED ENGINEERING',
    color: '#00C6FF',
    headline: 'Neural models, edge sensors, rapid code.',
    quote: '“We can train convolutional audio models on continuous acoustic frequencies, package inference onto $4 ESP32 microcontrollers, and stream low-bandwidth alerts over LoRaWAN.”',
    bullets: [
      'Edge audio anomaly detection in real-time',
      'Computer vision thermal segmentation',
      'Ultra-low power solar & battery IoT architectures'
    ]
  },
  {
    id: 'hive',
    title: 'The HIVE Synthesis',
    icon: Sparkles,
    badge: '48-HOUR HIVE 2K27 TEAM',
    color: '#00C6FF',
    headline: 'Where Code Meets Care in 48 Hours.',
    quote: '“A low-cost, solar-powered acoustic & thermal ear-tag that detects bovine respiratory disease 4 days before fever breaks — validated directly on live animals at GADVASU.”',
    bullets: [
      'Zero "That’s not my department" mentality',
      'Immediate clinical validation by veterinary scientists',
      'Post-hackathon incubation pathway with PashuVaani'
    ]
  }
];

export default function CodeCareEngine() {
  const [activeTab, setActiveTab] = useState(MODES[2]); // default to HIVE synthesis

  return (
    <div className="w-full glass-card rounded-2xl p-4 sm:p-6 border border-[#6EC6FF]/20 relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0B3D91] via-[#00C6FF] to-[#6EC6FF]"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#00C6FF]" />
          <span className="text-xs font-mono font-bold tracking-widest text-[#00C6FF] uppercase">
            Live Interdisciplinary Engine
          </span>
        </div>

        {/* Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-[#071A3D] rounded-xl border border-[#6EC6FF]/20">
          {MODES.map((mode) => {
            const isSelected = activeTab.id === mode.id;
            const Icon = mode.icon;
            return (
              <button
                key={mode.id}
                onClick={() => setActiveTab(mode)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                  isSelected
                    ? 'bg-[#00C6FF] text-[#071A3D] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                    : 'text-[#C5D4E6] hover:text-[#F4F8FF]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{mode.title.split(' ')[1] || mode.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-block px-2.5 py-0.5 rounded-full bg-[#071A3D] border border-[#00C6FF]/30 text-[10px] font-mono text-[#00C6FF] uppercase font-bold">
            {activeTab.badge}
          </div>
          <h4 className="text-lg sm:text-xl font-black text-[#F4F8FF] font-display">
            {activeTab.headline}
          </h4>
          <p className="text-xs sm:text-sm text-[#C5D4E6] italic leading-relaxed border-l-2 border-[#00C6FF] pl-3 py-1">
            {activeTab.quote}
          </p>
        </div>

        <div className="md:col-span-5 bg-[#071A3D]/70 p-3.5 rounded-xl border border-[#6EC6FF]/15 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#6EC6FF] font-semibold">
            KEY TAKEAWAY:
          </div>
          <ul className="space-y-1.5">
            {activeTab.bullets.map((b, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-[#F4F8FF]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00C6FF] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
