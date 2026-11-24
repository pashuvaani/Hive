import React, { useState } from 'react';
import { Activity, Cpu, Stethoscope, Sparkles, Zap, CheckCircle2 } from 'lucide-react';
import Perspective3DCard from './Perspective3DCard';

const SUBJECTS = [
  {
    id: 'bovine',
    name: 'Bovine Bio-Telemetry',
    species: 'Dairy Cattle (Bos taurus)',
    tag: 'RUMINANT AI 4.0',
    image: '/images/hero-cow.jpg',
    vetData: {
      primaryVital: 'Rumen Core: 38.8°C (Optimal)',
      clinicalFinding: 'Subclinical Mastitis: Low Risk (0.02 somatic index)',
      acousticBiomarker: 'Cough Sound: 99.4% Clear (Normal Auscultation)',
      ruminationScore: 'Rumination: 512 min/day (Excellent Motility)',
      drNote: 'GADVASU Clinic: Zero acute distress. Good lactation yield profile.'
    },
    codeData: {
      model: 'YOLOv11-VetEdge + ResNet50',
      inferenceTime: '9.4 ms @ Edge TPU',
      telemetry: 'LoRaWAN 868MHz • RSSI -68 dBm',
      tensorLoss: 'Validation Loss: 0.0142',
      tensorLog: 'HEX [0x42 0x4F 0x56 0x49 0x4E 0x45] • Frame 1080p @ 60FPS'
    },
    hotspots: [
      { 
        x: '34%', y: '38%', 
        label: 'Acoustic Respiration Sensor', 
        vetText: 'Continuous breath auscultation & ruminal cough classifier',
        codeText: 'Edge FFT Spectrogram classifier (16-bit 48kHz audio stream)'
      },
      { 
        x: '64%', y: '36%', 
        label: 'Reticulorumen Bolus', 
        vetText: 'Internal rumen pH 6.64, motility frequency 1.8 cycles/min',
        codeText: 'Sub-GHz RF telemetry transmitting sensor packet every 60s'
      },
      { 
        x: '52%', y: '70%', 
        label: 'Udder Thermography', 
        vetText: 'Vascular thermal symmetry optimal; zero mastitis flare-up',
        codeText: 'FLIR Thermal infrared 16-color palette false-color matrix'
      }
    ]
  },
  {
    id: 'canine',
    name: 'Canine Clinical AI',
    species: 'Canine Companion (Canis lupus)',
    tag: 'COMPANION VISION',
    image: '/images/hero-dog.jpg',
    vetData: {
      primaryVital: 'Cardiac Rhythm: 84 BPM (Normal Sinus)',
      clinicalFinding: 'Thoracic Scan: Clear bilateral lung fields',
      acousticBiomarker: 'Tracheal Stridor: None Detected',
      ruminationScore: 'Mobility Symmetry: 50/50 Limb Loading',
      drNote: 'Post-op rehabilitation progressing on schedule.'
    },
    codeData: {
      model: 'CanineGrimace-Net + Pose-Estimation',
      inferenceTime: '6.2 ms @ Coral Edge',
      telemetry: 'Bluetooth LE 5.3 Smart Collar Stream',
      tensorLoss: 'Confidence: 98.7% Pain-Free',
      tensorLog: 'HEX [0x44 0x4F 0x47 0x5F 0x41 0x49] • 24 Joint Keypoints'
    },
    hotspots: [
      { 
        x: '46%', y: '32%', 
        label: 'Neural Smart Collar', 
        vetText: 'Phonocardiogram acoustics & respiration frequency',
        codeText: 'Real-time BLE 5.3 packet ingestion with IMU accelerometer'
      },
      { 
        x: '62%', y: '62%', 
        label: 'Kinetic Motion Sensor', 
        vetText: 'Gait posture evaluation for early cruciate ligament strain',
        codeText: 'Computer vision skeletal keypoint vector velocity mapping'
      }
    ]
  }
];

