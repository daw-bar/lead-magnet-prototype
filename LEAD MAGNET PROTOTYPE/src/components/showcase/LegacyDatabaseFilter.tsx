import React, { forwardRef } from 'react';
export const LegacyDatabaseFilter = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#e9ecef] rounded-lg p-4 font-['Courier_New',monospace] shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#6c757d]">
          Contact Database
        </h3>
      </div>
      {/* Dropdown menus */}
      <div className="space-y-2 mb-4">
        <div className="border border-[#e9ecef] rounded px-2 py-1.5 text-sm text-[#6c757d] flex justify-between items-center">
          <span>Job Title: VP Customer Success</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        <div className="border border-[#e9ecef] rounded px-2 py-1.5 text-sm text-[#6c757d] flex justify-between items-center">
          <span>Company Size: 100-500</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        <div className="border border-[#e9ecef] rounded px-2 py-1.5 text-sm text-[#6c757d] flex justify-between items-center">
          <span>Industry: SaaS</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {/* Results banner */}
      <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded py-2 px-3">
        <p className="text-sm font-bold text-[#6c757d]">
          10,247 contacts found
        </p>
      </div>
    </div>;
});