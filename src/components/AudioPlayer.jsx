import React, { useState, useEffect } from 'react';
import { VolumeX } from 'lucide-react';

/**
 * AudioPlayer — Floating cyber audio control button.
 * Controls the shared <audio> element mounted in App.jsx.
 */
export default function AudioPlayer({ audioRef, visible = true, onStartAudio, onManualPause }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const syncState = () => {
      setIsPlaying(!audio.paused && !audio.muted);
    };

    syncState();

    audio.addEventListener('play', syncState);
    audio.addEventListener('pause', syncState);
    audio.addEventListener('ended', syncState);
    audio.addEventListener('volumechange', syncState);

    return () => {
      audio.removeEventListener('play', syncState);
      audio.removeEventListener('pause', syncState);
      audio.removeEventListener('ended', syncState);
      audio.removeEventListener('volumechange', syncState);
    };
  }, [audioRef]);

  const handleToggle = () => {
    const audio = audioRef?.current;
    if (!audio) return;

    if (audio.paused || audio.muted) {
      if (onStartAudio) {
        onStartAudio();
      } else {
        audio.play().catch((err) => {
          console.warn('Playback resume notice:', err);
        });
      }
    } else {
      if (onManualPause) onManualPause();
      audio.pause();
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 animate-in fade-in slide-in-from-bottom-3 duration-300">
      <button
        type="button"
        data-audio-toggle="true"
        onClick={handleToggle}
        className={`group relative flex items-center justify-center sm:gap-2.5 w-11 h-11 sm:w-auto sm:px-4 sm:py-2.5 rounded-full backdrop-blur-xl border transition-all duration-300 cursor-pointer shadow-2xl ${
          isPlaying
            ? 'bg-[#0F172A]/90 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.4)] text-white hover:bg-[#00F0FF] hover:text-[#080C14]'
            : 'bg-[#080C14]/90 border-[#818CF8]/40 shadow-[0_0_15px_rgba(0,0,0,0.6)] text-[#94A3B8] hover:border-[#00F0FF] hover:text-white'
        }`}
        title={isPlaying ? 'Click to Turn Sound OFF' : 'Click to Play Audio'}
        aria-label={isPlaying ? 'Turn Sound OFF' : 'Play Audio'}
      >
        {isPlaying && (
          <div className="absolute inset-0 rounded-full bg-[#00F0FF]/15 blur-sm -z-10 group-hover:bg-[#00F0FF]/30 transition-all" />
        )}

        <div className="flex items-center justify-center">
          {isPlaying ? (
            <div className="flex items-end gap-[3px] h-3.5 w-4">
              <span className="w-1 bg-[#00F0FF] group-hover:bg-[#080C14] rounded-full h-3.5 animate-pulse transition-colors" />
              <span className="w-1 bg-[#818CF8] group-hover:bg-[#080C14] rounded-full h-2 animate-bounce transition-colors" />
              <span className="w-1 bg-[#00F0FF] group-hover:bg-[#080C14] rounded-full h-3 animate-pulse transition-colors" />
            </div>
          ) : (
            <VolumeX className="w-4 h-4 text-rose-400" />
          )}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase">
          <span>{isPlaying ? 'SOUND ON' : 'PLAY AUDIO'}</span>
          <span
            className={`w-2 h-2 rounded-full ${
              isPlaying ? 'bg-[#00F0FF] group-hover:bg-[#080C14] animate-ping' : 'bg-rose-400'
            }`}
          />
        </div>
      </button>
    </div>
  );
}
