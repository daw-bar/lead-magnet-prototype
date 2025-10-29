import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchIcon, BrainCircuitIcon, RefreshCwIcon, TrendingUpIcon, TargetIcon, CheckCircleIcon, ClipboardListIcon } from 'lucide-react';
import { FloatingIcons } from '../components/FloatingIcons';
export default function Index() {
  const [domain, setDomain] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain || !domain.trim()) {
      setError('Please enter a valid domain');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-report`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          domain: domain.trim()
        })
      });
      if (!response.ok) {
        if (response.status === 400) {
          throw new Error('Invalid domain format');
        } else if (response.status === 429) {
          throw new Error('Too many requests. Please try again later.');
        } else {
          throw new Error('Failed to start analysis. Please try again.');
        }
      }
      const data = await response.json();
      if (!data.id) {
        throw new Error('Invalid response from server');
      }
      // Navigate to report page with real ID from backend
      navigate(`/report/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  return <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Hero Section */}
      <section className="py-20 px-4 relative z-10 animate-fadeInUp pt-36 bg-white">
        <div className="relative">
          {/* Floating Icons Background */}
          <FloatingIcons />
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-black mb-6 tracking-tight leading-tight max-w-[900px] mx-auto">
              Check what AI sees about your business.
            </h1>
            <p className="text-xl text-[#6B7280] mb-12 max-w-[800px] mx-auto leading-relaxed">
              Find out exactly what ChatGPT, Claude, Gemini, and Perplexity know
              about your business, and how to be more visible to LLMs.
            </p>
            <div className="max-w-[800px] mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-grow">
                    <input type="text" value={domain} onChange={e => setDomain(e.target.value)} placeholder="Enter your company domain or name" className="w-full px-6 py-4 text-lg rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FF6347] focus:border-[#FF6347] font-medium" disabled={isLoading} />
                    {error && <div className="mt-2 text-red-600 text-sm text-left">
                        {error}
                      </div>}
                  </div>
                  <button type="submit" disabled={!domain || isLoading} className="bg-[#FF6347] text-white py-4 px-8 rounded-full font-semibold flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-2xl hover:scale-[1.02] transition-all duration-200">
                    {isLoading ? <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                      </> : <>
                        <SearchIcon className="mr-2 h-5 w-5" />
                        Run AI Discoverability Audit
                      </>}
                  </button>
                </form>
                <p className="text-sm text-slate-500 mt-4 text-center">
                  Example: causo.ai or Causo Inc.
                </p>
              </div>
              {/* 100% Free Badge */}
              <div className="flex justify-center mt-6">
                <div className="bg-[#FF6347] px-6 py-3 rounded-full shadow-lg">
                  <p className="text-white font-bold text-lg">100% free</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Comprehensive AI Visibility Analysis Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-black text-center text-black mb-16">
            Comprehensive AI Visibility Analysis
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
            {/* Card 1: Your Overall Score */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-8 hover:border-[#FF6347] transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <TargetIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                Your Overall Score
              </h3>
              <p className="text-base text-slate-600">
                0-100 rating with per-model breakdown across ChatGPT, Claude,
                Gemini, and Perplexity.
              </p>
            </div>
            {/* Card 2: 10-Criteria Breakdown */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-8 hover:border-[#FF6347] transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <CheckCircleIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                10-Criteria Breakdown
              </h3>
              <p className="text-base text-slate-600">
                Find out exactly what works and what doesn't.
              </p>
            </div>
            {/* Card 3: Where AI Finds You */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-8 hover:border-[#FF6347] transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <SearchIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                Where AI Finds You
              </h3>
              <p className="text-base text-slate-600">
                Exact sources each model discovered: websites, profiles,
                articles, mentions.
              </p>
            </div>
            {/* Card 4: Your Action Plan */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center hover:shadow-2xl hover:-translate-y-8 hover:border-[#FF6347] transition-all duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <ClipboardListIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                Your Action Plan
              </h3>
              <p className="text-base text-slate-600">
                Prioritized recommendations ranked by impact with specific
                action items.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Our 10-Criteria Evaluation Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-black text-center text-black mb-6">
            Our 10-Criteria Evaluation
          </h2>
          <p className="text-lg text-[#6B7280] text-center mb-16 max-w-4xl mx-auto">
            We test how well AI models can discover and understand your business
            by evaluating them across 10 key dimensions. Each dimension gets
            scored 0-100 based on what the models actually find.
          </p>
          {/* Compact 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-6xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🏢</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Company Identity Recognition
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Can AI models identify your company name and explain what
                    you do?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">📊</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Category & One-Liner
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Do they accurately categorize your business and state your
                    value proposition?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">💎</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Value Proposition Understanding
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Can they articulate what makes you uniquely valuable?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🎯</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    ICP Recognition
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Do they know who your ideal customers are?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 5 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🛠️</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Product/Features Awareness
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Can they describe your specific products and key features?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 6 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">💰</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Pricing Awareness
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Can they find and explain your pricing model?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 7 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">⭐</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Social Proof Detection
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Do they surface testimonials, reviews, or case studies?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 8 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🌍</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Geographic Context
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Can they identify which markets you serve?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 9 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">📅</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Information Recency
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Is their information current or outdated?
                  </p>
                </div>
              </div>
            </div>
            {/* Card 10 */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">🔗</span>
                <div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    Source Diversity
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Are they pulling from multiple sources or just one?
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* Bottom Note - Updated to match screenshot style */}
          <div className="bg-gray-900 rounded-xl p-6 border-l-4 border-[#FF6347] shadow-lg mt-12 max-w-4xl mx-auto">
            <div className="flex items-center">
              <div className="text-[#FF6347] mr-3 text-2xl font-mono">
                /&gt;
              </div>
              <p className="text-white font-medium text-lg">
                Your overall score is the average across all 10 criteria and 4
                models.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 3 Feature Cards Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Cross-Model Analysis */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <BrainCircuitIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                Cross-Model Analysis
              </h3>
              <p className="text-base text-slate-600">
                4 leading AI models search for your business. See how each one
                scores you differently.
              </p>
            </div>
            {/* Card 2: 3-Stage Process */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <RefreshCwIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                3-Stage Process
              </h3>
              <p className="text-base text-slate-600">
                Recall → Analyze → Reflect. From discovery to actionable
                recommendations.
              </p>
            </div>
            {/* Card 3: 10 Scored Dimensions */}
            <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <TrendingUpIcon className="h-12 w-12 text-primary" strokeWidth={2} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-black">
                10 Scored Dimensions
              </h3>
              <p className="text-base text-slate-600">
                Each criterion scored 0-100. Know exactly where you're strong
                and where you have gaps.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Built by Causo Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-[800px] mx-auto">
          <div className="bg-black rounded-3xl p-16 shadow-2xl">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <img src="/Group_1.svg" alt="Causo Logo" className="h-14" />
            </div>
            {/* Subheading */}
            <p className="text-xl font-medium text-white text-center mb-6">
              Causo helps AI-native founders achieve distribution velocity that
              matches their product velocity.
            </p>
            {/* Body Text */}
            <p className="text-base text-gray-300 leading-relaxed text-center max-w-[600px] mx-auto mb-8">
              This free AI Discoverability Checker is one of our tools helping
              you optimize how AI systems discover, understand, and recommend
              your business.
            </p>
            {/* Bullet Points */}
            <div className="space-y-4 mb-10 max-w-[600px] mx-auto">
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl font-bold flex-shrink-0">
                  ✓
                </span>
                <div>
                  <span className="text-white font-bold">
                    For founders shipping fast
                  </span>
                  <span className="text-gray-400">
                    {' '}
                    - If you're building in public, AI models need to keep up
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl font-bold flex-shrink-0">
                  ✓
                </span>
                <div>
                  <span className="text-white font-bold">
                    Research-powered outreach
                  </span>
                  <span className="text-gray-400">
                    {' '}
                    - Our main product finds buyers while you build
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-primary text-xl font-bold flex-shrink-0">
                  ✓
                </span>
                <div>
                  <span className="text-white font-bold">
                    Built for AI-native companies
                  </span>
                  <span className="text-gray-400">
                    {' '}
                    - We understand your distribution challenges
                  </span>
                </div>
              </div>
            </div>
            {/* Button */}
            <div className="flex justify-center">
              <button onClick={() => navigate('/')} className="px-8 py-3.5 text-base text-primary font-medium rounded-lg border-2 border-primary bg-transparent hover:bg-primary hover:text-white transition-all duration-200">
                Learn More About Causo
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-black text-black mb-6">
            See How AI Models Actually See Your Business
          </h2>
          <p className="text-xl text-[#6B7280] mb-12">
            100% free. Takes 2 minutes. Get your complete AI discoverability
            audit with model-by-model scoring, 10-criteria breakdown, and
            actionable recommendations.
          </p>
          <div className="max-w-[800px] mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-grow">
                <input type="text" value={domain} onChange={e => setDomain(e.target.value)} placeholder="Enter your company domain or name" className="w-full px-6 py-4 text-lg rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FF6347] focus:border-[#FF6347] font-medium border border-gray-200" disabled={isLoading} />
              </div>
              <button type="submit" disabled={!domain || isLoading} className="bg-[#FF6347] text-white py-4 px-8 rounded-full font-semibold flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed hover:shadow-2xl hover:scale-[1.02] transition-all duration-200">
                {isLoading ? <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </> : <>
                    <SearchIcon className="mr-2 h-5 w-5" />
                    Run AI Discoverability Audit
                  </>}
              </button>
            </form>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-[#1E293B] py-8 px-4">
        <div className="max-w-7xl mx-auto flex justify-start">
          <div className="flex flex-col">
            <div>
              <img src="/Group_1.svg" alt="Causo Logo" className="h-7" />
            </div>
            <div className="mt-2">
              <p className="text-white/60 text-sm">
                Find buyers while you build. © Causo 2025
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>;
}