import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronDown, Sparkles, MessageSquare } from 'lucide-react';

const FAQS = [
  {
    category: 'general',
    q: "What is HIVE 2K27?",
    a: "HIVE 2K27 (Health Innovation Veterinary Engineering) is an intensive 48-hour interdisciplinary hackathon bringing together veterinary professionals, students, developers, AI enthusiasts, researchers, and innovators to build technology-driven solutions for animal healthcare."
  },
  {
    category: 'eligibility',
    q: "Who can participate?",
    a: "Veterinary students, computer science and engineering students, biotech and life sciences researchers, design thinkers, data scientists, and creative problem solvers. No single background is preferred — we seek diverse teams with zero 'that's not my department' attitude."
  },
  {
    category: 'eligibility',
    q: "Is this event only for veterinary students?",
    a: "Not at all. HIVE is an interdisciplinary platform. Veterinary students supply the clinical problems and biological expertise; engineering students write the code, train AI models, and design hardware; researchers ensure scientific validity."
  },
  {
    category: 'eligibility',
    q: "Can engineering and computer science students participate?",
    a: "Yes! Engineers and coders are essential to HIVE. You will work on real biological data, veterinary imaging, embedded sensor telemetry, and build functional prototypes alongside veterinary clinicians."
  },
  {
    category: 'format',
    q: "Do I need a ready-made idea before joining?",
    a: "No! Curated problem statements across 7 domains will be provided at the start of the 48 hours. You will brainstorm, iterate, and build during the event itself."
  },
  {
    category: 'format',
    q: "How many members can be in one team?",
    a: "Each team must consist of 4 to 6 members. We recommend forming a diverse team combining veterinary science and engineering/tech disciplines."
  },
  {
    category: 'format',
    q: "What is the duration of the hackathon?",
    a: "48 continuous hours of brainstorming, prototyping, testing, and mentorship."
  },
  {
    category: 'venue',
    q: "Where will HIVE 2K27 take place?",
    a: "At Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana, Punjab, India."
  },
  {
    category: 'venue',
    q: "When will the event happen?",
    a: "The dates are To Be Announced. Registered teams will receive early notification and complete logistics schedules as soon as they are finalized."
  },
  {
    category: 'post',
    q: "What happens after the hackathon?",
    a: "The 48 hours end, but the ideas don't have to. PashuVaani Tech Private Limited will help explore promising solutions beyond HIVE and provide opportunities to refine, field-validate at GADVASU farms, and develop them further."
  },
  {
    category: 'registration',
    q: "How can I register?",
    a: "You can register your team of 4 to 6 members through the online registration portal on this website, which synchronizes directly with the official Google Form registry."
  }
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFaqs = activeCategory === 'all' 
    ? FAQS 
    : FAQS.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#071A3D] cyber-bg pb-20 text-[#C5D4E6] relative overflow-hidden">
      
      {/* Header */}
      <section className="relative pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0A2148] border border-[#00C6FF]/40 text-xs font-mono font-bold text-[#00C6FF] uppercase">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>KNOWLEDGE HUB</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#F4F8FF] font-display leading-[1.05]">
            Frequently Asked <br />
            <span className="text-[#00C6FF] text-electric-glow">Questions.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#C5D4E6] leading-relaxed">
            Everything you need to know about participating, team rules, venue details, and post-hackathon incubation.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'eligibility', label: 'Eligibility' },
            { id: 'format', label: 'Hackathon Format' },
            { id: 'venue', label: 'Venue & Dates' },
            { id: 'post', label: 'Post-Hackathon' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenIndex(0);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#00C6FF] text-[#071A3D] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'bg-[#0A2148] text-[#C5D4E6] border border-[#6EC6FF]/20 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {filteredFaqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl border border-[#6EC6FF]/20 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <span className="text-sm sm:text-base font-bold text-[#F4F8FF] font-display flex items-center gap-2">
                  <span className="text-xs font-mono text-[#00C6FF]">0{idx + 1}.</span>
                  <span>{faq.q}</span>
                </span>
                <div className={`w-7 h-7 rounded-full bg-[#071A3D] border border-[#6EC6FF]/30 flex items-center justify-center text-[#00C6FF] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#C5D4E6] leading-relaxed border-t border-[#6EC6FF]/15 bg-[#071A3D]/40 animate-in fade-in duration-200">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Bottom CTA */}
      <section className="mt-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 rounded-3xl glass-card border border-[#00C6FF]/30 space-y-4">
          <h3 className="text-xl sm:text-2xl font-black text-[#F4F8FF] font-display">
            Still Have Questions?
          </h3>
          <p className="text-xs sm:text-sm text-[#C5D4E6] max-w-md mx-auto">
            Our organizing team is available to assist you with team formation, queries, or institutional representations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#0A2148] border border-[#00C6FF]/40 text-[#F4F8FF] hover:border-[#00C6FF] transition-all text-xs font-display uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4 text-[#00C6FF]" />
              <span>Contact Us</span>
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all text-xs font-display uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4 text-[#071A3D]" />
              <span>Register Your Team</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
