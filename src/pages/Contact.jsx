import React, { useState } from 'react';
import { 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  Navigation,
  Building2,
  MessageSquare,
  Phone,
  Mail
} from 'lucide-react';
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from '../components/SocialIcons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Please type your question or query';

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setIsSent(true);
  };

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Header */}
      <section className="relative pt-12 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>CONTACT & VENUE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
            Connect With The <br />
            <span className="text-[#00F0FF] text-electric-glow">HIVE 2K27 Team.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Have questions about team formation, student eligibility, mentorship, or arriving at GADVASU, Ludhiana? We're here to help.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-[#818CF8]/25 shadow-2xl">
            <div className="border-b border-[#818CF8]/15 pb-4 mb-6">
              <h2 className="text-2xl font-black text-[#FFFFFF] font-display">
                Send Us a Query
              </h2>
              <p className="text-xs text-[#818CF8]">
                Our team typically responds within 24-48 business hours.
              </p>
            </div>

            {isSent ? (
              <div className="p-8 rounded-2xl bg-[#080C14] border border-[#00F0FF] text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] electric-glow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  Message Dispatched!
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Thank you for reaching out to HIVE 2K27. We will get back to you at <strong className="text-white">{formData.email}</strong> shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSent(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full text-xs font-mono font-bold bg-[#0F172A] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                    Your Full Name <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Dr. A. Sharma / Alex Johnson"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                    Email Address <span className="text-[#00F0FF]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@university.edu"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Team Formation Query / Institutional Participation"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-[#FFFFFF] mb-1">
                    Your Message <span className="text-[#00F0FF]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Type your message or enquiry here..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#080C14] border border-[#818CF8]/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00F0FF] transition-all"
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all font-display uppercase tracking-wider text-xs cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Venue & Organisation Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact & Helpdesk Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/40 space-y-3 shadow-[0_0_25px_rgba(0,240,255,0.15)] bg-gradient-to-br from-[#0F172A] to-[#080C14]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
                <Phone className="w-4 h-4 text-[#00F0FF]" />
                <span>DIRECT HELPDESK & SUPPORT</span>
              </div>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display">
                Get in Touch Directly
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Have questions regarding team formation, logistics, or challenges? Reach the HIVE 2K27 organizing committee directly.
              </p>
              <div className="pt-2 flex flex-col space-y-2.5 text-xs font-mono">
                <a 
                  href="tel:+917073041236" 
                  className="flex items-center gap-2.5 text-white hover:text-[#00F0FF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00F0FF] flex-shrink-0" />
                  <span className="font-bold">+91 7073041236</span>
                </a>
                <a 
                  href="mailto:hivethehackthone@gmail.com" 
                  className="flex items-center gap-2.5 text-white hover:text-[#00F0FF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00F0FF] flex-shrink-0" />
                  <span className="font-bold">hivethehackthone@gmail.com</span>
                </a>
              </div>
            </div>
            
            {/* Organiser Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#00F0FF]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00F0FF] uppercase">
                <Building2 className="w-4 h-4" />
                <span>ORGANISER</span>
              </div>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display">
                PashuVaani Tech Private Limited
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Pioneering technology that transforms animal healthcare, disease surveillance, and dairy farmer economics.
              </p>
              <div className="pt-1 flex flex-col space-y-2 text-xs font-mono">
                <a 
                  href="https://pashuvaani.com/" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-[#00F0FF] hover:underline flex items-center gap-1.5"
                >
                  <span>Website: https://pashuvaani.com/</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Venue Partner Card */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#818CF8]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#818CF8] uppercase">
                <MapPin className="w-4 h-4" />
                <span>VENUE PARTNER</span>
              </div>
              <h3 className="text-xl font-black text-[#FFFFFF] font-display">
                Guru Angad Dev Veterinary and Animal Sciences University (GADVASU)
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Ferozepur Road, Ludhiana, Punjab 141004, India. Renowned across South Asia for veterinary clinical science and hospital infrastructure.
              </p>
              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Guru+Angad+Dev+Veterinary+and+Animal+Sciences+University+Ludhiana"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-[#080C14] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#080C14] transition-all"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open Campus in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Social Channels */}
            <div className="glass-card rounded-3xl p-6 border border-[#818CF8]/20 space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#FFFFFF] uppercase">
                Official Social Channels
              </h4>
              <div className="flex items-center gap-3">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-full border border-[#818CF8]/25 bg-[#080C14] flex items-center justify-center hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all text-[#94A3B8]"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-full border border-[#818CF8]/25 bg-[#080C14] flex items-center justify-center hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all text-[#94A3B8]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 rounded-full border border-[#818CF8]/25 bg-[#080C14] flex items-center justify-center hover:text-[#00F0FF] hover:border-[#00F0FF] transition-all text-[#94A3B8]"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
