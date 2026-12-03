import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, Cpu, Sparkles, X } from 'lucide-react';
import Perspective3DCard from './Perspective3DCard';
import { HiveLogoMark } from './BrandMarks';

const SUBJECTS = [
  {
    id: 'bovine',
    label: 'Bovine AI',
    species: 'Dairy Cattle · Bos taurus',
    image: '/images/hero-cow.jpg',
    careSummary: 'Rumen pH 6.64 · Optimal Core 38.8°C · Zero Mastitis Spike',
    codeSummary: 'Edge Thermal IR + Acoustic Cough FFT · 9.4 ms Inference',
    hotspots: [
      {
        x: '34%',
        y: '40%',
        label: 'Acoustic Cough AI',
        vetText: 'Early respiratory auscultation & breathing cadence tracking.',
        codeText: '16-bit 48kHz audio FFT classifier running offline at edge.',
      },
      {
        x: '64%',
        y: '36%',
        label: 'Rumen Bolus RF',
        vetText: 'Continuous internal motility (1.8/min) & pH stability.',
        codeText: 'Low-power LoRaWAN telemetry packet every 60 seconds.',
      },
      {
        x: '52%',
        y: '72%',
        label: 'Thermal Triage',
        vetText: 'Vascular heat symmetry flags subclinical mastitis early.',
        codeText: 'Mobile IR heatmap + lesion segmentation pipeline.',
      },
    ],
  },
  {
    id: 'canine',
    label: 'Canine AI',
    species: 'Companion Canine · Clinical Rehab',
    image: '/images/hero-dog.jpg',
    careSummary: '84 BPM Normal Sinus · Balanced 50/50 Limb Loading',
    codeSummary: 'BLE Smart Collar + 24-Joint Gait Pose · 6.2 ms Latency',
    hotspots: [
      {
        x: '46%',
        y: '34%',
        label: 'Smart Collar Acoustics',
        vetText: 'Tracheal acoustics & resting heart-rate trend alert.',
        codeText: 'BLE 5.3 streaming IMU + contact microphone fusion.',
      },
      {
        x: '62%',
        y: '62%',
        label: 'Gait Pose Tracking',
        vetText: 'Monitors subtle limping during post-op orthopedic recovery.',
        codeText: 'Smartphone skeletal keypoint velocity symmetry scoring.',
      },
    ],
  },
];

export default function BioScanner() {
  const [activeId, setActiveId] = useState('bovine');
  const [lens, setLens] = useState('fusion'); // 'care' | 'code' | 'fusion'
  const [activeSpot, setActiveSpot] = useState(null);

  const subject = SUBJECTS.find((s) => s.id === activeId) || SUBJECTS[0];

  return (
    <div className="w-full max-w-[490px] mx-auto flex flex-col gap-3">
      {/* Compact Top Pill Switchers */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center p-1 rounded-full bg-[#080C14]/90 border border-white/15">
          {SUBJECTS.map((sub) => {
            const active = sub.id === activeId;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setActiveId(sub.id);
                  setActiveSpot(null);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#00F0FF] text-[#080C14] shadow-sm'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-[#080C14]/90 border border-white/15">
          <button
            type="button"
            onClick={() => setLens('care')}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 transition-all cursor-pointer ${
              lens === 'care'
                ? 'bg-[#10B981] text-[#080C14]'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <Stethoscope className="w-3 h-3" />
            <span>Care</span>
          </button>
          <button
            type="button"
            onClick={() => setLens('code')}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 transition-all cursor-pointer ${
              lens === 'code'
                ? 'bg-[#00F0FF] text-[#080C14]'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <Cpu className="w-3 h-3" />
            <span>Code</span>
          </button>
          <button
            type="button"
            onClick={() => setLens('fusion')}
            className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 transition-all cursor-pointer ${
              lens === 'fusion'
                ? 'bg-white text-[#080C14]'
                : 'text-[#CBD5E1] hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Fusion</span>
          </button>
        </div>
      </div>

      {/* Main Clean 3D Visual Card */}
      <Perspective3DCard maxTilt={10} className="w-full">
        <div className="preserve-white relative w-full aspect-[5/4] sm:aspect-square rounded-[28px] overflow-hidden border border-white/20 bg-[#080C14] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] group">
          <img
            src={subject.image}
            alt={subject.label}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />

          {/* Clean Bottom Gradient Readability Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/25 to-transparent pointer-events-none" />

          {/* Subtle Scan Sweep */}
          <div className="hero-scan-line opacity-60 pointer-events-none" />

          {/* Top Left Minimal Status Pill + Top Right HIVE Monogram */}
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080C14]/75 backdrop-blur-md border border-white/20 text-[10px] font-mono font-bold text-white uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
              <span>{subject.species}</span>
            </span>

            <div className="w-10 h-10 rounded-xl bg-[#080C14]/80 backdrop-blur-md border border-[#00F0FF]/40 p-1.5 flex items-center justify-center shadow-lg">
              <HiveLogoMark onDark alt="HIVE 2K27" className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Interactive Hotspots (Minimal, Non-Cluttered) */}
          {subject.hotspots.map((spot) => {
            const isSelected = activeSpot?.label === spot.label;
            return (
              <button
                key={spot.label}
                type="button"
                onClick={() => setActiveSpot(isSelected ? null : spot)}
                style={{ top: spot.y, left: spot.x }}
                aria-label={spot.label}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group/pin"
              >
                <span className="relative flex items-center justify-center">
                  <span
                    className={`w-7 h-7 rounded-full border ${
                      lens === 'care' ? 'border-[#10B981]' : 'border-[#00F0FF]'
                    } opacity-75 animate-ping absolute`}
                  />
                  <span
                    className={`w-4 h-4 rounded-full ${
                      isSelected
                        ? 'bg-white scale-125'
                        : lens === 'care'
                        ? 'bg-[#10B981]'
                        : 'bg-[#00F0FF]'
                    } border-2 border-white shadow-[0_0_12px_rgba(0,240,255,0.85)] transition-transform`}
                  />
                </span>
              </button>
            );
          })}

          {/* Bottom Clean Overlay: Selected Hotspot Card OR Default Telemetry Summary */}
          <div className="absolute inset-x-4 bottom-4 z-20">
            <AnimatePresence mode="wait">
              {activeSpot ? (
                <motion.div
                  key={activeSpot.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-3.5 rounded-2xl bg-[#080C14]/90 backdrop-blur-xl border border-[#00F0FF]/50 shadow-2xl space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-display font-black text-white">
                      {activeSpot.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSpot(null)}
                      className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Close pin details"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-1 text-[11px] font-mono">
                    {(lens === 'care' || lens === 'fusion') && (
                      <div className="text-emerald-300">Care: {activeSpot.vetText}</div>
                    )}
                    {(lens === 'code' || lens === 'fusion') && (
                      <div className="text-cyan-200">Code: {activeSpot.codeText}</div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`${subject.id}-${lens}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3.5 rounded-2xl bg-[#080C14]/80 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#00F0FF] font-bold">
                      {lens === 'care'
                        ? 'CLINICAL BASELINE'
                        : lens === 'code'
                        ? 'EDGE TELEMETRY'
                        : 'TAP ANY PULSE NODE TO INSPECT'}
                    </div>
                    <div className="text-xs font-semibold text-white line-clamp-2 sm:truncate mt-0.5 leading-snug">
                      {lens === 'care' ? subject.careSummary : subject.codeSummary}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[10px] font-mono font-bold text-emerald-300 shrink-0">
                    LIVE
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Perspective3DCard>
    </div>
  );
}
