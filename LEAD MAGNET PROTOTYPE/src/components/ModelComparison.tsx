import React from 'react';
import { ModelData } from '../types/report';
import { getModelDisplayName } from '../utils/modelDisplay';
interface ModelComparisonProps {
  models: ModelData[];
}
export const ModelComparison: React.FC<ModelComparisonProps> = ({
  models
}) => {
  // Get color based on score - TRAFFIC LIGHT SYSTEM
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981'; // green
    if (score >= 50) return '#F59E0B'; // yellow/amber
    return '#EF4444'; // red
  };
  return <div className="space-y-8 mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Model Insights</h2>
      {/* Model Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {models.map((model, index) => <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-medium text-base text-gray-900 mb-2">
              {getModelDisplayName(model.model)}
            </h3>
            <div className="text-4xl font-black mb-3" style={{
          color: getScoreColor(model.score)
        }}>
              {model.score}
            </div>
            <div className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-700 rounded-full inline-block">
              {model.dataRecency}
            </div>
          </div>)}
      </div>
      {/* Detailed Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="px-4 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-100">
                Model
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-100">
                Score
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-100">
                Strengths
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-100">
                Weaknesses
              </th>
              <th className="px-4 py-4 text-left text-sm font-semibold uppercase tracking-wider text-gray-700 border-b border-gray-100">
                Data Recency
              </th>
            </tr>
          </thead>
          <tbody>
            {models.map((model, index) => <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-4 text-sm font-medium text-gray-900 border-b border-gray-100">
                  {getModelDisplayName(model.model)}
                </td>
                <td className="px-4 py-4 border-b border-gray-100">
                  <span className="text-sm font-bold" style={{
                color: getScoreColor(model.score)
              }}>
                    {model.score}/100
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700 border-b border-gray-100">
                  <ul className="list-disc pl-5 space-y-1">
                    {model.strengths.map((strength, i) => <li key={i}>{strength}</li>)}
                  </ul>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700 border-b border-gray-100">
                  <ul className="list-disc pl-5 space-y-1">
                    {model.weaknesses.map((weakness, i) => <li key={i}>{weakness}</li>)}
                  </ul>
                </td>
                <td className="px-4 py-4 text-sm text-gray-700 border-b border-gray-100">
                  {model.dataRecency}
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
};