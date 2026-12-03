import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  Skull,
  Briefcase,
  HelpCircle,
  MessageSquare,
  ArrowRight,
  Bomb,
  Repeat,
} from 'lucide-react';
import { FUNNY_FAQS, CARD_PALETTES } from '../data/funnyFaqData';
import { HiveLogoMark } from './BrandMarks';

function getViewportTier() {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 640) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

export default function FunnyFAQ() {
  const [contentMode, setContentMode] = useState('raw'); // 'raw' | 'corporate'
  const [deckIndex, setDeckIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardTruthOverride, setCardTruthOverride] = useState({});
  const [viewport, setViewport] = useState(getViewportTier);
  const [isAutoFlow, setIsAutoFlow] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const [reactionCounts, setReactionCounts] = useState(() => {
    const initial = {};
    FUNNY_FAQS.forEach((f) => {
      initial[f.id] = {
        ...f.reactions,
        cap: 7 + ((f.id * 5) % 19),
      };
    });
    return initial;
  });
  const [userVoted, setUserVoted] = useState({});

  useEffect(() => {
    const onResize = () => setViewport(getViewportTier());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const categories = [
    { id: 'all', label: 'All 15 Cards' },
    { id: 'vet_tech', label: '🩺 Vet vs Tech' },
    { id: 'hackathon_life', label: '☕ 3 AM Life' },
    { id: 'ai_tech', label: '🤖 AI Realities' },
    { id: 'survival', label: '🎓 Survival' },
    { id: 'teamwork', label: '💡 Teamwork' },
  ];

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FUNNY_FAQS.filter((faq) => {
      const matchesCat = selectedCategory === 'all' || faq.category === selectedCategory;
      if (!q) return matchesCat;
      const matchesSearch =
        faq.q.toLowerCase().includes(q) ||
        faq.shortTitle.toLowerCase().includes(q) ||
        faq.funnyAnswer.toLowerCase().includes(q) ||
        faq.tag.toLowerCase().includes(q) ||
        faq.punchline.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const safeLen = filteredFaqs.length;
  const activeIndex = safeLen > 0 ? ((deckIndex % safeLen) + safeLen) % safeLen : 0;

  // Continuous fanned-deck rotation (declared strictly after safeLen)
  useEffect(() => {
    if (!isAutoFlow || isDragging || safeLen <= 1) return;
    const timer = setInterval(() => {
      setDeckIndex((prev) => (prev + 1) % safeLen);
    }, 2000);
    return () => clearInterval(timer);
  }, [isAutoFlow, isDragging, safeLen]);

  const triggerConfetti = (originY = 0.6) => {
    try {
      confetti({
        particleCount: 36,
        spread: 75,
        origin: { y: originY },
        colors: ['#00F0FF', '#818CF8', '#C084FC', '#FBBF24', '#34D399'],
      });
    } catch {
      // safe no-op
    }
  };

  const handleNext = () => {
    if (safeLen <= 1) return;
    setDeckIndex((prev) => (prev + 1) % safeLen);
  };

  const handlePrev = () => {
    if (safeLen <= 1) return;
    setDeckIndex((prev) => (prev - 1 + safeLen) % safeLen);
  };

  const handleRandomTruthBomb = () => {
    if (safeLen <= 1) return;
    let nextIdx = Math.floor(Math.random() * safeLen);
    if (nextIdx === activeIndex) {
      nextIdx = (activeIndex + 1) % safeLen;
    }
    setDeckIndex(nextIdx);
    triggerConfetti(0.45);
  };

  const handleReaction = (faqId, type, e) => {
    e.stopPropagation();
    const voteKey = `${faqId}-${type}`;
    if (userVoted[voteKey]) return;

    setReactionCounts((prev) => ({
      ...prev,
      [faqId]: {
        ...prev[faqId],
        [type]: (prev[faqId]?.[type] || 0) + 1,
      },
    }));
    setUserVoted((prev) => ({ ...prev, [voteKey]: true }));
    triggerConfetti(0.58);
  };

  const toggleCardTruth = (faqId, e) => {
    e.stopPropagation();
    setCardTruthOverride((prev) => {
      const current = prev[faqId] || contentMode;
      return {
        ...prev,
        [faqId]: current === 'raw' ? 'corporate' : 'raw',
      };
    });
  };

  // Compute circular signed offset from activeIndex
  const getCircularOffset = (index) => {
    if (safeLen <= 1) return 0;
    let diff = index - activeIndex;
    if (safeLen === 2) {
      return diff === 0 ? 0 : 1;
    }
    const half = safeLen / 2;
    while (diff > half) diff -= safeLen;
    while (diff < -half) diff += safeLen;
    return diff;
  };

  // Fanned 3D card stack pose matching Abron Studio Dribbble animation
  const getCardPose = (offset) => {
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    const spacing =
      viewport === 'desktop'
        ? { x1: 245, x2: 430, y1: 22, y2: 52 }
        : viewport === 'tablet'
        ? { x1: 185, x2: 305, y1: 20, y2: 46 }
        : { x1: 62, x2: 110, y1: 16, y2: 34 };

    if (offset === 0) {
      return {
        x: 0,
        y: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        zIndex: 30,
      };
    }

    if (abs === 1) {
      return {
        x: sign * spacing.x1,
        y: spacing.y1,
        rotate: sign * 9,
        scale: 0.89,
        opacity: 0.94,
        zIndex: safeLen <= 3 ? 15 : 20,
      };
    }

    if (abs === 2) {
      return {
        x: sign * spacing.x2,
        y: spacing.y2,
        rotate: sign * 16,
        scale: 0.76,
        opacity: viewport === 'mobile' ? 0 : 0.48,
        zIndex: 10,
      };
    }

    return {
      x: sign * (spacing.x2 + 90),
      y: spacing.y2 + 24,
      rotate: sign * 22,
      scale: 0.65,
      opacity: 0,
      zIndex: 1,
    };
  };

  const maxVisibleDepth = viewport === 'mobile' ? 1 : 2;

  return (
    <section id="faq" className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-x-clip">
      {/* Subtle Ambient Glows */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[560px] h-[420px] bg-[#00F0FF]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-16 right-10 w-[400px] h-[400px] bg-[#818CF8]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Centered Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/45 text-xs font-mono font-bold text-[#00F0FF] uppercase shadow-[0_0_24px_rgba(0,240,255,0.2)]">
          <HelpCircle className="w-4 h-4 text-[#00F0FF]" />
          <span>GOT QUESTIONS? PICK A CARD</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-display tracking-tight leading-[1.05]">
          Pick a question, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-electric-glow">
            jump into the truth.
          </span>
        </h2>

        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl mx-auto">
          Click any tilted card on the side—or swipe the center card—to bring it front and center. 15 unfiltered truths about surviving 48 hours at HIVE.
        </p>

        {/* Primary Action Pill Row */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleRandomTruthBomb}
            className="preserve-dark-ink inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] text-[#080C14] text-xs sm:text-sm font-display font-black uppercase tracking-wide shadow-[0_10px_30px_rgba(245,158,11,0.35)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Bomb className="w-4 h-4 text-[#080C14]" />
            <span>Deal Random Truth</span>
          </button>

          <div className="inline-flex items-center p-1 rounded-full bg-[#0F172A]/90 border border-white/15 backdrop-blur-xl">
            <button
              onClick={() => setContentMode('raw')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                contentMode === 'raw'
                  ? 'bg-[#00F0FF] text-[#080C14] shadow-[0_0_16px_rgba(0,240,255,0.45)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Skull className="w-3.5 h-3.5" />
              <span>Raw 💀</span>
            </button>
            <button
              onClick={() => setContentMode('corporate')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                contentMode === 'corporate'
                  ? 'bg-[#818CF8] text-white shadow-[0_0_16px_rgba(129,140,248,0.45)]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Corporate 👔</span>
            </button>
          </div>
        </div>
      </div>

      {/* Compact Category Pills + Search */}
      <div className="max-w-4xl mx-auto mb-6 space-y-3 relative z-10">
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
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#00F0FF] text-[#080C14] border-[#00F0FF] shadow-[0_0_16px_rgba(0,240,255,0.4)]'
                    : 'bg-[#0F172A]/85 text-[#CBD5E1] border-white/15 hover:text-white hover:border-[#00F0FF]/50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative max-w-md mx-auto">
          <Search className="w-3.5 h-3.5 absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDeckIndex(0);
            }}
            placeholder="Filter cards (caffeine, parents, AI, laptop)..."
            className="w-full pl-10 pr-16 py-2.5 rounded-full bg-[#0F172A]/85 border border-white/15 text-xs sm:text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#00F0FF] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setDeckIndex(0);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-[#00F0FF] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* ====================================================================
          FANNED 3D CONTINUOUSLY ROTATING CARD DECK
          ==================================================================== */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {safeLen === 0 ? (
          <div className="max-w-md mx-auto p-10 text-center rounded-3xl glass-card border border-[#818CF8]/30 space-y-3 my-8">
            <h4 className="text-lg font-bold text-white font-display">
              No FAQ cards matched "{searchQuery}"
            </h4>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setDeckIndex(0);
              }}
              className="px-5 py-2 rounded-full bg-[#00F0FF] text-[#080C14] text-xs font-mono font-bold cursor-pointer"
            >
              Show All Cards
            </button>
          </div>
        ) : (
          <>
            {/* Fanned Stage Container */}
            <div className="relative h-[500px] sm:h-[530px] w-full flex items-center justify-center overflow-visible select-none">
              <AnimatePresence initial={false}>
                {filteredFaqs.map((faq, idx) => {
                  const offset = getCircularOffset(idx);
                  const absOffset = Math.abs(offset);
                  if (absOffset > maxVisibleDepth + 1) return null;

                  const isCenter = offset === 0;
                  const palette = CARD_PALETTES[(faq.id - 1) % CARD_PALETTES.length];
                  const pose = getCardPose(offset);
                  const cardMode = cardTruthOverride[faq.id] || contentMode;
                  const counts = reactionCounts[faq.id] || faq.reactions;

                  return (
                    <motion.div
                      key={faq.id}
                      style={{
                        background: palette.gradient,
                        boxShadow: isCenter ? palette.glow : '0 18px 40px -15px rgba(0,0,0,0.75)',
                        transformOrigin: 'center bottom',
                      }}
                      initial={{
                        x: pose.x,
                        y: pose.y + 24,
                        rotate: pose.rotate,
                        scale: pose.scale * 0.92,
                        opacity: 0,
                        zIndex: pose.zIndex,
                      }}
                      animate={{
                        x: pose.x,
                        y: pose.y,
                        rotate: pose.rotate,
                        scale: pose.scale,
                        opacity: pose.opacity,
                        zIndex: pose.zIndex,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.72,
                        transition: { duration: 0.2 },
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 185,
                        damping: 24,
                        mass: 0.9,
                      }}
                      whileHover={
                        !isCenter && absOffset <= maxVisibleDepth
                          ? {
                              scale: pose.scale + 0.04,
                              y: pose.y - 12,
                              opacity: 1,
                              transition: { type: 'spring', stiffness: 360, damping: 22 },
                            }
                          : undefined
                      }
                      drag={isCenter && safeLen > 1 ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      onDragStart={() => setIsDragging(true)}
                      onDragEnd={(_, info) => {
                        setIsDragging(false);
                        if (!isCenter || safeLen <= 1) return;
                        if (info.offset.x < -65 || info.velocity.x < -360) {
                          handleNext();
                        } else if (info.offset.x > 65 || info.velocity.x > 360) {
                          handlePrev();
                        }
                      }}
                      onClick={() => {
                        if (!isCenter) {
                          setDeckIndex(idx);
                        }
                      }}
                      className={`preserve-white absolute w-[calc(100vw-2.5rem)] max-w-[330px] sm:max-w-none sm:w-[375px] lg:w-[415px] h-[465px] sm:h-[485px] rounded-[28px] border-2 ${palette.border} p-5 sm:p-6 flex flex-col justify-between overflow-hidden ${
                        isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                      }`}
                    >
                      {/* Decorative soft glow orb */}
                      <div
                        className={`absolute -top-12 -right-12 w-44 h-44 rounded-full bg-gradient-to-br ${palette.orbBg} blur-2xl pointer-events-none`}
                      />
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />

                      {/* Top Bar */}
                      <div className="relative z-10">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border backdrop-blur-md ${palette.pillBg}`}
                          >
                            #{String(faq.id).padStart(2, '0')} · {faq.categoryLabel}
                          </span>

                          {isCenter ? (
                            <button
                              onClick={(e) => toggleCardTruth(faq.id, e)}
                              className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-[#080C14]/55 text-white border border-white/25 hover:bg-[#080C14]/80 transition-colors flex items-center gap-1 cursor-pointer"
                              title="Flip between Raw Truth and Corporate P.R."
                            >
                              <Repeat className="w-3 h-3 text-[#00F0FF]" />
                              <span>{cardMode === 'raw' ? '💀 Raw' : '👔 PR'}</span>
                            </button>
                          ) : (
                            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-black/25 text-white/90 border border-white/20">
                              Click to open
                            </span>
                          )}
                        </div>

                        {/* Emblem + Role Title */}
                        <div className="flex items-center gap-3.5 mb-3">
                          <motion.div
                            animate={isCenter ? { y: [0, -4, 0] } : { y: 0 }}
                            transition={
                              isCenter
                                ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                                : undefined
                            }
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/15 border border-white/35 backdrop-blur-md flex items-center justify-center text-3xl sm:text-4xl shadow-inner shrink-0"
                          >
                            {faq.emoji}
                          </motion.div>
                          <div className="min-w-0">
                            <div className={`text-xs font-mono font-bold uppercase tracking-wider ${palette.accentText}`}>
                              {faq.tag}
                            </div>
                            <h3 className="text-lg sm:text-xl font-black text-white font-display leading-tight truncate">
                              {faq.shortTitle}
                            </h3>
                          </div>
                        </div>

                        {/* Question Headline */}
                        <h4 className="text-base sm:text-lg font-extrabold text-white font-display leading-snug mb-3">
                          “{faq.q}”
                        </h4>
                      </div>

                      {/* Middle Frosted Answer Panel */}
                      <div className="relative z-10 flex-1 flex flex-col justify-center min-h-0">
                        <div className="p-3.5 sm:p-4 rounded-2xl bg-[#080C14]/65 border border-white/15 backdrop-blur-md overflow-y-auto max-h-[168px]">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={`${faq.id}-${cardMode}`}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                              className="space-y-2"
                            >
                              <p className="text-sm text-slate-100 leading-relaxed font-medium">
                                {cardMode === 'raw' ? faq.funnyAnswer : faq.corporateAnswer}
                              </p>
                              {cardMode === 'raw' && faq.punchline && (
                                <div className="pt-2 border-t border-white/10 text-xs font-mono text-[#00F0FF] leading-snug">
                                  <strong className="text-white">TL;DR:</strong> {faq.punchline}
                                </div>
                              )}
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Bottom Footer: Reactions */}
                      <div className="relative z-10 pt-3 mt-3 border-t border-white/20 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-white/80">
                          {isCenter ? 'React:' : 'Preview'}
                        </span>

                        <div className="flex items-center gap-1.5">
                          {[
                            { key: 'funny', icon: '😂', val: counts.funny },
                            { key: 'mood', icon: '💀', val: counts.mood },
                            { key: 'fire', icon: '🔥', val: counts.fire },
                            { key: 'cap', icon: '🧢', val: counts.cap || 12 },
                          ].map((r) => {
                            const voted = userVoted[`${faq.id}-${r.key}`];
                            return (
                              <button
                                key={r.key}
                                onClick={(e) => {
                                  if (!isCenter) return;
                                  handleReaction(faq.id, r.key, e);
                                }}
                                className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-mono font-bold transition-all border ${
                                  voted
                                    ? 'bg-white text-[#080C14] border-white shadow-md scale-105'
                                    : 'bg-[#080C14]/50 text-white border-white/20 hover:bg-[#080C14]/80'
                                } ${isCenter ? 'cursor-pointer' : 'pointer-events-none opacity-80'}`}
                              >
                                <span>{r.icon}</span>
                                <span>{r.val}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Navigation Controls + Continuous Auto-Flow Toggle + Progress Dots */}
            {safeLen > 1 && (
              <div className="mt-4 flex flex-col items-center gap-4 relative z-20">
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <button
                    onClick={handlePrev}
                    className="w-11 h-11 rounded-full bg-[#0F172A] border border-white/20 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                    aria-label="Previous FAQ card"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <span className="text-xs font-mono font-bold text-[#CBD5E1] px-4 py-1.5 rounded-full bg-[#0F172A]/90 border border-white/15">
                    {activeIndex + 1} / {safeLen}
                  </span>

                  <button
                    onClick={handleNext}
                    className="w-11 h-11 rounded-full bg-[#0F172A] border border-white/20 hover:border-[#00F0FF] text-white hover:text-[#00F0FF] flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                    aria-label="Next FAQ card"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsAutoFlow((p) => !p)}
                    className={`px-3.5 py-2 rounded-full border text-xs font-mono font-bold transition-all cursor-pointer ${
                      isAutoFlow
                        ? 'bg-[#00F0FF]/15 border-[#00F0FF]/50 text-[#00F0FF]'
                        : 'bg-[#0F172A] border-white/20 text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {isAutoFlow ? '❚❚ Auto-Move On' : '▶ Auto-Move Off'}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-md">
                  {filteredFaqs.map((faq, idx) => (
                    <button
                      key={faq.id}
                      onClick={() => setDeckIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeIndex === idx
                          ? 'w-7 bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]'
                          : 'w-2 bg-white/25 hover:bg-white/55'
                      }`}
                      aria-label={`Select FAQ ${faq.id}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Still Have Questions? Banner */}
      <div className="mt-14 max-w-4xl mx-auto relative z-10">
        <div className="p-8 sm:p-10 rounded-3xl glass-card border-2 border-[#00F0FF]/40 bg-gradient-to-r from-[#0F172A] via-[#080C14] to-[#1E293B]/70 text-center space-y-4 shadow-[0_0_50px_rgba(0,198,255,0.2)]">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A]/90 border border-[#00F0FF]/35 p-2 flex items-center justify-center mx-auto">
            <HiveLogoMark className="w-full h-full object-contain" alt="HIVE 2K27" />
          </div>
          <h3 className="text-xl sm:text-3xl font-black text-white font-display">
            STILL HAVE QUESTIONS?
          </h3>
          <p className="text-sm text-[#CBD5E1] max-w-xl mx-auto leading-relaxed font-medium">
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
