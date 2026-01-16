import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'

export const Route = createFileRoute('/_public/kb/decisions')({
  component: DecisionsPage,
})

function DecisionsPage() {
  return (
    <Layout
      title="Decision Guides"
      description="Flowcharts and decision frameworks for build vs buy, local vs cloud, and model selection."
      breadcrumb="Decision Guides"
    >
      <ContentSection title="Build vs Buy">
        <p>
          The fundamental question: should you build AI infrastructure yourself
          or use managed services? This decision affects cost, control, and
          velocity.
        </p>

        <DiagramBlock
          title="Build vs Buy Decision Tree"
          description="Follow the questions to find your answer."
        >
          <pre className="text-xs">
            {`START: Do you have strict data sovereignty requirements?
│
├─► YES: Data cannot leave your environment
│   │
│   └─► Do you have ML infrastructure expertise?
│       │
│       ├─► YES: BUILD (on-prem or private cloud)
│       │   • Self-host open models
│       │   • Full control, full responsibility
│       │
│       └─► NO: HYBRID
│           • Use managed services with data residency
│           • Azure OpenAI, AWS Bedrock in your region
│           • Or hire/contract ML expertise
│
└─► NO: Data can use cloud services
    │
    └─► What's your monthly AI budget?
        │
        ├─► < $1,000/month: BUY (APIs)
        │   • OpenAI, Anthropic APIs
        │   • Managed vector DBs
        │   • Focus on product, not infra
        │
        ├─► $1,000 - $10,000/month: HYBRID
        │   • APIs for complex tasks
        │   • Self-host for high-volume simple tasks
        │   • Evaluate ROI of self-hosting
        │
        └─► > $10,000/month: EVALUATE BUILD
            │
            └─► Is AI core to your product?
                │
                ├─► YES: Consider BUILD
                │   • Competitive advantage from control
                │   • Cost savings at scale
                │   • Custom optimization possible
                │
                └─► NO: BUY
                    • Focus on core business
                    • Let specialists handle AI infra`}
          </pre>
        </DiagramBlock>

        <SubSection title="Build vs Buy Comparison">
          <ComparisonTable
            headers={['Factor', 'Build', 'Buy']}
            rows={[
              ['Initial cost', 'High ($50K-500K+)', 'Low ($0-1K)'],
              ['Ongoing cost', 'Fixed + ops', 'Variable (usage)'],
              ['Time to market', 'Months', 'Days'],
              ['Control', 'Full', 'Limited'],
              ['Expertise needed', 'High', 'Low'],
              ['Scalability', 'Manual', 'Automatic'],
              ['Latest models', 'Delayed', 'Immediate'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Local vs Cloud vs Hybrid">
        <DiagramBlock
          title="Deployment Model Decision"
          description="Choose based on your constraints."
        >
          <pre className="text-xs">
            {`START: What's your primary constraint?

PRIVACY / COMPLIANCE
│
├─► Air-gapped / government / healthcare?
│   └─► LOCAL (on-premises)
│
├─► Data residency requirements?
│   └─► CLOUD (specific region) or HYBRID
│
└─► Standard enterprise?
    └─► CLOUD with private endpoints

COST
│
├─► < 100K tokens/day?
│   └─► CLOUD (APIs cheapest)
│
├─► 100K - 10M tokens/day?
│   └─► HYBRID (APIs + self-host simple tasks)
│
└─► > 10M tokens/day?
    └─► LOCAL or CLOUD (self-hosted)

LATENCY
│
├─► < 100ms required?
│   └─► LOCAL or EDGE
│
├─► < 500ms acceptable?
│   └─► CLOUD (same region)
│
└─► > 500ms acceptable?
    └─► CLOUD (any)

TEAM CAPABILITY
│
├─► No ML/infra expertise?
│   └─► CLOUD (managed)
│
├─► Some expertise?
│   └─► HYBRID
│
└─► Strong ML team?
    └─► Any option viable`}
          </pre>
        </DiagramBlock>

        <SubSection title="Deployment Model Summary">
          <ComparisonTable
            headers={['Model', 'Best For', 'Avoid If']}
            rows={[
              [
                'Local',
                'Privacy, offline, development',
                'Need scale, latest models',
              ],
              [
                'Cloud (APIs)',
                'Speed to market, variable load',
                'Strict data requirements',
              ],
              [
                'Cloud (self-host)',
                'Scale, cost control',
                'Small team, low volume',
              ],
              ['Hybrid', 'Enterprise, mixed requirements', 'Simple use case'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Model Selection">
        <DiagramBlock
          title="Which Model Should You Use?"
          description="Decision tree for model selection."
        >
          <pre className="text-xs">
            {`START: What's your use case?

GENERAL ASSISTANT / CHAT
│
├─► Quality is paramount?
│   └─► GPT-4o or Claude 3.5 Sonnet
│
├─► Cost-sensitive, good quality?
│   └─► GPT-4o-mini or Claude Haiku
│
└─► Must be self-hosted?
    └─► LLaMA 3.1 70B or Mistral Large

CODE GENERATION
│
├─► Best quality?
│   └─► GPT-4o or Claude 3.5 Sonnet
│
├─► Self-hosted?
│   └─► DeepSeek Coder or CodeLLaMA
│
└─► Fast completions?
    └─► GPT-4o-mini or Codestral

LONG DOCUMENT PROCESSING
│
├─► Very long (100K+ tokens)?
│   └─► Claude 3.5 Sonnet (200K) or Gemini 1.5 Pro (1M)
│
├─► Medium length?
│   └─► GPT-4o (128K) or LLaMA 3.1 (128K)
│
└─► Self-hosted long context?
    └─► LLaMA 3.1 70B or Qwen 2.5

HIGH VOLUME / SIMPLE TASKS
│
├─► Classification, extraction?
│   └─► GPT-3.5 Turbo or Claude Haiku
│
├─► Self-hosted?
│   └─► Mistral 7B or Phi-3
│
└─► Edge deployment?
    └─► Phi-3 or Gemma 2B

MULTIMODAL (Images)
│
├─► Best quality?
│   └─► GPT-4o or Claude 3.5 Sonnet
│
├─► Video understanding?
│   └─► Gemini 1.5 Pro
│
└─► Self-hosted?
    └─► LLaVA or Qwen-VL`}
          </pre>
        </DiagramBlock>

        <SubSection title="Model Quick Reference">
          <ComparisonTable
            headers={['Need', 'Recommended', 'Alternative']}
            rows={[
              ['Best overall', 'GPT-4o', 'Claude 3.5 Sonnet'],
              ['Best value', 'GPT-4o-mini', 'Claude Haiku'],
              ['Longest context', 'Gemini 1.5 Pro', 'Claude 3.5 Sonnet'],
              ['Best open model', 'LLaMA 3.1 70B', 'Mistral Large'],
              ['Best small model', 'Phi-3', 'Mistral 7B'],
              ['Best for code', 'GPT-4o', 'DeepSeek Coder'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Vector Database Selection">
        <DiagramBlock
          title="Vector DB Decision Tree"
          description="Choose based on scale and requirements."
        >
          <pre className="text-xs">
            {`START: How many vectors?

< 100K VECTORS (Small)
│
├─► Already using Postgres?
│   └─► pgvector
│
├─► Local development?
│   └─► Chroma or LanceDB
│
└─► Want managed, simple?
    └─► Pinecone Starter (free)

100K - 10M VECTORS (Medium)
│
├─► Zero ops priority?
│   └─► Pinecone
│
├─► Need hybrid search?
│   └─► Weaviate
│
├─► Complex filtering?
│   └─► Qdrant
│
└─► Self-host required?
    └─► Qdrant or Milvus

> 10M VECTORS (Large)
│
├─► Managed, enterprise?
│   └─► Pinecone Enterprise
│
├─► GPU acceleration?
│   └─► Milvus
│
├─► Maximum performance?
│   └─► FAISS (custom)
│
└─► Kubernetes native?
    └─► Weaviate or Qdrant`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="RAG vs Fine-tuning">
        <DiagramBlock
          title="RAG or Fine-tune?"
          description="When to use each approach."
        >
          <pre className="text-xs">
            {`START: What are you trying to achieve?

ADD KNOWLEDGE (facts, documents)
│
└─► Almost always RAG
    • Easier to update
    • Can cite sources
    • No training required

CHANGE BEHAVIOR (style, format)
│
├─► Can you achieve with prompting?
│   │
│   ├─► YES: Use prompting
│   │   • Cheapest, fastest
│   │   • Easy to iterate
│   │
│   └─► NO: Consider fine-tuning
│       │
│       └─► Do you have 1000+ examples?
│           │
│           ├─► YES: Fine-tune
│           │   • Consistent style
│           │   • Reduced prompt size
│           │
│           └─► NO: Collect more data first
│               • Or use few-shot prompting

REDUCE COSTS
│
├─► High volume, simple task?
│   └─► Fine-tune smaller model
│       • Replace GPT-4 with fine-tuned GPT-3.5
│
└─► Complex task?
    └─► Optimize prompts first
        • Then consider fine-tuning

IMPROVE QUALITY
│
├─► Missing knowledge?
│   └─► RAG
│
├─► Wrong format/style?
│   └─► Fine-tuning or better prompts
│
└─► Factual errors?
    └─► RAG with verification`}
          </pre>
        </DiagramBlock>

        <SubSection title="RAG vs Fine-tuning Summary">
          <ComparisonTable
            headers={['Factor', 'RAG', 'Fine-tuning']}
            rows={[
              ['Best for', 'Adding knowledge', 'Changing behavior'],
              ['Data needed', 'Documents', '1000+ examples'],
              ['Update frequency', 'Real-time', 'Retrain required'],
              ['Cost', '$100s', '$1000s+'],
              ['Time to deploy', 'Hours', 'Days-weeks'],
              ['Hallucination', 'Can cite sources', 'Harder to verify'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Open Source vs Managed">
        <DiagramBlock
          title="Open Source or Managed Service?"
          description="Decision framework for each component."
        >
          <pre className="text-xs">
            {`FOR EACH COMPONENT, ASK:

1. Is this core to your competitive advantage?
   │
   ├─► YES: Consider open source (more control)
   └─► NO: Lean toward managed (less distraction)

2. Do you have expertise to operate it?
   │
   ├─► YES: Open source viable
   └─► NO: Managed unless you'll hire

3. What's the cost difference at your scale?
   │
   ├─► Managed cheaper: Use managed
   ├─► Similar: Use managed (less ops)
   └─► Open source much cheaper: Consider open source

4. What are your uptime requirements?
   │
   ├─► 99.99%+: Managed (unless you're expert)
   └─► 99.9% or less: Either works

TYPICAL RECOMMENDATIONS:

LLM Inference
├─► Low volume: Managed APIs (OpenAI, Anthropic)
├─► High volume: Self-host vLLM
└─► Privacy required: Self-host open models

Vector Database
├─► < 1M vectors: Managed (Pinecone)
├─► > 1M vectors: Evaluate self-host (Qdrant, Milvus)
└─► Existing K8s: Self-host

Observability
├─► Small team: Managed (Datadog, LangSmith)
└─► Large team: Self-host (Grafana stack)

Orchestration
├─► Simple: Managed K8s (EKS, GKE)
└─► Complex: Self-managed K8s or Ray`}
          </pre>
        </DiagramBlock>
      </ContentSection>

      <ContentSection title="Quick Decision Checklists">
        <SubSection title="Starting a New AI Project">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Define success metrics (latency, quality, cost)</li>
            <li>☐ Identify data requirements and sources</li>
            <li>☐ Assess compliance/privacy requirements</li>
            <li>☐ Estimate volume (requests/day, tokens/month)</li>
            <li>☐ Choose: API vs self-host</li>
            <li>☐ Choose: RAG vs fine-tuning vs prompting</li>
            <li>☐ Select model(s) for MVP</li>
            <li>☐ Plan evaluation strategy</li>
          </ul>
        </SubSection>

        <SubSection title="Scaling an Existing System">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Profile current bottlenecks</li>
            <li>☐ Calculate cost per request</li>
            <li>☐ Identify caching opportunities</li>
            <li>☐ Evaluate model routing (simple → cheap model)</li>
            <li>☐ Consider self-hosting high-volume components</li>
            <li>☐ Implement batching if not present</li>
            <li>☐ Add observability if missing</li>
          </ul>
        </SubSection>

        <SubSection title="Enterprise Deployment">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>☐ Complete security review</li>
            <li>☐ Verify compliance requirements (SOC2, HIPAA, etc.)</li>
            <li>☐ Sign DPAs with all vendors</li>
            <li>☐ Implement audit logging</li>
            <li>☐ Set up access controls (RBAC)</li>
            <li>☐ Plan disaster recovery</li>
            <li>☐ Document architecture and runbooks</li>
            <li>☐ Train support team</li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="If X, Then Y Rules">
        <SubSection title="Quick Decision Rules">
          <ComparisonTable
            headers={['If...', 'Then...']}
            rows={[
              ['< 10K requests/month', 'Use API providers'],
              ['Data cannot leave your network', 'Self-host open models'],
              ['Need latest model capabilities', 'Use OpenAI/Anthropic APIs'],
              [
                'Cost per request > $0.10',
                'Optimize prompts or use smaller model',
              ],
              [
                'Latency > 3 seconds',
                'Add caching, use smaller model, or stream',
              ],
              [
                'Hallucination rate > 10%',
                'Add RAG, improve prompts, or add verification',
              ],
              ['> 1M vectors', 'Use dedicated vector DB (not pgvector)'],
              [
                'Need to update knowledge frequently',
                'Use RAG, not fine-tuning',
              ],
              ['Consistent output format critical', 'Consider fine-tuning'],
              ['Team < 3 engineers', 'Use managed services'],
            ]}
          />
        </SubSection>
      </ContentSection>

      {/* Completion */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border border-emerald-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          🎉 You've Completed the Knowledgebase
        </h3>
        <p className="text-slate-400 mb-4">
          You now have a comprehensive understanding of AI infrastructure.
          Bookmark this resource and return when making architecture decisions.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/kb"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            ← Back to Overview
          </a>
          <a
            href="/kb/patterns"
            className="text-blue-400 hover:text-blue-300 font-medium"
          >
            Review Deployment Patterns
          </a>
        </div>
      </div>
    </Layout>
  )
}
