import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Stethoscope, 
  Cpu, 
  Lightbulb, 
  Layers, 
  CheckCircle2, 
  Network, 
  ArrowRight, 
  Zap
} from 'lucide-react';

const TRACKS = [
  {
    id: 'diagnostics',
    num: '01',
    title: 'Veterinary Diagnostics & Biosensors',
    tag: 'RAPID CLINICAL SCREENING',
    icon: Stethoscope,
    problem: 'How might we enable rural veterinarians and farmers to diagnose infectious or metabolic diseases at the pen-side in minutes rather than waiting 48 hours for laboratory results?',
    samples: [
      'Optical bio-marker strips for early ketosis & acidosis detection in milk',
      'Handheld micro-fluidic hematology screener for canine tick-borne pathogens',
      'Acoustic electronic stethoscope with automatic phonocardiogram murmur detection'
    ],
    tech: ['Embedded C', 'Spectroscopy', 'Edge AI', 'BLE Sensors'],
    species: 'Bovine, Canine, Caprine'
  },
  {
    id: 'ai',
    num: '02',
    title: 'Artificial Intelligence & Computer Vision',
    tag: 'DEEP VISION & ACOUSTICS',
    icon: Cpu,
    problem: 'How can computer vision and audio frequency models capture non-verbal pain, lameness, and respiratory distress days before outward clinical signs appear?',
    samples: [
      'Thermal camera infrared video analysis for bovine claw lesion / foot rot classification',
      'Continuous acoustic monitoring of herd coughing to predict viral pneumonia outbreaks',
      'Automated canine pain grimace scoring and orthopedic gait anomaly detection'
    ],
    tech: ['PyTorch', 'YOLOv11', 'OpenCV', 'FastAPI', 'Edge TPU'],
    species: 'Cattle, Swine, Horses, Dogs'
  },
  {
    id: 'livestock',
    num: '03',
    title: 'Livestock Management & Smart Dairy',
    tag: 'FARM TELEMETRY & IOT',
    icon: Layers,
    problem: 'Dairy farming operates on thin margins and high labor demands. How can automated telemetry assist smallholders in improving yield, estrus tracking, and longevity?',
    samples: [
      'Low-power LoRaWAN ear-tag tracking rumination minutes, ear temperature, and estrus cycles',
      'Smart milking line sensor measuring real-time electrical conductivity to flag mastitis',
      'Automated herd water intake telemetry detecting dehydration and fever remotely'
    ],
    tech: ['LoRaWAN', 'ESP32', 'MQTT', 'React Native', 'Time-series DB'],
    species: 'Dairy Cows, Buffaloes, Goats'
  },
  {
    id: 'nutrition',
    num: '04',
    title: 'Animal Nutrition & Feed Optimization',
    tag: 'RUMEN ECOLOGY & METABOLISM',
    icon: Lightbulb,
    problem: 'Feed accounts for over 65% of dairy production costs and is the single biggest driver of enteric methane emissions. How do we optimize nutrition dynamically?',
    samples: [
      'Computer vision dry matter analysis of silage and fodder batches at farm gate',
      'AI algorithm balancing ration formulation based on real-time milk fat/protein telemetry',
      'Smart mineral lick dispenser logging individual herd supplement consumption'
    ],
    tech: ['Python SciPy', 'Computer Vision', 'IoT Load Cells', 'Microcontrollers'],
    species: 'Dairy Cattle, Buffaloes, Small Ruminants'
  },
  {
    id: 'welfare',
    num: '05',
    title: 'Animal Welfare & Behavioral Health',
    tag: 'ETHICAL MONITORING & STRESS',
    icon: CheckCircle2,
    problem: 'Animals cannot communicate discomfort in human words. How can wearable telemetry and environmental sensors protect welfare and minimize stress in shelters and farms?',
    samples: [
      'Smart shelter kennel acoustics measuring barking stress and environmental noise pollution',
      'Equine kinematic wearable measuring bit pressure and musculoskeletal training fatigue',
      'Humane stray dog population tracking and vaccination RFID registry for municipal bodies'
    ],
    tech: ['Wearable IMU Sensors', 'Acoustic Classification', 'GIS Mapping', 'BLE'],
    species: 'Canine, Equine, Wildlife'
  },
  {
    id: 'vettech',
    num: '06',
    title: 'Veterinary Technology & Surgical Innovation',
    tag: 'HARDWARE & CLINICAL INSTRUMENTATION',
    icon: Network,
    problem: 'Veterinary operating theaters and rural field clinics face immense hardware disparities. How can we build affordable, high-precision instruments?',
    samples: [
      'Affordable 3D-printed orthopedic surgical guides and custom prosthetic limbs for animals',
      'Low-cost tele-veterinary endoscopic camera with real-time specialist guidance streaming',
      'Smart intravenous infusion pump with auto-calibrated fluid rate alerts for small animals'
    ],
    tech: ['3D Printing / CAD', 'WebRTC', 'Stepper Motor Drivers', 'Embedded Linux'],
    species: 'All Domestic Animals'
  },
  {
    id: 'onehealth',
    num: '07',
    title: 'One Health & Zoonotic Surveillance',
    tag: 'EPIDEMIOLOGY & PUBLIC SAFETY',
    icon: Activity,
    problem: 'Over 75% of new human infectious diseases originate in animals. How do we build early-warning networks to prevent the next zoonotic spillover?',
    samples: [
      'Syndromic surveillance mobile app for rural veterinary officers mapping fever clusters',
      'Antimicrobial usage tracker preventing antibiotic resistance across poultry and dairy',
      'Waterbody pathogen monitoring linking livestock runoff to community drinking sources'
    ],
    tech: ['Geospatial AI', 'Epidemiology Models', 'Mobile PWA', 'Blockchain Traceability'],
    species: 'Livestock, Avian, Vector Species, Humans'
  }
];

