import React, { useState } from 'react';
import { Activity, Dna, Sparkles } from 'lucide-react';

const SUBJECTS = [
  {
    id: 'bovine',
    name: 'Bovine Bio-Telemetry',
    tag: 'RUMINANT AI 4.0',
    image: '/images/hero-cow.jpg',
    metric1: { label: 'Rumen Core Temp', val: '38.8°C', status: 'Optimal' },
    metric2: { label: 'Acoustic Cough Biomarker', val: '99.4%', status: 'Sound' },
    metric3: { label: 'Subclinical Mastitis AI', val: 'Low Risk (0.02)', status: 'Clear' },
    badge: 'BOVINE DIAGNOSTIC MESH ACTIVE',
    hotspots: [
      { x: '35%', y: '42%', label: 'Neural Ear-Tag Sensor', desc: 'Continuous rumination frequency & thermal flux' },
      { x: '68%', y: '38%', label: 'Reticulorumen Bolus', desc: 'Internal pH 6.64, motility cycle 1.8/min' },
      { x: '50%', y: '72%', label: 'Udder Thermography', desc: 'Sub-surface vascular infrared scan normal' }
    ]
  },
  {
    id: 'canine',
    name: 'Canine Clinical AI',
    tag: 'COMPANION VISION',
    image: '/images/vet-dog.jpg',
    metric1: { label: 'Acoustic Heart Rhythm', val: '82 BPM', status: 'Sinus' },
    metric2: { label: 'Thoracic Deep X-Ray', val: 'Normal', status: 'Clear' },
    metric3: { label: 'Hydration Biomarker', val: '98.5%', status: 'Hydrated' },
    badge: 'CANINE NEURAL VET-SYNC',
    hotspots: [
      { x: '45%', y: '35%', label: 'Smart Acoustic Collar', desc: 'Real-time phonocardiogram & respiration rate' },
      { x: '65%', y: '60%', label: 'Kinetic Motion Sensor', desc: 'Limb loading symmetry 50/50, zero gait limp' }
    ]
  },
  {
    id: 'equine',
    name: 'Equine Kinetic Matrix',
    tag: 'LOCOMOTION AI',
    image: '/images/human-dog.jpg',
    metric1: { label: 'Stride Cadence', val: '112 SPM', status: 'Sound' },
    metric2: { label: 'Musculoskeletal Strain', val: '0.08', status: 'Low' },
    metric3: { label: 'Cardiac Output', val: '36 BPM', status: 'Resting' },
    badge: 'EQUINE GAIT SENSOR ONLINE',
    hotspots: [
      { x: '40%', y: '45%', label: 'Tendon Strain Telemetry', desc: 'Piezoelectric flex sensor monitoring distal limb' },
      { x: '60%', y: '30%', label: 'Respiratory Flow AI', desc: 'Acoustic stridor classification negative' }
    ]
  }
];

