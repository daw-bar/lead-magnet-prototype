/*
  # Fix Database Security Issues

  1. Performance Optimizations
    - Add index for `waitlist_emails.report_id` foreign key (currently unindexed)
    - Remove unused index `idx_reports_status`
    - Remove unused index `idx_waitlist_emails_email`

  2. Security Fixes
    - Fix function `update_updated_at_column` search path to be immutable
    - Set explicit search_path to prevent potential security vulnerabilities

  ## Changes Made
  - Added: Index on `waitlist_emails(report_id)` for foreign key performance
  - Removed: Unused `idx_reports_status` index
  - Removed: Unused `idx_waitlist_emails_email` index
  - Updated: Function `update_updated_at_column` with SECURITY DEFINER and explicit search_path
*/

-- Add missing index for foreign key on waitlist_emails.report_id
CREATE INDEX IF NOT EXISTS idx_waitlist_emails_report_id ON waitlist_emails(report_id);

-- Remove unused indexes
DROP INDEX IF EXISTS idx_reports_status;
DROP INDEX IF EXISTS idx_waitlist_emails_email;

-- Fix function search path security issue
-- Recreate the function with proper security settings
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public;