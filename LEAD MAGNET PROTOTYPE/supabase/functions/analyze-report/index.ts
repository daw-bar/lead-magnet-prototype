import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface AnalyzeRequest {
  domain: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    if (req.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        {
          status: 405,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const { domain }: AnalyzeRequest = await req.json();

    if (!domain || !domain.trim()) {
      return new Response(
        JSON.stringify({ error: 'Invalid domain format' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const cleanDomain = domain.trim();

    // Create new report
    const { data: report, error: reportError } = await supabase
      .from('reports')
      .insert({
        domain: cleanDomain,
        status: 'processing',
        overall_score: 0,
        report_data: {},
      })
      .select()
      .single();

    if (reportError) {
      console.error('Error creating report:', reportError);
      return new Response(
        JSON.stringify({ error: 'Failed to create report' }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Create model evaluation records for all 4 models
    const models = ['GPT-4.1-mini', 'Claude-3.5-Sonnet', 'Gemini-Pro', 'Perplexity-Sonar'];
    const modelEvaluations = models.map((model) => ({
      report_id: report.id,
      model,
      status: 'pending',
      evaluation_data: {},
    }));

    const { error: evalError } = await supabase
      .from('model_evaluations')
      .insert(modelEvaluations);

    if (evalError) {
      console.error('Error creating model evaluations:', evalError);
    }

    // Trigger background processing by calling the process-report function
    const processUrl = `${supabaseUrl}/functions/v1/process-report`;
    
    // Fire and forget - don't wait for response
    fetch(processUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${supabaseKey}`,
      },
      body: JSON.stringify({ report_id: report.id, domain: cleanDomain }),
    }).catch((err) => console.error('Error triggering background process:', err));

    return new Response(
      JSON.stringify({
        id: report.id,
        domain: report.domain,
        status: report.status,
        created_at: report.created_at,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in analyze-report:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});