import React from 'react';
import { ChevronRight, Check } from 'lucide-react';

export function FilledPill() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start pt-12 px-4 w-full font-sans">
      <div className="w-full max-w-[400px] space-y-4">
        
        {/* Active Step Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex gap-3.5 relative overflow-hidden">
          <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 shadow-sm">
            2
          </div>
          
          <div className="flex-1 flex flex-col">
            <h3 className="font-semibold text-gray-900 text-base tracking-tight mb-1">
              Maintain strong eye contact
            </h3>
            <p className="text-[14px] text-gray-600 leading-relaxed mb-3.5">
              Eye contact builds trust and shows confidence. Aim for 60-70% eye contact during conversations.
            </p>
            
            <button className="h-8 px-3.5 rounded-full bg-indigo-50 text-indigo-600 font-semibold text-[13px] flex items-center gap-1 hover:bg-indigo-100 transition-colors w-fit group active:scale-95 duration-200">
              Learn More
              <ChevronRight className="w-[14px] h-[14px] text-indigo-400 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Completed Step Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex gap-3.5">
          <div className="w-7 h-7 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
            <Check className="w-4 h-4" strokeWidth={3} />
          </div>
          
          <div className="flex-1 flex flex-col opacity-60">
            <h3 className="font-semibold text-gray-900 text-base tracking-tight mb-1 line-through decoration-gray-300">
              Stand tall and open
            </h3>
            <p className="text-[14px] text-gray-500 leading-relaxed">
              Uncross your arms and pull your shoulders back. A neutral open posture signals you are receptive.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
