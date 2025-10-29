import React, { forwardRef } from 'react';
export const CausoAISuggestions = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#ff5722]/20 rounded-lg p-4 font-sans shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#ff5722]">
          New Campaign Idea
        </h3>
      </div>
      {/* Suggestion box */}
      <div className="bg-[#ff5722]/5 border border-[#ff5722]/10 rounded-lg p-3 mb-4">
        <p className="text-sm text-gray-800 font-medium mb-2">
          Try targeting: Companies with negative Glassdoor reviews about
          workload
        </p>
        <p className="text-xs text-gray-600">
          Previous overwork campaigns had higher engagement
        </p>
      </div>
      {/* Button */}
      <button className="bg-[#ff5722] text-white rounded-lg px-3 py-2 text-sm font-medium hover:bg-[#ff5722]/90 transition-colors">
        Test This Angle
      </button>
    </div>;
});