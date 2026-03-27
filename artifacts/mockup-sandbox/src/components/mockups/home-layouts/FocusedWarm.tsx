import React from 'react';
import { Award, Zap, CheckCircle, Circle, ChevronRight } from 'lucide-react';

export function FocusedWarm() {
  return (
    <div className="w-[390px] h-[844px] bg-white font-sans relative overflow-hidden flex flex-col shadow-2xl border-[8px] border-slate-900 rounded-[40px]">
      
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto hide-scrollbar pb-20 bg-gradient-to-b from-indigo-50/80 via-white to-white">
        
        {/* Header */}
        <div className="py-8 px-5">
          <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">
            Day 7 of 30
          </div>
          <h1 className="text-[26px] font-bold text-slate-900 leading-tight mb-5">
            Good morning, Alex
          </h1>
          
          {/* Stats Strip */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-indigo-100/60 px-3.5 py-1.5 rounded-full">
              <Award size={16} className="text-indigo-600" />
              <div className="flex items-baseline gap-1">
                <span className="text-[14px] font-bold text-indigo-900">320</span>
                <span className="text-[12px] font-medium text-indigo-700">pts</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-amber-100/60 px-3.5 py-1.5 rounded-full">
              <Zap size={16} className="text-amber-600" fill="currentColor" />
              <div className="flex items-baseline gap-1">
                <span className="text-[14px] font-bold text-amber-900">5</span>
                <span className="text-[12px] font-medium text-amber-700">streak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Card */}
        <div className="px-5 mb-7">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-2 left-3 text-[50px] text-indigo-50 font-serif leading-none select-none">
              "
            </div>
            <p className="text-[14px] italic text-slate-700 relative z-10 pl-6 pr-2 leading-relaxed">
              Between stimulus and response there is a space. In that space is our power to choose our response.
            </p>
          </div>
        </div>

        {/* Hero: Lesson Card */}
        <div className="px-5 mb-8">
          <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest">
                  Today's Lesson
                </span>
                <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                  Day 7
                </span>
              </div>
              <h2 className="text-[20px] font-bold text-slate-900 mb-2 leading-tight">
                The Power Pause
              </h2>
              <p className="text-[13px] text-slate-500 leading-relaxed mb-6">
                Master the art of creating deliberate space before speaking to project confidence and gather your thoughts.
              </p>
              
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2">
                Start Lesson <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Daily Practice */}
        <div className="px-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[12px] font-bold text-slate-900 uppercase tracking-widest">Daily Practice</h3>
            <div className="bg-indigo-50 px-2.5 py-0.5 rounded-md text-[12px] font-bold text-indigo-600">
              3/4
            </div>
          </div>
          
          <div className="space-y-3">
            {/* Habit 1 - Completed */}
            <div className="bg-indigo-50/60 rounded-xl py-3 px-4 flex gap-3.5 items-start transition-colors">
              <div className="pt-0.5 shrink-0">
                <CheckCircle size={20} className="text-indigo-600" fill="currentColor" stroke="white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-semibold text-indigo-700 mb-0.5">Morning Alignment</h4>
                <p className="text-[12px] text-slate-500 mb-2 truncate">Stand tall and reset posture</p>
                <div className="flex items-center gap-1.5">
                  <span className="bg-white/80 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">Day 3</span>
                </div>
              </div>
            </div>

            {/* Habit 2 - Completed */}
            <div className="bg-indigo-50/60 rounded-xl py-3 px-4 flex gap-3.5 items-start transition-colors">
              <div className="pt-0.5 shrink-0">
                <CheckCircle size={20} className="text-indigo-600" fill="currentColor" stroke="white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-semibold text-indigo-700 mb-0.5">Voice Warmup</h4>
                <p className="text-[12px] text-slate-500 mb-2 truncate">5 minutes of vocal resonance</p>
                <div className="flex items-center gap-1.5">
                  <span className="bg-white/80 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">Day 5</span>
                </div>
              </div>
            </div>

            {/* Habit 3 - Completed */}
            <div className="bg-indigo-50/60 rounded-xl py-3 px-4 flex gap-3.5 items-start transition-colors">
              <div className="pt-0.5 shrink-0">
                <CheckCircle size={20} className="text-indigo-600" fill="currentColor" stroke="white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-semibold text-indigo-700 mb-0.5">Eye Contact Practice</h4>
                <p className="text-[12px] text-slate-500 mb-2 truncate">Maintain contact during conversations</p>
                <div className="flex items-center gap-1.5">
                  <span className="bg-white/80 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded shadow-sm">Day 6</span>
                </div>
              </div>
            </div>

            {/* Habit 4 - Incomplete */}
            <div className="bg-white rounded-xl py-3 px-4 flex gap-3.5 items-start border border-slate-200 shadow-sm transition-colors cursor-pointer hover:border-indigo-300">
              <div className="pt-0.5 shrink-0">
                <Circle size={20} className="text-slate-300" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-semibold text-slate-900 mb-0.5">The Power Pause</h4>
                <p className="text-[12px] text-slate-500 mb-2 truncate">Use 2-second pauses before replying</p>
                <div className="flex items-center gap-1.5">
                  <span className="bg-slate-100 text-slate-500 text-[11px] font-semibold px-2 py-0.5 rounded">Day 7</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default FocusedWarm;
