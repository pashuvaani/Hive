import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Building2, MapPin, Phone, Mail } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';
import {
  HiveLogoMark,
  PashuVaaniWordmark,
  VliifLogoMark,
  NvidiaLogoMark,
  XyzLogoMark,
} from './BrandMarks';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#05080F] relative z-10 overflow-hidden text-[#94A3B8]">
      {/* Ambient gradient top glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent opacity-70"></div>

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#818CF8]/15">

          {/* Col 1: Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border border-[#00F0FF]/35 bg-[#0F172A]/90 overflow-hidden p-1.5 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.22)] group-hover:scale-105 group-hover:border-[#00F0FF] transition-all flex-shrink-0">
                <HiveLogoMark className="w-full h-full object-contain" alt="HIVE Logo" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black text-[#FFFFFF] font-display">HIVE</span>
                  <span className="text-2xl font-black text-[#00F0FF] font-display text-electric-glow">2K27</span>
                  <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30">
                    DATES: TBA
                  </span>
                </div>
                <span className="text-[10px] text-[#818CF8] font-mono tracking-widest font-semibold uppercase">
                  PashuVaani Tech × GADVASU
                </span>
              </div>
            </Link>

            <p className="text-sm italic text-[#00F0FF] font-medium">
              "Where Code Meets Care"
            </p>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              A 48-hour interdisciplinary innovation hackathon uniting veterinary science, artificial intelligence, animal health, and engineering to build transformative solutions for animals.
            </p>

            {/* Direct Contact Info */}
            <div className="pt-1 flex flex-col gap-1.5 text-xs font-mono text-[#CBD5E1]">
              <a
                href="tel:+917073041236"
                className="inline-flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
                <span>+91 70730-41236</span>
              </a>
              <a
                href="mailto:hivethehackathon@gmail.com"
                className="inline-flex items-center gap-2 hover:text-[#00F0FF] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
                <span>hivethehackathon@gmail.com</span>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/pashuvaani.ai?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#818CF8]/25 bg-[#0F172A]/60 flex items-center justify-center hover:text-[#00F0FF] hover:border-[#00F0FF] hover:bg-[#0F172A] transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://share.google/V77pZZ2ULfXzuzRHy"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[#818CF8]/25 bg-[#0F172A]/60 flex items-center justify-center hover:text-[#00F0FF] hover:border-[#00F0FF] hover:bg-[#0F172A] transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-3">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-[#00F0FF] transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#00F0FF] transition-colors">About HIVE 2K27 & One Health</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[#00F0FF] transition-colors">The 48-Hour Experience</Link>
              </li>
              <li>
                <Link to="/challenges" className="hover:text-[#00F0FF] transition-colors">Challenges & Tracks</Link>
              </li>
              <li>
                <Link to="/participants" className="hover:text-[#00F0FF] transition-colors">Who Can Participate</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#00F0FF] font-semibold text-[#00F0FF] transition-colors">Registration</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#00F0FF] transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00F0FF] transition-colors">Contact & Venue</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Organisers & Venue Partner (4 cols) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#00F0FF]">
              Partnership & Venue
            </h4>

            <div className="p-4 rounded-xl bg-[#0F172A]/70 border border-[#818CF8]/20 space-y-2.5">
              <div className="text-[11px] font-mono uppercase text-[#818CF8] font-semibold flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>Organised By</span>
                </span>
                <a
                  href="https://pashuvaani.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] text-[#00F0FF] hover:underline"
                >
                  <span>pashuvaani.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <a href="https://pashuvaani.com/" target="_blank" rel="noreferrer" className="block w-fit">
                <PashuVaaniWordmark className="h-9 w-auto object-contain" alt="PashuVaani Tech Pvt. Ltd." />
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#0F172A]/70 border border-[#818CF8]/20 space-y-2">
              <div className="text-[11px] font-mono uppercase text-[#818CF8] font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>Incubation &amp; Venue Partner</span>
              </div>
              <VliifLogoMark className="h-10 w-auto object-contain" alt="VLIIF" />
              <div className="text-xs text-[#94A3B8]/90">
                VLIIF · GADVASU Campus, Ludhiana, Punjab
              </div>
            </div>

            <div className="px-4 py-3 rounded-xl bg-[#0F172A]/70 border border-[#818CF8]/20 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] font-mono uppercase text-[#818CF8] font-semibold">
                  Ecosystem Partners
                </div>
                <div className="text-xs text-[#94A3B8]">
                  AI Compute &amp; Domains
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <NvidiaLogoMark className="h-8 w-auto object-contain" alt="NVIDIA" />
                <XyzLogoMark className="h-7 w-auto object-contain" alt=".xyz" />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0F172A]/70 border border-[#00F0FF]/30 space-y-2 shadow-[0_0_15px_rgba(0,240,255,0.1)]">
              <div className="text-[11px] font-mono uppercase text-[#00F0FF] font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>Direct Contact & Support</span>
              </div>
              <div className="flex flex-col space-y-1.5 text-xs font-mono">
                <a
                  href="tel:+917073041236"
                  className="flex items-center gap-2 text-white hover:text-[#00F0FF] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
                  <span>+91 70730-41236</span>
                </a>
                <a
                  href="mailto:hivethehackathon@gmail.com"
                  className="flex items-center gap-2 text-white hover:text-[#00F0FF] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00F0FF] flex-shrink-0" />
                  <span>hivethehackathon@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#94A3B8]/70">
          <div>
            © 2027 HIVE. Organised by PashuVaani Tech Pvt. Ltd. in collaboration with GADVASU.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#818CF8]">Where Code Meets Care.</span>
            <button
              onClick={scrollToTop}
              title="Scroll to top"
              className="w-9 h-9 rounded-full border border-[#00F0FF]/40 bg-[#0F172A] text-[#00F0FF] flex items-center justify-center hover:bg-[#00F0FF] hover:text-[#080C14] transition-all cursor-pointer shadow-[0_0_10px_rgba(0,198,255,0.2)]"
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
