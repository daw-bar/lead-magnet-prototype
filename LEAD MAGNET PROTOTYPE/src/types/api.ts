// API Request/Response types
export interface CreateReportRequest {
  domain: string;
}
export interface CreateReportResponse {
  id: string;
  domain: string;
  status: 'processing';
  created_at: string;
}
export interface APIError {
  error: string;
  retry_after?: number;
}
export interface ReportProgress {
  completed_models: number;
  total_models: number;
  current_model?: string;
}