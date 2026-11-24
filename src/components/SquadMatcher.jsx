import React, { useState } from 'react';
import { Stethoscope, Cpu, FlaskConical, Lightbulb, Users, Sparkles, ArrowRight, Check, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const ROLES = [
  {
    id: 'vet',
    title: 'The Vet / Vet Student',
    roleTag: 'CLINICAL SOUL',
    icon: Stethoscope,
    color: '#10B981',
    description: 'Brings animal biology, disease etiology, pain scoring, and farm realities.',
    superpowers: [
      'Knows why the cow is really not chewing cud',
      'Clinical pathology & pharmacological knowledge',
      'Zero patience for tech that breaks on a muddy dairy farm'
    ]
  },
  {
    id: 'tech',
    title: 'The Techie / Engineer',
    roleTag: 'SYSTEM ARCHITECT',
    icon: Cpu,
    color: '#00F0FF',
    description: 'Writes Python/PyTorch, designs circuits, builds Edge AI, mobile apps & LoRaWAN.',
    superpowers: [
      'Sleep is temporary, debugging is forever',
      'Transforms veterinary symptoms into real-time algorithms',
      'Edge TPU & IoT firmware builder'
    ]
  },
  {
    id: 'research',
    title: 'The Researcher / Scientist',
    roleTag: 'EVIDENCE HUNTER',
    icon: FlaskConical,
    color: '#A78BFA',
    description: 'Demands statistical validity, controls, sample size, and clinical trial evidence.',
    superpowers: [
      'Catchphrase: "Source kya hai? (Where is the evidence?)"',
      'Clinical study design & biostatistics',
      'Keeps the team from hallucinating unrealistic claims'
    ]
  },
  {
    id: 'maverick',
    title: 'The Curious Maverick',
    roleTag: 'CREATIVE GLUE',
    icon: Lightbulb,
    color: '#FBBF24',
    description: 'Design thinker, farmer empathy champion, UI/UX hacker, and lateral problem solver.',
    superpowers: [
      'Zero branch limits in their brain',
      'Designs intuitive interfaces for rural farmers in Hindi/English',
      'Connects the dots no one else saw'
    ]
  }
];

const CHALLENGES = [
  { id: 'diagnostics', title: 'Pen-Side Diagnostics & Microfluidics', need: 'Bio-Sensor + Microcontroller' },
  { id: 'vision', title: 'Computer Vision Lameness & Pain Grimace', need: 'Thermal Camera + PyTorch Dev' },
  { id: 'telemetry', title: 'Smart Dairy Rumen Bolus & IoT Telemetry', need: 'LoRaWAN + Farm Telemetry' },
  { id: 'nutrition', title: 'Rumen Ecology & Dynamic Feed Rationing', need: 'Algorithm + Nutritionist' },
  { id: 'welfare', title: 'Acoustic Cough & Bio-Behavioral Stress', need: 'Audio FFT + Vet Ethologist' }
];

export default function SquadMatcher() {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const [selectedChallenge, setSelectedChallenge] = useState(CHALLENGES[1]);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const text = `Join my HIVE 2K27 Squad! I am participating as "${selectedRole.title}" tackling "${selectedChallenge.title}". Build with us at GADVASU Ludhiana (Dates To Be Announced)! https://pashuvaani.com/`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-12">
      {/* Background Section Container */}
      <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-[#0F172A]/95 via-[#080C14]/95 to-[#05080F]/95 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.7)] overflow-hidden">
        
        {/* Corner Decors */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F0FF]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#10B981]/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/35 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>INTERDISCIPLINARY MATCHMAKING ENGINE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            ASSEMBLE YOUR <span className="text-[#00F0FF] text-electric-glow">HIVE SQUAD</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#94A3B8]">
            Vet students know the symptoms. Engineers know the code. Researchers demand the proof. 
            Select your discipline to see how your complementary 4-person dream squad locks into place!
          </p>
        </div>

        {/* Interactive Matchmaker Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Role Selector (4 Archetypes) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-mono font-bold tracking-wider text-[#818CF8] uppercase">
              STEP 1: SELECT YOUR PRIMARY DISCIPLINE
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROLES.map((role) => {
                const IconComponent = role.icon;
                const isSelected = selectedRole.id === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role)}
                    className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,198,255,0.3)] scale-[1.02]'
                        : 'bg-[#0F172A]/60 border-white/10 hover:border-white/20 hover:bg-[#0F172A]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${role.color}25`, color: role.color }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-white/10 text-[#94A3B8]">
                        {role.roleTag}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white font-display mb-1">{role.title}</h4>
                      <p className="text-xs text-[#94A3B8]/80 leading-relaxed">{role.description}</p>
                    </div>

                    {isSelected && (
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-[#00F0FF] font-bold">
                        <Check className="w-3.5 h-3.5" />
                        <span>ACTIVE ARCHETYPE</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Step 2: Target Challenge */}
            <div className="pt-3">
              <h3 className="text-xs font-mono font-bold tracking-wider text-[#818CF8] uppercase mb-2">
                STEP 2: WHAT CLINICAL PROBLEM DO YOU WANT TO SOLVE?
              </h3>
              <div className="flex flex-wrap gap-2">
                {CHALLENGES.map((ch) => {
                  const isSelected = selectedChallenge.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => setSelectedChallenge(ch)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all ${
                        isSelected
                          ? 'bg-[#00F0FF] text-[#080C14] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                          : 'bg-[#080C14] text-[#94A3B8] border border-white/10 hover:border-[#00F0FF]/40'
                      }`}
                    >
                      {ch.title}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Live Squad Synergy Matrix Card */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#080C14] border-2 border-[#00F0FF]/40 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-[#00F0FF]/20 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00F0FF]" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#FFFFFF] uppercase">
                  SIMULATED SQUAD CARD
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10B981]/20 text-[#A7F3D0] border border-[#10B981]/40 font-bold">
                READY TO LOCK IN
              </span>
            </div>

            {/* Squad Archetype Composition */}
            <div className="space-y-3 mb-5">
              <div className="text-xs font-mono text-[#94A3B8]">
                Target Mission: <strong className="text-white">{selectedChallenge.title}</strong>
              </div>

              {/* Archetypes in Team */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded-lg bg-[#0F172A] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                  <span>1× Clinical Vet Lead</span>
                </div>
                <div className="p-2 rounded-lg bg-[#0F172A] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF]"></span>
                  <span>1× AI/IoT Engineer</span>
                </div>
                <div className="p-2 rounded-lg bg-[#0F172A] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#A78BFA]"></span>
                  <span>1× Data/Trial Scientist</span>
                </div>
                <div className="p-2 rounded-lg bg-[#0F172A] border border-white/10 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FBBF24]"></span>
                  <span>1× Farmer UX Maverick</span>
                </div>
              </div>
            </div>

            {/* Synergy Meter Gauges */}
            <div className="space-y-2.5 pt-2 border-t border-white/10 mb-6">
              <div>
                <div className="flex justify-between text-xs font-mono text-[#94A3B8] mb-1">
                  <span>Animal Biology & Clinical Grounding</span>
                  <span className="text-[#10B981] font-bold">96%</span>
                </div>
                <div className="w-full h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                  <div className="h-full bg-[#10B981] rounded-full w-[96%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#94A3B8] mb-1">
                  <span>AI Computer Vision & Hardware Firepower</span>
                  <span className="text-[#00F0FF] font-bold">92%</span>
                </div>
                <div className="w-full h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                  <div className="h-full bg-[#00F0FF] rounded-full w-[92%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#94A3B8] mb-1">
                  <span>Scientific Rigor & "Source Kya Hai?" Proof</span>
                  <span className="text-[#A78BFA] font-bold">94%</span>
                </div>
                <div className="w-full h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                  <div className="h-full bg-[#A78BFA] rounded-full w-[94%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-[#94A3B8] mb-1">
                  <span>Zero "That's Not My Branch" Synergy</span>
                  <span className="text-[#FBBF24] font-bold">100%</span>
                </div>
                <div className="w-full h-1.5 bg-[#0F172A] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#10B981] via-[#00F0FF] to-[#FBBF24] rounded-full w-[100%]"></div>
                </div>
              </div>
            </div>

            {/* Squad CTAs */}
            <div className="space-y-2">
              <Link
                to="/register"
                className="w-full py-3.5 px-4 rounded-xl font-extrabold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 font-display uppercase tracking-wider text-xs"
              >
                <span>Register Squad • Dates TBA</span>
                <ArrowRight className="w-4 h-4 text-[#080C14]" />
              </Link>

              <button
                onClick={handleShare}
                className="w-full py-2.5 px-4 rounded-xl font-mono text-xs text-[#94A3B8] bg-[#0F172A] hover:bg-[#0F172A]/80 border border-white/10 hover:border-[#00F0FF]/40 transition-all flex items-center justify-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>{copied ? 'Copied Squad Pitch to Clipboard!' : 'Share Squad Spec on WhatsApp/Discord'}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
