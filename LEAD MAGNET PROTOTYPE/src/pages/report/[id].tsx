import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Report as ReportType, ModelData } from '../../types/report';
import { ScoreRing } from '../../components/ScoreRing';
import { CriteriaBreakdown } from '../../components/CriteriaBreakdown';
import { ModelComparison } from '../../components/ModelComparison';
import { RecommendationsList } from '../../components/RecommendationsList';
import { EmailGate } from '../../components/EmailGate';
import { Navigation } from '../../components/Navigation';
import { Footer } from '../../components/Footer';
import { LockIcon, SendIcon } from 'lucide-react';
export default function ReportPage() {
  const {
    id
  } = useParams<{
    id: string;
  }>();
  const [report, setReport] = useState<ReportType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  // Decorative paper plane icons
  const paperPlanes = [{
    top: '10%',
    left: '5%',
    size: 24,
    rotation: 30,
    opacity: 0.08
  }, {
    top: '20%',
    right: '8%',
    size: 32,
    rotation: -20,
    opacity: 0.08
  }, {
    top: '40%',
    left: '12%',
    size: 28,
    rotation: 15,
    opacity: 0.08
  }, {
    top: '60%',
    right: '15%',
    size: 20,
    rotation: -30,
    opacity: 0.08
  }, {
    top: '80%',
    left: '20%',
    size: 26,
    rotation: 45,
    opacity: 0.08
  }];
  // Fetch report data
  useEffect(() => {
    const fetchReport = async () => {
      setIsLoading(true);
      setError('');
      try {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-report/${id}`;
        const response = await fetch(apiUrl, {
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
          }
        });
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('Report not found');
          } else if (response.status === 500) {
            throw new Error('Report analysis failed. Please try again.');
          } else {
            throw new Error('Failed to load report');
          }
        }
        const data = await response.json();
        // If report is still processing, poll for updates
        if (data.status === 'processing') {
          setReport(data);
          setIsLoading(false);
          // Poll again in 3 seconds
          setTimeout(fetchReport, 3000);
          return;
        }
        // If report failed
        if (data.status === 'failed') {
          setError('Report analysis failed. Please try again with a different domain.');
          setIsLoading(false);
          return;
        }
        // Report completed successfully
        setReport(data);
        setIsLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch report data');
        console.error('Report fetch error:', err);
        setIsLoading(false);
      }
    };
    if (id) {
      fetchReport();
    }
  }, [id]);
  // Transform model analyses to ModelData format
  const transformedModels = useMemo(() => {
    if (!report || !report.report_data || !report.report_data.model_analyses) return [];
    return report.report_data.model_analyses.map(analysis => {
      const criteriaList = analysis.criteria || [];
      const scores = criteriaList.map(c => c.score || 0);
      const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const strengths = criteriaList.filter(c => c.score >= 70).map(c => c.name).slice(0, 2);
      const weaknesses = criteriaList.filter(c => c.score < 60).map(c => c.name).slice(0, 2);
      const modelName = analysis.model || '';
      let dataRecency = 'Recent';
      if (modelName.includes('gpt') || modelName.includes('gemini') || modelName.includes('claude') || modelName.includes('sonar')) {
        dataRecency = 'Live web access';
      }
      return {
        model: modelName,
        score: avgScore,
        strengths: strengths.length > 0 ? strengths : ['Good overall coverage'],
        weaknesses: weaknesses.length > 0 ? weaknesses : ['Room for improvement'],
        dataRecency
      };
    });
  }, [report]);
  // Get status badge details based on score - TRAFFIC LIGHT SYSTEM
  const getStatusBadge = (score: number) => {
    if (score >= 80) return {
      color: 'bg-green-100 text-green-700',
      text: 'Excellent'
    };
    if (score >= 50) return {
      color: 'bg-yellow-100 text-yellow-700',
      text: 'Good'
    };
    return {
      color: 'bg-red-100 text-red-700',
      text: 'Needs Work'
    };
  };
  // Handle unlock report
  const handleUnlock = () => {
    setIsUnlocked(true);
  };
  if (isLoading && !report) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-12 w-12 text-primary mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-700 font-medium">Loading report data...</p>
        </div>
      </div>;
  }
  if (error) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Failed to Load Report
          </h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="bg-primary text-white py-3 px-6 rounded-full font-medium hover:bg-primary-dark hover:-translate-y-1 hover:shadow-md transition-all duration-150">
            Try Again
          </button>
        </div>
      </div>;
  }
  // Show processing state
  if (report?.status === 'processing') {
    return <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-4xl mx-auto mt-20 text-center px-4 py-12">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#FF6347] mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold mb-2">
            Analyzing your business...
          </h2>
          <p className="text-gray-600">
            Running analysis across Claude, GPT-4, Gemini, and Perplexity
          </p>
        </div>
        <Footer />
      </div>;
  }
  if (!report) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-700 font-medium">No report data available</p>
        </div>
      </div>;
  }

  // Check if report data is incomplete
  const hasIncompleteData = !report.report_data ||
    !report.report_data.model_analyses ||
    !report.report_data.aggregated_criteria ||
    !report.report_data.recommendations;

  if (report.status === 'completed' && hasIncompleteData) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-yellow-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Report Data Incomplete
          </h2>
          <p className="text-gray-700 mb-4">
            This report was marked as completed but the analysis data is missing. Please try creating a new report.
          </p>
          <button onClick={() => window.location.href = '/'} className="bg-primary text-white py-3 px-6 rounded-full font-medium hover:bg-primary-dark hover:-translate-y-1 hover:shadow-md transition-all duration-150">
            Create New Report
          </button>
        </div>
      </div>;
  }
  // Determine if email gate should be shown
  const showEmailGate = !isUnlocked && !report.unlocked_at;
  const statusBadge = getStatusBadge(report.overall_score);
  return <div className="min-h-screen bg-gray-50 relative">
      {/* Decorative Paper Planes */}
      {paperPlanes.map((plane, index) => <div key={index} className="absolute z-0 pointer-events-none" style={{
      top: plane.top,
      left: plane.left,
      right: plane.right,
      transform: `rotate(${plane.rotation}deg)`,
      opacity: plane.opacity
    }}>
          <SendIcon size={plane.size} className="text-primary" />
        </div>)}
      {/* Navigation Header */}
      <Navigation />
      {/* Main content */}
      <main className="py-12 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Report Header */}
          <div className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">
                AI Discoverability Report
              </h1>
              <p className="text-xl text-gray-600">{report.domain}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-full text-sm font-medium ${statusBadge.color}`}>
                {statusBadge.text}
              </div>
              {showEmailGate && <div className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium flex items-center gap-1">
                  <LockIcon size={14} />
                  <span>Preview Mode</span>
                </div>}
            </div>
          </div>
          {/* Overall Score Section - Only show if unlocked */}
          {!showEmailGate && <ScoreRing score={report.overall_score} modelScores={transformedModels} />}
          {/* Criteria Breakdown */}
          <CriteriaBreakdown
            criteria={report.report_data?.aggregated_criteria || []}
            modelAnalyses={report.report_data?.model_analyses || []}
            isLocked={showEmailGate}
          />
          {/* Model Comparison (only if unlocked) */}
          {!showEmailGate && <ModelComparison models={transformedModels} />}
          {/* Recommendations */}
          <RecommendationsList
            recommendations={report.report_data?.recommendations || []}
            isLocked={showEmailGate}
          />
        </div>
      </main>
      {/* Footer */}
      <Footer />
      {/* Email Gate Overlay */}
      {showEmailGate && <EmailGate reportId={report.id} onUnlock={handleUnlock} overallScore={report.overall_score} domainName={report.domain} modelScores={transformedModels} />}
    </div>;
}