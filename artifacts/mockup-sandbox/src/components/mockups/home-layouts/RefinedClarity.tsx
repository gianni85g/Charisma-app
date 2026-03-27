import React from 'react';
import { Zap, ArrowRight, Check, BookOpen, Quote } from 'lucide-react';

export function RefinedClarity() {
  return (
    <div className="w-[390px] h-[844px] bg-white text-[#1F2937] font-sans relative overflow-hidden flex flex-col shadow-2xl border-[8px] border-gray-900 rounded-[40px]">
      
      {/* Content wrapper */}
      <div className="flex-1 px-5 py-8 space-y-6 overflow-y-auto hide-scrollbar pb-20">
        
        {/* Section 1: Greeting & Quote */}
        <section>
          <div className="text-[11px] font-bold tracking-widest text-[#4F46E5] uppercase mb-1">
            Day 7
          </div>
          <h1 className="text-[22px] font-bold text-gray-900 mb-4">
            Good morning, Alex
          </h1>
          
          <div className="border-l-2 border-[#4F46E5] pl-3 py-1">
            <p className="text-[14px] italic text-gray-600 leading-snug">
              "Your posture speaks before you do. Stand tall, and your mind will follow."
            </p>
          </div>
        </section>

        {/* Section 2: Journey Card */}
        <section className="bg-white border border-[#E0E7FF] rounded-2xl p-5 shadow-sm relative overflow-hidden">
          {/* Subtle tint */}
          <div className="absolute inset-0 bg-[#EEF2FF] opacity-30 pointer-events-none"></div>
          
          <div className="relative z-10">
            {/* Top row */}
            <div className="flex justify-between items-center mb-4">
              <span className="text-[13px] font-semibold text-gray-700">Lv.2 · The Aware</span>
              <span className="text-[13px] font-medium text-gray-500">Day 7/30</span>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-4 mb-5">
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Points</span>
                <span className="text-[18px] font-bold text-[#4F46E5]">320</span>
              </div>
              <div className="w-px h-8 bg-gray-200"></div>
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">Streak</span>
                <div className="flex items-center gap-1">
                  <span className="text-[18px] font-bold text-gray-900">5</span>
                  <Zap size={16} className="text-[#F59E0B]" fill="currentColor" />
                </div>
              </div>
            </div>

            {/* Phase bar */}
            <div className="flex gap-1 mb-4">
              <div className="h-[6px] flex-1 bg-[#10B981] rounded-full"></div>
              <div className="h-[6px] flex-1 bg-[#4F46E5] rounded-full relative overflow-hidden">
                 <div className="absolute inset-y-0 right-0 bg-[#E5E7EB] w-[40%]"></div>
              </div>
              <div className="h-[6px] flex-1 bg-[#E5E7EB] rounded-full"></div>
              <div className="h-[6px] flex-1 bg-[#E5E7EB] rounded-full"></div>
            </div>

            {/* Modules */}
            <div className="flex gap-2">
              <div className="px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-medium text-gray-600 bg-white">
                Foundations
              </div>
              <div className="px-3 py-1.5 rounded-lg border border-[#4F46E5]/20 text-[12px] font-bold text-[#4F46E5] bg-[#EEF2FF]">
                Presence
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Today's Lesson */}
        <section className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex gap-4 items-center">
          <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm shrink-0">
            <BookOpen size={20} className="text-[#4F46E5]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-semibold text-[#4F46E5] mb-0.5">Today's Lesson</div>
            <div className="text-[15px] font-bold text-gray-900 truncate">The Power Pause</div>
          </div>
          <button className="bg-[#4F46E5] hover:bg-[#4338CA] text-white p-2.5 rounded-full shadow-sm transition-colors shrink-0">
            <ArrowRight size={16} />
          </button>
        </section>

        {/* Section 4: Daily Practice */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[14px] font-bold text-gray-900">Daily Practice</h2>
            <span className="text-[12px] font-medium text-gray-500">1 of 2 done</span>
          </div>

          <div className="space-y-3">
            {/* Habit 1 - Incomplete */}
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
              <div className="w-[18px] h-[18px] rounded-full border-2 border-gray-300 flex-shrink-0 mt-0.5 cursor-pointer"></div>
              <div className="flex-1">
                <h3 className="text-[14px] font-semibold text-gray-900 mb-1">Align posture in doorway</h3>
                <div className="text-[11px] text-gray-500">Day 7 · The Power Pause</div>
              </div>
            </div>

            {/* Habit 2 - Completed */}
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 flex items-start gap-3">
              <div className="w-[18px] h-[18px] rounded-full border-2 border-[#4F46E5] flex items-center justify-center flex-shrink-0 mt-0.5 cursor-pointer">
                <div className="w-[10px] h-[10px] bg-[#4F46E5] rounded-full"></div>
              </div>
              <div className="flex-1">
                <h3 className="text-[14px] font-semibold text-gray-500 line-through mb-1">Morning vocal warmups</h3>
                <div className="text-[11px] text-gray-400">Day 5 · Voice Resonance</div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center">
             <button className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors">
               <ArrowRight size={18} />
             </button>
          </div>
        </section>

      </div>

      {/* Bottom Nav Placeholder (to match viewport, optional but good for context) */}
      <div className="absolute bottom-0 inset-x-0 h-[84px] bg-white border-t border-gray-200 flex items-center justify-around px-4 pb-6 pt-3">
        <div className="flex flex-col items-center gap-1">
          <div className="w-6 h-6 rounded bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center">
            <div className="w-3 h-3 bg-[#4F46E5] rounded-[3px]"></div>
          </div>
          <div className="text-[10px] font-semibold text-[#4F46E5]">Home</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-6 h-6 rounded text-gray-400 flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-gray-400 rounded-[3px]"></div>
          </div>
          <div className="text-[10px] font-medium text-gray-500">Progress</div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="w-6 h-6 rounded text-gray-400 flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-gray-400 rounded-full"></div>
          </div>
          <div className="text-[10px] font-medium text-gray-500">Profile</div>
        </div>
      </div>
    </div>
  );
}

export default RefinedClarity;
