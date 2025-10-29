import React, { useState } from 'react';
import { MailIcon } from 'lucide-react';
import { ModelData } from '../types/report';
import { getModelDisplayName } from '../utils/modelDisplay';
interface EmailGateProps {
  reportId: string;
  onUnlock: () => void;
  overallScore: number;
  domainName: string;
  modelScores: ModelData[];
}
export const EmailGate: React.FC<EmailGateProps> = ({
  reportId,
  onUnlock,
  overallScore,
  domainName,
  modelScores
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  // Get color based on score - TRAFFIC LIGHT SYSTEM
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981'; // green
    if (score >= 50) return '#F59E0B'; // yellow/amber
    return '#EF4444'; // red
  };
  // SVG circle animation values
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - overallScore / 100 * circumference;
  const unlockReport = async (reportId: string, email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email format');
    }

    const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/unlock-report`;
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
      },
      body: JSON.stringify({
        email,
        report_id: reportId
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to unlock report');
    }

    return await response.json();
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await unlockReport(reportId, email);
      onUnlock();
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Failed to unlock report');
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-md flex items-center justify-center z-50 px-4 py-16 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-[700px] w-full max-h-[90vh] overflow-y-auto">
        <div className="p-10 sm:p-12">
          {/* TOP SECTION: Score Display (VISIBLE, NOT GATED) */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
              Model Breakdown
            </h3>
            <div className="flex flex-col md:flex-row items-center gap-8 mb-6">
              {/* Left: Circular Score Visualization */}
              <div className="relative flex-shrink-0">
                <svg width="220" height="220" className="transform -rotate-90">
                  {/* Background circle */}
                  <circle cx="110" cy="110" r={radius} stroke="#F8F9FA" strokeWidth="10" fill="none" />
                  {/* Progress circle */}
                  <circle cx="110" cy="110" r={radius} stroke={getScoreColor(overallScore)} strokeWidth="10" fill="none" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                </svg>
                {/* Score number in center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black" style={{
                  color: getScoreColor(overallScore)
                }}>
                    {overallScore}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-gray-500 mt-1">
                    Overall Score
                  </span>
                </div>
              </div>
              {/* Right: Model Scores List */}
              <div className="w-full md:flex-1">
                <div className="space-y-4">
                  {modelScores.map((model, index) => <div key={index} className="space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-900">
                          {getModelDisplayName(model.model)}
                        </span>
                        <span className="text-xl font-bold" style={{
                      color: getScoreColor(model.score)
                    }}>
                          {model.score}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{
                      width: `${model.score}%`,
                      backgroundColor: getScoreColor(model.score)
                    }} />
                      </div>
                    </div>)}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center">
              AI Discoverability Score based on 10 key criteria across 4 leading
              AI models
            </p>
          </div>
          {/* Divider */}
          <div className="border-t border-gray-200 my-10"></div>
          {/* BOTTOM SECTION: Email Form */}
          {/* Sparkles Icon */}
          <div className="flex justify-center mb-6">
            <div className="text-5xl">✨</div>
          </div>
          {/* Main Heading */}
          <h2 className="text-3xl font-bold text-center text-black mb-3">
            Unlock Full Report
          </h2>
          {/* Subheading */}
          <p className="text-base text-[#6B7280] text-center mb-6">
            Get complete insights to improve your AI presence
          </p>
          {/* Bullet Points with Circle Icons */}
          <ul className="space-y-3 mb-6">
            {['10-criteria breakdown of your AI presence', 'Model-by-model insights from 4 leading AI models', 'Source provenance tracking', 'Prioritized action plan to improve your score'].map((benefit, index) => <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  <div className="w-5 h-5 rounded-full border-2 border-[#FF6347]"></div>
                </div>
                <span className="text-sm text-[#1E293B]">{benefit}</span>
              </li>)}
          </ul>
          {/* Email Input Form */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-[#1E293B] mb-2 text-left">
                Email address
              </label>
              <input type="email" id="email" name="email" value={email} onChange={e => setEmail(e.target.value)} className={`w-full px-3 py-3 rounded-lg border ${error ? 'border-red-500' : 'border-[#E5E7EB]'} focus:outline-none focus:ring-2 focus:ring-[#FF6347] focus:border-[#FF6347]`} placeholder="you@example.com" disabled={isSubmitting} required />
              {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
            </div>
            {/* Submit Button */}
            <button type="submit" disabled={isSubmitting || !email} className="w-full bg-[#FF6347] text-white py-4 px-4 rounded-lg font-bold flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed hover:bg-[#E64A19] transition-all duration-150 mt-4">
              {isSubmitting ? <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Unlocking...
                </> : <>
                  <span className="mr-2">📧</span>
                  Get Full Report
                </>}
            </button>
          </form>
          {/* Bottom Disclaimer */}
          <div className="mt-5 text-center space-y-1">
            <p className="text-sm text-[#6B7280] leading-relaxed">
              By entering your email, you'll join the Causo.ai waitlist and get
              this full report.
            </p>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              Cheeky, we know, but at least you get a free report 🎉
            </p>
          </div>
        </div>
      </div>
    </div>;
};