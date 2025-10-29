import React from 'react';
import { Recommendation } from '../types/report';
import { CheckIcon, AlertTriangleIcon, ArrowUpRightIcon, CheckCircle2Icon, LockIcon } from 'lucide-react';
interface RecommendationsListProps {
  recommendations: Recommendation[];
  isLocked?: boolean;
}
export const RecommendationsList: React.FC<RecommendationsListProps> = ({
  recommendations,
  isLocked = false
}) => {
  // Limit visible recommendations if locked
  const displayedRecommendations = isLocked ? recommendations.slice(0, 2) : recommendations;
  // Get icon and color for impact level
  const getImpactDetails = (impact: string) => {
    switch (impact) {
      case 'high':
        return {
          icon: <AlertTriangleIcon size={16} />,
          color: '#dc3545',
          label: 'High impact'
        };
      case 'medium':
        return {
          icon: <ArrowUpRightIcon size={16} />,
          color: '#ff5722',
          label: 'Medium impact'
        };
      case 'low':
      default:
        return {
          icon: <CheckIcon size={16} />,
          color: '#6C757D',
          label: 'Low impact'
        };
    }
  };
  return <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Recommendations</h2>
        {isLocked && <div className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium flex items-center gap-1">
            <LockIcon size={14} />
            <span>Preview</span>
          </div>}
      </div>
      {/* Recommendations List */}
      {recommendations.length === 0 ? <div className="text-center py-12 text-gray-500">
          No recommendations available yet.
        </div> : <div className="space-y-4">
          {displayedRecommendations.map((rec, index) => {
        const {
          icon,
          color,
          label
        } = getImpactDetails(rec.impact);
        return <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-gray-900">
                    {rec.title}
                  </h3>
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium" style={{
              backgroundColor: `${color}15`,
              color: color
            }}>
                    {icon}
                    <span>{label}</span>
                  </div>
                </div>
                <p className="text-base text-gray-600 mt-2 mb-4">
                  {rec.description}
                </p>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                    Action Items
                  </h4>
                  <ul className="space-y-2">
                    {rec.actionItems.map((item, i) => <li key={i} className="flex items-start gap-2">
                        <CheckCircle2Icon size={16} className="text-primary mt-1 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>)}
                  </ul>
                </div>
              </div>;
      })}
        </div>}
      {isLocked && <div className="mt-8 p-8 border border-dashed border-gray-300 rounded-2xl bg-gray-100 text-center">
          <LockIcon className="h-6 w-6 text-gray-500 mx-auto mb-3" />
          <p className="text-gray-600 font-medium">
            More recommendations available in full report
          </p>
        </div>}
    </div>;
};