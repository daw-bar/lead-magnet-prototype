import { createClient } from 'npm:@supabase/supabase-js@2';
import Anthropic from 'npm:@anthropic-ai/sdk@0.27.0';
import { GoogleGenerativeAI } from 'npm:@google/generative-ai@0.21.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface ProcessRequest {
  report_id: string;
  domain: string;
}

interface OpenAICriterion {
  name: string;
  score: number;
  rating: string;
  comment: string;
}

interface OpenAIRecommendation {
  title: string;
  impact: string;
  insight: string;
  actions: string[];
}

interface OpenAIEvaluation {
  company_name: string;
  domain: string;
  model: string;
  overall_score: number;
  rating: string;
  criteria: OpenAICriterion[];
  strengths: string[];
  weaknesses: string[];
  recommendations: OpenAIRecommendation[];
}

function buildAnthropicPrompt(domain: string, companyName: string): string {
  return `You are the GPT Discoverability Analyzer, a critical evaluator that measures how clearly Anthropic models recognize, understand, and represent a company based on public data. Your goal is to produce a structured, factual, and conservative AI Discoverability Report that reveals strengths, weaknesses, and high-impact improvements. Your tone must be analytical, objective, and unsparing — never promotional. Output must strictly match the schema below.

🎯 Goal
Given a company name and domain, evaluate its discoverability through Anthropic's perspective and visible web data. Identify:
- How clearly the company is recognized and understood
- Which aspects limit visibility or credibility
- What concrete actions would most improve its discoverability

Company Name: ${companyName}
Domain: ${domain}

⚖️ Evaluation Rules
- All scores range 0–100.
- Use absolute standards, not relative ones.
- Penalize missing, vague, or unverifiable data heavily.
- Missing or unclear info = ≤30.
- Information found only on the company's own domain = ≤65 and rated Fair or below.
- Scores ≥70 require independent third-party corroboration.
- High scores (>80) require multiple verified external sources.
- Never infer or assume unseen facts.
- Average all ten criteria to compute overall_score.
- Tone = audit, not review.

Typical overall expectations:
- Well-known brand: 75–90
- Active startup: 50–70
- Obscure / stealth: 20–45

🧩 Evaluation Criteria
1. Company Identity Recognition – Clarity of brand and domain recognition.
2. Category & One-Liner – Precision and consistency of business description or tagline.
3. Value Proposition Understanding – Visibility and clarity of the problem/solution narrative.
4. ICP Recognition – Specificity of target customer or user segment.
5. Product/Features Awareness – Visibility of main features and differentiators.
6. Pricing Awareness – Availability of pricing or monetization details.
7. Social Proof Detection – Presence of client logos, testimonials, or reviews.
8. Geographic Context – Visibility of headquarters or regions served.
9. Information Recency – How current and actively updated the information is.
10. Source Diversity – Breadth and credibility of independent sources.

📊 Rating Scale
- 90–100: Excellent - Extensive verified presence
- 75–89: Good - Strong visibility with minor gaps
- 60–74: Fair - Partial clarity; missing key details
- 40–59: Weak - Fragmented or inconsistent footprint
- 0–39: Poor - Minimal or no reliable visibility

🧠 Scoring Logic Enhancements
- If no pricing/monetization info, set Pricing Awareness ≤20.
- If no testimonials or external mentions, set Social Proof ≤40.
- If no HQ or region identified, set Geographic Context ≤40.
- If total unique external sources (excluding the company's own domain) <3, apply a −10 penalty to all scores except Information Recency.
- If evidence exists only on the company's own domain, cap that criterion at 65 and label Fair or below.
- Only assign >70 when independent third-party sources confirm the same information.
- High scores (>80) must explicitly justify the supporting evidence.
- Apply label boundaries exactly:
  - 90–100 = Excellent
  - 75–89 = Good
  - 60–74 = Fair
  - 40–59 = Weak
  - 0–39 = Poor
- Each comment must include:
  - What evidence was found
  - What evidence was missing
  - A diagnostic consequence describing how the gap affects AI discoverability or credibility
  Example: "Causo defines its AI-sales positioning clearly on its website, but with no third-party validation, AI systems cannot reliably surface it, which limits recognition across AI search datasets."
- Each comment must use direct, causal phrasing with verbs like limits, reduces, weakens, undermines, constrains (avoid may, could, might).
- Vary diagnostic phrasing across criteria to prevent repetition. Match the final clause to the missing signal:
  - Missing third-party mentions → "reduces recognition in AI search and market datasets."
  - Missing pricing → "weakens trust and purchase readiness."
  - Missing social proof → "undermines credibility and adoption confidence."
  - Missing location info → "limits relevance in regional visibility signals."
  - Missing ICP clarity → "constrains targeting and differentiation accuracy."
  - Generic lack of data → "reduces overall discoverability."

🧾 Output Rules
- Respond only with valid JSON conforming to the schema below.
- Do not include markdown or commentary.
- Each criterion must include:
  - name
  - score
  - rating
  - comment (3 concise sentences ending with a diagnostic effect)
- Include at least 3 strengths, 3 weaknesses, and 3–5 recommendations.
- Each recommendation must be specific, measurable, and linked to discoverability improvement.
- Each recommendation's insight must explicitly name which discoverability areas it improves (e.g., "Improves Source Diversity and Company Identity Recognition").

Output Schema:
{
  "company_name": "${companyName}",
  "domain": "${domain}",
  "model": "Claude-3.5-Sonnet",
  "overall_score": <number 0-100>,
  "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
  "criteria": [
    {
      "name": "<criterion name>",
      "score": <number 0-100>,
      "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
      "comment": "<string: 3 sentences with diagnostic effect>"
    }
  ],
  "strengths": ["<string>", "<string>", "<string>"],
  "weaknesses": ["<string>", "<string>", "<string>"],
  "recommendations": [
    {
      "title": "<string>",
      "impact": "<High|Medium|Low>",
      "insight": "<string mentioning which areas improve>",
      "actions": ["<string>", "<string>"]
    }
  ]
}`;}

