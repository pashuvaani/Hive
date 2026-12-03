import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Search, 
  ArrowRight, 
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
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
  Trophy
} from 'lucide-react';
import { 
  CATEGORIES, 
  PROBLEM_STATEMENTS, 
  ADDITIONAL_OPEN_THEMES, 
  SAFETY_AND_ETHICS,
  CHALLENGE_THEMES
} from '../data/problemStatementsData';
import ChallengeIllustration from '../components/ChallengeIllustration';

const RUBRIC_CRITERIA = [
  {
    key: 'tech',
    number: '01',
    weight: 25,
    title: 'Technical Execution & Code Quality',
    desc: 'Does the prototype actually work? Quality of code, embedded firmware, sensor integration, neural inference, and system resilience.',
    wins: 'Working hardware or live software demo',
    flag: 'Pure Figma mockups with zero logic',
    footer: 'Engineering Architecture',
    accent: '#00F0FF',
    border: 'border-[#00F0FF]/35 hover:border-[#00F0FF]',
    glow: 'hover:shadow-[0_0_30px_rgba(0,240,255,0.18)]',
  },
  {
    key: 'relevance',
    number: '02',
    weight: 20,
    title: 'Veterinary Clinical Validity',
    desc: 'Does this solve a genuine animal health problem? Is the biological pathology sound, or is it fake science? Clarity of clinical need.',
    wins: 'Validated veterinary methodology',
    flag: 'Slapping AI onto unverified biology',
    footer: 'Biological Ground Truth',
    accent: '#818CF8',
    border: 'border-[#818CF8]/35 hover:border-[#818CF8]',
    glow: 'hover:shadow-[0_0_30px_rgba(129,140,248,0.18)]',
  },
  {
    key: 'innovation',
    number: '03',
    weight: 20,
    title: 'Innovation & Originality',
    desc: 'Creativity and clear differentiation from existing commercial products. Did your team find a clever interdisciplinary angle?',
    wins: 'Novel tech × veterinary convergence',
    flag: 'Cloned off-the-shelf pet gadgets',
    footer: 'Creative Breakthrough',
    accent: '#C084FC',
    border: 'border-[#C084FC]/35 hover:border-[#C084FC]',
    glow: 'hover:shadow-[0_0_30px_rgba(192,132,252,0.18)]',
  },
  {
    key: 'feasibility',
    number: '04',
    weight: 15,
    title: 'Field Usability & Low Cost',
    desc: 'Can a rural dairy farmer afford this? Can clinic staff operate it effortlessly in offline or low-connectivity farm environments?',
    wins: 'Low BOM cost & offline resilience',
    flag: 'Needs constant 5G or $10k hardware',
    footer: 'Rural Scalability',
    accent: '#FBBF24',
    border: 'border-[#FBBF24]/35 hover:border-[#FBBF24]',
    glow: 'hover:shadow-[0_0_30px_rgba(251,191,36,0.18)]',
  },
  {
    key: 'welfare',
    number: '05',
    weight: 10,
    title: 'Animal Welfare & Zero Harm',
    desc: 'Zero invasive pain. Strict non-invasive protocols, animal comfort, electrical/physical safety, and veterinary supervision compliance.',
    wins: 'Non-invasive & calm animal handling',
    flag: 'Stressful handling or sharp edges',
    footer: 'Ethical Compliance',
    accent: '#34D399',
    border: 'border-[#34D399]/35 hover:border-[#34D399]',
    glow: 'hover:shadow-[0_0_30px_rgba(52,211,153,0.18)]',
  },
  {
    key: 'pitch',
    number: '06',
    weight: 10,
    title: 'Presentation & Evidence Defense',
    desc: 'Clear communication, empirical test data, honest disclosure of limitations, and confident responses during live jury Q&A.',
    wins: 'Empirical data & honest defense',
    flag: 'Inflated metrics or no error analysis',
    footer: 'Live Jury Defense',
    accent: '#F472B6',
    border: 'border-[#F472B6]/35 hover:border-[#F472B6]',
    glow: 'hover:shadow-[0_0_30px_rgba(244,114,182,0.18)]',
  },
];

