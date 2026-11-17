import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Building2, MapPin } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-[#6EC6FF]/20 bg-[#040E22] relative z-10 overflow-hidden text-[#C5D4E6]">
      {/* Ambient gradient top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-[#00C6FF] to-transparent opacity-70"></div>
      
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#6EC6FF]/15">
          
          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl border border-[#00C6FF]/50 bg-[#0A2148] flex items-center justify-center text-[#00C6FF] shadow-[0_0_15px_rgba(0,198,255,0.3)]">
                <svg className="w-7 h-7" viewBox="0 0 100 100" fill="none">
                  <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" stroke="#00C6FF" strokeWidth="6" strokeLinejoin="round" fill="none" />
                  <path d="M50 24 V76 M24 50 H76" stroke="#6EC6FF" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="50" cy="50" r="7" fill="#00C6FF" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-[#F4F8FF] font-display">HIVE</span>
                  <span className="text-2xl font-black text-[#00C6FF] font-display text-electric-glow">2K27</span>
                </div>
                <span className="text-[10px] text-[#6EC6FF] font-mono tracking-widest font-semibold uppercase">
                  Health Innovation Veterinary Engineering
                </span>
              </div>
            </Link>

            <p className="text-sm italic text-[#6EC6FF] font-medium">
              "Ideas that heal and Technology that transforms"
            </p>

            <p className="text-xs text-[#C5D4E6]/80 leading-relaxed max-w-sm">
              A 48-hour interdisciplinary innovation hackathon uniting veterinary science, artificial intelligence, animal health, and engineering to build transformative solutions for animals.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-[#6EC6FF]/25 bg-[#0A2148]/60 flex items-center justify-center hover:text-[#00C6FF] hover:border-[#00C6FF] hover:bg-[#0A2148] transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-[#6EC6FF]/25 bg-[#0A2148]/60 flex items-center justify-center hover:text-[#00C6FF] hover:border-[#00C6FF] hover:bg-[#0A2148] transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-9 h-9 rounded-full border border-[#6EC6FF]/25 bg-[#0A2148]/60 flex items-center justify-center hover:text-[#00C6FF] hover:border-[#00C6FF] hover:bg-[#0A2148] transition-all"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#00C6FF] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#00C6FF] transition-colors">About HIVE & One Health</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[#00C6FF] transition-colors">The 48-Hour Experience</Link>
              </li>
              <li>
                <Link to="/challenges" className="hover:text-[#00C6FF] transition-colors">Challenges & Tracks</Link>
              </li>
              <li>
                <Link to="/participants" className="hover:text-[#00C6FF] transition-colors">Who Can Participate</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#00C6FF] font-semibold text-[#00C6FF] transition-colors">Registration</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#00C6FF] transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00C6FF] transition-colors">Contact & Venue</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Organisers & Venue Partner (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#00C6FF]">
              Partnership & Venue
            </h4>

            <div className="p-4 rounded-xl bg-[#0A2148]/70 border border-[#6EC6FF]/20 space-y-2">
              <div className="text-[11px] font-mono uppercase text-[#6EC6FF] font-semibold flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#00C6FF]" />
                <span>Organised By</span>
              </div>
              <div className="text-sm font-bold text-[#F4F8FF]">
                PashuVaani Tech Private Limited
              </div>
              <a 
                href="https://pashuvaani.com/" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[#00C6FF] hover:underline"
              >
                <span>https://pashuvaani.com/</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0A2148]/70 border border-[#6EC6FF]/20 space-y-1.5">
              <div className="text-[11px] font-mono uppercase text-[#6EC6FF] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#00C6FF]" />
                <span>Venue Partner</span>
              </div>
              <div className="text-sm font-bold text-[#F4F8FF]">
                Guru Angad Dev Veterinary and Animal Sciences University (GADVASU)
              </div>
              <div className="text-xs text-[#C5D4E6]/80">
                Ludhiana, Punjab, India
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#C5D4E6]/70">
          <div>
            © 2027 HIVE. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#6EC6FF]">Where Code Meets Care.</span>
            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="w-9 h-9 rounded-full border border-[#00C6FF]/40 bg-[#0A2148] text-[#00C6FF] flex items-center justify-center hover:bg-[#00C6FF] hover:text-[#071A3D] transition-all cursor-pointer shadow-[0_0_10px_rgba(0,198,255,0.2)]"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
