import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'

export const Route = createFileRoute('/_public/kb/observability')({
  component: ObservabilityPage,
})

function ObservabilityPage() {
  return (
    <Layout
      title="Observability & Cost"
      description="Token tracking, latency monitoring, cost dashboards, and debugging AI systems."
      breadcrumb="Observability"
    >
      <ContentSection title="AI Observability Stack">
        <p>
          AI systems require specialized observability beyond traditional APM.
          You need to track tokens, model performance, and AI-specific failure
          modes.
        </p>

        <DiagramBlock
          title="Observability Architecture"
          description="Complete monitoring stack for AI systems."
        >
          <pre className="text-xs">
            {`┌─────────────────────────────────────────────────────────────────┐
│                    AI APPLICATION                                │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                  Instrumentation                             ││
│  │  • Request/response logging                                 ││
│  │  • Token counting                                           ││
│  │  • Latency spans                                            ││
│  │  • Error tracking                                           ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│    Metrics    │    │    Traces     │    │     Logs      │
│  (Prometheus) │    │   (Jaeger)    │    │    (Loki)     │
│               │    │               │    │               │
│ • Token usage │    │ • E2E latency │    │ • Prompts     │
│ • Latency P50 │    │ • RAG spans   │    │ • Responses   │
│ • Error rates │    │ • LLM calls   │    │ • Errors      │
│ • Throughput  │    │ • Embeddings  │    │ • Debug info  │
└───────────────┘    └───────────────┘    └───────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
                    ┌───────────────────┐
                    │    Dashboards     │
                    │    (Grafana)      │
                    │                   │
                    │ • Cost tracking   │
                    │ • Quality metrics │
                    │ • Alerts          │
                    └───────────────────┘`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="Token Usage Tracking">
        <SubSection title="What to Track">
          <ComparisonTable
            headers={['Metric', 'Description', 'Why It Matters']}
            rows={[
              [
                'Input tokens',
                'Tokens in prompt + context',
                'Cost, context usage',
              ],
              ['Output tokens', 'Tokens generated', 'Cost, response length'],
              ['Total tokens', 'Input + output', 'Billing, quotas'],
              ['Tokens per request', 'Average per API call', 'Efficiency'],
              ['Tokens per user', 'Usage by user/tenant', 'Fair use, billing'],
              ['Cache hit tokens', 'Tokens served from cache', 'Cost savings'],
            ]}
          />
        </SubSection>

        <SubSection title="Token Tracking Implementation">
          <DiagramBlock
            title="Token Counting Pipeline"
            description="Track tokens at every stage."
          >
            <pre className="text-xs">
              {`Request Flow with Token Tracking:

1. Request arrives
   └─► Count input tokens (tiktoken/tokenizer)
   └─► Log: input_tokens, user_id, model

2. Context building (RAG)
   └─► Count retrieved context tokens
   └─► Log: context_tokens, chunks_retrieved

3. LLM call
   └─► Get token counts from API response
   └─► Log: prompt_tokens, completion_tokens, model

4. Response
   └─► Calculate total cost
   └─► Log: total_tokens, cost_usd, latency_ms

Aggregations:
• Per-request: input + output + context
• Per-user: sum(tokens) over time
• Per-model: usage distribution
• Per-feature: tokens by endpoint/feature`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Latency Monitoring">
        <SubSection title="Key Latency Metrics">
          <ComparisonTable
            headers={['Metric', 'Target', 'Alert Threshold']}
            rows={[
              ['TTFT (Time to First Token)', '< 500ms', '> 1s'],
              ['TPS (Tokens per Second)', '> 30', '< 15'],
              ['E2E Latency (P50)', '< 2s', '> 5s'],
              ['E2E Latency (P99)', '< 5s', '> 10s'],
              ['Embedding Latency', '< 100ms', '> 500ms'],
              ['Vector Search Latency', '< 50ms', '> 200ms'],
            ]}
          />
        </SubSection>

        <SubSection title="Distributed Tracing">
          <DiagramBlock
            title="AI Request Trace"
            description="Trace spans for a typical RAG request."
          >
            <pre className="text-xs">
              {`Trace: chat_request (total: 2.5s)
│
├─► api_handler (50ms)
│   └─► auth_check (10ms)
│   └─► rate_limit_check (5ms)
│
├─► context_building (400ms)
│   ├─► embed_query (80ms)
│   ├─► vector_search (120ms)
│   ├─► rerank (150ms)
│   └─► format_context (50ms)
│
├─► llm_call (1.8s)
│   ├─► prompt_construction (20ms)
│   ├─► api_request (1.7s)
│   │   ├─► ttft (300ms)
│   │   └─► generation (1.4s)
│   └─► response_parsing (80ms)
│
└─► post_processing (250ms)
    ├─► pii_filter (100ms)
    ├─► format_response (50ms)
    └─► log_request (100ms)`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Cost Dashboards">
        <SubSection title="Cost Metrics">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Cost per request:</strong>{' '}
              Total cost / number of requests
            </li>
            <li>
              <strong className="text-slate-200">Cost per user:</strong>{' '}
              Attribution by user/tenant
            </li>
            <li>
              <strong className="text-slate-200">Cost per feature:</strong>{' '}
              Which features cost most
            </li>
            <li>
              <strong className="text-slate-200">Cost trend:</strong>{' '}
              Daily/weekly/monthly spend
            </li>
            <li>
              <strong className="text-slate-200">Budget utilization:</strong>{' '}
              Spend vs budget
            </li>
            <li>
              <strong className="text-slate-200">Cost efficiency:</strong> Cost
              per successful outcome
            </li>
          </ul>
        </SubSection>

        <SubSection title="Cost Calculation">
          <DiagramBlock
            title="Cost Attribution"
            description="Calculate true cost per request."
          >
            <pre className="text-xs">
              {`Cost Components:

1. LLM API Costs
   Input:  tokens × $0.01/1K (GPT-4o)
   Output: tokens × $0.03/1K (GPT-4o)

2. Embedding Costs
   Tokens × $0.0001/1K (text-embedding-3-small)

3. Vector DB Costs
   Queries × $0.0001/query (Pinecone)
   Storage × $0.025/GB/month

4. Compute Costs (self-hosted)
   GPU hours × $2/hour (A100)
   Amortized per request

Example Request Cost:
┌────────────────────────────────────────┐
│ Input tokens:    500  × $0.01  = $0.005│
│ Output tokens:   200  × $0.03  = $0.006│
│ Embedding:       500  × $0.0001= $0.00005│
│ Vector search:   1    × $0.0001= $0.0001│
│ ────────────────────────────────────── │
│ Total:                          $0.011 │
└────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="tip" title="Cost Alerts">
          Set up alerts for: daily spend exceeding budget, cost per request
          spike, unusual user consumption. Catch runaway costs before they
          become problems.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Quality Metrics">
        <SubSection title="AI Quality Indicators">
          <ComparisonTable
            headers={['Metric', 'How to Measure', 'Target']}
            rows={[
              ['Relevance', 'LLM-as-judge or human eval', '> 4/5'],
              ['Faithfulness', 'Check claims against sources', '> 95%'],
              ['Helpfulness', 'User feedback, task completion', '> 80%'],
              ['Hallucination rate', 'Fact verification', '< 5%'],
              ['Retrieval precision', 'Relevant docs in top-k', '> 80%'],
              ['User satisfaction', 'Thumbs up/down, NPS', '> 70%'],
            ]}
          />
        </SubSection>

        <SubSection title="Evaluation Pipeline">
          <DiagramBlock
            title="Continuous Evaluation"
            description="Automated quality monitoring."
          >
            <pre className="text-xs">
              {`┌─────────────────────────────────────────────────────────────────┐
│                  EVALUATION PIPELINE                             │
│                                                                  │
│  Production Traffic                                              │
│        │                                                         │
│        ▼                                                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    Sample Requests                           ││
│  │  • Random sample (1-5% of traffic)                          ││
│  │  • All flagged requests                                     ││
│  │  • Requests with negative feedback                          ││
│  └─────────────────────────────────────────────────────────────┘│
│        │                                                         │
│        ▼                                                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                  Automated Evaluation                        ││
│  │  • LLM-as-judge (relevance, helpfulness)                    ││
│  │  • Fact verification (faithfulness)                         ││
│  │  • Retrieval metrics (precision, recall)                    ││
│  └─────────────────────────────────────────────────────────────┘│
│        │                                                         │
│        ▼                                                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    Quality Dashboard                         ││
│  │  • Trend charts                                             ││
│  │  • Alerts on degradation                                    ││
│  │  • Drill-down to examples                                   ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘`}
            </pre>
          </DiagramBlock>
        </SubSection>
      </ContentSection>

      <ContentSection title="Debugging AI Systems">
        <SubSection title="Common Failure Modes">
          <ComparisonTable
            headers={['Symptom', 'Likely Cause', 'Debug Approach']}
            rows={[
              [
                'Wrong answers',
                'Poor retrieval, bad prompts',
                'Check retrieved docs, prompt',
              ],
              [
                'Hallucinations',
                'Missing context, model issue',
                'Verify sources, add guardrails',
              ],
              [
                'Slow responses',
                'Large context, cold start',
                'Profile latency, check queue',
              ],
              [
                'High costs',
                'Verbose prompts, no caching',
                'Analyze token usage',
              ],
              [
                'Inconsistent',
                'Temperature, no seed',
                'Fix temperature, add seed',
              ],
              [
                'Refusals',
                'Safety filters, prompt issue',
                'Check content policy, rephrase',
              ],
            ]}
          />
        </SubSection>

        <SubSection title="Debug Checklist">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">1. Check the prompt:</strong>{' '}
              Is the full prompt what you expect?
            </li>
            <li>
              <strong className="text-slate-200">
                2. Check retrieved context:
              </strong>{' '}
              Are the right documents being retrieved?
            </li>
            <li>
              <strong className="text-slate-200">
                3. Check model response:
              </strong>{' '}
              What did the model actually return?
            </li>
            <li>
              <strong className="text-slate-200">
                4. Check post-processing:
              </strong>{' '}
              Is filtering removing valid content?
            </li>
            <li>
              <strong className="text-slate-200">5. Check for errors:</strong>{' '}
              Any exceptions in the pipeline?
            </li>
            <li>
              <strong className="text-slate-200">
                6. Compare to baseline:
              </strong>{' '}
              Does the same query work in playground?
            </li>
          </ul>
        </SubSection>

        <InfoBox type="info" title="Prompt Logging">
          Log full prompts (sanitized for PII) during development. In
          production, log prompt hashes and enable full logging for flagged
          requests. This is essential for debugging but has privacy
          implications.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Observability Tools">
        <ComparisonTable
          headers={['Tool', 'Type', 'Best For', 'Cost']}
          rows={[
            [
              'LangSmith',
              'LLM observability',
              'LangChain apps',
              'Free tier + paid',
            ],
            [
              'Weights & Biases',
              'ML tracking',
              'Experiments, evals',
              'Free tier + paid',
            ],
            ['Helicone', 'LLM proxy', 'API monitoring', 'Free tier + paid'],
            [
              'Arize Phoenix',
              'ML observability',
              'RAG debugging',
              'Open source',
            ],
            ['Datadog LLM', 'APM + LLM', 'Enterprise', 'Paid'],
            ['Grafana + Prometheus', 'Metrics', 'Self-hosted', 'Open source'],
          ]}
        />
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Deployment Patterns →
        </h3>
        <p className="text-slate-400 mb-4">
          Explore real-world architecture patterns from laptop to enterprise,
          with stack choices and tradeoffs explained.
        </p>
        <a
          href="/kb/patterns"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Deployment Patterns →
        </a>
      </div>
    </Layout>
  )
}