export default function BioScanner() {
  const [activeSubject, setActiveSubject] = useState(SUBJECTS[0]);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [scanning, setScanning] = useState(true);

  return (
    <div className="relative w-full max-w-[540px] mx-auto flex flex-col items-center">
      {/* Subject Selector Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-[#0A2148]/90 backdrop-blur-md rounded-xl border border-[#6EC6FF]/20 mb-3 z-20">
        {SUBJECTS.map((sub) => {
          const isActive = activeSubject.id === sub.id;
          return (
            <button
              key={sub.id}
              onClick={() => {
                setActiveSubject(sub);
                setSelectedHotspot(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                isActive
                  ? 'bg-[#00C6FF] text-[#071A3D] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#C5D4E6] hover:text-white hover:bg-[#071A3D]/50'
              }`}
            >
              {sub.name.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Main Hologram Container */}
      <div className="relative w-full aspect-square max-w-[460px] rounded-3xl overflow-hidden border border-[#00C6FF]/35 bg-[#071A3D]/80 shadow-[0_0_40px_rgba(0,198,255,0.2)] group">
        
        {/* Soft radial background glow */}
        <div className="absolute inset-0 bg-[#00C6FF]/15 rounded-full blur-[90px] pointer-events-none"></div>

        {/* Animal Imagery with Smooth Mask */}
        <div className="relative w-full h-full hero-blend-right">
          <img
            src={activeSubject.image}
            alt={activeSubject.name}
            className="w-full h-full object-cover rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
          />
          {/* Subtle cyber grid overlay on image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#071A3D] via-[#071A3D]/30 to-transparent pointer-events-none"></div>
        </div>

        {/* Animated Laser Scanning Beam */}
        {scanning && (
          <div className="hero-scan-line pointer-events-none"></div>
        )}

        {/* Top Tag & Radar Indicator */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#071A3D]/90 backdrop-blur-md border border-[#00C6FF]/40 shadow-[0_0_12px_rgba(0,198,255,0.25)]">
            <span className="w-2 h-2 rounded-full bg-[#00C6FF] animate-ping"></span>
            <span className="text-[10px] font-mono font-bold text-[#00C6FF] tracking-wider">
              {activeSubject.tag}
            </span>
          </div>
        </div>

        {/* Laser scan toggle */}
        <button
          onClick={() => setScanning(!scanning)}
          title="Toggle scan beam"
          className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-lg bg-[#071A3D]/80 border border-[#6EC6FF]/30 text-[10px] font-mono text-[#6EC6FF] hover:text-[#00C6FF] hover:border-[#00C6FF] transition-all"
        >
          {scanning ? 'SCAN: ON' : 'SCAN: PAUSED'}
        </button>

        {/* Interactive Diagnostic Hotspots */}
        {activeSubject.hotspots.map((spot, i) => (
          <div
            key={i}
            style={{ left: spot.x, top: spot.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
            onClick={() => setSelectedHotspot(spot)}
          >
            <div className="relative flex items-center justify-center">
              <span className="absolute w-7 h-7 rounded-full bg-[#00C6FF]/30 radar-pulse pointer-events-none"></span>
              <span className="w-4 h-4 rounded-full bg-[#00C6FF] border-2 border-[#F4F8FF] flex items-center justify-center shadow-[0_0_10px_#00C6FF] hover:scale-125 transition-transform">
                <span className="w-1.5 h-1.5 rounded-full bg-[#071A3D]"></span>
              </span>
            </div>
          </div>
        ))}

        {/* Hotspot details tooltip overlay */}
        {selectedHotspot && (
          <div className="absolute inset-x-4 bottom-16 z-30 p-3.5 rounded-xl bg-[#0A2148]/95 backdrop-blur-xl border border-[#00C6FF] shadow-2xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00C6FF]" />
                <span className="text-xs font-bold font-mono text-[#F4F8FF]">
                  {selectedHotspot.label}
                </span>
              </div>
              <button
                onClick={() => setSelectedHotspot(null)}
                className="text-[11px] text-[#6EC6FF] hover:text-white px-1"
              >
                ✕
              </button>
            </div>
            <p className="text-[11px] text-[#C5D4E6] mt-1 leading-relaxed">
              {selectedHotspot.desc}
            </p>
          </div>
        )}

        {/* Floating Cyber HUD Pill 1: Bio-metrics */}
        <div className="absolute top-14 left-4 p-2 rounded-xl bg-[#0A2148]/90 backdrop-blur-md border border-[#00C6FF]/40 shadow-[0_0_15px_rgba(0,198,255,0.2)] animate-float hidden sm:block">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#00C6FF]" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-[#6EC6FF] uppercase">
                {activeSubject.metric1.label}
              </span>
              <span className="text-xs font-mono font-bold text-[#F4F8FF]">
                {activeSubject.metric1.val} <span className="text-[9px] text-[#00C6FF]">({activeSubject.metric1.status})</span>
              </span>
            </div>
          </div>
        </div>

        {/* Floating Cyber HUD Pill 2: AI Genomics */}
        <div className="absolute bottom-4 right-4 p-2 rounded-xl bg-[#0A2148]/90 backdrop-blur-md border border-[#00C6FF]/40 shadow-[0_0_15px_rgba(0,198,255,0.2)] animate-float-delayed">
          <div className="flex items-center gap-2">
            <Dna className="w-3.5 h-3.5 text-[#00C6FF]" />
            <div className="flex flex-col">
              <span className="text-[9px] font-mono text-[#6EC6FF] uppercase">
                {activeSubject.metric2.label}
              </span>
              <span className="text-xs font-mono font-bold text-[#F4F8FF]">
                {activeSubject.metric2.val} <span className="text-[9px] text-[#00C6FF]">({activeSubject.metric2.status})</span>
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Real-time Telemetry Bar below the scanner */}
      <div className="w-full mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded-xl bg-[#0A2148]/80 border border-[#6EC6FF]/20">
          <div className="text-[9px] font-mono text-[#6EC6FF] uppercase">DIAGNOSTIC</div>
          <div className="text-xs font-bold text-[#F4F8FF] font-mono">{activeSubject.metric1.val}</div>
        </div>
        <div className="p-2 rounded-xl bg-[#0A2148]/80 border border-[#6EC6FF]/20">
          <div className="text-[9px] font-mono text-[#6EC6FF] uppercase">AI CONFIDENCE</div>
          <div className="text-xs font-bold text-[#00C6FF] font-mono">{activeSubject.metric2.val}</div>
        </div>
        <div className="p-2 rounded-xl bg-[#0A2148]/80 border border-[#6EC6FF]/20">
          <div className="text-[9px] font-mono text-[#6EC6FF] uppercase">RISK INDEX</div>
          <div className="text-xs font-bold text-[#6EC6FF] font-mono">{activeSubject.metric3.val}</div>
        </div>
      </div>
      
      <p className="text-[10px] font-mono text-[#6EC6FF]/70 mt-2 text-center">
        * Interactive holographic scan nodes — Click glowing targets for bio-telemetry details
      </p>
    </div>
  );
}
