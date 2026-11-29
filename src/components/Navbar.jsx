import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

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
    { name: 'Who Can Participate', path: '/participants' },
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
        scrolled 
          ? 'bg-[#080C14]/90 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.8)]' 
          : 'bg-[#080C14]/65 backdrop-blur-xl border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo Treatment */}
        <Link 
          to="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#00F0FF] rounded-xl p-1.5 transition-all"
          aria-label="HIVE 2K27 Home"
        >
          {/* Official Cyber Beast Monogram Logo */}
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
            <div className="absolute inset-0 bg-[#00F0FF]/40 rounded-xl blur-md group-hover:bg-[#00F0FF]/80 transition-all duration-300"></div>
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white border-2 border-[#00F0FF] overflow-hidden flex items-center justify-center p-1.5 shadow-[0_0_20px_rgba(0,240,255,0.6)] group-hover:scale-105 group-hover:border-white transition-all">
              <img 
                src="/images/hive-monogram.png" 
                alt="HIVE 2K27 Logo Emblem" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Typography */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-white font-display">
                HIVE
              </span>
              <span className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#818CF8] font-display text-electric-glow">
                2K27
              </span>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30 tracking-wider">
                DATES: TBA
              </span>
            </div>
            <span className="text-[9px] tracking-widest text-[#94A3B8] font-mono -mt-0.5 hidden sm:block font-semibold uppercase">
              PashuVaani × GADVASU • Where Code Meets Care
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 lg:gap-1.5 p-1 rounded-2xl bg-[#0F172A]/70 border border-white/5 backdrop-blur-md">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3.5 py-2 text-xs lg:text-sm font-medium transition-all duration-200 rounded-xl group ${
                  active 
                    ? 'text-white font-semibold bg-white/10 shadow-[0_0_15px_rgba(0,240,255,0.2)] border border-white/10' 
                    : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{link.name}</span>
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-gradient-to-r from-[#00F0FF] to-[#818CF8] rounded-full shadow-[0_0_10px_#00F0FF]"></span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA: Register Your Team */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/register"
            id="nav-register-btn"
            className="relative group inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#818CF8] text-[#080C14] hover:opacity-95 transition-all duration-300 shadow-[0_0_25px_rgba(0,240,255,0.4)] transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-4 h-4 text-[#080C14] group-hover:rotate-12 transition-transform" />
            <span className="font-display uppercase tracking-wider font-extrabold">Register Team</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2.5 text-[#94A3B8] hover:text-[#00F0FF] hover:bg-white/5 rounded-xl border border-white/10 transition-all focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#00F0FF]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#080C14]/98 backdrop-blur-3xl border-b border-white/10 px-5 pt-4 pb-8 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#0F172A] text-[#00F0FF] border border-[#00F0FF]/40 font-semibold'
                      : 'text-[#94A3B8] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"></span>}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10">
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-extrabold bg-gradient-to-r from-[#00F0FF] to-[#818CF8] text-[#080C14] hover:opacity-95 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all font-display uppercase tracking-wider text-sm text-center"
            >
              <Sparkles className="w-4 h-4 text-[#080C14]" />
              <span>Register Your Team</span>
            </Link>
            <div className="mt-3 text-center text-[11px] font-mono text-[#00F0FF]">
              48 HOURS • DATES TO BE ANNOUNCED (TBA) • GADVASU, LUDHIANA
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
