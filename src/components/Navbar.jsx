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
          ? 'bg-[#071A3D]/95 backdrop-blur-xl border-b border-[#00C6FF]/25 shadow-[0_10px_30px_rgba(7,26,61,0.8)]' 
          : 'bg-[#071A3D]/70 backdrop-blur-md border-b border-[#6EC6FF]/15'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo Treatment */}
        <Link 
          to="/" 
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#00C6FF] rounded-lg p-1"
          aria-label="HIVE 2K27 Home"
        >
          {/* Logo Icon Mark */}
          <div className="relative w-11 h-11 flex items-center justify-center">
            <div className="absolute inset-0 bg-[#00C6FF]/20 rounded-xl blur-md group-hover:bg-[#00C6FF]/40 transition-all duration-300"></div>
            
            <div className="relative w-11 h-11 rounded-xl border border-[#00C6FF]/50 bg-[#0A2148] flex items-center justify-center text-[#00C6FF] shadow-[0_0_15px_rgba(0,198,255,0.3)] group-hover:border-[#00C6FF] group-hover:scale-105 transition-all">
              <svg className="w-7 h-7" viewBox="0 0 100 100" fill="none">
                <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" stroke="#00C6FF" strokeWidth="6" strokeLinejoin="round" fill="none" />
                <path d="M50 24 V76 M24 50 H76" stroke="#6EC6FF" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="50" r="7" fill="#00C6FF" />
                <circle cx="50" cy="24" r="3.5" fill="#F4F8FF" />
                <circle cx="50" cy="76" r="3.5" fill="#F4F8FF" />
                <circle cx="24" cy="50" r="3.5" fill="#F4F8FF" />
                <circle cx="76" cy="50" r="3.5" fill="#F4F8FF" />
              </svg>
            </div>
          </div>

          {/* Typography */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-black tracking-wider text-[#F4F8FF] font-display">
                HIVE
              </span>
              <span className="text-xl sm:text-2xl font-black text-[#00C6FF] font-display text-electric-glow">
                2K27
              </span>
            </div>
            <span className="text-[9px] tracking-widest text-[#6EC6FF] font-mono -mt-1 hidden sm:block font-semibold uppercase">
              Health • Innovation • Veterinary • Engineering
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative px-3.5 py-2 text-xs lg:text-sm font-medium transition-all duration-200 rounded-lg group ${
                  active 
                    ? 'text-[#00C6FF] font-semibold bg-[#0A2148]/80 shadow-[0_0_12px_rgba(0,198,255,0.15)]' 
                    : 'text-[#C5D4E6] hover:text-[#F4F8FF] hover:bg-[#0A2148]/50'
                }`}
              >
                <span>{link.name}</span>
                {active && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-[#00C6FF] rounded-full shadow-[0_0_10px_#00C6FF]"></span>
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
            className="relative group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] transition-all duration-300 electric-glow transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-4 h-4 text-[#071A3D] group-hover:rotate-12 transition-transform" />
            <span className="font-display uppercase tracking-wider">Register Your Team</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden p-2.5 text-[#C5D4E6] hover:text-[#00C6FF] hover:bg-[#0A2148] rounded-xl border border-[#6EC6FF]/20 transition-all focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#00C6FF]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#071A3D]/98 backdrop-blur-2xl border-b border-[#00C6FF]/30 px-5 pt-4 pb-8 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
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
                      ? 'bg-[#0A2148] text-[#00C6FF] border border-[#00C6FF]/40 font-semibold'
                      : 'text-[#C5D4E6] hover:bg-[#0A2148]/50 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-[#00C6FF] shadow-[0_0_8px_#00C6FF]"></span>}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#6EC6FF]/20">
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold bg-[#00C6FF] text-[#071A3D] hover:bg-[#6EC6FF] electric-glow transition-all font-display uppercase tracking-wider text-sm text-center"
            >
              <Sparkles className="w-4 h-4 text-[#071A3D]" />
              <span>Register Your Team</span>
            </Link>
            <div className="mt-3 text-center text-[11px] font-mono text-[#6EC6FF]/80">
              48 HOURS • DATE: TBA • GADVASU, LUDHIANA
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
