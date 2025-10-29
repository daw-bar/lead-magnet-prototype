import React, { forwardRef } from 'react';
export const LegacyBulkSend = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#e9ecef] rounded-lg p-4 font-['Courier_New',monospace] shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#6c757d]">
          Campaign Dashboard
        </h3>
      </div>
      {/* Volume slider */}
      <div className="mb-4">
        <label className="block text-xs text-[#6c757d] mb-1">
          Daily Send Volume
        </label>
        <div className="flex items-center">
          <input type="range" min="0" max="100" defaultValue="80" className="w-full h-2 bg-[#e9ecef] rounded-lg appearance-none cursor-pointer" />
        </div>
        <div className="text-right text-xs font-medium text-[#6c757d]">
          1,000 emails/day
        </div>
      </div>
      {/* Metric boxes */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded p-2 text-center">
          <div className="text-xs text-[#6c757d]">Bounced</div>
          <div className="text-sm font-bold text-[#dc3545]">23%</div>
        </div>
        <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded p-2 text-center">
          <div className="text-xs text-[#6c757d]">Opened</div>
          <div className="text-sm font-bold text-[#6c757d]">12%</div>
        </div>
        <div className="bg-[#f8f9fa] border border-[#e9ecef] rounded p-2 text-center">
          <div className="text-xs text-[#6c757d]">Replied</div>
          <div className="text-sm font-bold text-[#6c757d]">1.2%</div>
        </div>
      </div>
      {/* Warning */}
      <div className="flex items-center bg-[#f8d7da] text-[#dc3545] p-2 rounded text-xs">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>Spam Risk</span>
      </div>
    </div>;
});