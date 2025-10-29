import React from 'react';
import { Button } from './Button';
import { SendIcon } from 'lucide-react';
export const HeroSection = () => {
  return <section className="relative pt-20 pb-8 sm:pb-16 md:pb-16 px-4 sm:px-6 lg:px-8 bg-white flex flex-col items-center justify-center min-h-[90vh] sm:min-h-screen overflow-hidden">
      {/* Radiating, interrupted line design */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
        <svg width="800" height="800" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Inner circles */}
          <circle cx="400" cy="400" r="100" stroke="#ff5722" strokeOpacity="0.1" strokeWidth="1" />
          <circle cx="400" cy="400" r="150" stroke="#ff5722" strokeOpacity="0.08" strokeWidth="1" />
          {/* Radiating lines - interrupted/dashed */}
          {Array.from({
          length: 36
        }).map((_, i) => {
          const angle = i * 10 * Math.PI / 180;
          const x1 = 400 + Math.cos(angle) * 180;
          const y1 = 400 + Math.sin(angle) * 180;
          const x2 = 400 + Math.cos(angle) * 350;
          const y2 = 400 + Math.sin(angle) * 350;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#6C757D" strokeOpacity="0.15" strokeWidth="1.5" strokeDasharray="6 8" />;
        })}
          {/* Outer circle */}
          <circle cx="400" cy="400" r="280" stroke="#6C757D" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="6 8" />
        </svg>
      </div>
      {/* Paper Planes with Trails - Left Side */}
      {/* Bottom Left */}
      <div className="absolute bottom-[33%] left-[22%]">
        <svg className="absolute -z-10 left-0 top-0" width="120" height="60" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 L110 45" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-8 w-8 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'rotate(12deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Middle Left */}
      <div className="absolute top-[42%] left-[27%]">
        <svg className="absolute -z-10 left-0 top-0" width="100" height="60" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 L90 38" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-7 w-7 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'rotate(5deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Top Left */}
      <div className="absolute top-[28%] left-[18%]">
        <svg className="absolute -z-10 left-0 top-0" width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 L130 55" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-8 w-8 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'rotate(18deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Additional Left Plane */}
      <div className="absolute top-[55%] left-[15%]">
        <svg className="absolute -z-10 left-0 top-0" width="130" height="60" viewBox="0 0 130 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 30 L120 25" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-6 w-6 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'rotate(-5deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Paper Planes with Trails - Right Side (Mirrored) */}
      {/* Bottom Right */}
      <div className="absolute bottom-[36%] right-[26%]">
        <svg className="absolute -z-10 right-0 top-0" width="120" height="60" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 L110 45" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-8 w-8 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'scale(-1, 1) rotate(-12deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Middle Right */}
      <div className="absolute top-[38%] right-[32%]">
        <svg className="absolute -z-10 right-0 top-0" width="100" height="60" viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 L100 38" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-7 w-7 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'scale(-1, 1) rotate(-5deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Top Right */}
      <div className="absolute top-[25%] right-[21%]">
        <svg className="absolute -z-10 right-0 top-0" width="140" height="60" viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 L140 70" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-8 w-8 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'scale(-1, 1) rotate(40deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Additional Right Plane */}
      <div className="absolute top-[52%] right-[19%]">
        <svg className="absolute -z-10 right-0 top-0" width="115" height="60" viewBox="0 0 115 60" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 30 L105 25" stroke="#6C757D" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        </svg>
        <svg className="h-6 w-6 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{
        transform: 'scale(-1, 1) rotate(5deg)'
      }}>
          <path d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {/* Main content */}
      <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-16 relative z-10">
        <h1 className="text-5xl md:text-6xl font-black mb-4 sm:mb-6 text-[#ff5722]">
          More 'hello,' less 'hell no'.
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-6 sm:mb-10 max-w-2xl mx-auto">
          Have a quick chat about your product and let{' '}
          <span className="font-bold text-primary">Causo</span> connect you with
          ideal customers.
        </p>
        <div id="waitlist-button">
          <Button variant="primary" size="large">
            Join the Waitlist
          </Button>
        </div>
      </div>
      {/* Dashboard Mockup */}
      <div className="w-full max-w-4xl mx-auto relative z-10">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200">
          {/* Browser-like header */}
          <div className="bg-gray-100 px-4 py-2 border-b border-gray-200 flex items-center">
            <div className="flex space-x-2 mr-4">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 flex justify-center">
              <span className="font-medium text-gray-700 text-sm md:text-base truncate">
                Causo AI Sales Agent
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative hidden sm:block">
                <div className="w-6 h-6 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">3</span>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="ml-2 text-sm font-medium text-gray-700 hidden sm:inline">
                  Alex Chen
                </span>
              </div>
            </div>
          </div>
          {/* Dashboard Content */}
          <div className="p-3 sm:p-4 md:p-6">
            {/* Recommendation Section */}
            <div className="mb-6 md:mb-8">
              <div className="flex items-center mb-3 md:mb-4">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mr-2 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-800 text-sm sm:text-base">
                  Causo Recommendation
                </span>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-start">
                  <div className="mb-3 sm:mb-0 sm:mr-4 flex-shrink-0 flex justify-center sm:mt-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <SendIcon className="h-5 w-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1 text-sm sm:text-base">
                      Target YC Winter 2025 Graduates
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Companies are now 3 months post-Demo Day and finalizing
                      their tech stacks. Based on funding patterns, targeting YC
                      startups at this stage increases response rates by 31%.
                    </p>
                    <div className="mt-3 flex justify-end">
                      <button className="bg-primary text-white px-3 sm:px-4 py-1 rounded-md text-xs sm:text-sm font-medium flex items-center">
                        Review & Launch
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Performance Metrics */}
            <div className="mb-6 md:mb-8">
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-3 md:mb-4">
                Performance Metrics
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">
                    Emails Sent (30d)
                  </div>
                  <div className="flex items-end">
                    <div className="text-base sm:text-2xl font-bold text-gray-900">
                      182
                    </div>
                    <div className="ml-2 text-xs font-medium text-green-600 flex items-end self-end pb-1">
                      +18%
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">
                    Reply Rate
                  </div>
                  <div className="flex items-end">
                    <div className="text-base sm:text-2xl font-bold text-gray-900">
                      32.4%
                    </div>
                    <div className="ml-2 text-xs font-medium text-green-600 flex items-end self-end pb-1">
                      +8.2%
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">
                    Meetings Booked
                  </div>
                  <div className="flex items-end">
                    <div className="text-base sm:text-2xl font-bold text-gray-900">
                      27
                    </div>
                    <div className="ml-2 text-xs font-medium text-green-600 flex items-end self-end pb-1">
                      +15%
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="text-xs sm:text-sm text-gray-600 mb-1">
                    Active Campaigns
                  </div>
                  <div className="flex items-end">
                    <div className="text-base sm:text-2xl font-bold text-gray-900">
                      3
                    </div>
                    <div className="ml-2 text-xs font-medium text-green-600 flex items-center self-end pb-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 mr-1 flex-shrink-0"></span>
                      <span>All Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Recent Activity */}
            <div>
              <h3 className="text-base sm:text-lg font-medium text-gray-800 mb-3 md:mb-4">
                Recent Activity
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="flex mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-green-100 flex items-center justify-center mr-2 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-gray-800">
                        Positive response
                      </div>
                      <div className="text-xs text-gray-600">
                        from Sarah at TechFlow
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">2 min ago</div>
                </div>
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="flex mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-gray-800">
                        Opened email
                      </div>
                      <div className="text-xs text-gray-600">
                        James at StartupXYZ
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">18 min ago</div>
                </div>
                <div className="bg-gray-50 p-2 sm:p-4 rounded-lg border border-gray-200">
                  <div className="flex mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-purple-100 flex items-center justify-center mr-2 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600" viewBox="0 0 20 20" fill="currentColor" style={{
                      position: 'relative'
                    }}>
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-medium text-gray-800">
                        Demo scheduled
                      </div>
                      <div className="text-xs text-gray-600">
                        with Lisa at GrowthCorp
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">1 hr ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};