export default function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  
  // Selected problem statement + exact click coordinates for circular color-flood page transition
  const [activeModalStatement, setActiveModalStatement] = useState(null);
  const [tapOrigin, setTapOrigin] = useState({ x: 0, y: 0 });

  // Single-line continuous marquee rail ref + pause & drag-to-swap state
  const railRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });
  const manualScrollLockRef = useRef(0);
  const [isRailHovered, setIsRailHovered] = useState(false);
  const [isAutoFlow, setIsAutoFlow] = useState(true);

  // Compact lower Mission Briefing Dock tabs ('rubric' | 'moonshots' | 'safety')
  const [activeInfoTab, setActiveInfoTab] = useState('rubric');
  const [selectedCriterionIdx, setSelectedCriterionIdx] = useState(0);

  // Open challenge page with circular color-flood origin at exact tap/click coordinates
  const openChallengePage = (statement, e) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    if (e && typeof e.clientX === 'number' && (e.clientX !== 0 || e.clientY !== 0)) {
      setTapOrigin({ x: e.clientX, y: e.clientY });
    } else if (e?.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      setTapOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    } else {
      setTapOrigin({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }
    setActiveModalStatement(statement);
  };

  // Keyboard navigation (ESC to close, Left/Right arrows to browse challenges) + body scroll lock
  useEffect(() => {
    if (!activeModalStatement) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalStatement(null);
      } else if (e.key === 'ArrowRight') {
        const idx = PROBLEM_STATEMENTS.findIndex((p) => p.id === activeModalStatement.id);
        if (idx !== -1) {
          setActiveModalStatement(PROBLEM_STATEMENTS[(idx + 1) % PROBLEM_STATEMENTS.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = PROBLEM_STATEMENTS.findIndex((p) => p.id === activeModalStatement.id);
        if (idx !== -1) {
          setActiveModalStatement(
            PROBLEM_STATEMENTS[(idx - 1 + PROBLEM_STATEMENTS.length) % PROBLEM_STATEMENTS.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModalStatement]);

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

  // Duplicate filtered items cleanly so the horizontal stream loops seamlessly
  const marqueeStatements = useMemo(() => {
    if (filteredStatements.length === 0) return [];
    const repeatBase = Math.max(1, Math.ceil(6 / filteredStatements.length));
    const baseChunk = Array.from({ length: repeatBase }, () => filteredStatements).flat();
    return [...baseChunk, ...baseChunk];
  }, [filteredStatements]);

  // Reset rail scroll position when filters change
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    el.scrollLeft = 0;
  }, [selectedCategory, searchQuery]);

  // Continuous 60fps horizontal marquee loop with seamless infinite wrap
  useEffect(() => {
    if (marqueeStatements.length === 0) return;
    let rafId;
    let lastTime = performance.now();
    let fractionBuffer = 0;
    const speedPxPerSec = 52;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const el = railRef.current;
      if (
        el &&
        isAutoFlow &&
        !isRailHovered &&
        !dragStateRef.current.isDown &&
        !activeModalStatement &&
        now > manualScrollLockRef.current
      ) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          fractionBuffer += speedPxPerSec * dt;
          const step = Math.floor(fractionBuffer);
          if (step >= 1) {
            fractionBuffer -= step;
            el.scrollLeft += step;
            if (el.scrollLeft >= halfWidth) {
              el.scrollLeft -= halfWidth;
            }
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [marqueeStatements.length, isAutoFlow, isRailHovered, activeModalStatement]);

  const swapRail = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    if (halfWidth > 0 && direction < 0 && el.scrollLeft < 320) {
      el.scrollLeft += halfWidth;
    }
    manualScrollLockRef.current = performance.now() + 650;
    const step = 305;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleRailMouseDown = (e) => {
    const el = railRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleRailMouseMove = (e) => {
    const state = dragStateRef.current;
    const el = railRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - state.startX;
    if (Math.abs(walk) > 6) {
      state.moved = true;
    }
    const halfWidth = el.scrollWidth / 2;
    let nextScroll = state.scrollLeft - walk * 1.25;
    if (halfWidth > 0) {
      if (nextScroll < 0) {
        nextScroll += halfWidth;
        state.scrollLeft += halfWidth;
      } else if (nextScroll >= halfWidth) {
        nextScroll -= halfWidth;
        state.scrollLeft -= halfWidth;
      }
    }
    el.scrollLeft = nextScroll;
  };

  const handleRailMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

  // Copy brief handler
  const handleCopy = (statement, e) => {
    if (e) e.stopPropagation();
    const textToCopy = `[HIVE 2K27 - ${statement.code}: ${statement.title}]\nCategory: ${statement.categoryName}\nTarget Species: ${statement.species}\n\nPROBLEM STATEMENT:\n${statement.problem}\n\nEXPECTED SOLUTION:\n${statement.solution}\n\nSUGGESTED TECHNICAL FOCUS:\n${statement.techFocus.join(', ')}\n\nSUGGESTED DELIVERABLES:\n${statement.deliverables.map(d => '- ' + d).join('\n')}`;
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

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-28 text-[#CBD5E1] relative overflow-x-clip">
      
      {/* Background ambient lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00F0FF]/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#818CF8]/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* ========================================================
          1. COMPACT EDITORIAL HERO BANNER
          ======================================================== */}
      <section className="pt-8 sm:pt-10 pb-4 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl glass-card p-6 sm:p-9 border border-[#00F0FF]/35 text-center relative overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.16)] bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#080C14]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#080C14] border border-[#00F0FF]/45 text-[11px] font-mono font-bold text-[#00F0FF] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#00F0FF] animate-pulse" />
            <span>PASHUVAANI × GADVASU • HIVE 2K27</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight leading-[1.08] mb-3">
            16 Official Problem Statements.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
              Pick Your Mission.
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-xl mx-auto leading-relaxed mb-4">
            Explore the continuous stream below, hover to pause, and click any card to open its full mission dossier.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-mono">
            <span className="px-3 py-1 rounded-full bg-[#080C14] border border-white/10 text-white font-semibold">
              <strong className="text-[#00F0FF]">4</strong> Tracks
            </span>
            <span className="px-3 py-1 rounded-full bg-[#080C14] border border-white/10 text-white font-semibold">
              <strong className="text-[#00F0FF]">16</strong> Challenges
            </span>
            <span className="px-3 py-1 rounded-full bg-[#080C14] border border-white/10 text-white font-semibold">
              <strong className="text-[#00F0FF]">4–5</strong> Squad (1 B.Tech)
            </span>
            <span className="px-3 py-1 rounded-full bg-[#080C14] border border-white/10 text-white font-semibold">
              <strong className="text-[#00F0FF]">GADVASU</strong> Ludhiana
            </span>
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
          3. SINGLE-LINE SWAPPABLE CHALLENGE CARD RAIL
          ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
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
          <div className="relative">
            {/* Top Continuous Stream Controls Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div className="text-xs font-mono text-[#94A3B8] flex items-center gap-2.5">
                <span className={`inline-block w-2 h-2 rounded-full ${isAutoFlow && !isRailHovered ? 'bg-[#00F0FF] animate-pulse' : 'bg-amber-400'}`} />
                <span>
                  {isRailHovered
                    ? 'Paused on hover · Click any card to open'
                    : isAutoFlow
                    ? 'Continuous stream · Hover to pause or tap any card'
                    : 'Stream paused · Drag or swap horizontally'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAutoFlow((prev) => !prev)}
                  className={`px-3.5 py-2 rounded-full border text-[11px] font-mono font-bold transition-all cursor-pointer ${
                    isAutoFlow
                      ? 'bg-[#00F0FF]/15 border-[#00F0FF]/50 text-[#00F0FF]'
                      : 'bg-[#0F172A] border-white/20 text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {isAutoFlow ? '❚❚ Auto-Move On' : '▶ Resume Stream'}
                </button>
                <button
                  onClick={() => swapRail(-1)}
                  className="w-10 h-10 rounded-full border bg-[#0F172A] border-white/25 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  aria-label="Swap challenge cards left"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => swapRail(1)}
                  className="w-10 h-10 rounded-full border bg-[#0F172A] border-white/25 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] flex items-center justify-center transition-all cursor-pointer shadow-lg"
                  aria-label="Swap challenge cards right"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Single-Line Continuous Moving Card Rail */}
            <div
              className="relative"
              onMouseEnter={() => setIsRailHovered(true)}
              onMouseLeave={() => {
                setIsRailHovered(false);
                handleRailMouseUpOrLeave();
              }}
              onTouchStart={() => setIsRailHovered(true)}
              onTouchEnd={() => setIsRailHovered(false)}
            >
              {/* Soft side vignette fades */}
              <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 z-20 marquee-edge-left" />
              <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 z-20 marquee-edge-right" />

              <div
                ref={railRef}
                onMouseDown={handleRailMouseDown}
                onMouseMove={handleRailMouseMove}
                onMouseUp={handleRailMouseUpOrLeave}
                className="flex flex-nowrap gap-5 overflow-x-auto py-8 px-2 cursor-grab active:cursor-grabbing select-none"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {marqueeStatements.map((item, idx) => {
                  const theme = CHALLENGE_THEMES[item.code] || {
                    printNumber: String(idx + 1).padStart(2, '0'),
                    emoji: '🧬',
                    bgHex: '#0284C7',
                    gradient: 'linear-gradient(145deg, #0EA5E9 0%, #0284C7 55%, #075985 100%)',
                    orbColor: 'rgba(186, 230, 253, 0.35)',
                    accentHex: '#BAE6FD',
                  };

                  return (
                    <motion.div
                      key={`${item.id}-loop-${idx}`}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => openChallengePage(item, e)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openChallengePage(item, e);
                        }
                      }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      style={{ background: theme.gradient }}
                      className="preserve-white relative w-[260px] sm:w-[275px] lg:w-[285px] shrink-0 h-[375px] rounded-[28px] p-6 border border-white/25 flex flex-col justify-between overflow-hidden cursor-pointer shadow-[0_20px_45px_-15px_rgba(0,0,0,0.65)] group select-none"
                    >
                    {/* Soft ambient highlight & print sheen */}
                    <div
                      className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl pointer-events-none transition-transform duration-500 group-hover:scale-125"
                      style={{ background: theme.orbColor }}
                    />
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none" />

                    {/* Top Row: Giant Print Number + Code Pill */}
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <span className="text-4xl font-black font-display tracking-tighter text-white/30 leading-none group-hover:text-white/55 transition-colors">
                        {theme.printNumber}
                      </span>

                      <span className="text-[10px] font-mono font-black px-2.5 py-1 rounded-full bg-black/25 text-white border border-white/25 backdrop-blur-sm">
                        {item.code}
                      </span>
                    </div>

                    {/* Center Crisp Architectural Vector Emblem */}
                    <div className="relative z-10 my-3 flex flex-col items-center justify-center">
                      <ChallengeIllustration
                        code={item.code}
                        categoryIcon={getCategoryIcon(item.category)}
                        size="card"
                      />
                    </div>

                    {/* Bottom Editorial Title & Metadata */}
                    <div className="relative z-10 space-y-2.5">
                      <div>
                        <div
                          className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1"
                          style={{ color: theme.accentHex }}
                        >
                          {item.categoryName} · {item.speciesShort}
                        </div>
                        <h3 className="text-lg font-black text-white font-display leading-snug line-clamp-2">
                          {item.title}
                        </h3>
                      </div>

                      <div className="pt-2.5 border-t border-white/20 flex items-center justify-between text-[11px] font-mono font-bold text-white/90">
                        <span className="truncate pr-2">{item.trackShort}</span>
                        <span className="inline-flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-full bg-white text-[#080C14] font-black text-[10px] group-hover:translate-x-0.5 transition-transform">
                          <span>Open</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </section>

      {/* ========================================================
          4. MISSION INTEL & EVALUATION STAGE
          ======================================================== */}
      <section id="evaluation" className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Clean Editorial Section Header + Pill Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-bold text-[#00F0FF] uppercase tracking-wider">
              MISSION INTEL &amp; RULES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display mt-0.5">
              Everything Else You Need to Know
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#0F172A] border border-white/15 w-fit">
            <button
              onClick={() => setActiveInfoTab('rubric')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeInfoTab === 'rubric'
                  ? 'bg-[#00F0FF] text-[#080C14] shadow-md'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Judging Rubric</span>
            </button>
            <button
              onClick={() => setActiveInfoTab('moonshots')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeInfoTab === 'moonshots'
                  ? 'bg-[#10B981] text-[#080C14] shadow-md'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>6 Moonshots</span>
            </button>
            <button
              onClick={() => setActiveInfoTab('safety')}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeInfoTab === 'safety'
                  ? 'bg-amber-400 text-[#080C14] shadow-md'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Safety &amp; Ethics</span>
            </button>
          </div>
        </div>

        {/* TAB 1: CLEAN SPLIT RUBRIC + GRADIENT SPOTLIGHT */}
        {activeInfoTab === 'rubric' && (
          <div className="space-y-5">
            {/* Sleek 100-Pt Interactive Segmented Bar */}
            <div className="glass-card rounded-2xl p-4 sm:px-6 border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-white uppercase tracking-wider">
                  100-Point Jury Weighting
                </span>
                <span className="text-[#00F0FF] font-bold">
                  Select a criterion below to inspect
                </span>
              </div>
              <div className="h-3 w-full rounded-full overflow-hidden flex gap-1 bg-[#080C14] p-0.5">
                {RUBRIC_CRITERIA.map((c, idx) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setSelectedCriterionIdx(idx)}
                    style={{ width: `${c.weight}%`, backgroundColor: c.accent }}
                    title={`${c.title}: ${c.weight}%`}
                    className={`h-full first:rounded-l-full last:rounded-r-full transition-all cursor-pointer ${
                      selectedCriterionIdx === idx ? 'opacity-100 scale-y-110' : 'opacity-40 hover:opacity-80'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left: Clean 2x3 Rubric Selector Grid (7 cols) */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {RUBRIC_CRITERIA.map((c, idx) => {
                  const isActive = selectedCriterionIdx === idx;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setSelectedCriterionIdx(idx)}
                      className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        isActive
                          ? 'bg-[#0F172A] border-[#00F0FF] shadow-[0_0_24px_rgba(0,240,255,0.18)] -translate-y-0.5'
                          : 'glass-card border-white/10 hover:border-[#00F0FF]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold text-[#94A3B8]">
                          CRITERION {c.number}
                        </span>
                        <span
                          className="text-base font-black font-tech px-2.5 py-0.5 rounded-lg bg-[#080C14] border border-white/10"
                          style={{ color: c.accent }}
                        >
                          {c.weight}%
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-black text-white font-display leading-snug">
                          {c.title}
                        </h3>
                        <p className="text-[11px] font-mono text-[#94A3B8] mt-1">
                          {c.footer}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Vibrant Gradient Spotlight Dossier (5 cols) */}
              {(() => {
                const active = RUBRIC_CRITERIA[selectedCriterionIdx];
                return (
                  <div
                    style={{
                      background: 'linear-gradient(145deg, #0284C7 0%, #4F46E5 58%, #1E1B4B 100%)',
                    }}
                    className="preserve-white lg:col-span-5 rounded-3xl p-6 sm:p-8 border border-white/25 text-white shadow-2xl flex flex-col justify-between gap-5 relative overflow-hidden"
                  >
                    <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                    <div className="space-y-4 relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {active.number} · {active.footer}
                        </span>
                        <span className="text-3xl font-black font-tech text-white">
                          {active.weight}
                          <span className="text-xs font-mono text-cyan-200"> PTS</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black font-display leading-tight">
                        {active.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                        {active.desc}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-white/20 relative z-10 text-xs font-mono">
                      <div className="p-3 rounded-2xl bg-black/25 border border-white/15 text-emerald-200">
                        <strong>✓ What Wins:</strong> {active.wins}
                      </div>
                      <div className="p-3 rounded-2xl bg-black/25 border border-white/15 text-rose-200">
                        <strong>✕ Common Trap:</strong> {active.flag}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* TAB 2: 6 MOONSHOT THEMES */}
        {activeInfoTab === 'moonshots' && (
          <div id="moonshots" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ADDITIONAL_OPEN_THEMES.map((theme, i) => (
                <div
                  key={i}
                  className="glass-card glass-card-hover p-5 rounded-2xl border border-[#10B981]/30 flex flex-col justify-between space-y-2"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block text-[10px] font-mono font-black text-[#10B981]">
                      MOONSHOT 0{i + 1}
                    </span>
                    <h3 className="text-sm font-black text-white font-display leading-snug">
                      {theme.title}
                    </h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      {theme.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="glass-card p-5 rounded-2xl border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <span className="text-[#CBD5E1]">
                <strong className="text-white">Proposing an Open Challenge?</strong> Bring a 1-page problem, species &amp; feasibility summary for organizer sign-off.
              </span>
              <Link
                to="/register?track=OPEN-PROPOSAL"
                className="px-5 py-2.5 rounded-full bg-[#10B981] text-[#080C14] font-bold text-xs uppercase font-display shrink-0 text-center"
              >
                Submit Open Proposal
              </Link>
            </div>
          </div>
        )}

        {/* TAB 3: SAFETY & ETHICS */}
        {activeInfoTab === 'safety' && (
          <div id="safety" className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SAFETY_AND_ETHICS.map((rule, idx) => (
              <div
                key={idx}
                className="glass-card p-4 rounded-2xl border border-white/10 flex items-start gap-3.5 text-xs text-[#E2E8F0] leading-relaxed"
              >
                <span className="w-7 h-7 rounded-xl bg-amber-500/15 text-amber-400 font-mono font-bold flex items-center justify-center shrink-0 border border-amber-500/35">
                  {idx + 1}
                </span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ========================================================
          5. VIBRANT BOTTOM REGISTRATION CTA
          ======================================================== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div
          style={{ background: 'linear-gradient(135deg, #0284C7 0%, #4F46E5 60%, #1E1B4B 100%)' }}
          className="preserve-white p-7 sm:p-9 rounded-3xl border border-white/25 text-white flex flex-col sm:flex-row items-center justify-between gap-5 shadow-2xl relative overflow-hidden"
        >
          <div className="text-center sm:text-left relative z-10">
            <div className="text-[11px] font-mono font-bold text-cyan-200 uppercase">
              READY TO BUILD SOMETHING THAT MATTERS?
            </div>
            <h3 className="text-xl sm:text-2xl font-black font-display mt-0.5">
              Lock in your challenge track now.
            </h3>
          </div>

          <Link
            to="/register"
            className="relative z-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-extrabold bg-white text-[#080C14] hover:scale-105 transition-transform text-xs sm:text-sm font-display uppercase tracking-wider shrink-0 cursor-pointer shadow-xl"
          >
            <Sparkles className="w-4 h-4 text-[#0284C7]" />
            <span>Register Your Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================
          8. FULL-SCREEN COLOR-FLOOD CHALLENGE PAGE TRANSITION
             (Tubik "Card to Page" circular flood from exact tap point)
          ======================================================== */}
      <AnimatePresence>
        {activeModalStatement && (() => {
          const activeTheme = CHALLENGE_THEMES[activeModalStatement.code] || {
            printNumber: '01',
            emoji: '🧬',
            bgHex: '#0284C7',
            gradient: 'linear-gradient(145deg, #0EA5E9 0%, #0284C7 55%, #075985 100%)',
            orbColor: 'rgba(186, 230, 253, 0.35)',
            accentHex: '#BAE6FD',
          };
          const currentIdx = PROBLEM_STATEMENTS.findIndex((p) => p.id === activeModalStatement.id);
          const prevStatement =
            PROBLEM_STATEMENTS[(currentIdx - 1 + PROBLEM_STATEMENTS.length) % PROBLEM_STATEMENTS.length];
          const nextStatement =
            PROBLEM_STATEMENTS[(currentIdx + 1) % PROBLEM_STATEMENTS.length];

          return (
            <motion.div
              key="challenge-flood-page"
              initial={{
                clipPath: `circle(0px at ${tapOrigin.x}px ${tapOrigin.y}px)`,
              }}
              animate={{
                clipPath: `circle(165vmax at ${tapOrigin.x}px ${tapOrigin.y}px)`,
              }}
              exit={{
                clipPath: `circle(0px at ${tapOrigin.x}px ${tapOrigin.y}px)`,
              }}
              transition={{
                duration: 0.56,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ background: activeTheme.gradient }}
              className="preserve-white fixed inset-0 z-50 overflow-y-auto text-white"
            >
              {/* Soft background ambient glow */}
              <div
                className="fixed -top-32 -right-32 w-[520px] h-[520px] rounded-full blur-[130px] pointer-events-none"
                style={{ background: activeTheme.orbColor }}
              />

              {/* Settling Page Content (staggered slightly after the color flood arrives) */}
              <motion.div
                key={activeModalStatement.id}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 min-h-screen flex flex-col justify-between"
              >
                {/* Top Navigation Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-white/20">
                  <button
                    onClick={() => setActiveModalStatement(null)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/25 hover:bg-black/40 border border-white/25 text-xs font-mono font-bold text-white transition-all cursor-pointer backdrop-blur-md"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>All 16 Challenges</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveModalStatement(prevStatement)}
                      className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/40 border border-white/25 flex items-center justify-center text-white transition-all cursor-pointer"
                      title={`Previous: ${prevStatement.code}`}
                      aria-label="Previous challenge"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-full bg-black/25 border border-white/20">
                      {activeTheme.printNumber} / 16
                    </span>
                    <button
                      onClick={() => setActiveModalStatement(nextStatement)}
                      className="w-9 h-9 rounded-full bg-black/25 hover:bg-black/40 border border-white/25 flex items-center justify-center text-white transition-all cursor-pointer"
                      title={`Next: ${nextStatement.code}`}
                      aria-label="Next challenge"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveModalStatement(null)}
                      className="w-9 h-9 rounded-full bg-white text-[#080C14] hover:scale-105 flex items-center justify-center transition-transform cursor-pointer ml-1 shadow-lg"
                      aria-label="Close challenge page"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Main Editorial 2-Column Layout (Number + Illustration left, Details + 4-Step Deliverables right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-8 flex-1 items-start">
                  {/* Left Poster Column */}
                  <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
                    <div className="flex items-center justify-between gap-3 sm:gap-5 py-2">
                      {/* Sculptural Non-Overlapping Print Number */}
                      <div className="select-none pointer-events-none min-w-0">
                        <span className="block text-[68px] sm:text-[116px] font-black font-display leading-none tracking-tighter text-white/30">
                          {activeTheme.printNumber}
                        </span>
                        <span className="mt-1 inline-block text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-white/70">
                          MISSION STATEMENT
                        </span>
                      </div>

                      {/* Hero Illustration Emblem */}
                      <motion.div
                        initial={{ scale: 0.78, rotate: -6 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.24, type: 'spring', stiffness: 240, damping: 18 }}
                        className="relative z-10 shrink-0"
                      >
                        <ChallengeIllustration code={activeModalStatement.code} size="hero" />
                      </motion.div>
                    </div>

                    {/* Quick Fact Pills */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-2xl bg-[#080C14]/55 border border-white/20 backdrop-blur-md">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                          Target Species
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {activeModalStatement.speciesShort}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#080C14]/55 border border-white/20 backdrop-blur-md">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                          Mission Track
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {activeModalStatement.trackShort}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#080C14]/55 border border-white/20 backdrop-blur-md">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                          Vet Focus
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {activeModalStatement.vetShort}
                        </div>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#080C14]/55 border border-white/20 backdrop-blur-md">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-white/70">
                          Tech Stack
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white mt-0.5">
                          {activeModalStatement.techShort}
                        </div>
                      </div>
                    </div>

                    {/* Primary Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <Link
                        to={`/register?track=${activeModalStatement.code}`}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-black bg-white text-[#080C14] hover:scale-[1.02] active:scale-[0.98] transition-transform text-xs font-display uppercase tracking-wider shadow-2xl"
                      >
                        <span>Select Track & Register</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={(e) => handleCopy(activeModalStatement, e)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#080C14]/60 hover:bg-[#080C14]/80 border border-white/25 text-xs font-mono font-bold text-white transition-all cursor-pointer"
                      >
                        {copiedId === activeModalStatement.code ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-300" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right Details Column */}
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-xs font-mono font-black px-3 py-1 rounded-full bg-white text-[#080C14]">
                          {activeModalStatement.code}
                        </span>
                        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-black/30 border border-white/25">
                          {activeModalStatement.categoryName}
                        </span>
                        <span className="text-xs font-mono text-white/85">
                          • {activeModalStatement.teamSize}
                        </span>
                      </div>

                      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display leading-[1.08]">
                        {activeModalStatement.title}
                      </h2>
                    </div>

                    {/* Problem & Solution */}
                    <div className="p-5 rounded-3xl bg-[#080C14]/65 border border-white/20 backdrop-blur-md space-y-2">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        <span>The Real-World Clinical Problem</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {activeModalStatement.problem}
                      </p>
                    </div>

                    <div className="p-5 rounded-3xl bg-[#080C14]/65 border border-white/20 backdrop-blur-md space-y-2">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-300" />
                        <span>Expected Solution & Outcomes</span>
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                        {activeModalStatement.solution}
                      </p>
                    </div>

                    {/* Vet vs Tech Synergy */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-[#080C14]/60 border border-white/20 backdrop-blur-md space-y-1.5">
                        <div className="text-[11px] font-mono font-bold text-cyan-300 uppercase flex items-center gap-1.5">
                          <Stethoscope className="w-4 h-4" />
                          <span>Vet Ground Truth</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeModalStatement.vetRole}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#080C14]/60 border border-white/20 backdrop-blur-md space-y-1.5">
                        <div className="text-[11px] font-mono font-bold text-indigo-300 uppercase flex items-center gap-1.5">
                          <Cpu className="w-4 h-4" />
                          <span>Tech Implementation</span>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {activeModalStatement.techRole}
                        </p>
                      </div>
                    </div>

                    {/* 4-Step Deliverables (mirroring the 4-step recipe layout in the video) */}
                    <div className="p-5 rounded-3xl bg-[#080C14]/65 border border-white/20 backdrop-blur-md space-y-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <FileText className="w-4 h-4 text-cyan-300" />
                        <span>4-Step Mission Deliverables</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeModalStatement.deliverables.map((del, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-2xl bg-black/30 border border-white/15 flex items-start gap-2.5 text-xs text-slate-100"
                          >
                            <span className="text-xs font-mono font-black px-2 py-0.5 rounded-lg bg-white/15 text-white shrink-0">
                              0{i + 1}
                            </span>
                            <span className="leading-relaxed">{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technical Focus Chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {activeModalStatement.techFocus.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-black/30 border border-white/25 text-xs font-mono font-bold text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

    </div>
  );
}
