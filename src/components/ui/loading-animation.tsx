import React, { useEffect, useRef, useState } from 'react';

interface KineticTypographyLoaderProps {
  onComplete?: () => void;
  onSkip?: () => void;
  showSkip?: boolean;
  audioRef?: React.RefObject<HTMLAudioElement | null>;
}

export const KineticTypographyLoader: React.FC<KineticTypographyLoaderProps> = ({
  onComplete,
  onSkip,
  showSkip = true,
  audioRef,
}) => {
  const [progress, setProgress] = useState(0);
  const [currentLabel, setCurrentLabel] = useState('INITIALIZING PROTOCOL');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const loaderTextRef = useRef<HTMLHeadingElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // ── Sync and attempt audio playback immediately on mount ───────────────────
  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const handlePlay = () => setIsPlayingAudio(true);
    const handlePause = () => setIsPlayingAudio(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Attempt playback immediately
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlayingAudio(true))
        .catch(() => setIsPlayingAudio(false));
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [audioRef]);

  // If user clicks anywhere on the loader screen, ensure audio is playing
  const handleContainerClick = () => {
    const audio = audioRef?.current;
    if (audio && audio.paused) {
      audio.play().then(() => setIsPlayingAudio(true)).catch(() => {});
    }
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
      pts.forEach(p => {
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

  // ── Kinetic typography word animation (runs immediately) ───────────────────
  useEffect(() => {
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
        const fromX = (Math.random() - 0.5) * 800;
        const fromY = (Math.random() - 0.5) * 800;
        const fromZ = (Math.random() - 0.5) * 800;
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
          const toX = (Math.random() - 0.5) * 800;
          const toY = (Math.random() - 0.5) * 800;
          const toZ = (Math.random() - 0.5) * 800;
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
  }, [onComplete]);

  const handleSkip = () => {
    // If user clicks skip, ensure audio is playing as well
    const audio = audioRef?.current;
    if (audio && audio.paused) {
      audio.play().catch(() => {});
    }
    if (onSkip) onSkip();
    else if (onComplete) onComplete();
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef?.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlayingAudio(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlayingAudio(false);
    }
  };

  return (
    <div
      onClick={handleContainerClick}
      className="loader-container relative flex flex-col items-center justify-center min-h-screen w-full bg-[#071A3D] overflow-hidden select-none cursor-pointer"
      title="Click anywhere to toggle/enable sound"
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ opacity: 0.6 }} />

      {/* Atmospheric glows */}
      <div className="absolute w-[600px] h-[600px] bg-[#00C6FF]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
        <svg
          className="w-[520px] h-[520px] animate-spin"
          style={{ animationDuration: '60s' }}
          viewBox="0 0 100 100"
          fill="none"
        >
          <polygon points="50,4 92,26 92,74 50,96 8,74 8,26" stroke="#00C6FF" strokeWidth="0.5" />
          <polygon
            points="50,14 82,32 82,68 50,86 18,68 18,32"
            stroke="#6EC6FF"
            strokeWidth="0.3"
            strokeDasharray="2 4"
          />
          <circle cx="50" cy="50" r="22" stroke="#00C6FF" strokeWidth="0.3" strokeDasharray="1 3" />
        </svg>
      </div>

      {/* Top bar: Brand + Audio status pill */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg border border-[#00C6FF]/50 bg-[#0A2148] flex items-center justify-center shadow-[0_0_15px_rgba(0,198,255,0.3)]">
            <svg className="w-5 h-5" viewBox="0 0 100 100" fill="none">
              <polygon points="50,8 88,30 88,70 50,92 12,70 12,30" stroke="#00C6FF" strokeWidth="6" />
              <path d="M50 25 V75 M25 50 H75" stroke="#6EC6FF" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-display font-extrabold text-sm tracking-widest text-[#F4F8FF]">
            HIVE <span className="text-[#00C6FF]">2K27</span>
          </span>
        </div>

        {/* Audio status pill */}
        <button
          onClick={toggleSound}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A2148]/90 border border-[#00C6FF]/40 text-xs font-mono tracking-wider transition-all hover:border-[#00C6FF] shadow-[0_0_20px_rgba(0,198,255,0.25)] cursor-pointer"
          title={isPlayingAudio ? 'Soundtrack is playing (click to pause)' : 'Click to enable soundtrack'}
        >
          {isPlayingAudio ? (
            <>
              <span className="flex items-end gap-[2px] h-3 w-4">
                <span className="w-[2px] bg-[#00C6FF] h-3 animate-pulse" />
                <span className="w-[2px] bg-[#6EC6FF] h-2 animate-bounce" />
                <span className="w-[2px] bg-[#00C6FF] h-2.5 animate-pulse" />
              </span>
              <span className="text-[#00C6FF] font-semibold text-[11px]">AUDIO ON</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-[#6EC6FF]/70 animate-ping" />
              <span className="text-[#6EC6FF] text-[11px]">🔊 ENABLE AUDIO</span>
            </>
          )}
        </button>
      </div>

      {/* Status badge */}
      <div className="relative z-10 mb-8 flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A2148]/95 border border-[#00C6FF]/40 text-xs font-mono font-bold text-[#00C6FF] tracking-widest uppercase shadow-[0_0_20px_rgba(0,198,255,0.2)]">
        <span className="w-2 h-2 rounded-full bg-[#00C6FF] animate-ping" />
        <span>{currentLabel}</span>
      </div>

      {/* Kinetic text container */}
      <div className="relative z-10 flex items-center justify-center min-h-[170px] px-4">
        <h1
          ref={loaderTextRef}
          className="text-6xl sm:text-8xl lg:text-[9rem] font-black text-[#F4F8FF] font-display whitespace-nowrap tracking-tight"
          style={{ textShadow: '0 0 50px rgba(0,198,255,0.45)' }}
        />
      </div>

      <p className="relative z-10 text-xs sm:text-sm font-mono text-[#6EC6FF] tracking-[0.3em] uppercase mt-6 font-semibold">
        Health · Innovation · Veterinary · Engineering
      </p>

      {/* Progress bar */}
      <div className="relative z-10 mt-10 w-72 sm:w-96">
        <div className="flex justify-between items-center mb-2 text-[10px] font-mono text-[#6EC6FF]/70">
          <span>HIVE INITIALIZATION</span>
          <span>{progress}%</span>
        </div>
        <div className="h-[3px] w-full bg-[#0A2148] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0B3D91] to-[#00C6FF] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(0,198,255,0.6)' }}
          />
        </div>
      </div>

      {/* Skip button */}
      {showSkip && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSkip();
            }}
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm font-mono font-bold bg-[#0A2148]/90 backdrop-blur-sm border border-[#00C6FF]/50 text-[#F4F8FF] hover:bg-[#00C6FF] hover:text-[#071A3D] transition-all duration-300 shadow-[0_0_20px_rgba(0,198,255,0.25)] hover:scale-105 active:scale-95 cursor-pointer uppercase tracking-widest"
          >
            <span>Skip Intro</span>
            <span className="text-[#00C6FF] group-hover:text-[#071A3D] transition-colors text-base">→</span>
          </button>
          <span className="text-[10px] font-mono text-[#6EC6FF]/50 tracking-widest">
            CLICK ANYWHERE FOR AUDIO · PRESS TO SKIP
          </span>
        </div>
      )}
    </div>
  );
};

export default KineticTypographyLoader;
