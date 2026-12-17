import React, { useState, useRef, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AudioPlayer from './components/AudioPlayer';
import { KineticTypographyLoader } from './components/ui/loading-animation';
import { ThemeProvider } from './context/ThemeContext';

import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Challenges from './pages/Challenges';
import Participants from './pages/Participants';
import Registration from './pages/Registration';
import FAQPage from './pages/FAQPage';
import Contact from './pages/Contact';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import { getAdminToken } from './admin/adminApi';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// Keep ThemeProvider and Router at the top so both public pages and /admin pages share routing and theme context.
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppShell />
      </Router>
    </ThemeProvider>
  );
}

function AppShell() {
  const location = useLocation();
  // Admin routes use their own portal layout without the public navbar, footer, intro loader, or music.
  const isAdminRoute = location.pathname.startsWith('/admin');

  // phase: 'loading' → 'exiting' → 'done'
  const [phase, setPhase] = useState('loading');

  // Single shared audio ref for automatic background soundtrack
  const audioRef = useRef(null);
  const manualPauseRef = useRef(false);
  const hasTrimmedSilenceRef = useRef(false);
  const [introAudioReady, setIntroAudioReady] = useState(false);
  const [introAudioNeedsGesture, setIntroAudioNeedsGesture] = useState(false);

  const tryStartAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isAdminRoute) return Promise.resolve(false);

    audio.muted = false;
    audio.volume = 0.85;
    audio.loop = true;

    // Call play() first so browsers preserve user activation before any initial seek
    const playPromise = audio.play();
    if (playPromise === undefined) {
      manualPauseRef.current = false;
      setIntroAudioNeedsGesture(false);
      setIntroAudioReady(true);
      return Promise.resolve(true);
    }

    return playPromise
      .then(() => {
        if (audio.paused || audio.muted) {
          setIntroAudioNeedsGesture(true);
          return false;
        }
        manualPauseRef.current = false;
        setIntroAudioNeedsGesture(false);
        setIntroAudioReady(true);
        if (!hasTrimmedSilenceRef.current && audio.currentTime < 1.0) {
          try {
            audio.currentTime = 1.0;
            hasTrimmedSilenceRef.current = true;
          } catch {
            // Ignore seek errors
          }
        }
        return true;
      })
      .catch(() => {
        // Browser blocked unmuted autoplay before user interaction; hold intro start until gesture unlocks sound
        setIntroAudioNeedsGesture(true);
        return false;
      });
  }, [isAdminRoute]);

  const pauseAudio = useCallback(() => {
    const audio = audioRef.current;
    manualPauseRef.current = true;
    setIntroAudioNeedsGesture(false);
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  // Attempt autoplay from frame 1 & unlock continuously on first trusted user gesture
  useEffect(() => {
    if (isAdminRoute) return;
    const audio = audioRef.current;
    if (!audio) return;

    const activationEvents = ['pointerdown', 'click', 'mouseup', 'touchend', 'keydown'];
    let listenersAttached = false;

    const removeActivationListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      activationEvents.forEach((ev) => window.removeEventListener(ev, handleFirstGesture, { capture: true }));
    };

    const handleFirstGesture = (e) => {
      if (e?.target instanceof Element && e.target.closest('[data-audio-toggle="true"]')) {
        return;
      }
      if (manualPauseRef.current) {
        removeActivationListeners();
        return;
      }
      tryStartAudio();
    };

    const attachActivationListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      activationEvents.forEach((ev) =>
        window.addEventListener(ev, handleFirstGesture, { capture: true })
      );
    };

    const onLoadedMetadata = () => {
      if (!hasTrimmedSilenceRef.current && audio.currentTime < 1.0) {
        try {
          audio.currentTime = 1.0;
          hasTrimmedSilenceRef.current = true;
        } catch {
          // Ignore seek errors
        }
      }
    };

    const syncPlaybackState = () => {
      if (!audio.paused && !audio.muted) {
        manualPauseRef.current = false;
        setIntroAudioNeedsGesture(false);
        setIntroAudioReady(true);
        removeActivationListeners();
      }
    };

    attachActivationListeners();

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('play', syncPlaybackState);
    audio.addEventListener('volumechange', syncPlaybackState);

    tryStartAudio();

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('play', syncPlaybackState);
      audio.removeEventListener('volumechange', syncPlaybackState);
      removeActivationListeners();
    };
  }, [tryStartAudio, isAdminRoute]);

  const handleFinishLoading = useCallback(() => {
    setPhase((prev) => (prev === 'loading' ? 'exiting' : prev));
    setTimeout(() => setPhase('done'), 650);
  }, []);

  // Render the standalone Admin Portal routes when visiting /admin/*
  if (isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route
            path="/admin"
            element={
              <Navigate
                to={getAdminToken() ? '/admin/dashboard' : '/admin/login'}
                replace
              />
            }
          />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </>
    );
  }

  const isLoading = phase !== 'done';

  return (
    <>
      <ScrollToTop />

      {/* Single hidden audio element — always in the DOM from frame 1 */}
      <audio
        ref={audioRef}
        src="/audio/hive-intro.mp3"
        autoPlay
        preload="auto"
        loop
        playsInline
      />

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
            onStartAudio={tryStartAudio}
            audioNeedsGesture={introAudioNeedsGesture}
            introActive={introAudioReady}
          />
        </div>
      )}

      {/* ── MAIN APP SHELL ─────────────────────────────────────── */}
      <div
        className="flex flex-col min-h-screen font-sans selection:bg-[#00F0FF] selection:text-[#080C14]"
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
          <AudioPlayer
            audioRef={audioRef}
            visible={phase === 'done'}
            onStartAudio={tryStartAudio}
            onManualPause={pauseAudio}
          />
        </div>

        <div className="no-print">
          <Footer />
        </div>
      </div>
    </>
  );
}
