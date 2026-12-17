import React, { useEffect, useRef, useState } from 'react';
import { HiveLogoMark } from '../BrandMarks';

interface KineticTypographyLoaderProps {
  onComplete?: () => void;
  onSkip?: () => void;
  showSkip?: boolean;
  onStartAudio?: () => Promise<boolean>;
  audioNeedsGesture?: boolean;
  introActive?: boolean;
}

export const KineticTypographyLoader: React.FC<KineticTypographyLoaderProps> = ({
  onComplete,
  onSkip,
  showSkip = true,
  onStartAudio,
  audioNeedsGesture = false,
  introActive = false,
}) => {
  const [progress, setProgress] = useState(0);
  const [currentLabel, setCurrentLabel] = useState('INITIALIZING PROTOCOL');
  const loaderTextRef = useRef<HTMLHeadingElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleContainerInteraction = () => {
    onStartAudio?.();
  };

  // ── Particle background canvas ─────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    type P = { x: number; y: number; vx: number; vy: number; alpha: number; size: number };
    const pts: P[] = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      alpha: Math.random() * 0.5 + 0.1,
      size: Math.random() * 2 + 0.5,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,198,255,${p.alpha})`;
        ctx.fill();
      });
      pts.forEach((a, i) => {
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,198,255,${0.12 * (1 - d / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // ── Kinetic typography word animation (starts synchronized once audio is playing/unlocked) ──
  useEffect(() => {
    if (!introActive) return;
    const loaderText = loaderTextRef.current;
    if (!loaderText) return;

    const words = ['HIVE', '2K27', 'PashuVaani'];
    const labels = [
      'INITIALIZING PROTOCOL',
      'LOADING HIVE 2K27 NEURAL CORES',
      'ENTERING THE HIVE INNOVATION SUMMIT',
    ];
    let currentWordIndex = 0;
    let animationTimeout: ReturnType<typeof setTimeout>;
    let wordCycleTimeout: ReturnType<typeof setTimeout>;
    let cycleCount = 0;

    function animateWord() {
      const word = words[currentWordIndex];
      if (!loaderText) return;
      loaderText.innerHTML = '';
      setCurrentLabel(labels[currentWordIndex]);
      setProgress(Math.round(((currentWordIndex + 0.35) / words.length) * 100));

      const chars = word.split('').map((char, index) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = char;
        const fromX = (Math.random() - 0.5) * 600;
        const fromY = (Math.random() - 0.5) * 600;
        const fromZ = (Math.random() - 0.5) * 600;
        const fromRotX = (Math.random() - 0.5) * 360;
        const fromRotY = (Math.random() - 0.5) * 360;
        span.style.setProperty(
          '--transform-from',
          `translate3d(${fromX}px,${fromY}px,${fromZ}px) rotateX(${fromRotX}deg) rotateY(${fromRotY}deg)`
        );
        span.style.animationName = 'fly-in';
        span.style.animationDelay = `${index * 0.05}s`;
        span.style.animationPlayState = 'running';
        loaderText.appendChild(span);
        return span;
      });

      animationTimeout = setTimeout(() => {
        setProgress(Math.round(((currentWordIndex + 0.85) / words.length) * 100));
        chars.forEach((span, index) => {
          const toX = (Math.random() - 0.5) * 600;
          const toY = (Math.random() - 0.5) * 600;
          const toZ = (Math.random() - 0.5) * 600;
          span.style.setProperty(
            '--transform-to',
            `translate3d(${toX}px,${toY}px,${toZ}px) rotateX(${(Math.random() - 0.5) * 360}deg) rotateY(${(Math.random() - 0.5) * 360}deg)`
          );
          span.style.animationName = 'fly-out';
          span.style.animationDelay = `${(chars.length - index) * 0.05}s`;
        });
      }, 2400);

      wordCycleTimeout = setTimeout(() => {
        cycleCount++;
        currentWordIndex = (currentWordIndex + 1) % words.length;
        if (cycleCount >= words.length && onComplete) {
          setProgress(100);
          setTimeout(() => onComplete(), 300);
        } else {
          animateWord();
        }
      }, 3400);
    }

    animateWord();
    return () => {
      clearTimeout(animationTimeout);
      clearTimeout(wordCycleTimeout);
    };
  }, [introActive, onComplete]);

  const handleSkip = () => {
    onStartAudio?.();
    if (onSkip) onSkip();
    else if (onComplete) onComplete();
  };

  return (
    <div
      onClick={handleContainerInteraction}
      className="preserve-white loader-container relative flex flex-col items-center justify-center min-h-screen w-full bg-[#080C14] overflow-hidden select-none px-4"
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

      {/* Atmospheric glows */}
      <div className="absolute w-[340px] sm:w-[600px] h-[340px] sm:h-[600px] bg-[#00F0FF]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <svg
          className="w-[300px] sm:w-[520px] h-[300px] sm:h-[520px] animate-spin"
          style={{ animationDuration: '60s' }}
          viewBox="0 0 100 100"
          fill="none"
        >
          <polygon points="50,4 92,26 92,74 50,96 8,74 8,26" stroke="#00F0FF" strokeWidth="0.5" />
          <polygon
            points="50,14 82,32 82,68 50,86 18,68 18,32"
            stroke="#818CF8"
            strokeWidth="0.3"
            strokeDasharray="2 4"
          />
          <circle cx="50" cy="50" r="22" stroke="#00F0FF" strokeWidth="0.3" strokeDasharray="1 3" />
        </svg>
      </div>

      {/* Top bar: Brand Only (no audio button on intro) */}
      <div className="absolute top-6 left-5 right-5 flex items-center justify-start z-20 pointer-events-none">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg border border-[#00F0FF]/45 bg-[#080C14]/85 p-1 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.35)] flex-shrink-0">
            <HiveLogoMark onDark alt="HIVE" className="w-full h-full object-contain" />
          </div>
          <span className="font-display font-extrabold text-sm tracking-widest text-[#FFFFFF]">
            HIVE <span className="text-[#00F0FF]">2K27</span>
          </span>
        </div>
      </div>

      {/* Status badge */}
      <div className="relative z-10 mb-6 sm:mb-8 flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-[#0F172A]/95 border border-[#00F0FF]/40 text-[11px] sm:text-xs font-mono font-bold text-[#00F0FF] tracking-widest uppercase shadow-[0_0_20px_rgba(0,198,255,0.2)] max-w-full text-center">
        <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping shrink-0" />
        <span className="truncate">
          {!introActive && audioNeedsGesture ? 'AUDIO READY · CLICK ANYWHERE TO LAUNCH' : currentLabel}
        </span>
      </div>

      {/* Kinetic text container */}
      {!introActive && audioNeedsGesture ? (
        <div className="relative z-10 flex flex-col items-center justify-center min-h-[120px] sm:min-h-[170px] w-full max-w-full px-4 text-center space-y-3 cursor-pointer">
          <h1
            className="text-[2.4rem] sm:text-6xl lg:text-[6.5rem] font-black text-[#FFFFFF] font-display tracking-tight"
            style={{ textShadow: '0 0 50px rgba(0,198,255,0.45)' }}
          >
            HIVE <span className="text-[#00F0FF]">2K27</span>
          </h1>
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#0F172A]/90 border border-[#00F0FF]/50 text-xs font-mono text-[#00F0FF] tracking-widest uppercase animate-pulse shadow-[0_0_25px_rgba(0,240,255,0.25)]">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF]" />
            <span>Click anywhere or press any key to start intro with sound</span>
          </div>
        </div>
      ) : (
        <div className="relative z-10 flex items-center justify-center min-h-[120px] sm:min-h-[170px] w-full max-w-full px-2">
          <h1
            ref={loaderTextRef}
            className="text-[2.6rem] sm:text-7xl lg:text-[8.5rem] font-black text-[#FFFFFF] font-display whitespace-nowrap tracking-tight"
            style={{ textShadow: '0 0 50px rgba(0,198,255,0.45)' }}
          />
        </div>
      )}

      <p className="relative z-10 text-[11px] sm:text-sm font-mono text-[#818CF8] tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-6 font-semibold text-center">
        Health · Innovation · Veterinary · Engineering
      </p>

      {/* Progress bar */}
      <div className="relative z-10 mt-8 sm:mt-10 w-full max-w-[18rem] sm:max-w-[24rem]">
        <div className="flex justify-between items-center mb-2 text-[10px] font-mono text-[#818CF8]/70">
          <span>HIVE INITIALIZATION</span>
          <span>{progress}%</span>
        </div>
        <div className="h-[3px] w-full bg-[#0F172A] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#1E293B] to-[#00F0FF] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(0,198,255,0.6)' }}
          />
        </div>
      </div>

      {/* Skip button */}
      {showSkip && (
        <div className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-mono font-bold bg-[#0F172A]/90 backdrop-blur-sm border border-[#00F0FF]/50 text-[#FFFFFF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all duration-300 shadow-[0_0_20px_rgba(0,198,255,0.25)] hover:scale-105 active:scale-95 cursor-pointer uppercase tracking-widest whitespace-nowrap"
          >
            <span>Skip Intro</span>
            <span className="text-[#00F0FF] group-hover:text-[#080C14] transition-colors text-base">→</span>
          </button>
          <span className="text-[10px] font-mono text-[#818CF8]/50 tracking-widest">
            PRESS TO SKIP INTRO
          </span>
        </div>
      )}
    </div>
  );
};
