import React, { useEffect, useState } from 'react';
import { ModelData } from '../types/report';
import { getModelDisplayName } from '../utils/modelDisplay';
interface ScoreRingProps {
  score: number; // 0-100
  modelScores: ModelData[];
}
export const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  modelScores
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  // SVG circle animation values
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - animatedScore / 100 * circumference;
  // Animate score on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);
  // Get color based on score - TRAFFIC LIGHT SYSTEM
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981'; // green
    if (score >= 50) return '#F59E0B'; // yellow/amber
    return '#EF4444'; // red
  };
  return <div className="flex flex-col md:flex-row items-center gap-8 p-12 bg-white rounded-3xl shadow-sm">
      <div className="relative flex-shrink-0">
        {/* SVG Score Ring */}
        <svg width="280" height="280" className="transform -rotate-90">
          {/* Background circle */}
          <circle cx="140" cy="140" r={radius} stroke="#F8F9FA" strokeWidth="12" fill="none" />
          {/* Progress circle */}
          <circle cx="140" cy="140" r={radius} stroke={getScoreColor(score)} strokeWidth="12" fill="none" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
        </svg>
        {/* Score number in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-black" style={{
          color: getScoreColor(score)
        }}>
            {animatedScore}
          </span>
          <span className="text-sm uppercase tracking-wider text-gray-500 mt-2">
            Overall Score
          </span>
        </div>
      </div>
      {/* Model breakdown */}
      <div className="w-full md:w-auto">
        <h3 className="text-xl font-bold mb-6 text-gray-900">
          Model Breakdown
        </h3>
        <div className="space-y-4">
          {modelScores.map((model, index) => <div key={index} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">
                  {getModelDisplayName(model.model)}
                </span>
                <span className="text-2xl font-bold" style={{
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
        <p className="text-sm text-gray-600 mt-6 max-w-sm">
          AI Discoverability Score based on 10 key criteria across 4 leading AI
          models
        </p>
      </div>
    </div>;
};