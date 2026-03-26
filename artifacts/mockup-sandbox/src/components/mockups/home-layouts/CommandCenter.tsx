import React from 'react';
import { Home, BarChart2, User, Award, Zap, CheckCircle, BookOpen, Star, Play } from 'lucide-react';

export const CommandCenter = () => {
  return (
    <div className="w-[390px] h-[844px] bg-[#0f172a] text-white flex flex-col font-sans relative overflow-hidden ring-8 ring-gray-900 rounded-3xl shadow-2xl mx-auto">
      
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto pb-[90px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        
        {/* HERO SECTION (approx 40% height) */}
        <div className="h-[340px] bg-gradient-to-b from-[#1e293b] to-[#0f172a] flex flex-col pt-14 pb-4 px-6 relative border-b border-white/5 shadow-sm">
           
          {/* Top Hero Stats - Horizontal Row */}
          <div className="flex-1 flex flex-row items-center justify-between mt-2">
            
            {/* Left: Level */}
            <div className="flex flex-col items-center justify-center space-y-3 flex-1">
              <div className="w-[60px] h-[60px] rounded-full bg-violet-500/10 flex items-center justify-center border border-violet-500/20 shadow-[0_0_15px_rgba(124,58,237,0.1)]">
                <Star className="w-7 h-7 text-violet-400" fill="currentColor" opacity={0.8} />
              </div>
              <div className="text-center">
                <div className="text-[13px] font-bold text-violet-300">Lv.3</div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">The Spark</div>
              </div>
            </div>

            {/* Center: Points */}
            <div className="flex flex-col items-center justify-center flex-[1.4] transform -translate-y-2">
              <div className="text-7xl font-black text-white tracking-tighter tabular-nums drop-shadow-xl" style={{ textShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
                340
              </div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 mt-2 font-bold flex items-center gap-1 bg-black/20 px-3 py-1 rounded-full">
                <Award className="w-3 h-3 text-violet-400" /> Points
              </div>
            </div>

            {/* Right: Streak */}
            <div className="flex flex-col items-center justify-center space-y-3 flex-1">
              <div className="w-[60px] h-[60px] rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                <Zap className="w-7 h-7 text-amber-500" fill="currentColor" opacity={0.8} />
              </div>
              <div className="text-center">
                <div className="text-[13px] font-bold text-amber-400">5 Days</div>
                <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Streak</div>
              </div>
            </div>
            
          </div>
          
          {/* Phase Progress Bar under stats */}
          <div className="mt-8 mb-2">
            <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-slate-800/50 p-px">
              {/* Foundation: Completed */}
              <div className="flex-1 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
              {/* Presence: Active (7/10) */}
              <div className="flex-1 bg-slate-700/50 rounded-full overflow-hidden relative">
                <div className="absolute top-0 left-0 bottom-0 bg-violet-500 w-[70%] rounded-full shadow-[0_0_8px_rgba(139,92,246,0.5)]"></div>
              </div>
              {/* Expression: Locked */}
              <div className="flex-1 bg-slate-800 rounded-full"></div>
              {/* Connection: Locked */}
              <div className="flex-1 bg-slate-800 rounded-full"></div>
            </div>
            <div className="flex justify-between mt-2.5 text-[8px] uppercase tracking-[0.05em] font-bold px-1 opacity-80">
              <span className="text-green-500">Foundation (10/10)</span>
              <span className="text-violet-300">Presence (7/10)</span>
              <span className="text-slate-500">Expression (0/10)</span>
              <span className="text-slate-500">Connection (0/10)</span>
            </div>
          </div>
        </div>

        {/* GREETING & QUOTE */}
        <div className="px-6 py-6 border-b border-white/5 bg-[#0f172a]">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-bold text-violet-400 tracking-[0.15em] uppercase bg-violet-500/10 px-2 py-0.5 rounded-sm">Day 7 of 30</span>
          </div>
          <h1 className="text-[26px] font-extrabold text-white tracking-tight">Good morning, Alex.</h1>
          <p className="text-[13px] text-slate-400/80 italic mt-2 leading-relaxed border-l-2 border-violet-500/30 pl-3 py-0.5">
            "Charisma is not just saying the right things, it's making people feel the right way."
          </p>
        </div>

        {/* LESSON ACTION BAR (Compact) */}
        <div className="px-5 mt-6">
          <div className="h-[88px] bg-gradient-to-r from-violet-600 to-indigo-600 rounded-[20px] flex items-center px-4 justify-between shadow-[0_8px_24px_rgba(124,58,237,0.25)] relative overflow-hidden group border border-white/10">
            {/* Background flourish */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-black/20 rounded-full blur-xl"></div>
            
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-[52px] h-[52px] bg-white/10 rounded-2xl flex items-center justify-center shrink-0 border border-white/20 backdrop-blur-md shadow-inner">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] text-violet-200 font-bold uppercase tracking-[0.1em] mb-0.5">Today's Lesson</span>
                <span className="text-[15px] font-bold text-white leading-tight max-w-[150px] truncate">
                  The Art of Active Listening
                </span>
              </div>
            </div>
            
            <button className="bg-white text-violet-700 h-[44px] px-5 rounded-xl font-bold text-[13px] flex items-center gap-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.15)] active:scale-95 transition-transform z-10 shrink-0">
              Start Day 7
              <Play className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>
        </div>

        {/* DAILY HABITS (Horizontal Scrolling Chips) */}
        <div className="mt-8 mb-6">
          <div className="px-6 flex items-end justify-between mb-4">
            <h2 className="text-[13px] font-bold text-slate-300 uppercase tracking-[0.1em]">Daily Practice</h2>
            <div className="bg-slate-800/80 px-2.5 py-1 rounded-full border border-white/5">
              <span className="text-[10px] text-slate-300 font-bold">1/2 Done</span>
            </div>
          </div>
          
          <div className="flex gap-3 px-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            
            {/* Incomplete Habit Chip */}
            <div className="snap-start min-w-[240px] h-[76px] bg-[#1e293b]/80 border border-white/5 rounded-[20px] flex items-center p-3.5 gap-3.5 shrink-0 shadow-lg shadow-black/20">
              <button className="w-[42px] h-[42px] rounded-full border-2 border-slate-600 flex items-center justify-center shrink-0 bg-slate-800/50">
                <div className="w-3 h-3 rounded-full bg-slate-600/50"></div>
              </button>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-bold text-white leading-tight mb-0.5">Morning Confidence Pose</span>
                <span className="text-[11px] text-slate-400 font-medium">Day 3 Practice</span>
              </div>
            </div>

            {/* Completed Habit Chip */}
            <div className="snap-start min-w-[240px] h-[76px] bg-[#064e3b]/30 border border-emerald-500/20 rounded-[20px] flex items-center p-3.5 gap-3.5 shrink-0 shadow-lg shadow-emerald-900/10">
              <button className="w-[42px] h-[42px] rounded-full bg-emerald-500 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                <CheckCircle className="w-5 h-5 text-white" />
              </button>
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-bold text-emerald-100 leading-tight mb-0.5 line-through decoration-emerald-500/50 opacity-90">Evening Reflection</span>
                <span className="text-[11px] text-emerald-500/70 font-medium">Day 5 Practice</span>
              </div>
            </div>
            
            {/* Spacer for scroll */}
            <div className="w-3 shrink-0"></div>
          </div>
        </div>

      </div>

      {/* BOTTOM NAVIGATION BAR */}
      <div className="absolute bottom-0 w-full h-[90px] bg-[#0f172a]/95 backdrop-blur-xl border-t border-white/5 flex flex-row items-center justify-around px-6 pb-6 pt-2 z-50">
        <button className="flex flex-col items-center gap-1.5 w-16">
          <div className="relative">
            <Home className="w-[22px] h-[22px] text-violet-400" strokeWidth={2.5} />
            <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-violet-400 rounded-full shadow-[0_0_8px_rgba(139,92,246,0.8)]"></div>
          </div>
          <span className="text-[10px] font-bold text-violet-400 mt-1">Home</span>
        </button>
        
        <button className="flex flex-col items-center gap-1.5 w-16 opacity-50 hover:opacity-100 transition-opacity">
          <BarChart2 className="w-[22px] h-[22px] text-slate-400" strokeWidth={2} />
          <span className="text-[10px] font-medium text-slate-400 mt-1">Progress</span>
        </button>
        
        <button className="flex flex-col items-center gap-1.5 w-16 opacity-50 hover:opacity-100 transition-opacity">
          <User className="w-[22px] h-[22px] text-slate-400" strokeWidth={2} />
          <span className="text-[10px] font-medium text-slate-400 mt-1">Profile</span>
        </button>
      </div>
      
    </div>
  );
};
