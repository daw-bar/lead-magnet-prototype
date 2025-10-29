import React, { Component } from 'react';
import { Typography } from './Typography';
import { CheckIcon, PlusIcon, TagIcon, ChevronDownIcon, ClockIcon, DollarSignIcon, TrendingDownIcon, ArrowDownIcon, LightbulbIcon } from 'lucide-react';
export const HowItWorksSection = () => {
  return <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Typography variant="h2" className="text-primary mb-4">
            Outbound That Gets Results, in 3 Steps
          </Typography>
        </div>
        {/* Card 1: Generates smart campaign strategies (Copy left, visual right) */}
        <div className="flex flex-col lg:flex-row items-center mb-20 gap-8">
          {/* Copy Section */}
          <div className="w-full lg:w-1/2 lg:pr-8">
            <Typography variant="h3" className="mb-4 text-gray-900">
              Create smart campaign strategies
            </Typography>
            <Typography className="text-lg text-gray-700 mb-6">
              Causo analyzes your product's pain points and creates multiple
              targeting strategies to find companies that need your solution.
            </Typography>
          </div>
          {/* Visual Section - Strategy Generation Interface */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden p-6">
              {/* TOP SECTION - Campaign Strategies */}
              <div className="mb-8">
                {/* Header with sophisticated styling */}
                <div className="flex items-center mb-5">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center mr-3">
                    <LightbulbIcon className="h-5 w-5 text-primary" />
                  </div>
                  <Typography className="font-semibold text-gray-800 text-lg">
                    Campaign Strategies Generated:
                  </Typography>
                </div>
                {/* Three campaign cards stacked VERTICALLY with enhanced styling */}
                <div className="space-y-4">
                  {/* Campaign Card 1 */}
                  <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg bg-yellow-50 flex items-center justify-center mr-3 flex-shrink-0 border border-yellow-100">
                        <svg className="h-5 w-5 text-yellow-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 17.75L5.82798 20.995L7.00698 14.122L2.00098 9.25495L8.90698 8.25495L11.993 2.00195L15.079 8.25495L21.985 9.25495L16.979 14.122L18.158 20.995L12 17.75Z" fill="currentColor" />
                        </svg>
                      </div>
                      <div>
                        <Typography className="text-gray-800 font-medium">
                          Target companies with bad customer service reviews
                        </Typography>
                      </div>
                    </div>
                  </div>
                  {/* Campaign Card 2 */}
                  <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center mr-3 flex-shrink-0 border border-blue-100">
                        <svg className="h-5 w-5 text-blue-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
                        </svg>
                      </div>
                      <div>
                        <Typography className="text-gray-800 font-medium">
                          Target companies rapidly hiring support staff
                        </Typography>
                      </div>
                    </div>
                  </div>
                  {/* Campaign Card 3 */}
                  <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-lg bg-red-50 flex items-center justify-center mr-3 flex-shrink-0 border border-red-100">
                        <svg className="h-5 w-5 text-red-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M2 20H22L12 4L2 20ZM13 18H11V16H13V18ZM13 14H11V10H13V14Z" fill="currentColor" />
                        </svg>
                      </div>
                      <div>
                        <Typography className="text-gray-800 font-medium">
                          Target companies with high churn complaints
                        </Typography>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* BOTTOM SECTION - Pain Points with enhanced styling */}
              <div>
                {/* Header with better styling */}
                <div className="flex items-center mb-4">
                  <Typography className="text-gray-500 text-sm font-medium">
                    Pain Points Analyzed:
                  </Typography>
                </div>
                {/* Three pain point components arranged horizontally with enhanced styling */}
                <div className="grid grid-cols-3 gap-3">
                  {/* Pain Point 1 */}
                  <div className="bg-gray-50 rounded-lg p-3 flex flex-col items-center border border-gray-100 hover:border-gray-200 transition-colors duration-200">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 border border-primary/10">
                      <ClockIcon className="h-5 w-5 text-primary" />
                    </div>
                    <Typography className="text-sm text-gray-700 text-center font-medium">
                      Long response times
                    </Typography>
                  </div>
                  {/* Pain Point 2 */}
                  <div className="bg-gray-50 rounded-lg p-3 flex flex-col items-center border border-gray-100 hover:border-gray-200 transition-colors duration-200">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 border border-primary/10">
                      <DollarSignIcon className="h-5 w-5 text-primary" />
                    </div>
                    <Typography className="text-sm text-gray-700 text-center font-medium">
                      High support costs
                    </Typography>
                  </div>
                  {/* Pain Point 3 */}
                  <div className="bg-gray-50 rounded-lg p-3 flex flex-col items-center border border-gray-100 hover:border-gray-200 transition-colors duration-200">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 border border-primary/10">
                      <TrendingDownIcon className="h-5 w-5 text-primary" />
                    </div>
                    <Typography className="text-sm text-gray-700 text-center font-medium">
                      Customer churn
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Card 2: Find companies (Visual left, copy right) */}
        <div className="flex flex-col-reverse lg:flex-row items-center mb-20 gap-8">
          {/* Visual Section - Search Radar */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden p-6">
              {/* Radar Animation */}
              <div className="relative flex justify-center items-center h-[320px] mb-8">
                {/* Radar Base Circle */}
                <div className="absolute w-64 h-64 rounded-full border border-gray-200 flex items-center justify-center">
                  {/* Pulsing Rings */}
                  <div className="absolute w-full h-full rounded-full border border-primary/20 animate-ping" style={{
                  animationDuration: '3s'
                }}></div>
                  <div className="absolute w-3/4 h-3/4 rounded-full border border-primary/30 animate-ping" style={{
                  animationDuration: '2.5s',
                  animationDelay: '0.5s'
                }}></div>
                  <div className="absolute w-1/2 h-1/2 rounded-full border border-primary/40 animate-ping" style={{
                  animationDuration: '2s',
                  animationDelay: '1s'
                }}></div>
                  {/* Center Icon - Causo Logo */}
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center z-10">
                    <img src="/Vector_%282%29.svg" alt="Causo Logo" className="w-10 h-10" />
                  </div>
                </div>
                {/* Source Icons - Redistributed more evenly */}
                {/* G2 Reviews - Top Right */}
                <div className="absolute" style={{
                top: '15%',
                right: '25%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-1">
                      <span className="font-bold text-blue-600">G2</span>
                    </div>
                    <span className="text-xs font-medium">Reviews</span>
                  </div>
                </div>
                {/* LinkedIn Jobs - Right */}
                <div className="absolute" style={{
                top: '35%',
                right: '15%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-1">
                      <span className="font-bold text-blue-600">in</span>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Jobs
                    </span>
                  </div>
                </div>
                {/* News Articles - Bottom Right */}
                <div className="absolute" style={{
                top: '65%',
                right: '25%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 20H5V19H19V20ZM2 4V11.5C2 11.5 2 13 3.5 13C5 13 5 11.5 5 11.5V4H2ZM10 4V11.5C10 11.5 10 13 11.5 13C13 13 13 11.5 13 11.5V4H10ZM18 4V11.5C18 11.5 18 13 19.5 13C21 13 21 11.5 21 11.5V4H18Z" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Articles
                    </span>
                  </div>
                </div>
                {/* Glassdoor Employee Reviews - Bottom */}
                <div className="absolute" style={{
                top: '85%',
                left: '50%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium">
                      Employee Reviews
                    </span>
                  </div>
                </div>
                {/* Crunchbase Funding - Bottom Left */}
                <div className="absolute" style={{
                top: '65%',
                left: '25%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-purple-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 6V18M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Funding
                    </span>
                  </div>
                </div>
                {/* Company Sites - Left */}
                <div className="absolute" style={{
                top: '35%',
                left: '15%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-yellow-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L1 12H4V22H20V12H23L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Company Sites
                    </span>
                  </div>
                </div>
                {/* Google Maps - Top Left */}
                <div className="absolute" style={{
                top: '15%',
                left: '25%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-red-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Maps
                    </span>
                  </div>
                </div>
                {/* Crawler/Bug - Top */}
                <div className="absolute" style={{
                top: '15%',
                left: '50%'
              }}>
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mb-1">
                      <svg className="w-6 h-6 text-teal-600" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 9C16 10.0609 15.5786 11.0783 14.8284 11.8284C14.0783 12.5786 13.0609 13 12 13C10.9391 13 9.92172 12.5786 9.17157 11.8284C8.42143 11.0783 8 10.0609 8 9M16 9C16 7.9391 15.5786 6.92172 14.8284 6.17157C14.0783 5.42143 13.0609 5 12 5C10.9391 5 9.92172 5.42143 9.17157 6.17157C8.42143 6.92172 8 7.9391 8 9M16 9V13.5M8 9V13.5M20 13.5C20 14.5609 19.5786 15.5783 18.8284 16.3284C18.0783 17.0786 17.0609 17.5 16 17.5M20 13.5C20 12.4391 19.5786 11.4217 18.8284 10.6716C18.0783 9.92143 17.0609 9.5 16 9.5M20 13.5V19M16 17.5C14.9391 17.5 13.9217 17.0786 13.1716 16.3284C12.4214 15.5783 12 14.5609 12 13.5M16 17.5V19M12 13.5C12 14.5609 11.5786 15.5783 10.8284 16.3284C10.0783 17.0786 9.06087 17.5 8 17.5M12 13.5V19M8 17.5C6.93913 17.5 5.92172 17.0786 5.17157 16.3284C4.42143 15.5783 4 14.5609 4 13.5M8 17.5V19M4 13.5C4 12.4391 4.42143 11.4217 5.17157 10.6716C5.92172 9.92143 6.93913 9.5 8 9.5M4 13.5V19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-center">
                      Crawlers
                    </span>
                  </div>
                </div>
              </div>
              {/* Results Bar - Positioned below all icons */}
              <div className="bg-gray-900 text-white p-4 rounded-lg flex justify-between items-center mt-4">
                <Typography className="font-medium text-white">
                  47 companies found with mentions of 'slow support response
                  times'
                </Typography>
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
              </div>
            </div>
          </div>
          {/* Copy Section */}
          <div className="w-full lg:w-1/2 lg:pl-8">
            <Typography variant="h3" className="mb-4 text-gray-900">
              Find companies that actually need your product
            </Typography>
            <Typography className="text-lg text-gray-700">
              Our AI picks the right sources to identify companies showing real
              pain points and intent signals that match what you solve.
            </Typography>
          </div>
        </div>
        {/* Card 3: Handwritten emails (Copy left, visual right) */}
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Copy Section */}
          <div className="w-full lg:w-1/2 lg:pr-8">
            <Typography variant="h3" className="mb-4 text-gray-900">
              Every email feels handwritten
            </Typography>
            <Typography className="text-lg text-gray-700">
              Fully personalized messages rich with context sent to verified
              emails of decision-makers.
            </Typography>
          </div>
          {/* Visual Section - Email Research Component */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
              {/* Email Header */}
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <Typography variant="body-small" className="text-gray-500">
                    To:
                  </Typography>
                  <div className="flex items-center">
                    <Typography className="font-medium mr-2">
                      Sarah Thompson • Goober Inc
                    </Typography>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center">
                      <CheckIcon className="h-3 w-3 mr-1" />
                      VERIFIED
                    </span>
                  </div>
                </div>
              </div>
              {/* Personalization Research */}
              <div className="p-6">
                <div className="mb-4">
                  <Typography variant="h4" className="text-gray-800 mb-4">
                    Personalization Research
                  </Typography>
                  <ul className="space-y-4">
                    {['Goober Inc expanded support team 300% in Q2', 'G2 reviews mention 4+ hour response times', "CEO podcast: 'customer service is our biggest challenge'", 'Glassdoor mentions strained CSM staff'].map((item, index) => <li key={index} className="flex items-start">
                        <div className="h-3 w-3 rounded-full bg-primary mt-1.5 mr-3 flex-shrink-0"></div>
                        <Typography className="text-gray-700">
                          {item}
                        </Typography>
                      </li>)}
                  </ul>
                </div>
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex justify-end">
                    <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg text-sm font-medium flex items-center cursor-default pointer-events-none opacity-90">
                      Generate Emails
                      <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};