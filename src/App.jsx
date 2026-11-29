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

  // Single shared audio ref for automatic background soundtrack
  const audioRef = useRef(null);

  // Play song directly on load without any buttons or prompts
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio.loop = true;

    const playAudio = () => {
      if (audio && audio.paused) {
        audio.play().catch(() => {});
      }
    };

    // Attempt direct playback immediately
    const promise = audio.play();
    if (promise !== undefined) {
      promise.catch(() => {
        // If modern browser autoplay policy pauses audio, unlock on the very first touch, click, scroll or keypress
        const events = ['click', 'pointerdown', 'touchstart', 'keydown', 'scroll', 'wheel'];
        const unlock = () => {
          playAudio();
          events.forEach((ev) => window.removeEventListener(ev, unlock));
        };
        events.forEach((ev) => window.addEventListener(ev, unlock, { once: true, passive: true }));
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
        className="flex flex-col min-h-screen bg-[#080C14] text-[#CBD5E1] font-sans selection:bg-[#00F0FF] selection:text-[#080C14]"
        style={{
          opacity: phase === 'done' ? 1 : 0,
          transition: 'opacity 0.5s ease 0.1s',
          pointerEvents: phase === 'done' ? 'auto' : 'none',
        }}
      >
        <div className="no-print">
          <Navbar />
        </div>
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

        {/* Floating Audio Toggle Button (Sound On / Sound Off) */}
        <div className="no-print">
          <AudioPlayer audioRef={audioRef} visible={phase === 'done'} />
        </div>

        <div className="no-print">
          <Footer />
        </div>
      </div>
    </Router>
  );
}
