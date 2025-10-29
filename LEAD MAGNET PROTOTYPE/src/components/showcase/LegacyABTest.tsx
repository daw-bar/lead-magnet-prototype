import React, { forwardRef } from 'react';
export const LegacyABTest = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#e9ecef] rounded-lg p-4 font-['Courier_New',monospace] shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#6c757d]">
          A/B Test Results
        </h3>
      </div>
      {/* Test results */}
      <div className="space-y-3">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-[#6c757d]">Subject line A</span>
            <span className="text-xs font-medium text-[#6c757d]">2.1%</span>
          </div>
          <div className="w-full bg-[#e9ecef] rounded-full h-2">
            <div className="bg-[#6c757d] h-2 rounded-full" style={{
            width: '21%'
          }}></div>
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-[#6c757d]">Subject line B</span>
            <span className="text-xs font-medium text-[#6c757d]">1.8%</span>
          </div>
          <div className="w-full bg-[#e9ecef] rounded-full h-2">
            <div className="bg-[#6c757d] h-2 rounded-full" style={{
            width: '18%'
          }}></div>
          </div>
        </div>
      </div>
    </div>;
});