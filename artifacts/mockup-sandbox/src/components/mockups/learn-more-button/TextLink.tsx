import React from 'react';
import { BookOpen, Check } from 'lucide-react';

export function TextLink() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center py-10 px-4 font-sans">
      <div className="w-full max-w-[400px] space-y-4">
        
        {/* Active Step Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5">
          <div className="flex gap-4">
            {/* Step Badge */}
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                2
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900 mb-1.5">
                Maintain strong eye contact
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                Eye contact builds trust and shows confidence. Aim for 60-70% eye contact during conversations.
              </p>
              
              {/* Text Link Button */}
              <button 
                className="group flex items-center gap-1 focus:outline-none transition-colors"
                aria-label="Learn more about eye contact"
              >
                <BookOpen size={14} className="text-[#4F46E5] group-hover:text-indigo-700 transition-colors" />
                <span className="text-[13px] font-medium text-[#4F46E5] group-hover:text-indigo-700 border-b border-indigo-400 group-hover:border-indigo-600 transition-colors pb-[1px]">
                  Learn More
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Completed Step Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] p-5 opacity-70">
          <div className="flex gap-4">
            {/* Step Badge */}
            <div className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white">
                <Check size={16} strokeWidth={3} />
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-800 mb-1.5 line-through decoration-gray-300">
                Warm up your voice
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Start with a clear, resonant tone. Practice speaking from your diaphragm for 5 minutes.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
