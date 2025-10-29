import React, { forwardRef } from 'react';
export const CausoMultiSource = forwardRef((props, ref) => {
  return <div ref={ref} className="w-[320px] h-[240px] bg-white border border-[#ff5722]/20 rounded-lg p-4 font-sans shadow-sm">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-[14px] font-medium text-[#ff5722]">Data Sources</h3>
      </div>
      {/* Data source icons */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
            <span className="font-bold text-blue-600 text-xs">G2</span>
          </div>
          <span className="text-[10px] text-gray-600">Reviews</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mb-1">
            <span className="font-bold text-blue-600 text-xs">in</span>
          </div>
          <span className="text-[10px] text-gray-600">LinkedIn</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-1">
            <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-[10px] text-gray-600">Glassdoor</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center mb-1">
            <svg className="w-5 h-5 text-purple-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[10px] text-gray-600">Jobs</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mb-1">
            <svg className="w-5 h-5 text-yellow-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L1 12H4V22H20V12H23L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-[10px] text-gray-600">Reviews</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mb-1">
            <svg className="w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor" />
            </svg>
          </div>
          <span className="text-[10px] text-gray-600">Sites</span>
        </div>
      </div>
      {/* Results banner - updated text and reduced font size to fit on one line */}
      <div className="bg-gray-900 text-white py-1.5 px-2 rounded-lg flex justify-between items-center">
        <span className="text-[9px]">
          47 companies with slow response times found
        </span>
        <div className="w-2 h-2 rounded-full bg-[#ff5722] animate-pulse flex-shrink-0 ml-1"></div>
      </div>
    </div>;
});