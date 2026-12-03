import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import HiveParticipantLab from '../components/HiveParticipantLab';

export default function Participants() {
  return (
    <div className="min-h-screen bg-[#080C14] cyber-bg pb-20 text-[#94A3B8] relative overflow-hidden">
      {/* Compact Header */}
      <section className="relative pt-10 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F172A] border border-[#00F0FF]/40 text-xs font-mono font-bold text-[#00F0FF] uppercase">
            <Users className="w-3.5 h-3.5" />
            <span>WHO CAN JOIN THE HIVE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FFFFFF] font-display leading-[1.05]">
            Your People Are{' '}
            <span className="text-[#00F0FF] text-electric-glow">In The HIVE.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Different courses. Different brains. Build your 4-seat dream squad below and test your team&apos;s chemistry before registering.
          </p>

          <div className="pt-1">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold bg-[#00F0FF] text-[#080C14] hover:bg-[#818CF8] electric-glow transition-all text-xs font-display uppercase tracking-wider"
            >
              <span>Register Your Team (4–6 Members)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Crazy Interactive Squad Reactor & Archetype Lab */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <HiveParticipantLab />
      </section>
    </div>
  );
}
