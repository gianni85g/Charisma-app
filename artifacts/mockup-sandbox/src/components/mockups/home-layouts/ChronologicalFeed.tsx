import React from "react";
import {
  Home,
  BarChart2,
  User,
  Award,
  Zap,
  CheckCircle,
  Circle,
  ChevronRight,
  BookOpen,
} from "lucide-react";

export const ChronologicalFeed = () => {
  return (
    <div className="relative w-[390px] h-[844px] bg-[#0f172a] text-slate-100 overflow-hidden font-sans border border-slate-800 shadow-2xl rounded-[40px]">
      {/* Scrollable Content */}
      <div className="h-full overflow-y-auto pb-24 scrollbar-hide">
        
        {/* Top Navigation & Stats Bar */}
        <div className="flex items-center justify-between px-5 pt-12 pb-4 sticky top-0 bg-[#0f172a]/90 backdrop-blur-md z-10">
          <div>
            <div className="text-[10px] font-bold text-violet-500 tracking-widest uppercase mb-1">
              DAY 7 OF 30
            </div>
            <h1 className="text-xl font-bold text-slate-50 tracking-tight">
              Good morning, Alex
            </h1>
          </div>
          <div className="flex items-center space-x-3 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700">
            <span className="text-xs font-semibold text-slate-300">Lv.3</span>
            <div className="w-[3px] h-[3px] rounded-full bg-slate-600"></div>
            <span className="text-xs font-semibold flex items-center text-slate-300">
              340
              <span className="text-[10px] text-slate-500 ml-0.5">pts</span>
            </span>
            <div className="w-[3px] h-[3px] rounded-full bg-slate-600"></div>
            <span className="text-xs font-bold text-amber-400 flex items-center">
              5<span className="text-[11px] ml-0.5">🔥</span>
            </span>
          </div>
        </div>

        {/* Content Feed */}
        <div className="px-5 space-y-6 mt-2">
          
          {/* Greeting & Subtitles (Feed Item 0) */}
          <div className="space-y-2">
            <p className="text-sm italic text-slate-400 leading-relaxed pr-6">
              "Charisma is not just saying the right things, it's making people feel the right things."
            </p>
            <div className="text-xs font-medium text-slate-500 flex items-center pt-1">
              <span className="text-violet-400/80 mr-1">Phase 2</span> — Presence · 7/10
            </div>
          </div>

          {/* Feed Card 1: Today's Lesson */}
          <div className="w-full bg-gradient-to-br from-violet-600 to-indigo-800 rounded-2xl p-5 shadow-lg shadow-violet-900/20 relative overflow-hidden border border-violet-500/30">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            
            <div className="flex items-center space-x-2 mb-3">
              <div className="bg-white/20 p-1.5 rounded-md">
                <BookOpen size={16} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-violet-100 uppercase tracking-wider">
                Today's Lesson
              </span>
            </div>
            
            <h2 className="text-xl font-bold text-white mb-2 leading-tight">
              The Art of Active Listening
            </h2>
            <p className="text-sm text-violet-200 mb-6 line-clamp-2">
              Learn how to make others feel truly heard and understood.
            </p>
            
            <button className="w-full bg-white text-violet-900 font-bold py-3.5 rounded-xl shadow-md hover:bg-slate-50 transition-colors flex items-center justify-center space-x-2">
              <span>Start Day 7</span>
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Section Divider */}
          <div className="flex items-center space-x-3 pt-2">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Daily Practice</h3>
            <div className="flex-1 h-[1px] bg-slate-800"></div>
          </div>

          {/* Feed Card 2: Incomplete Habit */}
          <div className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl p-4 flex items-center transition-colors active:bg-slate-800">
            <div className="mr-4">
              <div className="w-6 h-6 rounded-full border-2 border-slate-500 flex items-center justify-center">
              </div>
            </div>
            <div className="flex-1">
              <h4 className="text-base font-semibold text-slate-200">Morning Confidence Pose</h4>
              <p className="text-xs text-slate-500 mt-0.5">From Day 3</p>
            </div>
          </div>

          {/* Feed Card 3: Complete Habit */}
          <div className="w-full bg-slate-800/50 border border-emerald-900/30 rounded-2xl p-4 flex items-center transition-colors">
            <div className="mr-4">
              <CheckCircle size={24} className="text-emerald-500" fill="rgba(16, 185, 129, 0.2)" />
            </div>
            <div className="flex-1">
              <h4 className="text-base font-semibold text-slate-300 line-through decoration-slate-500">
                Evening Reflection Journal
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">From Day 5</p>
            </div>
          </div>

          {/* View All Link */}
          <div className="pt-2 pb-8 flex justify-center">
            <button className="text-sm font-medium text-violet-400 flex items-center space-x-1 hover:text-violet-300">
              <span>View all practices</span>
              <ChevronRight size={14} />
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Tab Bar */}
      <div className="absolute bottom-0 w-full bg-[#0f172a]/95 backdrop-blur-lg border-t border-slate-800 px-6 py-4 flex justify-between items-center pb-8 z-20">
        <div className="flex flex-col items-center space-y-1 text-violet-500">
          <Home size={22} className="stroke-[2.5]" />
          <span className="text-[10px] font-semibold">Home</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-slate-500 hover:text-slate-400">
          <BarChart2 size={22} className="stroke-[2.5]" />
          <span className="text-[10px] font-semibold">Progress</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-slate-500 hover:text-slate-400">
          <User size={22} className="stroke-[2.5]" />
          <span className="text-[10px] font-semibold">Profile</span>
        </div>
      </div>
    </div>
  );
};

export default ChronologicalFeed;
