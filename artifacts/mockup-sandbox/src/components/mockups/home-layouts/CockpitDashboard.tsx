import React from 'react';
import { Home, BarChart2, User, Award, Zap, CheckCircle, Circle, ChevronRight, BookOpen, Star, Quote } from 'lucide-react';

export function CockpitDashboard() {
  return (
    <div className="w-[390px] h-[844px] bg-[#0f172a] text-slate-100 font-sans relative overflow-hidden flex flex-col shadow-2xl border-[8px] border-slate-900 rounded-[40px]">
      
      {/* Content wrapper */}
      <div className="flex-1 px-5 py-8 space-y-5 overflow-y-auto hide-scrollbar pb-28">
        
        {/* Row 1: Header */}
        <header className="flex justify-between items-end mb-2">
          <div>
            <div className="text-[10px] font-bold tracking-widest text-[#7c3aed] uppercase mb-1">
              Day 7 of 30
            </div>
            <h1 className="text-[22px] leading-none font-bold text-white tracking-tight">
              Good morning, Alex
            </h1>
          </div>
          <button className="p-2.5 bg-slate-800/60 rounded-full border border-slate-700/50 text-slate-400 hover:text-white transition-colors" title="Daily Quote">
            <Quote size={14} />
          </button>
        </header>

        {/* Row 2: 2-col metric grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Left Cell: Level */}
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-center relative overflow-hidden h-[90px]">
            <div className="absolute -right-4 -bottom-4 text-slate-700/20">
              <Star size={80} fill="currentColor" />
            </div>
            <div className="flex items-center gap-2 mb-1.5 relative z-10">
              <div className="bg-[#7c3aed]/20 p-1 rounded-md text-[#7c3aed]">
                <Star size={12} fill="currentColor" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Level 3</span>
            </div>
            <div className="text-lg font-extrabold text-white relative z-10 tracking-tight">
              The Spark
            </div>
          </div>

          {/* Right Cell: Points & Streak */}
          <div className="grid grid-rows-2 gap-2 h-[90px]">
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl px-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award size={14} className="text-[#7c3aed]" />
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Points</span>
              </div>
              <span className="text-sm font-bold text-white">340</span>
            </div>
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl px-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-amber-400" fill="currentColor" />
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wide">Streak</span>
              </div>
              <span className="text-sm font-bold text-white">5 days</span>
            </div>
          </div>
        </div>

        {/* Row 3: 4-col phase pills */}
        <div className="grid grid-cols-4 gap-2 pt-1">
          {/* Module 1 */}
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full bg-[#10b981] rounded-full"></div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-[#10b981] uppercase tracking-wider truncate">Found.</span>
              <CheckCircle size={9} className="text-[#10b981] shrink-0" />
            </div>
          </div>
          
          {/* Module 2 */}
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full bg-slate-700 rounded-full relative overflow-hidden">
               <div className="absolute inset-y-0 left-0 bg-[#7c3aed] w-[70%] rounded-full"></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-white uppercase tracking-wider truncate">Pres.</span>
              <span className="text-[9px] text-[#7c3aed] font-bold shrink-0">7/10</span>
            </div>
          </div>

          {/* Module 3 */}
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full bg-slate-800 rounded-full"></div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider truncate">Expr.</span>
            </div>
          </div>

          {/* Module 4 */}
          <div className="flex flex-col gap-1.5">
            <div className="h-1.5 w-full bg-slate-800 rounded-full"></div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider truncate">Conn.</span>
            </div>
          </div>
        </div>

        {/* Row 4: Lesson Bar */}
        <div className="bg-gradient-to-r from-[#7c3aed]/20 to-slate-800/40 border border-[#7c3aed]/30 rounded-2xl p-3 flex items-center justify-between h-[72px]">
          <div className="flex items-center gap-3 w-2/3 pr-2">
            <div className="bg-[#7c3aed]/20 p-2.5 rounded-xl shrink-0">
              <BookOpen size={18} className="text-[#7c3aed]" />
            </div>
            <div className="min-w-0">
              <div className="text-[9px] text-[#7c3aed] font-bold uppercase tracking-wider mb-0.5">Day 7 Lesson</div>
              <div className="text-[13px] font-bold text-white truncate">The Art of Active Listening</div>
            </div>
          </div>
          <button className="bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-[11px] font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-[#7c3aed]/25 transition-all shrink-0">
            Start Day 7
          </button>
        </div>

        {/* Row 5: 2-col habit grid */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Daily Practice</h3>
            <span className="text-[10px] font-bold text-[#7c3aed]">1/2 Done</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3 h-[110px]">
            {/* Habit 1 - Incomplete */}
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-3 flex flex-col justify-between hover:bg-slate-800/60 transition-colors cursor-pointer">
              <div className="flex items-start justify-between">
                <Circle size={20} className="text-slate-500 shrink-0" />
                <div className="bg-slate-700/50 px-1.5 py-0.5 rounded text-[9px] font-medium text-slate-300">
                  Day 3
                </div>
              </div>
              <h4 className="text-xs font-semibold text-white leading-snug">Morning Confidence Pose</h4>
            </div>

            {/* Habit 2 - Completed */}
            <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-start justify-between relative z-10">
                <CheckCircle size={20} className="text-[#10b981] shrink-0" fill="currentColor" stroke="#0f172a" />
                <div className="bg-[#10b981]/20 px-1.5 py-0.5 rounded text-[9px] font-medium text-[#10b981]">
                  Day 5
                </div>
              </div>
              <h4 className="text-xs font-semibold text-[#10b981] leading-snug line-through opacity-80 relative z-10">Evening Reflection Journal</h4>
            </div>
          </div>
        </div>

        {/* Row 6: View all link */}
        <div className="flex justify-center pt-2 pb-6">
          <button className="text-[11px] font-semibold text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors">
            View all practices <ChevronRight size={12} />
          </button>
        </div>

      </div>

      {/* Bottom Tab Bar */}
      <div className="absolute bottom-0 inset-x-0 h-[84px] bg-slate-900/95 backdrop-blur-md border-t border-slate-800 flex items-center justify-around px-2 pb-5 pt-2">
        <button className="flex flex-col items-center gap-1.5 text-[#7c3aed] w-16">
          <Home size={20} strokeWidth={2.5} />
          <span className="text-[10px] font-semibold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors w-16">
          <BarChart2 size={20} strokeWidth={2} />
          <span className="text-[10px] font-medium">Progress</span>
        </button>
        <button className="flex flex-col items-center gap-1.5 text-slate-500 hover:text-slate-300 transition-colors w-16">
          <User size={20} strokeWidth={2} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </div>
  );
}

export default CockpitDashboard;
