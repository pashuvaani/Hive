import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * AudioPlayer — floating UI controls only.
 * The <audio> element lives in App.jsx (passed in as audioRef).
 *
 * Props:
 *   audioRef — React ref to the shared <audio> element
 *   visible  — show the floating controls (false during loading screen)
 */
export default function AudioPlayer({ audioRef, visible = true }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Mirror audio play/pause events into local state
  useEffect(() => {
    const el = audioRef?.current;
    if (!el) return;
    const onPlay  = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    el.addEventListener('play',  onPlay);
    el.addEventListener('pause', onPause);
    return () => {
      el.removeEventListener('play',  onPlay);
      el.removeEventListener('pause', onPause);
    };
  }, [audioRef]);

  const handleTogglePlay = () => {
    const el = audioRef?.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const handleToggleMute = () => {
    const el = audioRef?.current;
    if (!el) return;
    // Operate on a local variable so we're not seen as mutating the ref prop
    const next = !el.muted;
    el.muted = next;         // eslint-disable-line -- intentional DOM mutation
    setIsMuted(next);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0A2148]/95 backdrop-blur-xl border border-[#00C6FF]/40 shadow-[0_0_20px_rgba(0,198,255,0.3)] hover:border-[#00C6FF] transition-all">

        {/* Equalizer bars + play/pause */}
        <button
          onClick={handleTogglePlay}
          className="flex items-center gap-1.5 focus:outline-none cursor-pointer"
          title={isPlaying ? 'Pause soundtrack' : 'Play soundtrack'}
        >
          <div className="flex items-end gap-[3px] h-3.5 w-5">
            <span className={`w-[2.5px] bg-[#00C6FF] rounded-full transition-all duration-300 ${isPlaying ? 'h-3.5 animate-pulse' : 'h-1'}`} />
            <span className={`w-[2.5px] bg-[#6EC6FF] rounded-full transition-all duration-200 ${isPlaying ? 'h-2 animate-bounce' : 'h-1.5'}`} />
            <span className={`w-[2.5px] bg-[#00C6FF] rounded-full transition-all duration-300 ${isPlaying ? 'h-3 animate-pulse' : 'h-1'}`} />
            <span className={`w-[2.5px] bg-[#6EC6FF] rounded-full transition-all duration-150 ${isPlaying ? 'h-1.5 animate-bounce' : 'h-1'}`} />
          </div>
          <span className="text-[10px] font-mono font-bold tracking-wider text-[#F4F8FF] hidden sm:inline">
            {isPlaying ? 'HIVE SOUNDTRACK' : 'PLAY AUDIO'}
          </span>
        </button>

        {/* Mute toggle */}
        <button
          onClick={handleToggleMute}
          className="p-1 rounded-full text-[#6EC6FF] hover:text-[#00C6FF] hover:bg-[#071A3D] transition-all cursor-pointer"
          title={isMuted ? 'Unmute' : 'Mute'}
          aria-label="Toggle mute"
        >
          {isMuted
            ? <VolumeX className="w-3.5 h-3.5 text-red-400" />
            : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
