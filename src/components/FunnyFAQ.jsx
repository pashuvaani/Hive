import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  ChevronLeft,
  ChevronRight,
  Sparkles, 
  Search, 
  Dices, 
  Flame, 
  Skull, 
  Briefcase, 
  HelpCircle, 
  MessageSquare, 
  ArrowRight,
  Move,
  Layers,
  Grid,
  RotateCcw,
  Pin,
  SlidersHorizontal,
  Compass,
  Bomb,
  Repeat
} from 'lucide-react';
import { FUNNY_FAQS, CATEGORY_THEMES } from '../data/funnyFaqData';

export default function FunnyFAQ() {
  // View modes: 'deck' (3D Movable Stack) | 'carousel' (Horizontal Strip) | 'pinboard' (Draggable Canvas) | 'grid' (3D Matrix)
  const [viewMode, setViewMode] = useState('deck');
  
  // Content mode: 'raw' (Unfiltered honesty) | 'corporate' (Corporate buzzwords)
  const [contentMode, setContentMode] = useState('raw');
  
  // Active card index for Deck and Carousel modes
  const [deckIndex, setDeckIndex] = useState(0);
  
  // Category filter & Search
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Drag states for deck
  const [dragDirection, setDragDirection] = useState(null); // 'left' | 'right' | null

  // Pinboard focused/expanded card
  const [pinboardFocusedId, setPinboardFocusedId] = useState(null);

  // Scatter seed for pinboard
  const [scatterKey, setScatterKey] = useState(0);

  // Per-card truth override in Grid/Carousel: { [faqId]: 'raw' | 'corporate' }
  const [cardTruthOverride, setCardTruthOverride] = useState({});

  // Highlighted card for Random Truth Bomb
  const [highlightedCardId, setHighlightedCardId] = useState(null);

  // Reactions state (now with 4 reactions: funny, mood, fire, cap)
  const [reactionCounts, setReactionCounts] = useState(() => {
    const initial = {};
    FUNNY_FAQS.forEach((f) => {
      initial[f.id] = { 
        ...f.reactions,
        cap: Math.floor(Math.random() * 25) + 3
      };
    });
    return initial;
  });
  const [userVoted, setUserVoted] = useState({});

  const boardRef = useRef(null);
  const carouselRef = useRef(null);

  // Category navigation tabs
  const categories = [
    { id: 'all', label: 'All 15 Truth Bombs', icon: Sparkles },
    { id: 'vet_tech', label: '🩺 Vet vs Tech', icon: HelpCircle },
    { id: 'hackathon_life', label: '☕ 3 AM Hackathon Life', icon: Flame },
    { id: 'ai_tech', label: '🤖 AI & Tech Realities', icon: Compass },
    { id: 'survival', label: '🎓 Survival & Advice', icon: Skull },
    { id: 'teamwork', label: '💡 Teamwork & Chaos', icon: Briefcase },
  ];

  // Filtered FAQs
  const filteredFaqs = useMemo(() => {
    return FUNNY_FAQS.filter((faq) => {
      const matchesCat = selectedCategory === 'all' || faq.category === selectedCategory;
      const matchesSearch = 
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.funnyAnswer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.punchline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Active FAQ for Deck
  const activeDeckFaq = filteredFaqs[deckIndex % Math.max(1, filteredFaqs.length)] || filteredFaqs[0];

  // Confetti trigger helper
  const triggerConfetti = (originY = 0.6) => {
    try {
      confetti({
        particleCount: 40,
        spread: 80,
        origin: { y: originY },
        colors: ['#00F0FF', '#818CF8', '#C084FC', '#FBBF24', '#34D399']
      });
    } catch {
      // safe fallback
    }
  };

  // Handle reaction button
  const handleReaction = (faqId, type, e) => {
    if (e) e.stopPropagation();
    const voteKey = `${faqId}-${type}`;
    if (userVoted[voteKey]) return;

    setReactionCounts((prev) => ({
      ...prev,
      [faqId]: {
        ...prev[faqId],
        [type]: (prev[faqId]?.[type] || 0) + 1
      }
    }));

    setUserVoted((prev) => ({
      ...prev,
      [voteKey]: true
    }));

    triggerConfetti(0.55);
  };

  // Deck next & prev
  const handleNextCard = () => {
    setDeckIndex((prev) => (prev + 1) % filteredFaqs.length);
  };

  const handlePrevCard = () => {
    setDeckIndex((prev) => (prev - 1 + filteredFaqs.length) % filteredFaqs.length);
  };

  // Random Truth Bomb button
  const handleRandomTruthBomb = () => {
    const randomIndex = Math.floor(Math.random() * filteredFaqs.length);
    const chosen = filteredFaqs[randomIndex];
    setDeckIndex(randomIndex);
    setHighlightedCardId(chosen?.id || null);
    triggerConfetti(0.45);

    setTimeout(() => {
      setHighlightedCardId(null);
    }, 3000);
  };

  // Drag handlers for deck
  const handleDrag = (_, info) => {
    if (info.offset.x > 80) {
      setDragDirection('right');
    } else if (info.offset.x < -80) {
      setDragDirection('left');
    } else {
      setDragDirection(null);
    }
  };

  const handleDragEnd = (_, info) => {
    setDragDirection(null);
    if (info.offset.x > 120) {
      triggerConfetti(0.5);
      handleNextCard();
    } else if (info.offset.x < -120) {
      triggerConfetti(0.5);
      handlePrevCard();
    }
  };

  // Toggle card truth override
  const toggleCardTruth = (faqId, e) => {
    if (e) e.stopPropagation();
    setCardTruthOverride((prev) => {
      const current = prev[faqId] || contentMode;
      return {
        ...prev,
        [faqId]: current === 'raw' ? 'corporate' : 'raw'
      };
    });
  };

  return (
    <section id="faq" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background radial cyber glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#00F0FF]/8 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#818CF8]/8 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Top Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/50 text-xs font-mono font-bold text-[#00F0FF] uppercase shadow-[0_0_25px_rgba(0,240,255,0.25)]">
          <HelpCircle className="w-4 h-4 text-[#00F0FF]" />
          <span>GOT QUESTIONS? GET IN THE HIVE 🐝</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display tracking-tight leading-[1.05]">
          THE UNFILTERED <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
            HIVE FAQ.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
          No boring legal disclaimers. 15 brutal truths about surviving 48 hours of animal-health hacking, caffeine, broken code, and interdisciplinary glory.
        </p>

        {/* Feature 1: Raw Truth 💀 vs Corporate P.R. 👔 Switcher */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-[#0F172A]/90 border border-white/15 backdrop-blur-xl shadow-2xl">
            <button
              onClick={() => setContentMode('raw')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                contentMode === 'raw'
                  ? 'bg-gradient-to-r from-[#00F0FF] to-[#38BDF8] text-[#080C14] shadow-[0_0_25px_rgba(0,240,255,0.5)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Skull className="w-4 h-4" />
              <span>Raw Truth Mode 💀</span>
              <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded-full bg-[#080C14]/30 font-mono">
                100% Honest
              </span>
            </button>

            <button
              onClick={() => setContentMode('corporate')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold transition-all cursor-pointer ${
                contentMode === 'corporate'
                  ? 'bg-gradient-to-r from-[#818CF8] to-[#A855F7] text-white shadow-[0_0_25px_rgba(129,140,248,0.5)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Corporate P.R. Mode 👔</span>
              <span className="hidden md:inline-block text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 font-mono">
                Synergy Max
              </span>
            </button>
          </div>

          {/* Random Truth Bomb Button */}
          <button
            onClick={handleRandomTruthBomb}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#0F172A] border-2 border-amber-400/60 text-xs sm:text-sm font-mono font-extrabold text-amber-300 hover:bg-amber-400 hover:text-[#080C14] transition-all cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] group"
          >
            <Bomb className="w-4 h-4 text-amber-400 group-hover:text-[#080C14] animate-bounce" />
            <span>💣 Truth Bomb</span>
          </button>
        </div>

        {/* Feature 2: CRAZY VIEW MODE SWITCHER (4 Dynamic Arrangements!) */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-mono font-bold text-[#CBD5E1] mr-1 hidden sm:inline">
            Card Arrangement:
          </span>
          
          <button
            onClick={() => setViewMode('deck')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border-2 ${
              viewMode === 'deck'
                ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>🃏 3D Movable Deck</span>
          </button>

          <button
            onClick={() => setViewMode('carousel')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border-2 ${
              viewMode === 'carousel'
                ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>🎴 Kinetic Carousel</span>
          </button>

          <button
            onClick={() => {
              setViewMode('pinboard');
              setScatterKey((k) => k + 1);
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border-2 ${
              viewMode === 'pinboard'
                ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
            }`}
          >
            <Move className="w-4 h-4" />
            <span>📌 Movable Pinboard</span>
          </button>

          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border-2 ${
              viewMode === 'grid'
                ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
            }`}
          >
            <Grid className="w-4 h-4" />
            <span>⚡ 3D Holographic Matrix</span>
          </button>
        </div>

      </div>

      {/* Search & Category Filter Controls */}
      <div className="max-w-5xl mx-auto mb-8 space-y-4 relative z-10">
        
        {/* Search Input */}
        <div className="relative max-w-xl mx-auto">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDeckIndex(0);
            }}
            placeholder="Search truth bombs (e.g. caffeine, parents, topper, AI, laptop)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#0F172A]/90 border-2 border-[#818CF8]/30 text-xs sm:text-sm text-white placeholder-[#94A3B8] focus:outline-none focus:border-[#00F0FF] focus:ring-2 focus:ring-[#00F0FF]/30 transition-all shadow-lg"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-[#00F0FF] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setDeckIndex(0);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                    : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

      </div>

      {/* ========================================================
          VIEW MODE 1: 🃏 3D MOVABLE DECK (Tinder/Stack Style)
          ======================================================== */}
      {viewMode === 'deck' && (
        <div className="max-w-2xl mx-auto relative z-10 py-6">
          
          {/* Deck Tip */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#080C14] border border-[#00F0FF]/40 text-xs font-mono text-[#00F0FF] shadow-md">
              <Move className="w-3.5 h-3.5 animate-pulse" />
              <span>Drag & Throw card left/right, or use the buttons below!</span>
            </span>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="p-12 text-center rounded-3xl glass-card border border-[#818CF8]/30 space-y-3">
              <div className="text-3xl">🦗</div>
              <h4 className="text-lg font-bold text-white font-display">No questions found matching "{searchQuery}"</h4>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                className="px-4 py-2 rounded-xl bg-[#00F0FF] text-[#080C14] text-xs font-mono font-bold mt-2 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="relative h-[530px] sm:h-[490px] w-full flex items-center justify-center">
              
              {/* Stacked background ghost card 2 */}
              <div 
                className="absolute inset-x-8 top-10 bottom-0 rounded-3xl bg-[#080C14]/90 border border-white/10 pointer-events-none transform scale-[0.88] translate-y-8 opacity-30 shadow-2xl"
              ></div>

              {/* Stacked background ghost card 1 */}
              <div 
                className="absolute inset-x-4 top-5 bottom-0 rounded-3xl bg-[#0F172A]/90 border border-[#818CF8]/30 pointer-events-none transform scale-[0.94] translate-y-4 opacity-70 shadow-2xl"
              ></div>

              {/* Top Active Draggable 3D Card */}
              <AnimatePresence mode="wait">
                {activeDeckFaq && (
                  <motion.div
                    key={`${activeDeckFaq.id}-${deckIndex}`}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.8}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    initial={{ scale: 0.9, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.2 } }}
                    whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
                    className={`absolute inset-0 rounded-3xl glass-card p-6 sm:p-8 border-2 transition-colors cursor-grab select-none flex flex-col justify-between overflow-hidden backdrop-blur-2xl ${
                      highlightedCardId === activeDeckFaq.id
                        ? 'ring-4 ring-amber-400 shadow-[0_0_50px_rgba(245,158,11,0.6)]'
                        : CATEGORY_THEMES[activeDeckFaq.category]?.border || 'border-[#00F0FF]/50'
                    } ${CATEGORY_THEMES[activeDeckFaq.category]?.glow || 'shadow-[0_0_35px_rgba(0,240,255,0.25)]'}`}
                    style={{
                      background: 'linear-gradient(145deg, #0F172A 0%, #080C14 60%, #0F172A 100%)'
                    }}
                  >
                    
                    {/* Dynamic Throw / Drag Stamps */}
                    {dragDirection === 'right' && (
                      <div className="absolute top-8 right-8 z-30 transform rotate-12 px-4 py-2 rounded-2xl border-4 border-[#00F0FF] bg-[#00F0FF]/25 text-[#00F0FF] font-black font-display text-lg tracking-wider animate-pulse shadow-[0_0_20px_#00F0FF]">
                        😂 100% ACCURATE
                      </div>
                    )}
                    {dragDirection === 'left' && (
                      <div className="absolute top-8 left-8 z-30 transform -rotate-12 px-4 py-2 rounded-2xl border-4 border-[#A855F7] bg-[#A855F7]/25 text-[#C084FC] font-black font-display text-lg tracking-wider animate-pulse shadow-[0_0_20px_#A855F7]">
                        💀 PAINFUL TRUTH
                      </div>
                    )}

                    {/* Top Row: Index, Category, Tag */}
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-extrabold px-3 py-1 rounded-full bg-[#080C14] border border-[#00F0FF]/50 text-[#00F0FF]">
                            #{String(activeDeckFaq.id).padStart(2, '0')} of 15
                          </span>
                          <span className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full ${
                            CATEGORY_THEMES[activeDeckFaq.category]?.bg || 'bg-white/10'
                          } ${CATEGORY_THEMES[activeDeckFaq.category]?.text || 'text-white'}`}>
                            {activeDeckFaq.categoryLabel}
                          </span>
                        </div>

                        <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#080C14] text-white/90 border border-white/15">
                          {activeDeckFaq.tag}
                        </span>
                      </div>

                      {/* Question Headline (Large, Bold, Crystal Clear White!) */}
                      <div className="py-4 space-y-3">
                        <h3 className="text-lg sm:text-2xl font-black text-white font-display leading-snug">
                          {activeDeckFaq.q}
                        </h3>

                        {/* Answer Box */}
                        <div className="p-4 rounded-2xl bg-[#080C14]/90 border border-white/15 relative shadow-inner">
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#00F0FF] mb-1.5 flex items-center justify-between">
                            <span className="flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />
                              <span>{contentMode === 'raw' ? '⚡ THE UNFILTERED REALITY:' : '👔 CORPORATE P.R. ANSWER:'}</span>
                            </span>
                            <button
                              onClick={() => setContentMode((m) => (m === 'raw' ? 'corporate' : 'raw'))}
                              className="text-[10px] text-[#94A3B8] hover:text-[#00F0FF] underline cursor-pointer"
                            >
                              Flip to {contentMode === 'raw' ? 'Corporate 👔' : 'Raw 💀'}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed font-medium">
                            {contentMode === 'raw' ? activeDeckFaq.funnyAnswer : activeDeckFaq.corporateAnswer}
                          </p>
                        </div>

                        {/* Punchline Callout in Raw Mode */}
                        {contentMode === 'raw' && activeDeckFaq.punchline && (
                          <div className="p-3.5 rounded-xl bg-[#0F172A] border-2 border-[#00F0FF]/40 flex items-start gap-2.5 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                            <span className="text-base select-none">🐝</span>
                            <div className="text-xs font-mono text-[#00F0FF] italic">
                              <strong className="text-white not-italic font-bold">Bottom Line:</strong> "{activeDeckFaq.punchline}"
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer: Interactive Reactions */}
                    <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-[11px] font-mono text-[#CBD5E1]">
                        Tap to react:
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => handleReaction(activeDeckFaq.id, 'funny', e)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                            userVoted[`${activeDeckFaq.id}-funny`]
                              ? 'bg-[#00F0FF]/25 text-[#00F0FF] border-[#00F0FF]'
                              : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/40'
                          }`}
                        >
                          <span>😂</span>
                          <span className="font-bold text-white">
                            {(reactionCounts[activeDeckFaq.id] || activeDeckFaq.reactions).funny}
                          </span>
                        </button>

                        <button
                          onClick={(e) => handleReaction(activeDeckFaq.id, 'mood', e)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                            userVoted[`${activeDeckFaq.id}-mood`]
                              ? 'bg-[#818CF8]/25 text-[#818CF8] border-[#818CF8]'
                              : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#818CF8]/40'
                          }`}
                        >
                          <span>💀</span>
                          <span className="font-bold text-white">
                            {(reactionCounts[activeDeckFaq.id] || activeDeckFaq.reactions).mood}
                          </span>
                        </button>

                        <button
                          onClick={(e) => handleReaction(activeDeckFaq.id, 'fire', e)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                            userVoted[`${activeDeckFaq.id}-fire`]
                              ? 'bg-amber-500/25 text-amber-400 border-amber-500'
                              : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-amber-500/40'
                          }`}
                        >
                          <span>🔥</span>
                          <span className="font-bold text-white">
                            {(reactionCounts[activeDeckFaq.id] || activeDeckFaq.reactions).fire}
                          </span>
                        </button>

                        <button
                          onClick={(e) => handleReaction(activeDeckFaq.id, 'cap', e)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all border cursor-pointer ${
                            userVoted[`${activeDeckFaq.id}-cap`]
                              ? 'bg-rose-500/25 text-rose-400 border-rose-500'
                              : 'bg-[#0F172A] text-[#CBD5E1] border-white/15 hover:text-white hover:border-rose-500/40'
                          }`}
                        >
                          <span>🧢</span>
                          <span className="font-bold text-white">
                            {(reactionCounts[activeDeckFaq.id] || {}).cap || 12}
                          </span>
                        </button>
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          )}

          {/* Deck Navigation Controls */}
          {filteredFaqs.length > 0 && (
            <div className="mt-6 flex flex-col items-center gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevCard}
                  className="p-3.5 rounded-2xl bg-[#0F172A] border-2 border-[#818CF8]/40 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] transition-all cursor-pointer shadow-lg group"
                  aria-label="Previous card"
                >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={handleRandomTruthBomb}
                  className="px-5 py-3 rounded-2xl bg-[#0F172A] border-2 border-[#00F0FF]/50 text-xs font-mono font-bold text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all cursor-pointer flex items-center gap-2 shadow-lg"
                >
                  <Dices className="w-4 h-4" />
                  <span>Shuffle Deck</span>
                </button>

                <button
                  onClick={handleNextCard}
                  className="p-3.5 rounded-2xl bg-[#0F172A] border-2 border-[#818CF8]/40 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] transition-all cursor-pointer shadow-lg group"
                  aria-label="Next card"
                >
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Progress Dots */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-sm">
                {filteredFaqs.map((faq, idx) => (
                  <button
                    key={faq.id}
                    onClick={() => setDeckIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      deckIndex === idx
                        ? 'w-7 bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]'
                        : 'w-2.5 bg-white/20 hover:bg-white/50'
                    }`}
                    title={`Question #${faq.id}`}
                  />
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* ========================================================
          VIEW MODE 2: 🎴 KINETIC CYBER CAROUSEL (Horizontal Swipe Strip)
          ======================================================== */}
      {viewMode === 'carousel' && (
        <div className="max-w-7xl mx-auto relative z-10 py-6">
          <div className="flex items-center justify-between mb-4 px-2">
            <span className="text-xs font-mono text-[#00F0FF] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              <span><strong>Kinetic Strip:</strong> Scroll or drag horizontally across all 15 cards!</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (carouselRef.current) {
                    carouselRef.current.scrollBy({ left: -360, behavior: 'smooth' });
                  }
                }}
                className="p-2.5 rounded-xl bg-[#0F172A] border border-white/20 hover:border-[#00F0FF] text-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (carouselRef.current) {
                    carouselRef.current.scrollBy({ left: 360, behavior: 'smooth' });
                  }
                }}
                className="p-2.5 rounded-xl bg-[#0F172A] border border-white/20 hover:border-[#00F0FF] text-white cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto pb-6 pt-2 custom-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: 'thin' }}
          >
            {filteredFaqs.map((faq) => {
              const theme = CATEGORY_THEMES[faq.category];
              const cardTruth = cardTruthOverride[faq.id] || contentMode;
              const counts = reactionCounts[faq.id] || faq.reactions;

              return (
                <div
                  key={faq.id}
                  className={`w-[340px] sm:w-[380px] shrink-0 rounded-3xl glass-card p-6 border-2 flex flex-col justify-between transition-all snap-start shadow-xl ${
                    theme?.border || 'border-[#00F0FF]/40'
                  } ${theme?.glow || 'shadow-[0_0_20px_rgba(0,240,255,0.2)]'}`}
                  style={{
                    background: 'linear-gradient(160deg, #0F172A 0%, #080C14 100%)'
                  }}
                >
                  <div>
                    {/* Top row */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-black text-[#00F0FF] bg-[#080C14] px-2.5 py-1 rounded-full border border-[#00F0FF]/40">
                          #{String(faq.id).padStart(2, '0')}
                        </span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${theme?.bg} ${theme?.text}`}>
                          {faq.categoryLabel}
                        </span>
                      </div>

                      {/* Card Truth Toggle */}
                      <button
                        onClick={(e) => toggleCardTruth(faq.id, e)}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-[#080C14] border border-white/15 text-white hover:border-[#00F0FF] transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Repeat className="w-3 h-3 text-[#00F0FF]" />
                        <span>{cardTruth === 'raw' ? '💀 Raw' : '👔 PR'}</span>
                      </button>
                    </div>

                    {/* Question */}
                    <h3 className="text-base sm:text-lg font-black text-white font-display leading-snug mb-3 min-h-[50px]">
                      {faq.q}
                    </h3>

                    {/* Answer Box */}
                    <div className="p-3.5 rounded-2xl bg-[#080C14] border border-white/15 mb-3 min-h-[90px]">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#00F0FF] mb-1">
                        {cardTruth === 'raw' ? '⚡ UNFILTERED REALITY:' : '👔 CORPORATE P.R.:'}
                      </div>
                      <p className="text-xs text-[#CBD5E1] leading-relaxed">
                        {cardTruth === 'raw' ? faq.funnyAnswer : faq.corporateAnswer}
                      </p>
                    </div>

                    {/* Punchline */}
                    {cardTruth === 'raw' && faq.punchline && (
                      <div className="p-3 rounded-xl bg-[#0F172A] border border-[#00F0FF]/30 text-[11px] font-mono text-[#00F0FF] italic mb-3">
                        <strong className="text-white not-italic font-bold">Bottom Line:</strong> "{faq.punchline}"
                      </div>
                    )}
                  </div>

                  {/* Reaction row */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-mono text-[#94A3B8]">React:</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleReaction(faq.id, 'funny', e)}
                        className="px-2 py-1 rounded-lg bg-[#080C14] text-[11px] font-mono text-[#CBD5E1] hover:text-white border border-white/10 cursor-pointer"
                      >
                        😂 {counts.funny}
                      </button>
                      <button
                        onClick={(e) => handleReaction(faq.id, 'mood', e)}
                        className="px-2 py-1 rounded-lg bg-[#080C14] text-[11px] font-mono text-[#CBD5E1] hover:text-white border border-white/10 cursor-pointer"
                      >
                        💀 {counts.mood}
                      </button>
                      <button
                        onClick={(e) => handleReaction(faq.id, 'fire', e)}
                        className="px-2 py-1 rounded-lg bg-[#080C14] text-[11px] font-mono text-[#CBD5E1] hover:text-white border border-white/10 cursor-pointer"
                      >
                        🔥 {counts.fire}
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================
          VIEW MODE 3: 📌 MOVABLE PINBOARD (Interactive Canvas)
          ======================================================== */}
      {viewMode === 'pinboard' && (
        <div className="max-w-7xl mx-auto relative z-10 py-4">
          
          {/* Pinboard Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-4 rounded-2xl bg-[#0F172A]/90 border border-white/15 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs font-mono text-[#00F0FF]">
              <Pin className="w-4 h-4" />
              <span><strong>Movable Pinboard Arena:</strong> Drag any card with your mouse or finger to organize your strategy!</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setScatterKey((k) => k + 1);
                  triggerConfetti(0.5);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080C14] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all cursor-pointer shadow-md"
              >
                <Dices className="w-3.5 h-3.5" />
                <span>🎲 Scatter Chaos</span>
              </button>

              <button
                onClick={() => setScatterKey(0)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#080C14] border border-white/15 text-xs font-mono text-[#CBD5E1] hover:text-white transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* The Canvas */}
          <div
            ref={boardRef}
            className="relative w-full h-[780px] sm:h-[860px] rounded-3xl bg-[#080C14]/95 border-2 border-[#818CF8]/40 overflow-hidden shadow-2xl p-4 sm:p-6"
            style={{
              backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.15) 1.5px, transparent 1.5px)',
              backgroundSize: '24px 24px'
            }}
          >
            {/* Watermark grid badge */}
            <div className="absolute top-4 right-4 pointer-events-none text-[11px] font-mono text-white/30 uppercase tracking-widest">
              HIVE // INTERACTIVE TRUTH CANVAS
            </div>

            {/* Draggable Cards on the Board */}
            {filteredFaqs.map((faq, index) => {
              const row = Math.floor(index / 3);
              const col = index % 3;
              const defaultX = (col * 31) + 2;
              const defaultY = (row * 18) + 3;
              
              const rotations = [-2.5, 1.8, -1.2, 2.4, -3, 1.5, -2, 2.2, -1.8, 3, -2.2, 1.2, -2.8, 2, -1.5];
              const rotation = rotations[index % rotations.length];

              const isFocused = pinboardFocusedId === faq.id;
              const theme = CATEGORY_THEMES[faq.category];

              return (
                <motion.div
                  key={`${faq.id}-${scatterKey}`}
                  drag
                  dragConstraints={boardRef}
                  dragElastic={0.15}
                  whileDrag={{ scale: 1.08, zIndex: 100, rotate: 0, cursor: 'grabbing' }}
                  whileHover={{ scale: 1.03, zIndex: 50 }}
                  initial={{
                    left: `${defaultX}%`,
                    top: `${defaultY}%`,
                    rotate: rotation,
                    opacity: 0,
                    scale: 0.85
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.3, delay: index * 0.03 }
                  }}
                  className={`absolute w-72 sm:w-84 rounded-2xl glass-card p-4 sm:p-5 border-2 cursor-grab select-none shadow-xl transition-colors ${
                    theme?.border || 'border-[#00F0FF]/40'
                  } ${isFocused ? 'z-50 ring-2 ring-[#00F0FF] shadow-[0_0_35px_rgba(0,240,255,0.5)]' : ''}`}
                  style={{
                    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(8, 12, 20, 0.96) 100%)'
                  }}
                  onClick={() => setPinboardFocusedId(isFocused ? null : faq.id)}
                >
                  {/* Pin Graphic */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#080C14] border-2 border-[#00F0FF] flex items-center justify-center text-[11px] shadow-[0_0_10px_#00F0FF]">
                    📌
                  </div>

                  {/* Top tags */}
                  <div className="flex items-center justify-between gap-1 pt-1 mb-2">
                    <span className="text-[10px] font-mono font-bold text-[#00F0FF]">
                      #{String(faq.id).padStart(2, '0')}
                    </span>
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${theme?.bg} ${theme?.text}`}>
                      {faq.tag}
                    </span>
                  </div>

                  {/* Question */}
                  <h4 className="text-xs sm:text-sm font-black text-white font-display leading-snug line-clamp-2 mb-2">
                    {faq.q}
                  </h4>

                  {/* Answer snippet */}
                  <p className="text-[11px] text-[#CBD5E1] leading-relaxed line-clamp-3 mb-3 border-l-2 border-[#00F0FF]/60 pl-2">
                    {contentMode === 'raw' ? faq.funnyAnswer : faq.corporateAnswer}
                  </p>

                  {/* Bottom line punchline */}
                  {contentMode === 'raw' && faq.punchline && (
                    <div className="p-2 rounded-lg bg-[#080C14] border border-[#00F0FF]/30 text-[10px] font-mono text-[#00F0FF] italic line-clamp-2 mb-2">
                      🐝 {faq.punchline}
                    </div>
                  )}

                  {/* Quick reaction footer */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] pt-2 border-t border-white/10">
                    <span className="text-[#00F0FF]">Movable card</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleReaction(faq.id, 'funny', e)}
                        className="hover:text-white px-1.5 py-0.5 rounded bg-[#080C14] cursor-pointer"
                      >
                        😂 {(reactionCounts[faq.id] || faq.reactions).funny}
                      </button>
                      <button
                        onClick={(e) => handleReaction(faq.id, 'mood', e)}
                        className="hover:text-white px-1.5 py-0.5 rounded bg-[#080C14] cursor-pointer"
                      >
                        💀 {(reactionCounts[faq.id] || faq.reactions).mood}
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>
      )}

      {/* ========================================================
          VIEW MODE 4: ⚡ 3D HOLOGRAPHIC MATRIX (Wide 3-Column Display)
          ======================================================== */}
      {viewMode === 'grid' && (
        <div className="max-w-7xl mx-auto relative z-10 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFaqs.map((faq) => {
              const theme = CATEGORY_THEMES[faq.category];
              const cardTruth = cardTruthOverride[faq.id] || contentMode;
              const counts = reactionCounts[faq.id] || faq.reactions;

              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={`rounded-3xl glass-card p-6 border-2 flex flex-col justify-between transition-all duration-300 ${
                    theme?.border || 'border-[#00F0FF]/40'
                  } ${theme?.glow || 'hover:shadow-[0_0_30px_rgba(0,240,255,0.25)]'}`}
                  style={{
                    background: 'linear-gradient(160deg, #0F172A 0%, #080C14 100%)'
                  }}
                >
                  <div>
                    {/* Badge header */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#00F0FF] bg-[#080C14] px-2.5 py-0.5 rounded-full border border-[#00F0FF]/40">
                          #{String(faq.id).padStart(2, '0')}
                        </span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${theme?.bg} ${theme?.text}`}>
                          {faq.categoryLabel}
                        </span>
                      </div>
                      
                      {/* Individual Card Flip Button */}
                      <button
                        onClick={(e) => toggleCardTruth(faq.id, e)}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-[#080C14] border border-white/15 text-white hover:border-[#00F0FF] transition-all cursor-pointer flex items-center gap-1"
                        title="Toggle Raw / Corporate"
                      >
                        <Repeat className="w-3 h-3 text-[#00F0FF]" />
                        <span>{cardTruth === 'raw' ? '💀 Raw' : '👔 PR'}</span>
                      </button>
                    </div>

                    {/* Question */}
                    <h3 className="text-base sm:text-lg font-black text-white font-display leading-snug mb-3 min-h-[50px]">
                      {faq.q}
                    </h3>

                    {/* Answer */}
                    <div className="p-4 rounded-2xl bg-[#080C14]/90 border border-white/15 mb-3 min-h-[90px]">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#00F0FF] mb-1">
                        {cardTruth === 'raw' ? '⚡ THE UNFILTERED REALITY:' : '👔 CORPORATE P.R. TRANSLATION:'}
                      </div>
                      <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed font-medium">
                        {cardTruth === 'raw' ? faq.funnyAnswer : faq.corporateAnswer}
                      </p>
                    </div>

                    {/* Punchline */}
                    {cardTruth === 'raw' && faq.punchline && (
                      <div className="p-3 rounded-xl bg-[#0F172A] border-2 border-[#00F0FF]/30 flex items-start gap-2 mb-4 shadow-inner">
                        <span className="text-sm select-none">🐝</span>
                        <div className="text-xs font-mono text-[#00F0FF] italic">
                          <strong className="text-white not-italic font-bold">Bottom Line:</strong> "{faq.punchline}"
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Reaction Controls */}
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[11px] font-mono text-[#94A3B8]">React:</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => handleReaction(faq.id, 'funny', e)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border cursor-pointer ${
                          userVoted[`${faq.id}-funny`]
                            ? 'bg-[#00F0FF]/25 text-[#00F0FF] border-[#00F0FF]'
                            : 'bg-[#080C14] text-[#CBD5E1] border-white/10 hover:text-white'
                        }`}
                      >
                        <span>😂</span>
                        <span className="font-bold text-white">{counts.funny}</span>
                      </button>

                      <button
                        onClick={(e) => handleReaction(faq.id, 'mood', e)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border cursor-pointer ${
                          userVoted[`${faq.id}-mood`]
                            ? 'bg-[#818CF8]/25 text-[#818CF8] border-[#818CF8]'
                            : 'bg-[#080C14] text-[#CBD5E1] border-white/10 hover:text-white'
                        }`}
                      >
                        <span>💀</span>
                        <span className="font-bold text-white">{counts.mood}</span>
                      </button>

                      <button
                        onClick={(e) => handleReaction(faq.id, 'fire', e)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all border cursor-pointer ${
                          userVoted[`${faq.id}-fire`]
                            ? 'bg-amber-500/25 text-amber-400 border-amber-500'
                            : 'bg-[#080C14] text-[#CBD5E1] border-white/10 hover:text-white'
                        }`}
                      >
                        <span>🔥</span>
                        <span className="font-bold text-white">{counts.fire}</span>
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Still Have Questions? Banner */}
      <div className="mt-14 max-w-4xl mx-auto relative z-10">
        <div className="p-8 sm:p-10 rounded-3xl glass-card border-2 border-[#00F0FF]/40 bg-gradient-to-r from-[#0F172A] via-[#080C14] to-[#1E293B]/70 text-center space-y-4 shadow-[0_0_50px_rgba(0,198,255,0.2)]">
          <div className="text-3xl select-none">🐝</div>
          <h3 className="text-xl sm:text-3xl font-black text-white font-display">
            STILL HAVE QUESTIONS?
          </h3>
          <p className="text-xs sm:text-sm text-[#CBD5E1] max-w-xl mx-auto leading-relaxed font-medium">
            Fair enough. Reach out to the HIVE organising team directly — we reply faster than your team members answer WhatsApp reminders at 2 AM.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-bold bg-[#0F172A] border border-[#00F0FF]/50 text-white hover:border-[#00F0FF] hover:bg-[#1E293B] transition-all uppercase tracking-wider cursor-pointer shadow-md"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#00F0FF]" />
              <span>Contact Organisers</span>
            </Link>

            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-xs font-mono font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all uppercase tracking-wider font-display cursor-pointer shadow-lg"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#080C14]" />
              <span>Join The Swarm</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#080C14]" />
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}
