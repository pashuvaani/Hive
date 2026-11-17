import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import { KineticTypographyLoader } from './components/ui/loading-animation';

import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Challenges from './pages/Challenges';
import Participants from './pages/Participants';
import Registration from './pages/Registration';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  // phase: 'loading' → 'exiting' → 'done'
  const [phase, setPhase] = useState('loading');

  // Single shared audio ref — created here, passed to both the loader and AudioPlayer
  const audioRef = useRef(null);

  // Attempt auto-playing sound on load; fallback to first interaction if browser blocks
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    audio.loop = true;

    // 1. Try to play immediately
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay policy blocked audio without prior user gesture.
        // Listen for the very first interaction anywhere to unlock audio.
        const unlockAudio = () => {
          if (audio.paused) {
            audio.play().catch(() => {});
          }
          window.removeEventListener('click', unlockAudio);
          window.removeEventListener('touchstart', unlockAudio);
          window.removeEventListener('keydown', unlockAudio);
          window.removeEventListener('pointerdown', unlockAudio);
        };

        window.addEventListener('click', unlockAudio, { once: true });
        window.addEventListener('touchstart', unlockAudio, { once: true });
        window.addEventListener('keydown', unlockAudio, { once: true });
        window.addEventListener('pointerdown', unlockAudio, { once: true });
      });
    }
  }, []);

  const handleFinishLoading = () => {
    setPhase('exiting');
    setTimeout(() => setPhase('done'), 650);
  };

  const isLoading = phase !== 'done';

  return (
    <Router>
      <ScrollToTop />

      {/* Single hidden audio element — always in the DOM from frame 1 */}
      <audio ref={audioRef} src="/audio/hive-intro.mp3" preload="auto" loop />

      {/* ── LOADING SCREEN ─────────────────────────────────────── */}
      {isLoading && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            transition: 'opacity 0.65s ease, transform 0.65s ease',
            opacity: phase === 'exiting' ? 0 : 1,
            transform: phase === 'exiting' ? 'scale(1.04)' : 'scale(1)',
            pointerEvents: phase === 'exiting' ? 'none' : 'auto',
          }}
        >
          <KineticTypographyLoader
            onComplete={handleFinishLoading}
            onSkip={handleFinishLoading}
            showSkip={true}
            audioRef={audioRef}
          />
        </div>
      )}

      {/* ── MAIN APP SHELL ─────────────────────────────────────── */}
      <div
        className="flex flex-col min-h-screen bg-[#071A3D] text-[#C5D4E6] font-sans selection:bg-[#00C6FF] selection:text-[#071A3D]"
        style={{
          opacity: phase === 'done' ? 1 : 0,
          transition: 'opacity 0.5s ease 0.1s',
          pointerEvents: phase === 'done' ? 'auto' : 'none',
        }}
      >
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/"             element={<Home />} />
            <Route path="/about"        element={<About />} />
            <Route path="/experience"   element={<Experience />} />
            <Route path="/challenges"   element={<Challenges />} />
            <Route path="/participants" element={<Participants />} />
            <Route path="/register"     element={<Registration />} />
            <Route path="/faq"          element={<FAQPage />} />
            <Route path="/contact"      element={<Contact />} />
            <Route path="*"             element={<Home />} />
          </Routes>
        </main>

        {/* AudioPlayer controls — uses the same shared audioRef */}
        <AudioPlayer audioRef={audioRef} visible={!isLoading} />

        <Footer />
      </div>
    </Router>
  );
}
