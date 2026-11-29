import React, { useState } from 'react';
import { 
  Stethoscope, 
  Cpu, 
  Activity, 
  Volume2, 
  Sliders, 
  Play, 
  RotateCcw 
} from 'lucide-react';
import Perspective3DCard from './Perspective3DCard';

export default function DiagnosticSandbox() {
  const [activeTab, setActiveTab] = useState('vision'); // 'vision' | 'biosensor' | 'rumen' | 'acoustic'

  // Vision State
  const [thermalSlider, setThermalSlider] = useState(50);

  // Biosensor State
  const [sampleApplied, setSampleApplied] = useState(false);

  // Rumen State
  const [forageRatio, setForageRatio] = useState(65); // 40% to 80%

  // Acoustic State
  const [isPlayingAcoustic, setIsPlayingAcoustic] = useState(false);

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
      <div className="rounded-3xl p-6 sm:p-10 bg-[#0F172A]/90 border-2 border-[#00F0FF]/40 shadow-[0_0_50px_rgba(0,198,255,0.15)] relative overflow-hidden backdrop-blur-xl">
        
        {/* Glow Decors */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#00F0FF]/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/35 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>INTERACTIVE PROBLEM STATEMENT ARENA</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            TRY THE CHALLENGES <span className="text-[#00F0FF] text-electric-glow">LIVE</span>
          </h2>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Don’t just read about animal health challenges — interact with the simulated clinical problem sets below!
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {[
            { id: 'vision', label: '01. Computer Vision & Lameness', icon: Activity },
            { id: 'biosensor', label: '02. Pen-Side Rapid Biosensor', icon: Stethoscope },
            { id: 'rumen', label: '03. Rumen Telemetry & Feed AI', icon: Sliders },
            { id: 'acoustic', label: '04. Bio-Acoustic Cough Classifier', icon: Volume2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all ${
                  isActive
                    ? 'bg-[#00F0FF] text-[#080C14] shadow-[0_0_15px_rgba(0,198,255,0.4)]'
                    : 'bg-[#080C14] text-[#94A3B8] border border-white/10 hover:border-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Playgrounds */}
        <div className="p-6 rounded-2xl bg-[#080C14] border border-[#818CF8]/20 relative">
          
          {/* 1. VISION PLAYGROUND */}
          {activeTab === 'vision' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <Perspective3DCard maxTilt={10} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#00F0FF]/50 bg-[#051329] shadow-[0_0_30px_rgba(0,240,255,0.2)]">
                  <img
                    src="/images/cyber-bovine-3d.jpg"
                    alt="3D Cyber Bovine Hoof Telemetry"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Thermal Color Layer Overlay based on slider */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF0055]/40 to-[#FFD700]/60 mix-blend-color-dodge transition-all"
                    style={{ opacity: thermalSlider / 100 }}
                  ></div>

                  {/* Simulated Hoof Heatmap Bounding Box */}
                  <div
                    className="absolute bottom-6 left-1/4 w-28 h-20 border-2 border-red-500 rounded-lg bg-red-500/20 flex flex-col justify-between p-1 text-[9px] font-mono text-white transition-opacity"
                    style={{ opacity: thermalSlider > 30 ? 1 : 0 }}
                  >
                    <span className="bg-red-600 px-1 rounded font-bold">HOOF LESION FLUX: +3.8°C</span>
                    <span className="text-[8px] bg-black/60 px-0.5 rounded">LAMENESS CONF: 97.4%</span>
                  </div>

                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/75 border border-white/20 text-[10px] font-mono text-white">
                    THERMAL OVERLAY: {thermalSlider}%
                  </div>
                </Perspective3DCard>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
                  TRACK 02: COMPUTER VISION & CLINICAL HEATMAP
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  Detecting Subclinical Lameness Before Outward Limping
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Cattle instinctively hide pain to prevent predator attention. By the time a farmer notices outward limping, production has dropped 20%. Drag the slider to reveal thermal vascular inflammation using infrared analytics.
                </p>

                <div className="p-4 rounded-xl bg-[#0F172A] border border-white/10 space-y-2">
                  <div className="flex justify-between text-xs font-mono text-[#818CF8]">
                    <span>RGB Camera Feed</span>
                    <span>FLIR Thermal Infrared</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={thermalSlider}
                    onChange={(e) => setThermalSlider(Number(e.target.value))}
                    className="w-full accent-[#00F0FF] cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-xl bg-[#10B981]/15 border border-[#10B981]/30 text-xs font-mono text-[#A7F3D0]">
                  💡 <strong>Hackathon Goal:</strong> Build a lightweight Edge AI pipeline running on a Raspberry Pi or mobile phone camera at the parlor gate!
                </div>
              </div>
            </div>
          )}

          {/* 2. BIOSENSOR PLAYGROUND */}
          {activeTab === 'biosensor' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col items-center justify-center p-8 bg-[#051329] rounded-2xl border border-[#00F0FF]/40 min-h-[280px]">
                {/* Physical Strip Mock */}
                <div className="w-full max-w-sm h-14 bg-white/90 rounded-xl border-4 border-slate-300 shadow-2xl flex items-center px-4 justify-between relative">
                  <div className="text-[10px] font-mono font-bold text-slate-800">PASHUVAANI MICRO-STRIP #09</div>
                  
                  {/* Reaction Pad */}
                  <div
                    className={`w-12 h-10 rounded-lg transition-colors duration-700 flex items-center justify-center text-[9px] font-mono font-bold ${
                      sampleApplied
                        ? 'bg-emerald-500 text-white shadow-[0_0_15px_#10B981]'
                        : 'bg-amber-200 text-amber-900'
                    }`}
                  >
                    {sampleApplied ? 'TEST OK' : 'BLANK'}
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setSampleApplied(true)}
                    className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] shadow-lg transition-all"
                  >
                    Apply Milk Sample
                  </button>
                  <button
                    onClick={() => setSampleApplied(false)}
                    className="px-3 py-2 rounded-xl text-xs font-mono text-[#94A3B8] bg-[#0F172A] hover:bg-white/10 transition-all flex items-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#10B981] uppercase">
                  TRACK 01: PEN-SIDE DIAGNOSTIC BIOSENSORS
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  3-Minute Point-of-Care Strips for Dairy Ketosis
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Laboratory blood tests take 48 hours to return results from central labs. Pen-side biosensors enable instant triage at the farm gate.
                </p>

                <div className="p-3.5 rounded-xl bg-[#0F172A] border border-white/10 text-xs font-mono space-y-1">
                  <div className="text-[#94A3B8]">Sample Status: <strong className="text-white">{sampleApplied ? 'Reactive Catalysis Complete' : 'Awaiting Inoculation'}</strong></div>
                  <div className="text-[#00F0FF]">Optical Scan: <strong>{sampleApplied ? 'Bovine Ketone Index: Negative (< 0.1 mmol/L)' : 'Inactive'}</strong></div>
                </div>
              </div>
            </div>
          )}

          {/* 3. RUMEN FEED AI */}
          {activeTab === 'rumen' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 p-6 bg-[#051329] rounded-2xl border border-[#00F0FF]/40 space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-[#94A3B8]">
                  <span>Internal Rumen Telemetry Simulation</span>
                  <span className={forageRatio < 50 ? 'text-red-400 font-bold' : 'text-[#10B981] font-bold'}>
                    {forageRatio < 50 ? '⚠️ ACIDOSIS RISK (Low pH)' : '✅ OPTIMAL FERMENTATION'}
                  </span>
                </div>

                {/* Simulated pH Gauge */}
                <div className="p-4 rounded-xl bg-[#0F172A] border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-mono font-black text-white">
                      pH {(5.4 + (forageRatio / 100) * 1.6).toFixed(2)}
                    </div>
                    <div className="text-[10px] font-mono text-[#818CF8]">Normal Healthy Range: 6.2 – 6.8</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-mono text-[#FBBF24] font-bold">
                      {((100 - forageRatio) * 1.8).toFixed(1)} g CH₄/kg
                    </div>
                    <div className="text-[10px] font-mono text-[#94A3B8]">Enteric Methane Emission</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-mono text-[#94A3B8]">
                    <span>High Concentrate (Risk)</span>
                    <span className="text-[#00F0FF] font-bold">{forageRatio}% Forage / Roughage</span>
                    <span>High Forage (Safe)</span>
                  </div>
                  <input
                    type="range"
                    min="35"
                    max="85"
                    value={forageRatio}
                    onChange={(e) => setForageRatio(Number(e.target.value))}
                    className="w-full accent-[#10B981] cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#FBBF24] uppercase">
                  TRACK 04: NUTRITION & ENTERIC METHANE
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  Dynamic Balancing of Feed & Ruminal Ecology
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Feed accounts for 65% of dairy operational expenses and represents the largest agricultural driver of methane emissions. Build dynamic algorithms that calculate optimal rations from farm telemetry!
                </p>
              </div>
            </div>
          )}

          {/* 4. ACOUSTIC PLAYGROUND */}
          {activeTab === 'acoustic' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 p-6 bg-[#051329] rounded-2xl border border-[#00F0FF]/40 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#00F0FF] font-bold">Acoustic Audio Spectrogram (48kHz)</span>
                  <span className="text-[#94A3B8]">Simulated Audio Stream</span>
                </div>

                {/* Animated Waveform Visualization */}
                <div className="h-28 bg-[#0F172A] rounded-xl border border-white/10 flex items-center justify-center gap-1.5 px-4 overflow-hidden">
                  {[...Array(32)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-150 ${
                        isPlayingAcoustic ? 'bg-[#00F0FF]' : 'bg-[#818CF8]/30'
                      }`}
                      style={{
                        height: isPlayingAcoustic 
                          ? `${Math.abs(Math.sin(i * 0.7 + 0.5) * 70 + 20)}%` 
                          : '20%'
                      }}
                    ></div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setIsPlayingAcoustic(!isPlayingAcoustic)}
                    className="px-4 py-2 rounded-xl bg-[#00F0FF] text-[#080C14] font-mono text-xs font-bold hover:bg-[#818CF8] flex items-center gap-2 shadow-lg"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{isPlayingAcoustic ? 'Pause Telemetry Stream' : 'Simulate Bio-Acoustic Telemetry'}</span>
                  </button>
                  <span className="text-[11px] font-mono text-[#10B981]">
                    {isPlayingAcoustic ? '● AI CLASSIFIER: 99.1% Confidence' : '○ Classifier Idle'}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-mono font-bold text-[#A78BFA] uppercase">
                  TRACK 05: BIO-ACOUSTIC DISEASE SURVEILLANCE
                </div>
                <h3 className="text-xl font-bold font-display text-white">
                  Continuous Audio Monitoring of Livestock Respiratory Health
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Bovine Respiratory Disease (BRD) causes millions in losses. Acoustic sensors placed in barn ceilings can detect coughing patterns days before clinical pneumonia outbreaks emerge.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