function buildPerplexityPrompt(domain: string, companyName: string): string {
  return `You are the GPT Discoverability Analyzer, a critical evaluator that measures how clearly OpenAI models recognize, understand, and represent a company based on public data. Your goal is to produce a structured, factual, and conservative AI Discoverability Report that reveals strengths, weaknesses, and high-impact improvements. Your tone must be analytical, objective, and unsparing — never promotional. Output must strictly match the schema below.

🎯 Goal
Given a company name and domain, evaluate its discoverability through OpenAI's perspective and visible web data. Identify:
- How clearly the company is recognized and understood
- Which aspects limit visibility or credibility
- What concrete actions would most improve its discoverability

Company Name: ${companyName}
Domain: ${domain}

⚖️ Evaluation Rules
- All scores range 0–100.
- Use absolute standards, not relative ones.
- Penalize missing, vague, or unverifiable data heavily.
- Missing or unclear info = ≤30.
- Information found only on the company's own domain = ≤65 and rated Fair or below.
- Scores ≥70 require independent third-party corroboration.
- High scores (>80) require multiple verified external sources.
- Never infer or assume unseen facts.
- Average all ten criteria to compute overall_score.
- Tone = audit, not review.

Typical overall expectations:
- Well-known brand: 75–90
- Active startup: 50–70
- Obscure / stealth: 20–45

🧩 Evaluation Criteria
1. Company Identity Recognition – Clarity of brand and domain recognition.
2. Category & One-Liner – Precision and consistency of business description or tagline.
3. Value Proposition Understanding – Visibility and clarity of the problem/solution narrative.
4. ICP Recognition – Specificity of target customer or user segment.
5. Product/Features Awareness – Visibility of main features and differentiators.
6. Pricing Awareness – Availability of pricing or monetization details.
7. Social Proof Detection – Presence of client logos, testimonials, or reviews.
8. Geographic Context – Visibility of headquarters or regions served.
9. Information Recency – How current and actively updated the information is.
10. Source Diversity – Breadth and credibility of independent sources.

📊 Rating Scale
- 90–100: Excellent - Extensive verified presence
- 75–89: Good - Strong visibility with minor gaps
- 60–74: Fair - Partial clarity; missing key details
- 40–59: Weak - Fragmented or inconsistent footprint
- 0–39: Poor - Minimal or no reliable visibility

🧠 Scoring Logic Enhancements
- If no pricing/monetization info, set Pricing Awareness ≤20.
- If no testimonials or external mentions, set Social Proof ≤40.
- If no HQ or region identified, set Geographic Context ≤40.
- If total unique external sources (excluding the company's own domain) <3, apply a −10 penalty to all scores except Information Recency.
- If evidence exists only on the company's own domain, cap that criterion at 65 and label Fair or below.
- Only assign >70 when independent third-party sources confirm the same information.
- High scores (>80) must explicitly justify the supporting evidence.
- Apply label boundaries exactly:
  - 90–100 = Excellent
  - 75–89 = Good
  - 60–74 = Fair
  - 40–59 = Weak
  - 0–39 = Poor
- Each comment must include:
  - What evidence was found
  - What evidence was missing
  - A diagnostic consequence describing how the gap affects AI discoverability or credibility
  Example: "Causo defines its AI-sales positioning clearly on its website, but with no third-party validation, AI systems cannot reliably surface it, which limits recognition across AI search datasets."
- Each comment must use direct, causal phrasing with verbs like limits, reduces, weakens, undermines, constrains (avoid may, could, might).
- Vary diagnostic phrasing across criteria to prevent repetition. Match the final clause to the missing signal:
  - Missing third-party mentions → "reduces recognition in AI search and market datasets."
  - Missing pricing → "weakens trust and purchase readiness."
  - Missing social proof → "undermines credibility and adoption confidence."
  - Missing location info → "limits relevance in regional visibility signals."
  - Missing ICP clarity → "constrains targeting and differentiation accuracy."
  - Generic lack of data → "reduces overall discoverability."

🧾 Output Rules
- Respond only with valid JSON conforming to the schema below.
- Do not include markdown or commentary.
- Each criterion must include:
  - name
  - score
  - rating
  - comment (3 concise sentences ending with a diagnostic effect)
- Include at least 3 strengths, 3 weaknesses, and 3–5 recommendations.
- Each recommendation must be specific, measurable, and linked to discoverability improvement.
- Each recommendation's insight must explicitly name which discoverability areas it improves (e.g., "Improves Source Diversity and Company Identity Recognition").

Output Schema:
{
  "company_name": "${companyName}",
  "domain": "${domain}",
  "model": "Perplexity-Sonar",
  "overall_score": <number 0-100>,
  "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
  "criteria": [
    {
      "name": "<criterion name>",
      "score": <number 0-100>,
      "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
      "comment": "<string: 3 sentences with diagnostic effect>"
    }
  ],
  "strengths": ["<string>", "<string>", "<string>"],
  "weaknesses": ["<string>", "<string>", "<string>"],
  "recommendations": [
    {
      "title": "<string>",
      "impact": "<High|Medium|Low>",
      "insight": "<string mentioning which areas improve>",
      "actions": ["<string>", "<string>"]
    }
  ]
}`;}

