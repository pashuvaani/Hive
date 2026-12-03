import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { EVENTS } from '../data/mockData';
import EventModal from '../components/EventModal';

export default function Events() {
  const [activeCategory, setActiveCategory] = useState('All Events');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  const categories = [
    'All Events',
    'Hackathon',
    'Technology',
    'Forum',
    'Workshops'
  ];

  const filteredEvents = EVENTS.filter(event => {
    if (activeCategory === 'All Events') return true;
    return event.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const handleRegisterEvent = (e, eventId) => {
    e.stopPropagation();
    navigate(`/register?event=${eventId}`);
  };

  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      
      {/* Header Banner */}
      <section className="relative pt-12 pb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HIVE 2K27 SESSIONS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight">
              Sessions & Hackathon Tracks
            </h1>
            
            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-xl leading-relaxed">
              Explore key schedule highlights, hands-on clinical wet lab workbenches, and prototype demo days at GADVASU, Ludhiana.
            </p>
          </div>

          <div className="lg:col-span-5 relative flex justify-end">
            <div className="relative w-full max-w-[380px] h-36 sm:h-44 overflow-hidden rounded-2xl border border-[#00F0FF]/30">
              <img 
                src="/images/events-auditorium.jpg" 
                alt="HIVE 2K27 Auditorium" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080C14] via-transparent to-transparent"></div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#818CF8]/15 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#00F0FF] text-[#080C14] font-bold shadow-[0_0_12px_rgba(0,198,255,0.4)]'
                  : 'text-[#94A3B8] hover:text-white hover:bg-[#0F172A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden border border-[#818CF8]/20 cursor-pointer flex flex-col justify-between group"
            >
              <div className="preserve-white relative h-48 w-full overflow-hidden bg-slate-900">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent"></div>
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#080C14]/90 border border-[#00F0FF]/40 text-[10px] font-mono font-bold text-[#00F0FF]">
                  {event.badge}
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#00F0FF] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#818CF8]/15 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-[#818CF8] font-mono">
                    <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                    <span>{event.date}</span>
                  </div>

                  <button
                    onClick={(e) => handleRegisterEvent(e, event.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] transition-all"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Event Details Modal */}
      <EventModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />

    </div>
  );
}
