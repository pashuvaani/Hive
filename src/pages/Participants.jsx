import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Stethoscope, 
  Code2, 
  Dna, 
  Lightbulb, 
  Briefcase, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award
} from 'lucide-react';
import SquadMatcher from '../components/SquadMatcher';

const PROFILES = [
  {
    id: 'vets',
    title: 'THE VETS & VET STUDENTS',
    subtitle: 'The Animal Experts',
    icon: Stethoscope,
    badge: 'VETERINARY & CLINICAL SCIENCES',
    color: '#00F0FF',
    body: "You know animals and the problems they face. When everyone else is Googling 'why is the cow doing that?', you bring the animal-health knowledge. You're the animal experts.",
    bring: [
      'Clinical etiology and differential diagnoses',
      'Knowledge of farm management and livestock handling',
      'Understanding animal physiology, pain symptoms, and pathology',
      'Direct connection to livestock farmers and clinical needs'
    ]
  },
  {
    id: 'techies',
    title: 'THE TECHIES & ENGINEERING STUDENTS',
    subtitle: 'The Builders & Coders',
    icon: Code2,
    badge: 'AI, EMBEDDED & SOFTWARE ENGINEERING',
    color: '#818CF8',
    body: "Code, AI, apps, gadgets — if you love figuring out how things work, you're in. Someone says, 'What if we build this?' You're already opening your laptop.",
    bring: [
      'Computer vision, acoustic signal processing, and machine learning models',
      'Hardware prototyping with microcontrollers, BLE, LoRaWAN, and sensors',
      'Full-stack apps, mobile diagnostic dashboards, and APIs',
      'Rapid iteration, git workflows, and deploying functioning prototypes'
    ]
  },
  {
    id: 'researchers',
    title: 'THE RESEARCHERS & SCIENCE STUDENTS',
    subtitle: 'The Evidence Seekers',
    icon: Dna,
    badge: 'BIOTECH, BIOCHEMISTRY & DATA RIGOR',
    color: '#94A3B8',
    body: "You ask questions. Then more questions. Then question the answer. 'Where's the evidence?' is basically your catchphrase.",
    bring: [
      'Scientific method, statistical sample size, and trial design',
      'Assay biology, biomarker kinetics, and molecular validation',
      'Literature review and critical synthesis of clinical studies',
      'Ensuring that innovations actually solve root biological causes'
    ]
  },
  {
    id: 'curious',
    title: 'THE CURIOUS ONES',
    subtitle: 'The Creative Mavericks',
    icon: Lightbulb,
    badge: 'DESIGN THINKERS & PRODUCT MINDS',
    color: '#00F0FF',
    body: "You don't have to be a topper, a coding genius or the person who always has their life together. Maybe you're creative. Maybe you think differently. Maybe you have an idea that sounds a little crazy — but could be worth exploring. No superpowers required. Just show up ready to learn.",
    bring: [
      'Unconventional thinking and multidisciplinary connections',
      'UX design, human-centered UI, and user experience flows',
      'Compelling storytelling, presentation, and farmer communication',
      'Asking the "obvious" questions that experts often overlook'
    ]
  },
  {
    id: 'industry',
    title: 'THE INDUSTRY FOLKS & MENTORS',
    subtitle: 'The Reality Check',
    icon: Briefcase,
    badge: 'FIELD PRACTITIONERS & ENTERPRISE LEADERS',
    color: '#818CF8',
    body: "You've seen how ideas work in the real world. Help teams figure out whether their brilliant idea has potential beyond a PowerPoint slide.",
    bring: [
      'Practical field economics and farm operating budgets',
      'Regulatory compliance, clinical trials, and drug/device approvals',
      'Mentorship on viable market adoption and scalable unit economics',
      'Connecting student teams to PashuVaani and industry pilots'
    ]
  }
];

