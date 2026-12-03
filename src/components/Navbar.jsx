import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/theme';
import { HiveLogoMark } from './BrandMarks';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Experience', path: '/experience' },
    { name: 'Challenges', path: '/challenges' },
    { name: 'Participants', path: '/participants' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isDark
          ? scrolled
            ? 'bg-[#04060C]/98 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.85)]'
            : 'bg-[#05080F]/95 backdrop-blur-xl border-b border-white/10'
          : scrolled
          ? 'bg-white/95 backdrop-blur-2xl border-b border-slate-200 shadow-md'
          : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo Treatment */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#0284C7] rounded-xl p-1 transition-all shrink-0"
          aria-label="HIVE 2K27 Home"
        >
          {/* Official Cyber Beast Monogram Logo */}
          <div className="relative w-12 h-12 flex items-center justify-center flex-shrink-0">
            {isDark && (
              <div className="absolute inset-0 bg-[#00F0FF]/25 rounded-2xl blur-md group-hover:bg-[#00F0FF]/45 transition-all duration-300" />
            )}
            <div
              className={`relative w-12 h-12 rounded-2xl overflow-hidden flex items-center justify-center p-1 transition-all group-hover:scale-105 ${
                isDark
                  ? 'bg-[#0A0F1A] border border-[#00F0FF]/40 shadow-[0_0_20px_rgba(0,240,255,0.22)] group-hover:border-[#00F0FF]'
                  : 'bg-slate-50 border border-slate-200 shadow-sm group-hover:border-[#0284C7]'
              }`}
            >
              <HiveLogoMark className="w-full h-full object-contain" alt="HIVE 2K27 Logo Emblem" />
            </div>
          </div>

          {/* Typography */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span
                className={`text-xl font-black tracking-wider font-display ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                HIVE
              </span>
              <span
                className={`text-xl font-black text-transparent bg-clip-text font-display ${
                  isDark
                    ? 'bg-gradient-to-r from-[#00F0FF] to-[#818CF8] text-electric-glow'
                    : 'bg-gradient-to-r from-[#0284C7] to-[#4F46E5]'
                }`}
              >
                2K27
              </span>
              <span
                className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border tracking-wider whitespace-nowrap ${
                  isDark
                    ? 'bg-[#00F0FF]/15 text-[#00F0FF] border-[#00F0FF]/30'
                    : 'bg-sky-50 text-[#0284C7] border-sky-200'
                }`}
              >
                TBA
              </span>
            </div>
            <span
              className={`text-[10px] tracking-wider font-mono -mt-0.5 hidden sm:block font-semibold uppercase whitespace-nowrap ${
                isDark ? 'text-[#94A3B8]' : 'text-slate-500'
              }`}
            >
              PashuVaani × VLIIF
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          className={`hidden xl:flex items-center gap-1 p-1.5 rounded-2xl border shrink-0 ${
            isDark
              ? 'bg-[#0A0F1A] border-white/10'
              : 'bg-slate-100/90 border-slate-200/90'
          }`}
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3.5 py-2 text-xs lg:text-sm transition-all duration-200 rounded-xl whitespace-nowrap group ${
                  isDark
                    ? active
                      ? 'text-white font-semibold bg-white/10 shadow-[0_0_15px_rgba(0,240,255,0.2)] border border-white/10'
                      : 'text-[#94A3B8] font-medium hover:text-white hover:bg-white/5'
                    : active
                    ? 'text-[#0284C7] font-bold bg-white shadow-sm border border-slate-200/80'
                    : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-white/70'
                }`}
              >
                <span>{link.name}</span>
                {active && (
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full ${
                      isDark
                        ? 'bg-gradient-to-r from-[#00F0FF] to-[#818CF8] shadow-[0_0_10px_#00F0FF]'
                        : 'bg-[#0284C7]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            onClick={toggleTheme}
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-sm shrink-0 ${
              isDark
                ? 'border-white/15 bg-[#0A0F1A] text-[#CBD5E1] hover:border-[#00F0FF] hover:text-[#00F0FF]'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#0284C7] hover:bg-slate-50'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-[#0284C7]" />
            )}
          </button>

          <Link
            to="/register"
            id="nav-register-btn"
            className={`relative group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 ${
              isDark
                ? 'preserve-dark-ink bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_25px_rgba(0,240,255,0.4)]'
                : 'preserve-white bg-gradient-to-r from-[#0284C7] to-[#4F46E5] text-white hover:opacity-95 shadow-md shadow-sky-600/20'
            }`}
          >
            <Sparkles
              className={`w-4 h-4 group-hover:rotate-12 transition-transform shrink-0 ${
                isDark ? 'text-[#080C14]' : 'text-white'
              }`}
            />
            <span className="font-display uppercase tracking-wider font-extrabold">Register Team</span>
          </Link>
        </div>

        {/* Mobile Actions: Theme Toggle + Menu Button */}
        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl border transition-all focus:outline-none cursor-pointer ${
              isDark
                ? 'text-[#CBD5E1] border-white/15 bg-[#0A0F1A] hover:border-[#00F0FF]'
                : 'text-slate-700 border-slate-200 bg-white hover:border-[#0284C7]'
            }`}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-[#0284C7]" />
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2.5 rounded-xl border transition-all focus:outline-none ${
              isDark
                ? 'text-[#CBD5E1] border-white/15 bg-[#0A0F1A] hover:text-[#00F0FF]'
                : 'text-slate-700 border-slate-200 bg-white hover:text-[#0284C7]'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${isDark ? 'text-[#00F0FF]' : 'text-[#0284C7]'}`} />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden backdrop-blur-3xl border-b px-5 pt-4 pb-8 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200 ${
            isDark
              ? 'bg-[#05070D]/98 border-white/10'
              : 'bg-white/98 border-slate-200'
          }`}
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isDark
                      ? active
                        ? 'bg-[#0F172A] text-[#00F0FF] border border-[#00F0FF]/40 font-semibold'
                        : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                      : active
                      ? 'bg-sky-50 text-[#0284C7] border border-sky-200 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && (
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isDark ? 'bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]' : 'bg-[#0284C7]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className={`pt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-extrabold transition-all font-display uppercase tracking-wider text-sm text-center ${
                isDark
                  ? 'preserve-dark-ink bg-gradient-to-r from-[#00F0FF] to-[#818CF8] text-[#080C14] shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                  : 'preserve-white bg-gradient-to-r from-[#0284C7] to-[#4F46E5] text-white shadow-md'
              }`}
            >
              <Sparkles className={`w-4 h-4 ${isDark ? 'text-[#080C14]' : 'text-white'}`} />
              <span>Register Your Team</span>
            </Link>
            <div
              className={`mt-3 text-center text-[11px] font-mono ${
                isDark ? 'text-[#00F0FF]' : 'text-[#0284C7]'
              }`}
            >
              48 HOURS • DATES TO BE ANNOUNCED (TBA) • GADVASU, LUDHIANA
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
