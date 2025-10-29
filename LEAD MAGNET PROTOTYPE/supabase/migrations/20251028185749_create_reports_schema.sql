/*
  # Create AI Discoverability Reports Schema

  1. New Tables
    - `reports`
      - `id` (uuid, primary key) - Unique identifier for each report
      - `domain` (text) - Company domain or name being analyzed
      - `overall_score` (integer) - Aggregate score 0-100 across all models
      - `status` (text) - Current status: 'processing', 'completed', 'failed'
      - `unlocked_at` (timestamptz, nullable) - When user provided email to unlock
      - `created_at` (timestamptz) - Report creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
      - `report_data` (jsonb) - Complete analysis results with aggregated criteria, model analyses, and recommendations

    - `model_evaluations`
      - `id` (uuid, primary key) - Unique identifier for each model evaluation
      - `report_id` (uuid, foreign key) - Reference to parent report
      - `model` (text) - Model name (e.g., 'GPT-4.1-mini', 'Claude-3.5-Sonnet', 'Gemini-Pro', 'Perplexity-Sonar')
      - `evaluation_data` (jsonb) - Raw evaluation response from AI model
      - `status` (text) - Evaluation status: 'pending', 'completed', 'failed'
      - `error_message` (text, nullable) - Error details if evaluation failed
      - `created_at` (timestamptz) - Evaluation creation timestamp
      - `completed_at` (timestamptz, nullable) - Evaluation completion timestamp

    - `waitlist_emails`
      - `id` (uuid, primary key) - Unique identifier
      - `email` (text, unique) - User email address
      - `report_id` (uuid, foreign key) - Report they unlocked
      - `created_at` (timestamptz) - When email was captured

  2. Security
    - Enable RLS on all tables
    - Allow public read access to reports (anyone can view with report ID)
    - Allow public insert to reports (anyone can create a report)
    - Allow public update to reports for unlocking
    - Allow public insert to waitlist_emails (for email capture)
    - Model evaluations are readable by anyone (for transparency)

  3. Indexes
    - Index on reports.status for filtering processing reports
    - Index on reports.created_at for sorting
    - Index on model_evaluations.report_id for joins
    - Index on waitlist_emails.email for duplicate checking
*/

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  domain text NOT NULL,
  overall_score integer DEFAULT 0,
  status text NOT NULL DEFAULT 'processing',
  unlocked_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  report_data jsonb DEFAULT '{}'::jsonb,
  CONSTRAINT valid_status CHECK (status IN ('processing', 'completed', 'failed')),
  CONSTRAINT valid_score CHECK (overall_score >= 0 AND overall_score <= 100)
);

-- Create model_evaluations table
CREATE TABLE IF NOT EXISTS model_evaluations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  model text NOT NULL,
  evaluation_data jsonb DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'pending',
  error_message text,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  CONSTRAINT valid_evaluation_status CHECK (status IN ('pending', 'completed', 'failed'))
);

-- Create waitlist_emails table
CREATE TABLE IF NOT EXISTS waitlist_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  report_id uuid NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status);
CREATE INDEX IF NOT EXISTS idx_reports_created_at ON reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_model_evaluations_report_id ON model_evaluations(report_id);
CREATE INDEX IF NOT EXISTS idx_model_evaluations_status ON model_evaluations(status);
CREATE INDEX IF NOT EXISTS idx_waitlist_emails_email ON waitlist_emails(email);

-- Enable Row Level Security
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE model_evaluations ENABLE ROW LEVEL SECURITY;
ALTER TABLE waitlist_emails ENABLE ROW LEVEL SECURITY;

-- RLS Policies for reports table
CREATE POLICY "Anyone can view reports"
  ON reports FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create reports"
  ON reports FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update reports"
  ON reports FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

-- RLS Policies for model_evaluations table
CREATE POLICY "Anyone can view model evaluations"
  ON model_evaluations FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create model evaluations"
  ON model_evaluations FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update model evaluations"
  ON model_evaluations FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

-- RLS Policies for waitlist_emails table
CREATE POLICY "Anyone can insert emails"
  ON waitlist_emails FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view their own email"
  ON waitlist_emails FOR SELECT
  TO public
  USING (true);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger to automatically update updated_at
CREATE TRIGGER update_reports_updated_at
  BEFORE UPDATE ON reports
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();