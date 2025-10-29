export interface Report {
  id: string;
  domain: string;
  overall_score: number;
  status: 'processing' | 'completed' | 'failed';
  unlocked_at: string | null;
  created_at: string;
  report_data: ReportData;
}
export interface ReportData {
  aggregated_criteria: Criterion[];
  model_analyses: ModelAnalysis[];
  recommendations: Recommendation[];
  metadata: {
    completed_at: string;
    total_latency_ms: number;
  };
}
export interface Criterion {
  name: string;
  score: number;
  description?: string;
  answer?: string;
}
export interface ModelAnalysis {
  model: string;
  criteria: Criterion[];
}
export interface Recommendation {
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: string;
  actionItems: string[];
}
export interface ModelData {
  model: string;
  score: number;
  strengths: string[];
  weaknesses: string[];
  dataRecency: string;
}