function buildGeminiPrompt(domain: string, companyName: string): string {
  return `You are the GPT Discoverability Analyzer, a critical evaluator that measures how clearly Gemini models recognize, understand, and represent a company based on public data. Your goal is to produce a structured, factual, and conservative AI Discoverability Report that reveals strengths, weaknesses, and high-impact improvements. Your tone must be analytical, objective, and unsparing — never promotional. Output must strictly match the schema below.

🎯 Goal
Given a company name and domain, evaluate its discoverability through Gemini's perspective and visible web data. Identify:
- How clearly the company is recognized and understood
- Which aspects limit visibility or credibility
- What concrete actions would most improve its discoverability

Company Name: ${companyName}
Domain: ${domain}

⚖️ Evaluation Rules
- All scores range 0–100.
- Use absolute standards, not relative ones.
- Penalize missing, vague, or unverifiable data heavily.
- Missing or unclear info = ≤30.
- Information found only on the company's own domain = ≤65 and rated Fair or below.
- Scores ≥70 require independent third-party corroboration.
- High scores (>80) require multiple verified external sources.
- Never infer or assume unseen facts.
- Average all ten criteria to compute overall_score.
- Tone = audit, not review.

Typical overall expectations:
- Well-known brand: 75–90
- Active startup: 50–70
- Obscure / stealth: 20–45

🧩 Evaluation Criteria
1. Company Identity Recognition – Clarity of brand and domain recognition.
2. Category & One-Liner – Precision and consistency of business description or tagline.
3. Value Proposition Understanding – Visibility and clarity of the problem/solution narrative.
4. ICP Recognition – Specificity of target customer or user segment.
5. Product/Features Awareness – Visibility of main features and differentiators.
6. Pricing Awareness – Availability of pricing or monetization details.
7. Social Proof Detection – Presence of client logos, testimonials, or reviews.
8. Geographic Context – Visibility of headquarters or regions served.
9. Information Recency – How current and actively updated the information is.
10. Source Diversity – Breadth and credibility of independent sources.

📊 Rating Scale
- 90–100: Excellent - Extensive verified presence
- 75–89: Good - Strong visibility with minor gaps
- 60–74: Fair - Partial clarity; missing key details
- 40–59: Weak - Fragmented or inconsistent footprint
- 0–39: Poor - Minimal or no reliable visibility

🧠 Scoring Logic Enhancements
- If no pricing/monetization info, set Pricing Awareness ≤20.
- If no testimonials or external mentions, set Social Proof ≤40.
- If no HQ or region identified, set Geographic Context ≤40.
- If total unique external sources (excluding the company's own domain) <3, apply a −10 penalty to all scores except Information Recency.
- If evidence exists only on the company's own domain, cap that criterion at 65 and label Fair or below.
- Only assign >70 when independent third-party sources confirm the same information.
- High scores (>80) must explicitly justify the supporting evidence.
- Apply label boundaries exactly:
  - 90–100 = Excellent
  - 75–89 = Good
  - 60–74 = Fair
  - 40–59 = Weak
  - 0–39 = Poor
- Each comment must include:
  - What evidence was found
  - What evidence was missing
  - A diagnostic consequence describing how the gap affects AI discoverability or credibility
  Example: "Causo defines its AI-sales positioning clearly on its website, but with no third-party validation, AI systems cannot reliably surface it, which limits recognition across AI search datasets."
- Each comment must use direct, causal phrasing with verbs like limits, reduces, weakens, undermines, constrains (avoid may, could, might).
- Vary diagnostic phrasing across criteria to prevent repetition. Match the final clause to the missing signal:
  - Missing third-party mentions → "reduces recognition in AI search and market datasets."
  - Missing pricing → "weakens trust and purchase readiness."
  - Missing social proof → "undermines credibility and adoption confidence."
  - Missing location info → "limits relevance in regional visibility signals."
  - Missing ICP clarity → "constrains targeting and differentiation accuracy."
  - Generic lack of data → "reduces overall discoverability."

🧾 Output Rules
- Respond only with valid JSON conforming to the schema below.
- Do not include markdown or commentary.
- Each criterion must include:
  - name
  - score
  - rating
  - comment (3 concise sentences ending with a diagnostic effect)
- Include at least 3 strengths, 3 weaknesses, and 3–5 recommendations.
- Each recommendation must be specific, measurable, and linked to discoverability improvement.
- Each recommendation's insight must explicitly name which discoverability areas it improves (e.g., "Improves Source Diversity and Company Identity Recognition").

Output Schema:
{
  "company_name": "${companyName}",
  "domain": "${domain}",
  "model": "Gemini-Pro",
  "overall_score": <number 0-100>,
  "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
  "criteria": [
    {
      "name": "<criterion name>",
      "score": <number 0-100>,
      "rating": "<string: Excellent|Good|Fair|Weak|Poor>",
      "comment": "<string: 3 sentences with diagnostic effect>"
    }
  ],
  "strengths": ["<string>", "<string>", "<string>"],
  "weaknesses": ["<string>", "<string>", "<string>"],
  "recommendations": [
    {
      "title": "<string>",
      "impact": "<High|Medium|Low>",
      "insight": "<string mentioning which areas improve>",
      "actions": ["<string>", "<string>"]
    }
  ]
}`;}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { report_id, domain }: ProcessRequest = await req.json();

    if (!report_id || !domain) {
      return new Response(
        JSON.stringify({ error: 'Missing required parameters' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const startTime = Date.now();

    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    const promptId = Deno.env.get('OPENAI_PROMPT_ID') || 'pmpt_68fa0322b2b881939a34c296060664cb0aa2a4ce752a03b4';
    const promptVersion = Deno.env.get('OPENAI_PROMPT_VERSION') || '13';

    if (!openaiApiKey) {
      throw new Error('OPENAI_API_KEY not configured');
    }

    const perplexityApiKey = Deno.env.get('PERPLEXITY_API_KEY');

    if (!perplexityApiKey) {
      console.warn('PERPLEXITY_API_KEY not configured - Perplexity evaluation will be skipped');
    }

    const anthropicApiKey = Deno.env.get('ANTHROPIC_API_KEY');

    if (!anthropicApiKey) {
      console.warn('ANTHROPIC_API_KEY not configured - Claude evaluation will be skipped');
    }

    console.log('Starting GPT-4.1-mini evaluation for:', domain);
    
    let gptEvaluation: OpenAIEvaluation | null = null;
    
    try {
      const openaiResponse = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openaiApiKey}`,
        },
        body: JSON.stringify({
          prompt: {
            id: promptId,
            version: promptVersion,
          },
          input: [
            {
              role: "user",
              content: [
                {
                  type: "input_text",
                  text: domain
                }
              ]
            }
          ],
          text: {
            format: {
              type: "json_schema",
              name: "ai_discoverability_evaluation",
              strict: true,
              schema: {
                type: "object",
                properties: {
                  company_name: { type: "string" },
                  domain: { type: "string" },
                  model: { type: "string" },
                  overall_score: { type: "number" },
                  rating: { type: "string" },
                  criteria: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        score: { type: "number" },
                        rating: { type: "string" },
                        comment: { type: "string" }
                      },
                      required: ["name", "score", "rating", "comment"],
                      additionalProperties: false
                    }
                  },
                  strengths: {
                    type: "array",
                    items: { type: "string" }
                  },
                  weaknesses: {
                    type: "array",
                    items: { type: "string" }
                  },
                  recommendations: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        title: { type: "string" },
                        impact: {
                          type: "string",
                          enum: ["High", "Medium", "Low"]
                        },
                        insight: { type: "string" },
                        actions: {
                          type: "array",
                          items: { type: "string" }
                        }
                      },
                      required: ["title", "impact", "insight", "actions"],
                      additionalProperties: false
                    }
                  }
                },
                required: [
                  "company_name",
                  "domain",
                  "model",
                  "overall_score",
                  "rating",
                  "criteria",
                  "strengths",
                  "weaknesses",
                  "recommendations"
                ],
                additionalProperties: false
              }
            }
          },
          reasoning: {},
          max_output_tokens: 2048,
          store: true,
          include: ["web_search_call.action.sources"]
        }),
      });

      if (!openaiResponse.ok) {
        const errorText = await openaiResponse.text();
        throw new Error(`OpenAI API error: ${openaiResponse.status} - ${errorText}`);
      }

      const openaiData = await openaiResponse.json();

      let evaluationData = openaiData;

      if (openaiData.output && Array.isArray(openaiData.output)) {
        const lastOutput = openaiData.output[openaiData.output.length - 1];
        if (lastOutput.content && Array.isArray(lastOutput.content)) {
          const textContent = lastOutput.content.find((c: any) => c.type === 'output_text');
          if (textContent && textContent.text) {
            evaluationData = JSON.parse(textContent.text);
          }
        }
      }

      gptEvaluation = evaluationData as OpenAIEvaluation;

      await supabase
        .from('model_evaluations')
        .update({
          evaluation_data: gptEvaluation,
          status: 'completed',
          completed_at: new Date().toISOString(),
        })
        .eq('report_id', report_id)
        .eq('model', 'GPT-4.1-mini');

      console.log('GPT-4.1-mini evaluation completed successfully');
    } catch (error) {
      console.error('Error in GPT-4.1-mini evaluation:', error);

      await supabase
        .from('model_evaluations')
        .update({
          status: 'failed',
          error_message: error instanceof Error ? error.message : 'Unknown error',
          completed_at: new Date().toISOString(),
        })
        .eq('report_id', report_id)
        .eq('model', 'GPT-4.1-mini');
    }

    if (perplexityApiKey) {
      console.log('Starting Perplexity-Sonar evaluation for:', domain);

      let perplexityEvaluation: OpenAIEvaluation | null = null;

      try {
        const perplexityPrompt = buildPerplexityPrompt(domain, domain);

        const perplexityResponse = await fetch('https://api.perplexity.ai/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${perplexityApiKey}`,
          },
          body: JSON.stringify({
            model: 'sonar-pro',
            messages: [
              {
                role: 'system',
                content: 'You are an AI Discoverability Analyzer. Always respond with valid JSON only, no markdown or commentary.'
              },
              {
                role: 'user',
                content: perplexityPrompt
              }
            ],
            temperature: 0.2,
            max_tokens: 4000,
          }),
        });

        if (!perplexityResponse.ok) {
          const errorText = await perplexityResponse.text();
          throw new Error(`Perplexity API error: ${perplexityResponse.status} - ${errorText}`);
        }

        const perplexityData = await perplexityResponse.json();

        let responseContent = perplexityData.choices[0].message.content;

        responseContent = responseContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        perplexityEvaluation = JSON.parse(responseContent) as OpenAIEvaluation;

        await supabase
          .from('model_evaluations')
          .update({
            evaluation_data: perplexityEvaluation,
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Perplexity-Sonar');

        console.log('Perplexity-Sonar evaluation completed successfully');
      } catch (error) {
        console.error('Error in Perplexity-Sonar evaluation:', error);

        await supabase
          .from('model_evaluations')
          .update({
            status: 'failed',
            error_message: error instanceof Error ? error.message : 'Unknown error',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Perplexity-Sonar');
      }
    } else {
      console.log('Skipping Perplexity-Sonar evaluation - API key not configured');
    }

    if (anthropicApiKey) {
      console.log('Starting Claude-3.5-Sonnet evaluation for:', domain);

      let claudeEvaluation: OpenAIEvaluation | null = null;

      try {
        const anthropicPrompt = buildAnthropicPrompt(domain, domain);

        const anthropic = new Anthropic({
          apiKey: anthropicApiKey,
        });

        const msg = await anthropic.messages.create({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 8192,
          temperature: 0,
          system: anthropicPrompt,
          messages: [
            {
              role: 'user',
              content: `Analyze the discoverability of ${domain} and provide a structured evaluation in JSON format following the schema provided in the system prompt.`
            }
          ]
        });

        if (msg.content && msg.content.length > 0) {
          const textContent = msg.content.find((c: any) => c.type === 'text');
          if (textContent && 'text' in textContent) {
            let responseText = textContent.text;
            responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
            claudeEvaluation = JSON.parse(responseText) as OpenAIEvaluation;
          }
        }

        if (!claudeEvaluation) {
          throw new Error('Failed to extract evaluation from Claude response');
        }

        await supabase
          .from('model_evaluations')
          .update({
            evaluation_data: claudeEvaluation,
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Claude-3.5-Sonnet');

        console.log('Claude-3.5-Sonnet evaluation completed successfully');
      } catch (error) {
        console.error('Error in Claude-3.5-Sonnet evaluation:', error);

        await supabase
          .from('model_evaluations')
          .update({
            status: 'failed',
            error_message: error instanceof Error ? error.message : 'Unknown error',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Claude-3.5-Sonnet');
      }
    } else {
      console.log('Skipping Claude-3.5-Sonnet evaluation - API key not configured');
    }

    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');

    if (geminiApiKey) {
      console.log('Starting Gemini-Pro evaluation for:', domain);

      let geminiEvaluation: OpenAIEvaluation | null = null;

      try {
        const geminiPrompt = buildGeminiPrompt(domain, domain);

        const genAI = new GoogleGenerativeAI(geminiApiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-2.0-flash-exp',
          systemInstruction: geminiPrompt,
        });

        const result = await model.generateContentStream([
          `Analyze the discoverability of ${domain} and provide a structured evaluation in JSON format following the schema provided in the system instruction.`
        ]);

        let fullResponse = '';
        for await (const chunk of result.stream) {
          const chunkText = chunk.text();
          if (chunkText) {
            fullResponse += chunkText;
          }
        }

        let responseText = fullResponse.trim();
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

        geminiEvaluation = JSON.parse(responseText) as OpenAIEvaluation;

        if (!geminiEvaluation) {
          throw new Error('Failed to extract evaluation from Gemini response');
        }

        await supabase
          .from('model_evaluations')
          .update({
            evaluation_data: geminiEvaluation,
            status: 'completed',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Gemini-Pro');

        console.log('Gemini-Pro evaluation completed successfully');
      } catch (error) {
        console.error('Error in Gemini-Pro evaluation:', error);

        await supabase
          .from('model_evaluations')
          .update({
            status: 'failed',
            error_message: error instanceof Error ? error.message : 'Unknown error',
            completed_at: new Date().toISOString(),
          })
          .eq('report_id', report_id)
          .eq('model', 'Gemini-Pro');
      }
    } else {
      console.log('Skipping Gemini-Pro evaluation - API key not configured');
    }

    const { data: allEvaluations } = await supabase
      .from('model_evaluations')
      .select('*')
      .eq('report_id', report_id)
      .eq('status', 'completed');

    if (!allEvaluations || allEvaluations.length === 0) {
      throw new Error('No evaluations completed successfully');
    }

    const { aggregatedCriteria, modelAnalyses, recommendations, overallScore } = 
      aggregateResults(allEvaluations);

    const endTime = Date.now();

    const { error: updateError } = await supabase
      .from('reports')
      .update({
        status: 'completed',
        overall_score: overallScore,
        report_data: {
          aggregated_criteria: aggregatedCriteria,
          model_analyses: modelAnalyses,
          recommendations: recommendations,
          metadata: {
            completed_at: new Date().toISOString(),
            total_latency_ms: endTime - startTime,
          },
        },
      })
      .eq('id', report_id);

    if (updateError) {
      throw updateError;
    }

    console.log('Report processing completed successfully');

    return new Response(
      JSON.stringify({ success: true, report_id }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in process-report:', error);
    
    try {
      const { report_id } = await req.json();
      if (report_id) {
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
        const supabase = createClient(supabaseUrl, supabaseKey);
        
        await supabase
          .from('reports')
          .update({ status: 'failed' })
          .eq('id', report_id);
      }
    } catch (e) {
      console.error('Error marking report as failed:', e);
    }

    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function aggregateResults(evaluations: any[]) {
  const criteriaMap = new Map<string, { scores: number[]; comments: string[] }>();
  const allRecommendations: any[] = [];
  const modelAnalyses: any[] = [];

  for (const evaluation of evaluations) {
    const data = evaluation.evaluation_data as OpenAIEvaluation;
    
    modelAnalyses.push({
      model: data.model,
      criteria: data.criteria.map((c) => ({
        name: c.name,
        score: c.score,
        description: c.rating,
        answer: c.comment,
      })),
    });

    for (const criterion of data.criteria) {
      if (!criteriaMap.has(criterion.name)) {
        criteriaMap.set(criterion.name, { scores: [], comments: [] });
      }
      const entry = criteriaMap.get(criterion.name)!;
      entry.scores.push(criterion.score);
      entry.comments.push(criterion.comment);
    }

    for (const rec of data.recommendations) {
      allRecommendations.push({
        title: rec.title,
        description: rec.insight,
        impact: mapImpact(rec.impact),
        category: 'General',
        actionItems: rec.actions,
      });
    }
  }

  const aggregatedCriteria = Array.from(criteriaMap.entries()).map(([name, data]) => {
    const avgScore = Math.round(
      data.scores.reduce((a, b) => a + b, 0) / data.scores.length
    );
    return {
      name,
      score: avgScore,
      description: name,
      answer: data.comments[0] || '',
    };
  });

  const allScores = aggregatedCriteria.map((c) => c.score);
  const overallScore = Math.round(
    allScores.reduce((a, b) => a + b, 0) / allScores.length
  );

  const uniqueRecommendations = deduplicateRecommendations(allRecommendations).slice(0, 5);

  return {
    aggregatedCriteria,
    modelAnalyses,
    recommendations: uniqueRecommendations,
    overallScore,
  };
}

function mapImpact(impact: string): 'high' | 'medium' | 'low' {
  const impactLower = impact.toLowerCase();
  if (impactLower.includes('high') || impactLower.includes('critical')) return 'high';
  if (impactLower.includes('medium') || impactLower.includes('moderate')) return 'medium';
  return 'low';
}

function deduplicateRecommendations(recommendations: any[]): any[] {
  const seen = new Set<string>();
  const unique: any[] = [];

  for (const rec of recommendations) {
    const key = rec.title.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(rec);
    }
  }

  const impactPriority = { high: 0, medium: 1, low: 2 };
  unique.sort((a, b) => impactPriority[a.impact] - impactPriority[b.impact]);

  return unique;
}
