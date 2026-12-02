import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  Compass, 
  Eye, 
  Lightbulb, 
  ArrowRight,
  ExternalLink,
  Stethoscope,
  Code2
} from 'lucide-react';
import OneHealthVisual from '../components/OneHealthVisual';
import Perspective3DCard from '../components/Perspective3DCard';

export default function About() {
  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Hero Header */}
      <section className="relative pt-12 pb-16 lg:pt-20 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>THE GENESIS OF HIVE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
              Ideas that Heal. <br />
              <span className="text-[#00F0FF] text-electric-glow">Technology that Transforms.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#FFFFFF] font-medium leading-relaxed">
              HIVE 2K27 is where veterinary professionals, students, developers, AI enthusiasts, researchers, and innovators collaborate to solve real-world animal-health challenges through technology.
            </p>

            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Animals face complex medical and environmental challenges every day — but a cow can't explain what hurts, and a dog can't fill out a feedback form. Meanwhile, brilliant minds are writing code, training neural networks, and engineering IoT sensors without direct access to clinical animal biology. HIVE unites both worlds in a high-intensity, 48-hour innovation summit.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider"
              >
                <span>Register Your Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/challenges"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#0F172A] border border-[#818CF8]/30 text-[#FFFFFF] hover:border-[#00F0FF] transition-all text-xs font-display uppercase tracking-wider"
              >
                <span>Explore Challenges</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <Perspective3DCard maxTilt={10} className="w-full max-w-md">
              <div className="relative aspect-square rounded-3xl overflow-hidden border border-[#00F0FF]/40 glass-card p-3 shadow-[0_0_35px_rgba(0,198,255,0.25)]">
                <img 
                  src="/images/hero-dog.jpg" 
                  alt="Holographic Cyber Canine Veterinary Diagnostic Telemetry" 
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#080C14]/90 backdrop-blur-md border border-[#00F0FF]/40 text-center shadow-lg">
                  <div className="text-xs font-mono font-bold text-[#00F0FF]">GADVASU • LUDHIANA, PUNJAB</div>
                  <div className="text-sm font-bold text-[#FFFFFF] font-display">Where Code Meets Care</div>
                </div>
              </div>
            </Perspective3DCard>
          </div>

        </div>
      </section>

      {/* The One Health Paradigm */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            GLOBAL CONTEXT
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] font-display">
            THE ONE HEALTH MANIFESTO
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Animal health doesn't stop with animals. It connects to the food we eat, the people we live with, the farms we depend on, and the environment we all share.
          </p>
        </div>

        <OneHealthVisual />
      </section>

      {/* Mission, Vision, Philosophy Detail */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-card rounded-2xl p-7 border border-[#818CF8]/20 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#080C14] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF]">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
              OUR MISSION
            </h3>
            <p className="text-sm font-semibold text-[#00F0FF]">
              Get vets and tech nerds in the same room and see what happens.
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              We bring veterinary science, engineering and AI together to tackle real animal-health challenges. Because "someone should do something about this" is a great start — but actually doing something is better.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 border border-[#00F0FF]/40 space-y-4 bg-gradient-to-b from-[#0F172A] to-[#080C14]">
            <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] electric-glow">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
              OUR VISION
            </h3>
            <p className="text-sm font-semibold text-[#818CF8]">
              A world with healthier animals, healthier humans and a healthier planet.
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              A future where innovation and veterinary expertise work together to make animal healthcare smarter, preventative, and accessible across smallholders and state animal hospitals alike.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-7 border border-[#818CF8]/20 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#080C14] border border-[#818CF8]/40 flex items-center justify-center text-[#818CF8]">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#FFFFFF] font-display">
              OUR PHILOSOPHY
            </h3>
            <p className="text-sm font-semibold text-[#FFFFFF]">
              Real problems. Thoughtful ideas. Solutions that actually make sense.
            </p>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Not building AI just because AI is trending. Not making an app that nobody asked for. Not calling every idea "revolutionary" before testing it. Innovation isn't about looking cool on a pitch deck — it's about making a difference outside of one.
            </p>
          </div>

        </div>
      </section>

      {/* Collaborative Synergy — Why HIVE? */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            COLLABORATIVE SYNERGY
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#FFFFFF] font-display">
            WHY HIVE? WHY NOT JUST DO YOUR OWN THING?
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Because a vet can't be expected to know every line of code. And a coder can't be expected to know everything about animal health. But put them together, add a researcher who keeps asking "Where's the evidence?", and suddenly, the conversation gets interesting.
          </p>
          <p className="text-xs font-mono text-[#818CF8] font-semibold uppercase tracking-wider">
            Different brains. Different skills. One shared mission.
          </p>
        </div>

        {/* 3 Visual Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Pillar 1 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#818CF8]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#080C14] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] mb-5 shadow-[0_0_15px_rgba(0,198,255,0.2)]">
                <Stethoscope className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                PILLAR 01
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Veterinary Knowledge
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Understand the problems. Bring clinical ground truth, pathology insight, herd behavior, and the real friction points that farmers and veterinarians encounter daily.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#818CF8] font-semibold">
              → Identifying what actually matters
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#00F0FF]/40 flex flex-col justify-between bg-gradient-to-b from-[#0F172A] to-[#080C14]">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#00F0FF]/20 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] mb-5 electric-glow">
                <Code2 className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-wider uppercase">
                PILLAR 02
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Technology & AI
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Build innovative solutions. Neural networks, embedded IoT sensors, computer vision, mobile diagnostic workflows, and low-power hardware that turns theory into real functioning prototypes.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#00F0FF] font-semibold">
              → Transforming ideas into execution
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-[#818CF8]/25 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-[#080C14] border border-[#818CF8]/40 flex items-center justify-center text-[#818CF8] mb-5 shadow-[0_0_15px_rgba(110,198,255,0.2)]">
                <Compass className="w-7 h-7" />
              </div>
              <span className="text-[10px] font-mono font-bold text-[#818CF8] tracking-wider uppercase">
                PILLAR 03
              </span>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display mt-1 mb-3">
                Research & Engineering
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Validate and improve ideas. Ask the critical "where's the evidence?", design statistical field trials, ensure biocompatibility, and test solutions under realistic agricultural conditions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#818CF8]/15 text-xs font-mono text-[#818CF8] font-semibold">
              → Ensuring scientific validity
            </div>
          </div>

        </div>
      </section>

      {/* Leadership & Partnerships */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#818CF8]/15">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
            COLLABORATIVE STRENGTH
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#FFFFFF] font-display">
            ORGANISERS & VENUE PARTNERS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          <div className="glass-card rounded-2xl p-8 border border-[#00F0FF]/30 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
              <Building2 className="w-4 h-4" />
              <span>ORGANISER</span>
            </div>
            <h3 className="text-2xl font-bold text-[#FFFFFF] font-display">
              PashuVaani Tech Private Limited
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              PashuVaani Tech is an animal healthcare technology enterprise dedicated to modernizing livestock health, disease surveillance, veterinary diagnostic telemetry, and farmer advisory services across India.
            </p>
            <a
              href="https://pashuvaani.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00F0FF] hover:underline pt-2"
            >
              <span>Visit Official Website: pashuvaani.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="glass-card rounded-2xl p-8 border border-[#818CF8]/30 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#818CF8] uppercase">
              <MapPin className="w-4 h-4" />
              <span>VENUE PARTNER</span>
            </div>
            <h3 className="text-2xl font-bold text-[#FFFFFF] font-display">
              GADVASU, Ludhiana
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
              Guru Angad Dev Veterinary and Animal Sciences University is a premier hub of veterinary medicine, animal clinical sciences, and biotechnological research, offering world-class hospital infrastructure and farm testbeds.
            </p>
            <div className="text-xs font-mono text-[#818CF8] pt-2">
              Campus: Ludhiana, Punjab, India
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