export default function Participants() {
  // Interactive Archetype Quiz
  const [quizAnswers, setQuizAnswers] = useState({ q1: null, q2: null });
  const [quizResult, setQuizResult] = useState(null);

  const calculateResult = (ans1, ans2) => {
    if (ans1 === 'animal' || ans2 === 'stethoscope') {
      return {
        role: 'The Clinical Navigator',
        disc: 'Veterinary Science / Animal Biology',
        desc: 'You understand the patient when they cannot speak. You keep the project grounded in real animal health rather than speculative tech.',
        idealTeam: 'Team up with an AI developer and an embedded IoT engineer to turn your diagnostic instincts into an automated system!'
      };
    } else if (ans1 === 'code' || ans2 === 'laptop') {
      return {
        role: 'The Algorithmic Builder',
        disc: 'Computer Science & AI Engineering',
        desc: 'You turn complex biological signals into fast, scalable code. You thrive on edge inference and sensor pipelines.',
        idealTeam: 'Team up with a veterinary student to feed your models ground-truth clinical data!'
      };
    } else {
      return {
        role: 'The Catalyst Innovator',
        disc: 'Interdisciplinary Researcher / Product Thinker',
        desc: 'You connect the dots between biology, technology, and user adoption. You ask the hard questions and synthesize solutions.',
        idealTeam: 'You are the glue of a 4-6 member team. Coordinate between the vets and engineers to build a winning prototype!'
      };
    }
  };

  const handleSelectQuiz = (q, val) => {
    const updated = { ...quizAnswers, [q]: val };
    setQuizAnswers(updated);
    if (updated.q1 && updated.q2) {
      setQuizResult(calculateResult(updated.q1, updated.q2));
    }
  };

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Header */}
      <section className="relative pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Users className="w-3.5 h-3.5" />
            <span>WHO CAN JOIN THE HIVE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
            Your People Are <br />
            <span className="text-[#00F0FF] text-electric-glow">In The HIVE.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Different courses. Different brains. One big challenge.
          </p>

          <div className="pt-2">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider"
            >
              <span>Register Your Team (4-6 Members)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Archetypes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROFILES.map((prof) => {
            const Icon = prof.icon;
            return (
              <div 
                key={prof.id}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-[#818CF8]/20 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#080C14] border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:text-[#080C14] transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-[#080C14] border border-[#818CF8]/30 text-[#818CF8] font-bold">
                      {prof.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
                      {prof.title}
                    </span>
                    <h3 className="text-2xl font-black text-[#FFFFFF] font-display mt-0.5">
                      {prof.subtitle}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {prof.body}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-[#818CF8]/15">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#818CF8] font-semibold">
                      WHAT YOU BRING TO THE HIVE:
                    </div>
                    <ul className="space-y-1.5">
                      {prof.bring.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-[#FFFFFF]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#818CF8]/15 flex items-center justify-between text-xs font-mono text-[#818CF8]">
                  <span>Eligible for 4-6 Member Teams</span>
                  <Link to="/register" className="text-[#00F0FF] font-bold hover:underline flex items-center gap-1">
                    <span>Apply Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Manifesto Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/40 bg-gradient-to-br from-[#0F172A] to-[#080C14] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase tracking-widest">
                THE HIVE CULTURE CODE
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-display">
                Zero "That’s Not My Department."
              </h3>

              <div className="space-y-2 text-xs sm:text-sm text-[#FFFFFF] font-mono leading-relaxed bg-[#080C14]/80 p-4 rounded-2xl border border-[#818CF8]/20">
                <div>• Not a vet? You're welcome.</div>
                <div>• Not a coder? You're welcome.</div>
                <div>• Still figuring out what you're good at? Same energy. You're welcome.</div>
              </div>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Bring your skills. Bring your questions. Bring your slightly unhinged 2 AM ideas. Just don't bring the "not my department" attitude.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#818CF8]/20">
              <Link
                to="/register"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider text-center"
              >
                <span>Register Your Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Squad Matchmaker Terminal */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SquadMatcher />
      </section>

      {/* Interactive Role Finder Quiz */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-[#00F0FF]/40 space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080C14] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE QUIZ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-display">
              Find Your HIVE Archetype
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Answer 2 quick questions to discover where you fit in a 48-hour multidisciplinary squad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Question 1 */}
            <div className="space-y-3">
              <label className="block text-xs font-mono font-bold text-[#FFFFFF] uppercase">
                1. What gets you most excited?
              </label>
              <div className="space-y-2">
                {[
                  { key: 'animal', label: 'Understanding how biological organisms behave & heal' },
                  { key: 'code', label: 'Writing algorithms, neural networks & connecting hardware' },
                  { key: 'wildcard', label: 'Designing innovative solutions & asking big questions' }
                ].map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => handleSelectQuiz('q1', opt.key)}
                    className={`w-full p-3 rounded-xl text-left text-xs transition-all border ${
                      quizAnswers.q1 === opt.key
                        ? 'bg-[#00F0FF] text-[#080C14] font-bold border-[#00F0FF]'
                        : 'bg-[#080C14] text-[#94A3B8] border-[#818CF8]/20 hover:border-[#00F0FF]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2 */}
            <div className="space-y-3">
              <label className="block text-xs font-mono font-bold text-[#FFFFFF] uppercase">
                2. What is your go-to weapon?
              </label>
              <div className="space-y-2">
                {[
                  { key: 'stethoscope', label: 'A stethoscope, pathology slide, or clinical observations' },
                  { key: 'laptop', label: 'VS Code, GitHub, PyTorch, or a soldering iron' },
                  { key: 'whiteboard', label: 'A blank whiteboard, sticky notes, and rapid sketches' }
                ].map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => handleSelectQuiz('q2', opt.key)}
                    className={`w-full p-3 rounded-xl text-left text-xs transition-all border ${
                      quizAnswers.q2 === opt.key
                        ? 'bg-[#00F0FF] text-[#080C14] font-bold border-[#00F0FF]'
                        : 'bg-[#080C14] text-[#94A3B8] border-[#818CF8]/20 hover:border-[#00F0FF]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quiz Result Output */}
          {quizResult && (
            <div className="p-6 rounded-2xl bg-[#0F172A] border border-[#00F0FF] space-y-3 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
                <Award className="w-4 h-4 text-[#00F0FF]" />
                <span>YOUR HIVE ARCHETYPE:</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] font-display">
                {quizResult.role} <span className="text-sm font-mono text-[#818CF8]">({quizResult.disc})</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {quizResult.desc}
              </p>
              <div className="p-3 rounded-xl bg-[#080C14] border border-[#818CF8]/20 text-xs text-[#FFFFFF]">
                <strong className="text-[#00F0FF]">SYNERGY TIP:</strong> {quizResult.idealTeam}
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
