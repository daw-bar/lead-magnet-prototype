import React, { forwardRef } from 'react';
export const CausoCampaignGenerator = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#ff5722]/20 rounded-lg p-4 font-sans shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#ff5722]">
          AI Campaign Ideas
        </h3>
      </div>
      {/* Strategy cards */}
      <div className="space-y-2">
        <div className="bg-white border border-[#ff5722]/10 rounded-lg p-2 flex items-center">
          <div className="h-8 w-8 rounded-lg bg-yellow-50 flex items-center justify-center mr-2 border border-yellow-100">
            <svg className="h-4 w-4 text-yellow-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 17.75L5.82798 20.995L7.00698 14.122L2.00098 9.25495L8.90698 8.25495L11.993 2.00195L15.079 8.25495L21.985 9.25495L16.979 14.122L18.158 20.995L12 17.75Z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xs text-gray-800">
            Target companies with bad reviews
          </span>
        </div>
        <div className="bg-white border border-[#ff5722]/10 rounded-lg p-2 flex items-center">
          <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center mr-2 border border-blue-100">
            <svg className="h-4 w-4 text-blue-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xs text-gray-800">
            Companies hiring support staff
          </span>
        </div>
        <div className="bg-white border border-[#ff5722]/10 rounded-lg p-2 flex items-center">
          <div className="h-8 w-8 rounded-lg bg-red-50 flex items-center justify-center mr-2 border border-red-100">
            <svg className="h-4 w-4 text-red-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 20H22L12 4L2 20ZM13 18H11V16H13V18ZM13 14H11V10H13V14Z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xs text-gray-800">High churn complaints</span>
        </div>
      </div>
    </div>;
});