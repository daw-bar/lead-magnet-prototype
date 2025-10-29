import React, { useState } from 'react';
import { Criterion, ModelAnalysis } from '../types/report';
import { InfoIcon, LockIcon } from 'lucide-react';
import { getModelDisplayName } from '../utils/modelDisplay';
interface CriteriaBreakdownProps {
  criteria: Criterion[];
  modelAnalyses: ModelAnalysis[];
  isLocked?: boolean;
}
export const CriteriaBreakdown: React.FC<CriteriaBreakdownProps> = ({
  criteria,
  modelAnalyses,
  isLocked = false
}) => {
  const [activeInfoCard, setActiveInfoCard] = useState<string | null>(null);
  // Get color based on score - TRAFFIC LIGHT SYSTEM
  const getBadgeColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-700';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };
  // Get progress color based on score - TRAFFIC LIGHT SYSTEM
  const getProgressColor = (score: number) => {
    if (score >= 80) return '#10B981'; // green
    if (score >= 50) return '#F59E0B'; // yellow/amber
    return '#EF4444'; // red
  };
  // Get status label based on score
  const getStatusLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 50) return 'Good';
    return 'Needs Work';
  };
  // Limit visible criteria if locked
  const displayedCriteria = isLocked ? criteria.slice(0, 3) : criteria;
  // Get model analysis for a specific criterion
  const getModelAnalysisForCriterion = (criterionName: string) => {
    return modelAnalyses.map(analysis => {
      const criterionData = analysis.criteria.find(c => c.name === criterionName);
      return {
        model: analysis.model,
        score: criterionData?.score || 0,
        answer: criterionData?.answer || 'No data available'
      };
    });
  };
  return <div className="mb-16 mt-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Score Breakdown</h2>
        {isLocked && <div className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium flex items-center gap-1">
            <LockIcon size={14} />
            <span>Showing 3 of 10</span>
          </div>}
      </div>
      {criteria.length === 0 ? <div className="text-center py-12 text-gray-500">
          No criteria data available yet.
        </div> : <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedCriteria.map((criterion, index) => <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1" onMouseEnter={() => setActiveInfoCard(criterion.name)} onMouseLeave={() => setActiveInfoCard(null)}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900">
                  {criterion.name}
                </h3>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(criterion.score)}`}>
                  {getStatusLabel(criterion.score)}
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3 mb-4">
                {criterion.description}
              </p>
              <div className="mt-2">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Score</span>
                  <span className="font-medium">{criterion.score}/100</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{
              width: `${criterion.score}%`,
              backgroundColor: getProgressColor(criterion.score)
            }} />
                </div>
              </div>
              <div className="mt-3 flex justify-end relative">
                <button className="text-gray-500 hover:text-gray-700 transition-colors p-1" aria-label="View model details">
                  <InfoIcon size={14} />
                </button>
                {activeInfoCard === criterion.name && <div className="absolute bottom-full right-0 mb-2 bg-white shadow-xl rounded-xl p-4 z-10 w-[300px]">
                    <h4 className="font-bold text-sm mb-2">Model Breakdown</h4>
                    <div className="space-y-3">
                      {getModelAnalysisForCriterion(criterion.name).map((analysis, idx) => <div key={idx} className="text-sm">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">
                                {getModelDisplayName(analysis.model)}
                              </span>
                              <span className="font-bold" style={{
                    color: getProgressColor(analysis.score)
                  }}>
                                {analysis.score}
                              </span>
                            </div>
                            <p className="text-gray-600 text-xs mt-1">
                              {analysis.answer}
                            </p>
                          </div>)}
                    </div>
                  </div>}
              </div>
            </div>)}
        </div>}
      {isLocked && <div className="mt-8 p-8 border border-dashed border-gray-300 rounded-2xl bg-gray-100 text-center">
          <LockIcon className="h-6 w-6 text-gray-500 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">
            7 more criteria available in full report
          </p>
        </div>}
    </div>;
};