export default function BioScanner() {
  const [activeSubject, setActiveSubject] = useState(SUBJECTS[0]);
  const [viewMode, setViewMode] = useState('fusion'); // 'care' | 'code' | 'fusion'
  const [activeHotspot, setActiveHotspot] = useState(null);

  return (
    <div className="relative w-full max-w-[560px] mx-auto flex flex-col items-center">
      
      {/* Top Controls: Subject Selection + Care/Code Lens Switcher */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2.5 mb-3 z-20">
        
        {/* Animal Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0F172A]/90 backdrop-blur-md rounded-xl border border-[#818CF8]/25">
          {SUBJECTS.map((sub) => {
            const isActive = activeSubject.id === sub.id;
            return (
              <button
                key={sub.id}
                onClick={() => {
                  setActiveSubject(sub);
                  setActiveHotspot(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  isActive
                    ? 'bg-[#00F0FF] text-[#080C14] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                    : 'text-[#94A3B8] hover:text-white hover:bg-[#080C14]/50'
                }`}
              >
                {sub.name.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Lens Mode Toggle: Care vs Code vs Fusion */}
        <div className="flex items-center gap-1 p-1 bg-[#080C14]/95 border border-[#00F0FF]/40 rounded-xl shadow-[0_0_15px_rgba(0,198,255,0.2)]">
          <button
            onClick={() => setViewMode('care')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
              viewMode === 'care'
                ? 'bg-[#10B981] text-[#080C14] shadow-[0_0_10px_#10B981]'
                : 'text-[#10B981] hover:bg-[#10B981]/15'
            }`}
          >
            <Stethoscope className="w-3 h-3" />
            <span>CARE</span>
          </button>

          <button
            onClick={() => setViewMode('code')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
              viewMode === 'code'
                ? 'bg-[#00F0FF] text-[#080C14] shadow-[0_0_10px_#00F0FF]'
                : 'text-[#00F0FF] hover:bg-[#00F0FF]/15'
            }`}
          >
            <Cpu className="w-3 h-3" />
            <span>CODE</span>
          </button>

          <button
            onClick={() => setViewMode('fusion')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
              viewMode === 'fusion'
                ? 'bg-gradient-to-r from-[#10B981] to-[#00F0FF] text-[#080C14] shadow-[0_0_12px_rgba(0,198,255,0.5)]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Sparkles className="w-3 h-3 text-[#FBBF24]" />
            <span>HIVE FUSION</span>
          </button>
        </div>

      </div>

      {/* Main Holographic Container with Interactive 3D Perspective Tilt */}
      <Perspective3DCard maxTilt={12} className="w-full max-w-[480px] rounded-3xl shadow-[0_0_50px_rgba(0,198,255,0.3)]">
        <div className="relative w-full aspect-square rounded-3xl overflow-hidden border-2 border-[#00F0FF]/60 bg-[#080C14]/90 group">
        
        {/* Soft Radial Ambient Glow */}
        <div className="absolute inset-0 bg-[#00F0FF]/15 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Animal Imagery with Mode Filters */}
        <div className="relative w-full h-full">
          <img
            src={activeSubject.image}
            alt={activeSubject.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              viewMode === 'code'
                ? 'filter contrast-125 brightness-110'
                : viewMode === 'care'
                ? 'filter contrast-110 saturate-125'
                : 'filter contrast-115 brightness-105'
            }`}
          />
          
          {/* Cybernetic Grid & Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/40 to-transparent pointer-events-none"></div>

          {/* Code Mode: Matrix / Computer Vision HUD Grid */}
          {(viewMode === 'code' || viewMode === 'fusion') && (
            <div className="absolute inset-0 pointer-events-none border border-[#00F0FF]/30 m-4 rounded-2xl flex flex-col justify-between p-3">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#00F0FF] bg-[#080C14]/80 px-2 py-1 rounded border border-[#00F0FF]/30 w-fit backdrop-blur-md">
                <span className="animate-pulse">● CV INFERENCE ACTIVE: {activeSubject.codeData.model}</span>
              </div>

              {/* Bounding Box Simulation on Subject */}
              <div className="absolute inset-x-12 inset-y-16 border-2 border-dashed border-[#00F0FF]/60 rounded-xl pointer-events-none flex items-start justify-between p-1.5">
                <span className="text-[9px] font-mono font-bold bg-[#00F0FF] text-[#080C14] px-1 rounded">
                  CONFIDENCE: 98.4%
                </span>
                <span className="text-[9px] font-mono text-[#818CF8] bg-[#0F172A]/90 px-1 rounded">
                  LATENCY: {activeSubject.codeData.inferenceTime}
                </span>
              </div>

              <div className="flex items-center justify-between text-[9px] font-mono text-[#94A3B8] bg-[#080C14]/80 px-2 py-1 rounded border border-[#818CF8]/20 backdrop-blur-md">
                <span>{activeSubject.codeData.telemetry}</span>
                <span className="text-[#00F0FF]">{activeSubject.codeData.tensorLoss}</span>
              </div>
            </div>
          )}

          {/* Care Mode: Veterinary Clinical Overlay */}
          {(viewMode === 'care' || viewMode === 'fusion') && (
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#10B981]/25 border border-[#10B981]/50 text-[10px] font-mono font-bold text-[#A7F3D0] backdrop-blur-md shadow-md">
                <Activity className="w-3 h-3 text-[#10B981] animate-pulse" />
                <span>{activeSubject.vetData.primaryVital}</span>
              </div>
            </div>
          )}

          {/* Official HIVE Beast Logo Watermark Emblem */}
          <div className="absolute bottom-4 right-4 z-10 w-14 h-14 rounded-2xl bg-white border-2 border-[#00F0FF] p-1.5 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.6)]">
            <img 
              src="/images/hive-monogram.png" 
              alt="HIVE Circuit Emblem" 
              className="w-full h-full object-contain" 
            />
          </div>

          {/* Animated Laser Scanning Beam */}
          <div className="hero-scan-line pointer-events-none"></div>

          {/* Interactive Hotspots */}
          {activeSubject.hotspots.map((spot, idx) => {
            const isSelected = activeHotspot?.label === spot.label;
            return (
              <div
                key={idx}
                style={{ top: spot.y, left: spot.x }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
                onClick={() => setActiveHotspot(isSelected ? null : spot)}
              >
                {/* Radar pulse ring */}
                <div className="relative flex items-center justify-center">
                  <div className={`w-8 h-8 rounded-full border ${viewMode === 'care' ? 'border-[#10B981]' : 'border-[#00F0FF]'} opacity-75 animate-ping absolute`}></div>
                  <div className={`w-4 h-4 rounded-full ${viewMode === 'care' ? 'bg-[#10B981]' : 'bg-[#00F0FF]'} border-2 border-white flex items-center justify-center shadow-[0_0_12px_rgba(0,198,255,0.8)]`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#080C14]"></div>
                  </div>
                </div>

                {/* Hotspot Label */}
                <div className="hidden sm:block absolute left-5 top-0 whitespace-nowrap bg-[#080C14]/90 border border-[#00F0FF]/40 px-2 py-0.5 rounded text-[10px] font-mono text-white shadow-md backdrop-blur-sm pointer-events-none">
                  {spot.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Hotspot Detail Card Overlay */}
        {activeHotspot && (
          <div className="absolute inset-x-3 bottom-3 z-30 p-3 rounded-2xl bg-[#0F172A]/95 border border-[#00F0FF] backdrop-blur-xl shadow-2xl animate-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono font-bold text-[#00F0FF] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#FBBF24]" />
                {activeHotspot.label}
              </span>
              <button 
                onClick={() => setActiveHotspot(null)}
                className="text-[11px] font-mono text-[#94A3B8] hover:text-white px-1.5 py-0.5 rounded bg-[#080C14]"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-1.5 text-[11px] font-mono">
              <div className="p-1.5 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 text-[#A7F3D0]">
                <strong>🩺 Vet Perspective:</strong> {activeHotspot.vetText}
              </div>
              <div className="p-1.5 rounded-lg bg-[#00F0FF]/15 border border-[#00F0FF]/30 text-[#818CF8]">
                <strong>💻 Tech Build:</strong> {activeHotspot.codeText}
              </div>
            </div>
          </div>
        )}
        </div>
      </Perspective3DCard>

      {/* Bottom Live Telemetry Strip */}
      <div className="w-full mt-3 p-3 rounded-xl bg-[#0F172A]/80 border border-[#818CF8]/25 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-2 text-[#00F0FF]">
          <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
          <span>ONE HEALTH TELEMETRY ACTIVE</span>
        </div>
        <div className="text-[11px] text-[#94A3B8]">
          Click any radar node on the scan to inspect the Code + Care crossover!
        </div>
      </div>

    </div>
  );
}