export default function Challenges() {
  return (
    <div className="min-h-screen bg-[#071A3D] cyber-bg pb-20 text-[#C5D4E6] relative overflow-hidden">
      
      {/* Header */}
      <section className="relative pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0A2148] border border-[#00C6FF]/40 text-xs font-mono font-bold text-[#00C6FF] uppercase">
            <Zap className="w-3.5 h-3.5" />
            <span>HACKATHON INNOVATION DOMAINS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#F4F8FF] font-display leading-[1.05]">
            Real Problems. <br />
            <span className="text-[#00C6FF] text-electric-glow">Limitless Possibilities.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#C5D4E6] leading-relaxed">
            HIVE 2K27 is structured around 7 high-impact innovation domains where animal healthcare desperately needs breakthrough engineering, AI, and interdisciplinary problem solvers.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all text-xs font-display uppercase tracking-wider"
            >
              <span>Register Your Team Under Any Track</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tracks Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <div 
                key={track.id}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-[#6EC6FF]/20 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#071A3D] border border-[#00C6FF]/40 flex items-center justify-center text-[#00C6FF] group-hover:bg-[#00C6FF] group-hover:text-[#071A3D] transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold text-[#00C6FF]">
                        TRACK {track.num}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#071A3D] border border-[#6EC6FF]/30 text-[#6EC6FF] font-semibold">
                      {track.tag}
                    </span>
                  </div>

                  {/* Title & Problem */}
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-[#F4F8FF] font-display group-hover:text-[#00C6FF] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F4F8FF] font-medium mt-2 leading-relaxed bg-[#071A3D]/70 p-3 rounded-xl border border-[#6EC6FF]/15">
                      {track.problem}
                    </p>
                  </div>

                  {/* Sample Project Ideas */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#6EC6FF] font-semibold">
                      SAMPLE INITIATIVES TO BUILD:
                    </div>
                    <ul className="space-y-1.5">
                      {track.samples.map((s, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#C5D4E6]">
                          <span className="text-[#00C6FF] font-bold">›</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stacks & Species */}
                  <div className="pt-2 border-t border-[#6EC6FF]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[#6EC6FF]">Tech:</span>
                      {track.tech.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-[#071A3D] text-white">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="text-[#6EC6FF]">
                      Species: <strong className="text-white">{track.species}</strong>
                    </div>
                  </div>

                </div>

                {/* Bottom CTA */}
                <div className="mt-6 pt-4 border-t border-[#6EC6FF]/15 flex items-center justify-between">
                  <span className="text-xs text-[#C5D4E6]">Team size: 4-6 members</span>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#00C6FF] hover:underline"
                  >
                    <span>Register For This Track</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Judging Criteria Banner */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-[#00C6FF]/30 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#F4F8FF] font-display">
              HOW PROJECTS ARE EVALUATED
            </h2>
            <p className="text-xs sm:text-sm text-[#C5D4E6]">
              Our evaluation rubric rewards functional innovation and veterinary relevance over pitch deck theatrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            <div className="p-4 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/20 space-y-2">
              <div className="text-2xl font-black font-tech text-[#00C6FF]">30%</div>
              <h4 className="text-sm font-bold text-white font-display">Veterinary Clinical Validity</h4>
              <p className="text-xs text-[#C5D4E6]">Does the solution solve a genuine animal health problem? Is the biological etiology sound?</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/20 space-y-2">
              <div className="text-2xl font-black font-tech text-[#00C6FF]">30%</div>
              <h4 className="text-sm font-bold text-white font-display">Technical Execution</h4>
              <p className="text-xs text-[#C5D4E6]">Quality of prototype, embedded firmware, AI model inference speed, and system architecture.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/20 space-y-2">
              <div className="text-2xl font-black font-tech text-[#00C6FF]">20%</div>
              <h4 className="text-sm font-bold text-white font-display">Field Usability & Cost</h4>
              <p className="text-xs text-[#C5D4E6]">Can a rural farmer or village veterinary officer actually deploy this affordably without lab gear?</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#071A3D] border border-[#6EC6FF]/20 space-y-2">
              <div className="text-2xl font-black font-tech text-[#00C6FF]">20%</div>
              <h4 className="text-sm font-bold text-white font-display">Team Synergy</h4>
              <p className="text-xs text-[#C5D4E6]">Genuine collaboration between vet scientists and software/hardware engineers.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
