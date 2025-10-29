import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    if (req.method !== 'GET') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        {
          status: 405,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const url = new URL(req.url);
    const reportId = url.pathname.split('/').pop();

    if (!reportId) {
      return new Response(
        JSON.stringify({ error: 'Report ID is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch report
    const { data: report, error: reportError } = await supabase
      .from('reports')
      .select('*')
      .eq('id', reportId)
      .single();

    if (reportError || !report) {
      return new Response(
        JSON.stringify({ error: 'Report not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // If report is still processing, get progress
    if (report.status === 'processing') {
      const { data: evaluations } = await supabase
        .from('model_evaluations')
        .select('model, status')
        .eq('report_id', reportId);

      const completed = evaluations?.filter((e) => e.status === 'completed').length || 0;
      const total = evaluations?.length || 4;

      return new Response(
        JSON.stringify({
          id: report.id,
          domain: report.domain,
          overall_score: report.overall_score,
          status: report.status,
          unlocked_at: report.unlocked_at,
          created_at: report.created_at,
          report_data: {
            progress: {
              completed_models: completed,
              total_models: total,
            },
          },
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // If report failed
    if (report.status === 'failed') {
      return new Response(
        JSON.stringify({
          id: report.id,
          domain: report.domain,
          overall_score: report.overall_score,
          status: report.status,
          unlocked_at: report.unlocked_at,
          created_at: report.created_at,
          report_data: report.report_data || {},
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Report completed - return full data with safe defaults
    const reportData = report.report_data || {};
    const safeReportData = {
      aggregated_criteria: reportData.aggregated_criteria || [],
      model_analyses: reportData.model_analyses || [],
      recommendations: reportData.recommendations || [],
      metadata: reportData.metadata || {
        completed_at: report.created_at,
        total_latency_ms: 0,
      },
    };

    return new Response(
      JSON.stringify({
        id: report.id,
        domain: report.domain,
        overall_score: report.overall_score || 0,
        status: report.status,
        unlocked_at: report.unlocked_at,
        created_at: report.created_at,
        report_data: safeReportData,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in get-report:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});