import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  Copy, 
  Check, 
  X, 
  ShieldAlert, 
  Compass, 
  Stethoscope, 
  Cpu, 
  FileText, 
  CheckCircle2,
  Wrench,
  Wheat,
  Trophy,
  Sliders
} from 'lucide-react';
import { 
  CATEGORIES, 
  PROBLEM_STATEMENTS, 
  ADDITIONAL_OPEN_THEMES, 
  SAFETY_AND_ETHICS 
} from '../data/problemStatementsData';

export default function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  
  // Selected problem statement for the dossier modal
  const [activeModalStatement, setActiveModalStatement] = useState(null);

  // Interactive Judge Score Simulator State
  const [userScores, setUserScores] = useState({
    tech: 22,
    relevance: 18,
    innovation: 17,
    feasibility: 13,
    welfare: 10,
    pitch: 9
  });

  // Calculate total simulated score
  const totalSimulatedScore = useMemo(() => {
    return Object.values(userScores).reduce((a, b) => a + b, 0);
  }, [userScores]);

  // Trigger celebratory confetti when score is high
  const handleScoreChange = (key, val) => {
    setUserScores(prev => {
      const updated = { ...prev, [key]: Number(val) };
      const sum = Object.values(updated).reduce((a, b) => a + b, 0);
      if (sum >= 90) {
        try {
          confetti({
            particleCount: 25,
            spread: 60,
            origin: { y: 0.8 },
            colors: ['#00F0FF', '#818CF8', '#10B981', '#F59E0B']
          });
        } catch {}
      }
      return updated;
    });
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalStatement(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered problem statements
  const filteredStatements = useMemo(() => {
    return PROBLEM_STATEMENTS.filter((ps) => {
      const matchesCategory = selectedCategory === 'all' || ps.category === selectedCategory;
      const matchesSearch = 
        ps.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.problem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.solution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.techFocus.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Copy brief handler
  const handleCopy = (statement, e) => {
    if (e) e.stopPropagation();
    const textToCopy = `[HIVE 2K26 - ${statement.code}: ${statement.title}]\nCategory: ${statement.categoryName}\nTarget Species: ${statement.species}\n\nPROBLEM STATEMENT:\n${statement.problem}\n\nEXPECTED SOLUTION:\n${statement.solution}\n\nSUGGESTED TECHNICAL FOCUS:\n${statement.techFocus.join(', ')}\n\nSUGGESTED DELIVERABLES:\n${statement.deliverables.map(d => '- ' + d).join('\n')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(statement.code);
    setTimeout(() => setCopiedId(null), 2200);
  };

  // Category Icon helper
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'innovation':
        return <Wrench className="w-5 h-5 text-[#00F0FF]" />;
      case 'diagnostics':
        return <Stethoscope className="w-5 h-5 text-[#818CF8]" />;
      case 'nutrition':
        return <Wheat className="w-5 h-5 text-[#F59E0B]" />;
      case 'open':
      default:
        return <Sparkles className="w-5 h-5 text-[#10B981]" />;
    }
  };

  // Category Theme helper
  const getCategoryBorder = (category) => {
    switch (category) {
      case 'innovation':
        return 'border-[#00F0FF]/40 hover:border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.15)]';
      case 'diagnostics':
        return 'border-[#818CF8]/40 hover:border-[#818CF8] shadow-[0_0_20px_rgba(129,140,248,0.15)]';
      case 'nutrition':
        return 'border-[#F59E0B]/40 hover:border-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.15)]';
      case 'open':
      default:
        return 'border-[#10B981]/40 hover:border-[#10B981] shadow-[0_0_20px_rgba(16,185,129,0.15)]';
    }
  };

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-28 text-[#CBD5E1] relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00F0FF]/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#818CF8]/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* ========================================================
          1. HIGH-IMPACT HERO BANNER
          ======================================================== */}
      <section className="pt-10 sm:pt-14 pb-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl glass-card p-8 sm:p-12 border-2 border-[#00F0FF]/40 text-center relative overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.2)] bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#080C14]">
          
          {/* Glowing Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080C14] border border-[#00F0FF]/50 text-xs font-mono font-bold text-[#00F0FF] uppercase shadow-[0_0_15px_rgba(0,240,255,0.3)] mb-4">
            <Sparkles className="w-4 h-4 text-[#00F0FF] animate-pulse" />
            <span>PASHUVAANI × GADVASU • HIVE 2K26</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-display tracking-tight leading-[1.08] mb-4">
            16 Official Problem Statements. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
              Pick Your Hackathon Mission.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed mb-6 font-medium">
            Bridging veterinary ground truth with engineering innovation. Explore the 4 official tracks below, form your 4–5 person squad, and build a real functioning prototype.
          </p>

          {/* Quick Metrics Ticker */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono mb-6">
            <span className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-white/10 text-white font-semibold">
              🎯 <strong className="text-[#00F0FF]">4</strong> Mission Categories
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-white/10 text-white font-semibold">
              ⚡ <strong className="text-[#00F0FF]">16</strong> Official Statements
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-white/10 text-white font-semibold">
              👥 <strong className="text-[#00F0FF]">4–5</strong> Members (1 B.Tech Required)
            </span>
            <span className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-white/10 text-white font-semibold">
              📍 <strong className="text-[#00F0FF]">GADVASU</strong> Campus
            </span>
          </div>

          {/* Quick Section Jump Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-white/10">
            <a
              href="#statements"
              className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-[#00F0FF]/40 text-xs font-mono font-bold text-white hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>📋 16 Problem Statements</span>
            </a>
            <a
              href="#evaluation"
              className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-[#818CF8]/40 text-xs font-mono font-bold text-white hover:text-[#818CF8] hover:border-[#818CF8] transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>🏆 100-Pt Rubric</span>
            </a>
            <a
              href="#simulator"
              className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-[#C084FC]/40 text-xs font-mono font-bold text-white hover:text-[#C084FC] hover:border-[#C084FC] transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>🎛️ Live Score Simulator</span>
            </a>
            <a
              href="#moonshots"
              className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-[#10B981]/40 text-xs font-mono font-bold text-white hover:text-[#10B981] hover:border-[#10B981] transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>🚀 6 Moonshots</span>
            </a>
            <a
              href="#safety"
              className="px-3.5 py-1.5 rounded-xl bg-[#080C14] border border-amber-500/40 text-xs font-mono font-bold text-white hover:text-amber-400 hover:border-amber-400 transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>🛡️ Ethical Safety Rules</span>
            </a>
          </div>

        </div>
      </section>

      {/* ========================================================
          2. FILTER & SEARCH CONTROLS (VIBRANT & HIGH VISIBILITY)
          ======================================================== */}
      <section id="statements" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        
        {/* Title & Available Count Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display flex items-center gap-2">
              <span>Choose Your Challenge Track</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-pulse"></span>
            </h2>
            <p className="text-xs sm:text-sm text-[#94A3B8] mt-1">
              Filter by category or search by keywords, target species, or tech stack.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono text-[#00F0FF] font-bold shadow-md">
            <span>SHOWING {filteredStatements.length} OF 16 CHALLENGES</span>
          </div>
        </div>

        {/* Full-Width High-Contrast Search Bar */}
        <div className="relative mb-5">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#00F0FF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by challenge name, code (e.g. INN-01, DIA-02), species, or tech..."
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-[#0F172A] border-2 border-white/15 text-sm sm:text-base text-white placeholder-[#64748B] focus:outline-none focus:border-[#00F0FF] focus:ring-2 focus:ring-[#00F0FF]/30 transition-all shadow-xl font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#94A3B8] hover:text-white bg-[#080C14] px-2.5 py-1 rounded-lg border border-white/10 cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* High-Contrast Category Filter Pills */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-mono font-black tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-[#0F172A] text-white border-white/15 hover:border-[#00F0FF] hover:bg-[#1E293B]'
            }`}
          >
            All Tracks ({PROBLEM_STATEMENTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const count = PROBLEM_STATEMENTS.filter(p => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-mono font-black tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer border flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                    : 'bg-[#0F172A] text-white border-white/15 hover:border-[#00F0FF] hover:bg-[#1E293B]'
                }`}
              >
                <span>{cat.name.split('&')[0]}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-[#080C14] text-[#00F0FF]' : 'bg-[#080C14] text-white/70'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

      </section>

      {/* ========================================================
          3. HIGH-VISIBILITY 3-COLUMN MISSION MATRIX GRID
          ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {filteredStatements.length === 0 ? (
          <div className="p-12 text-center rounded-3xl glass-card border border-white/15 max-w-md mx-auto space-y-4">
            <div className="text-3xl">🔍</div>
            <h4 className="text-lg font-bold text-white font-display">No challenges found matching "{searchQuery}"</h4>
            <p className="text-xs text-[#94A3B8]">Try searching by keyword like "mastitis", "lifter", "ration", "thermal", or "cattle".</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="px-5 py-2.5 rounded-xl bg-[#00F0FF] text-[#080C14] text-xs font-mono font-bold mt-2 cursor-pointer shadow-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStatements.map((item) => {
              return (
                <div
                  key={item.id}
                  className={`rounded-3xl glass-card p-6 border-2 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1.5 ${getCategoryBorder(item.category)} bg-gradient-to-b from-[#0F172A] to-[#080C14]`}
                >
                  <div className="space-y-4">
                    
                    {/* Header Row: Category Emblem + Code + Active Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#080C14] border border-white/15 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                          {getCategoryIcon(item.category)}
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-mono font-black text-[#00F0FF]">
                              {item.code}
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              <span>OPEN</span>
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-[#818CF8] font-bold uppercase tracking-wider">
                            {item.categoryName}
                          </div>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono text-white/80 bg-[#080C14] px-2.5 py-1 rounded-lg border border-white/10 font-bold">
                        4–5 SQUAD
                      </span>
                    </div>

                    {/* Problem Statement Title (Large & Bold!) */}
                    <h3 className="text-base sm:text-lg font-black text-white font-display leading-snug group-hover:text-[#00F0FF] transition-colors">
                      {item.title}
                    </h3>

                    {/* High-Contrast 2×2 Key Info Matrix */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      
                      {/* Box 1: Target Species */}
                      <div className="p-2.5 rounded-xl bg-[#080C14] border border-white/10 space-y-0.5">
                        <div className="text-[9px] font-mono text-[#00F0FF] uppercase font-black">
                          🐾 SPECIES
                        </div>
                        <div className="text-xs font-bold text-white truncate">
                          {item.speciesShort}
                        </div>
                      </div>

                      {/* Box 2: Track Type */}
                      <div className="p-2.5 rounded-xl bg-[#080C14] border border-white/10 space-y-0.5">
                        <div className="text-[9px] font-mono text-[#818CF8] uppercase font-black">
                          ⚡ TRACK
                        </div>
                        <div className="text-xs font-bold text-white truncate">
                          {item.trackShort}
                        </div>
                      </div>

                      {/* Box 3: Veterinary Domain Role */}
                      <div className="p-2.5 rounded-xl bg-[#080C14] border border-white/10 space-y-0.5">
                        <div className="text-[9px] font-mono text-emerald-400 uppercase font-black">
                          🩺 VET FOCUS
                        </div>
                        <div className="text-xs font-bold text-[#E2E8F0] truncate">
                          {item.vetShort}
                        </div>
                      </div>

                      {/* Box 4: Tech Stack Role */}
                      <div className="p-2.5 rounded-xl bg-[#080C14] border border-white/10 space-y-0.5">
                        <div className="text-[9px] font-mono text-amber-400 uppercase font-black">
                          💻 TECH STACK
                        </div>
                        <div className="text-xs font-bold text-[#E2E8F0] truncate">
                          {item.techShort}
                        </div>
                      </div>

                    </div>

                    {/* Problem Essence (Visible & High Contrast) */}
                    <p className="text-xs text-[#CBD5E1] leading-relaxed line-clamp-2 pt-1 font-medium">
                      {item.problem}
                    </p>

                  </div>

                  {/* Bottom: 2 Prominent Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2.5">
                    
                    {/* Primary Action Button: Choose Track */}
                    <Link
                      to={`/register?track=${item.code}`}
                      className="flex-1 py-2.5 px-3 rounded-xl font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider text-center cursor-pointer shadow-md truncate"
                    >
                      Choose Track
                    </Link>

                    {/* Secondary Action Button: View Full Brief */}
                    <button
                      onClick={() => setActiveModalStatement(item)}
                      className="py-2.5 px-3.5 rounded-xl text-xs font-mono font-bold text-white bg-[#080C14] border border-white/20 hover:border-[#00F0FF] hover:text-[#00F0FF] transition-all cursor-pointer whitespace-nowrap"
                    >
                      View Brief →
                    </button>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* ========================================================
          4. CRAZY, VIBRANT & INTERACTIVE JUDGING SCOREBOARD
          (Directly fixes the screenshot's dark, dull, unreadable rubric!)
          ======================================================== */}
      <section id="evaluation" className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Glow Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/50 text-xs font-mono font-bold text-[#00F0FF] uppercase shadow-[0_0_20px_rgba(0,240,255,0.25)]">
            <Trophy className="w-4 h-4 text-[#00F0FF]" />
            <span>HOW TO WIN HIVE 2K26</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
            The 100-Point Judging Scoreboard.
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto">
            No pitch deck theatre. Here is the exact official scoring breakdown the university and industry jury uses to evaluate your team:
          </p>
        </div>

        {/* High-Contrast Luminous 6 Criteria Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          
          {/* Criterion 1: Technical Execution */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#00F0FF]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(0,240,255,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#00F0FF] uppercase">CRITERION 01</span>
                <span className="text-2xl font-black font-tech text-[#00F0FF] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#00F0FF]/40 shadow-inner">
                  25%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Technical Execution & Code Quality
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Does the prototype actually work? Quality of code, embedded firmware, sensor integration, neural model inference, and system resilience.
              </p>
              
              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Working hardware/code demo</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Pure Figma mockups with no logic</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#00F0FF] font-bold">
              Engineering Architecture (Max 25 pts)
            </div>
          </div>

          {/* Criterion 2: Clinical Ground Truth */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#818CF8]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(129,140,248,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#818CF8] uppercase">CRITERION 02</span>
                <span className="text-2xl font-black font-tech text-[#818CF8] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#818CF8]/40 shadow-inner">
                  20%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Veterinary Clinical Validity
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Does this solve a genuine animal health problem? Is the biological pathology sound, or is it fake science? Clarity of clinical need.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Validated veterinary methodology</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Slapping AI on fake biology</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#818CF8] font-bold">
              Biological Ground Truth (Max 20 pts)
            </div>
          </div>

          {/* Criterion 3: Innovation */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#A855F7]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(168,85,247,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#C084FC] uppercase">CRITERION 03</span>
                <span className="text-2xl font-black font-tech text-[#C084FC] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#A855F7]/40 shadow-inner">
                  20%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Innovation & Originality
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Creativity and clear differentiation from existing commercial solutions. Did your team find a clever, unexpected interdisciplinary angle?
              </p>

              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Novel tech × vet convergence</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Cloned commercial pet products</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#C084FC] font-bold">
              Creative Breakthrough (Max 20 pts)
            </div>
          </div>

          {/* Criterion 4: Feasibility */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#F59E0B]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(245,158,11,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#FBBF24] uppercase">CRITERION 04</span>
                <span className="text-2xl font-black font-tech text-[#FBBF24] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#F59E0B]/40 shadow-inner">
                  15%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Field Usability & Low Cost
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Can a rural dairy farmer afford this? Can a clinic technician use it with zero training in offline or low-connectivity environments?
              </p>

              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Low BOM cost, offline resilience</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Needs permanent 5G or $10k parts</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#FBBF24] font-bold">
              Rural Scalability (Max 15 pts)
            </div>
          </div>

          {/* Criterion 5: Animal Welfare */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#10B981]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(16,185,129,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#34D399] uppercase">CRITERION 05</span>
                <span className="text-2xl font-black font-tech text-[#34D399] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#10B981]/40 shadow-inner">
                  10%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Animal Welfare & Zero Harm
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Zero invasive pain. Strict non-invasive protocols, animal comfort, electrical/physical safety, and veterinary supervision compliance.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Non-invasive, calm animal handling</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Stressful procedures or sharp edges</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#34D399] font-bold">
              Ethical Compliance (Max 10 pts)
            </div>
          </div>

          {/* Criterion 6: Pitch & Defense */}
          <div className="p-6 rounded-3xl glass-card border-2 border-[#EC4899]/50 bg-gradient-to-br from-[#0F172A] to-[#080C14] shadow-[0_0_25px_rgba(236,72,153,0.15)] flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-black text-[#F472B6] uppercase">CRITERION 06</span>
                <span className="text-2xl font-black font-tech text-[#F472B6] px-3.5 py-1 rounded-xl bg-[#080C14] border border-[#EC4899]/40 shadow-inner">
                  10%
                </span>
              </div>
              <h3 className="text-lg font-black text-white font-display mb-2">
                Presentation & Evidence Defense
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed mb-3">
                Clear communication, empirical test data, honest disclosure of limitations, and confident responses during live jury Q&A.
              </p>

              <div className="space-y-1.5 text-[11px] font-mono">
                <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <span>✓</span> <span>What Wins: Empirical data & honest answers</span>
                </div>
                <div className="text-rose-400 font-bold flex items-center gap-1.5">
                  <span>✗</span> <span>Red Flag: Fake metrics or defensive attitude</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#F472B6] font-bold">
              Live Jury Defense (Max 10 pts)
            </div>
          </div>

        </div>

        {/* CRAZY INTERACTIVE FEATURE: LIVE SCORE SIMULATOR */}
        <div id="simulator" className="p-6 sm:p-8 rounded-3xl glass-card border-2 border-[#00F0FF]/40 bg-gradient-to-r from-[#0F172A] via-[#080C14] to-[#1E293B]/70 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00F0FF] uppercase mb-1">
                <Sliders className="w-4 h-4" />
                <span>INTERACTIVE JURY SIMULATOR</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white font-display">
                Test Your Team's Potential Score:
              </h3>
              <p className="text-xs text-[#94A3B8]">
                Adjust the sliders below to see how your project stacks up against the official 100-point rubric.
              </p>
            </div>

            {/* Total Score Badge */}
            <div className="flex items-center gap-4 bg-[#080C14] p-4 rounded-2xl border border-white/15 shrink-0">
              <div className="text-right">
                <div className="text-[10px] font-mono text-[#94A3B8] uppercase font-bold">PROJECTED SCORE</div>
                <div className="text-xs font-mono font-bold text-[#00F0FF]">
                  {totalSimulatedScore >= 85 ? '🏆 INCUBATION READY' : totalSimulatedScore >= 70 ? '🥈 STRONG CONTENDER' : '⚡ NEEDS ITERATION'}
                </div>
              </div>
              <div className="text-4xl sm:text-5xl font-black font-tech text-white px-4 py-1 rounded-xl bg-[#0F172A] border border-[#00F0FF]/50 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                {totalSimulatedScore}<span className="text-sm font-mono text-[#00F0FF]">/100</span>
              </div>
            </div>
          </div>

          {/* Interactive Sliders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-6">
            
            {/* Slider 1 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Technical Demo (max 25)</span>
                <span className="text-[#00F0FF] font-black">{userScores.tech} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="25"
                value={userScores.tech}
                onChange={(e) => handleScoreChange('tech', e.target.value)}
                className="w-full accent-[#00F0FF] cursor-pointer"
              />
            </div>

            {/* Slider 2 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Clinical Relevance (max 20)</span>
                <span className="text-[#818CF8] font-black">{userScores.relevance} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={userScores.relevance}
                onChange={(e) => handleScoreChange('relevance', e.target.value)}
                className="w-full accent-[#818CF8] cursor-pointer"
              />
            </div>

            {/* Slider 3 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Original Innovation (max 20)</span>
                <span className="text-[#C084FC] font-black">{userScores.innovation} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="20"
                value={userScores.innovation}
                onChange={(e) => handleScoreChange('innovation', e.target.value)}
                className="w-full accent-[#A855F7] cursor-pointer"
              />
            </div>

            {/* Slider 4 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Field Usability (max 15)</span>
                <span className="text-[#FBBF24] font-black">{userScores.feasibility} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={userScores.feasibility}
                onChange={(e) => handleScoreChange('feasibility', e.target.value)}
                className="w-full accent-[#F59E0B] cursor-pointer"
              />
            </div>

            {/* Slider 5 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Animal Welfare (max 10)</span>
                <span className="text-[#34D399] font-black">{userScores.welfare} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={userScores.welfare}
                onChange={(e) => handleScoreChange('welfare', e.target.value)}
                className="w-full accent-[#10B981] cursor-pointer"
              />
            </div>

            {/* Slider 6 */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white font-bold">Pitch & Defense (max 10)</span>
                <span className="text-[#F472B6] font-black">{userScores.pitch} pts</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={userScores.pitch}
                onChange={(e) => handleScoreChange('pitch', e.target.value)}
                className="w-full accent-[#EC4899] cursor-pointer"
              />
            </div>

          </div>

        </div>

      </section>

      {/* ========================================================
          5. OPEN BOUNTIES (6 MOONSHOT INSPIRATION THEMES)
          ======================================================== */}
      <section id="moonshots" className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#10B981]/50 text-xs font-mono font-bold text-[#10B981] uppercase shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Compass className="w-4 h-4 text-[#10B981]" />
            <span>ORIGINAL IDEAS WELCOME</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white font-display">
            6 Open Innovation Moonshot Themes
          </h2>

          <p className="text-xs sm:text-sm text-[#94A3B8] max-w-lg mx-auto">
            Want to solve a challenge outside the 16 core statements? Propose your team's original challenge inspired by these high-impact themes:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADDITIONAL_OPEN_THEMES.map((theme, i) => (
            <div
              key={i}
              className="rounded-3xl glass-card p-6 border-2 border-[#10B981]/30 hover:border-[#10B981] transition-all duration-300 flex flex-col justify-between space-y-3 bg-[#0F172A]/70 shadow-lg group hover:-translate-y-1"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-black text-[#10B981] bg-[#080C14] px-2.5 py-1 rounded-full border border-[#10B981]/30">
                    MOONSHOT 0{i + 1}
                  </span>
                  <Sparkles className="w-4 h-4 text-[#10B981]" />
                </div>
                <h3 className="text-base font-black text-white font-display leading-snug group-hover:text-[#10B981] transition-colors">
                  {theme.title}
                </h3>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {theme.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] font-mono text-[#10B981] font-bold flex items-center justify-between">
                <span>Open Track Eligible</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Proposal Submission Rule Note */}
        <div className="mt-8 p-5 rounded-2xl bg-[#0F172A] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="text-[#CBD5E1]">
            <strong className="text-white font-display">Proposing an Open Challenge?</strong> Prepare a 1-page summary covering problem, species, tech stack, and 48-hour feasibility for organizer sign-off.
          </div>
          <Link
            to="/register?track=OPEN-PROPOSAL"
            className="px-4 py-2 rounded-xl bg-[#10B981] text-[#080C14] font-bold text-xs uppercase font-display shrink-0 text-center"
          >
            Submit Proposal
          </Link>
        </div>

      </section>

      {/* ========================================================
          6. THE 5 GOLDEN ETHICAL RULES (VIBRANT & VISIBLE)
          ======================================================== */}
      <section id="safety" className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#080C14] border-2 border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.15)] space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#080C14] border-2 border-amber-500 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-widest">
                ZERO COMPROMISE STANDARDS
              </div>
              <h3 className="text-xl sm:text-3xl font-black text-white font-display">
                Safety, Ethics & Responsible Innovation
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8]">
                Mandatory ethical guidelines governing all HIVE 2K26 participants, prototypes, and animal demonstrations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {SAFETY_AND_ETHICS.map((rule, idx) => (
              <div 
                key={idx}
                className="p-4 rounded-2xl bg-[#080C14] border border-white/10 flex items-start gap-3 text-xs text-[#E2E8F0] leading-relaxed shadow-md"
              >
                <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 font-mono font-bold flex items-center justify-center shrink-0 text-xs border border-amber-500/40">
                  {idx + 1}
                </span>
                <span className="font-medium">{rule}</span>
              </div>
            ))}
          </div>

        </div>

      </section>

      {/* ========================================================
          7. BOTTOM REGISTRATION CTA
          ======================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-center">
        <div className="p-8 sm:p-12 rounded-3xl glass-card border-2 border-[#00F0FF]/50 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-[#0F172A] via-[#080C14] to-[#1E293B] shadow-[0_0_50px_rgba(0,240,255,0.25)]">
          <div className="text-left space-y-1">
            <div className="text-xs font-mono font-bold text-[#00F0FF] uppercase">
              READY TO BUILD SOMETHING THAT MATTERS?
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white font-display">
              Lock in your challenge track now.
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8]">
              Teams require 4–5 participants, including at least one engineering student.
            </p>
          </div>

          <Link
            to="/register"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-black bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-sm font-display uppercase tracking-wider shrink-0 cursor-pointer shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-[#080C14]" />
            <span>Register Your Team</span>
            <ArrowRight className="w-4 h-4 text-[#080C14]" />
          </Link>
        </div>
      </section>

      {/* ========================================================
          8. DOSSIER MODAL ("VIEW FULL BRIEF" POPUP)
          ======================================================== */}
      {activeModalStatement && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalStatement(null)}
        >
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] rounded-3xl bg-[#0F172A] border-2 border-[#00F0FF]/50 shadow-[0_0_60px_rgba(0,240,255,0.4)] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 flex items-start justify-between gap-4 bg-[#080C14]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#080C14] border border-[#00F0FF]/50 text-[#00F0FF]">
                    {activeModalStatement.code}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#818CF8]">
                    {activeModalStatement.categoryName.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono text-[#94A3B8]">
                    • 🐾 {activeModalStatement.species}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                  {activeModalStatement.title}
                </h2>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setActiveModalStatement(null)}
                className="w-9 h-9 rounded-full bg-[#080C14] border border-white/20 flex items-center justify-center text-white hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 space-y-5 overflow-y-auto custom-scrollbar text-xs sm:text-sm">
              
              {/* Clinical Problem */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                  <span>The Real-World Clinical Problem</span>
                </h4>
                <div className="p-4 rounded-2xl bg-[#080C14] border border-white/10 text-[#CBD5E1] leading-relaxed font-medium">
                  {activeModalStatement.problem}
                </div>
              </div>

              {/* Expected Solution */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#00F0FF] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00F0FF]" />
                  <span>Expected Solution & Target Outcomes</span>
                </h4>
                <div className="p-4 rounded-2xl bg-[#080C14] border border-[#00F0FF]/30 text-[#E2E8F0] leading-relaxed font-medium">
                  {activeModalStatement.solution}
                </div>
              </div>

              {/* Vet vs Tech Synergy Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-2xl bg-[#080C14] border border-[#00F0FF]/30 space-y-1.5">
                  <div className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase flex items-center gap-1.5">
                    <Stethoscope className="w-4 h-4" />
                    <span>Veterinary Science Ground Truth:</span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    {activeModalStatement.vetRole}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#080C14] border border-[#818CF8]/30 space-y-1.5">
                  <div className="text-[11px] font-mono font-bold text-[#818CF8] uppercase flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    <span>Engineering / Tech Implementation:</span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    {activeModalStatement.techRole}
                  </p>
                </div>
              </div>

              {/* Suggested Deliverables */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#00F0FF]" />
                  <span>Suggested Prototypes & Deliverables</span>
                </h4>
                <div className="p-4 rounded-2xl bg-[#080C14] border border-white/10 space-y-2">
                  {activeModalStatement.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-[#CBD5E1]">
                      <span className="text-[#00F0FF] font-black text-sm">›</span>
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Focus Chips */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#818CF8]">
                  Suggested Technical Focus
                </h4>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeModalStatement.techFocus.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl bg-[#080C14] border border-white/15 text-xs font-mono font-bold text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 bg-[#080C14]">
              <button
                onClick={(e) => handleCopy(activeModalStatement, e)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F172A] border border-white/15 hover:border-[#00F0FF] text-xs font-mono text-white transition-all cursor-pointer"
              >
                {copiedId === activeModalStatement.code ? (
                  <>
                    <Check className="w-4 h-4 text-[#00F0FF]" />
                    <span className="text-[#00F0FF] font-bold">Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#94A3B8]" />
                    <span>Copy Full Brief</span>
                  </>
                )}
              </button>

              <Link
                to={`/register?track=${activeModalStatement.code}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider cursor-pointer shadow-lg"
              >
                <span>Select Track & Register</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
