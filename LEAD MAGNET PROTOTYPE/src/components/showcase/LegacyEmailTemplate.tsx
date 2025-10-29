import React, { forwardRef } from 'react';
export const LegacyEmailTemplate = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#e9ecef] rounded-lg p-4 font-['Courier_New',monospace] shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#6c757d]">
          Email Template Editor
        </h3>
      </div>
      {/* Template content */}
      <div className="border border-[#e9ecef] rounded p-3 mb-3 text-xs text-[#6c757d] h-32 overflow-y-auto">
        <p>Hello {'{{First Name}}'}, </p>
        <p className="mt-2">
          I hope this email finds you well. I wanted to reach out because I saw
          that {'{{Company}}'} is in the {'{{Industry}}'} space, and I thought
          our solution might be a good fit.
        </p>
        <p className="mt-2">
          Do you have 15 minutes to chat this week about how we can help you
          {'{{Value Proposition}}'}?
        </p>
        <p className="mt-2">Best regards,</p>
        <p>{'{{User Name}}'}</p>
      </div>
      {/* Variables */}
      <div className="flex flex-wrap gap-1">
        <span className="bg-[#e9ecef] text-[#6c757d] px-1.5 py-0.5 rounded text-[10px]">
          {'{{First Name}}'}
        </span>
        <span className="bg-[#e9ecef] text-[#6c757d] px-1.5 py-0.5 rounded text-[10px]">
          {'{{Company}}'}
        </span>
        <span className="bg-[#e9ecef] text-[#6c757d] px-1.5 py-0.5 rounded text-[10px]">
          {'{{Industry}}'}
        </span>
        <span className="bg-[#e9ecef] text-[#6c757d] px-1.5 py-0.5 rounded text-[10px]">
          {'{{Value Proposition}}'}
        </span>
      </div>
    </div>;
});