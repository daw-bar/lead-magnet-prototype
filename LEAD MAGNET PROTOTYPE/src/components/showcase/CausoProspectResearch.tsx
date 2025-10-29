import React, { forwardRef } from 'react';
export const CausoProspectResearch = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#ff5722]/20 rounded-lg p-4 font-sans shadow-sm">
      {/* Header with checkmark - reduced bottom margin */}
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-[14px] font-medium text-gray-800">
          Sarah Thompson • Goober Inc
        </h3>
        <span className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0.5 rounded-full flex items-center">
          <svg className="w-3 h-3 mr-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span>VERIFIED</span>
        </span>
      </div>
      {/* Bullet points - increased spacing between items */}
      <ul className="space-y-3">
        {['Support team grew 300% Q2', 'G2: 4+ hour response times', 'CEO podcast quote', 'Glassdoor: strained staff', 'Recently added 5 new support managers', 'Twitter complaints about wait times'].map((item, index) => <li key={index} className="flex items-start">
            <div className="h-2 w-2 rounded-full bg-[#ff5722] mt-1.5 mr-2 flex-shrink-0"></div>
            <span className="text-xs text-gray-700">{item}</span>
          </li>)}
      </ul>
    </div>;
});