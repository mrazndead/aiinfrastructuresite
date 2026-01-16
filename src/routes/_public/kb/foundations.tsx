import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import {
  LayeredArchitecture,
  FlowDiagram,
  MetricsDashboard,
  ComparisonDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/foundations')({
  component: FoundationsPage,
})

function FoundationsPage() {
  return (
    <Layout
      title="Foundations"
      description="Core concepts every AI engineer must understand. Start here if you're new to infrastructure."
      breadcrumb="Foundations"
    >
      <ContentSection title="What is AI Infrastructure?">
        <p>
          AI infrastructure is the complete stack of hardware, software, and
          services required to develop, train, deploy, and operate AI systems at
          scale. It sits between your AI application code and the raw compute
          resources.
        </p>

        <SubSection title="The AI Infrastructure Stack">
          <LayeredArchitecture
            title="Layered Architecture"
            description="AI infrastructure spans multiple layers, each with distinct concerns. Click on each layer to learn more."
            layers={[
              {
                id: 'application',
                label: 'Application Layer',
                description:
                  'User-facing AI applications that solve real business problems. This is where your product lives.',
                items: ['Chatbots', 'Copilots', 'Search', 'Analytics'],
                color: 'blue',
              },
              {
                id: 'orchestration',
                label: 'Orchestration Layer',
                description:
                  'Manages how requests are routed, load balanced, and served across your infrastructure.',
                items: ['Model Serving', 'Load Balancing', 'Routing'],
                color: 'indigo',
              },
              {
                id: 'runtime',
                label: 'AI Runtime Layer',
                description:
                  'The engines that actually run inference, process RAG pipelines, and manage conversation memory.',
                items: ['Inference Engines', 'RAG Pipelines', 'Memory Systems'],
                color: 'violet',
              },
              {
                id: 'data',
                label: 'Data Layer',
                description:
                  'Persistent storage for vectors, documents, and cached results. Critical for RAG and context.',
                items: ['Vector DBs', 'Object Storage', 'Caches'],
                color: 'emerald',
              },
              {
                id: 'compute',
                label: 'Compute Layer',
                description:
                  'The actual hardware that runs your models. GPUs are essential for most LLM workloads.',
                items: ['GPUs', 'TPUs', 'CPUs', 'Accelerators'],
                color: 'amber',
              },
              {
                id: 'network',
                label: 'Network Layer',
                description:
                  'The foundation that connects everything. Low latency is critical for real-time AI.',
                items: ['Load Balancers', 'CDNs', 'Interconnects'],
                color: 'rose',
              },
            ]}
          />
        </SubSection>

        <SubSection title="Apps vs Infrastructure">
          <p>
            A common mistake is conflating AI applications with AI
            infrastructure. Understanding the boundary helps you make better
            architectural decisions.
          </p>
          <ComparisonTable
            headers={['AI Application', 'AI Infrastructure']}
            rows={[
              ['User-facing features', 'Underlying systems'],
              ['Business logic', 'Compute orchestration'],
              ['Prompt engineering', 'Model serving'],
              ['UI/UX', 'Scaling & reliability'],
              ['Changes frequently', 'Changes less often'],
              ['Product team owns', 'Platform team owns'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Inference vs Training">
        <p>
          The two fundamental workloads in AI have radically different
          infrastructure requirements. Most teams only do inference; training is
          typically done by model providers or specialized teams.
        </p>

        <ComparisonDiagram
          title="Training vs Inference Comparison"
          description="Hover over features to see detailed explanations of each workload type."
          options={[
            {
              id: 'training',
              label: 'Training',
              description: 'Create or improve model weights',
              color: 'amber',
            },
            {
              id: 'inference',
              label: 'Inference',
              description: 'Generate predictions from trained models',
              color: 'emerald',
            },
          ]}
          items={[
            {
              feature: 'Compute Scale',
              description: 'How much hardware is needed',
              values: { training: '100s-1000s GPUs', inference: '1-10 GPUs' },
            },
            {
              feature: 'Duration',
              description: 'How long each operation takes',
              values: {
                training: 'Days to months',
                inference: 'ms to seconds',
              },
            },
            {
              feature: 'Data Volume',
              description: 'Amount of data processed',
              values: { training: 'TB to PB', inference: 'KB to MB' },
            },
            {
              feature: 'Cost per Run',
              description: 'Typical cost for a single operation',
              values: {
                training: '$100K - $100M+',
                inference: '$0.001 - $0.10',
              },
            },
            {
              feature: 'Frequency',
              description: 'How often this happens',
              values: { training: 'Occasional', inference: 'Continuous' },
            },
            {
              feature: 'Team Focus',
              description: 'Who typically handles this',
              values: { training: 'ML Research', inference: 'ML Engineering' },
            },
          ]}
        />

        <InfoBox type="tip" title="For Most Teams">
          Focus on inference infrastructure. Use pre-trained models (OpenAI,
          Anthropic) or open-weight models (LLaMA, Mistral). Only invest in
          training infrastructure if you have unique data and clear ROI.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Stateless vs Stateful AI">
        <p>
          Understanding state management is crucial for designing AI systems
          that feel intelligent and maintain context across interactions.
        </p>

        <SubSection title="Stateless AI">
          <p>
            Each request is independent. The model has no memory of previous
            interactions.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Simpler to scale horizontally</li>
            <li>No session affinity required</li>
            <li>Lower infrastructure complexity</li>
            <li>Limited conversational ability</li>
          </ul>
          <p className="text-slate-500 text-sm mt-2">
            <strong>Use cases:</strong> Single-turn Q&A, classification,
            one-shot generation
          </p>
        </SubSection>

        <SubSection title="Stateful AI">
          <p>
            The system maintains context across requests, enabling multi-turn
            conversations and personalization.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>Requires session management</li>
            <li>Memory systems (short-term, long-term)</li>
            <li>Higher infrastructure complexity</li>
            <li>Better user experience</li>
          </ul>
          <p className="text-slate-500 text-sm mt-2">
            <strong>Use cases:</strong> Chatbots, copilots, agents, personalized
            assistants
          </p>
        </SubSection>

        <FlowDiagram
          title="State Management Patterns"
          description="Click on each step to see how data flows through stateless vs stateful systems."
          steps={[
            {
              id: 'request',
              label: 'User Request',
              description:
                'The user sends a query or message to the AI system.',
              icon: 'users',
              color: 'blue',
            },
            {
              id: 'context',
              label: 'Context Builder',
              description:
                'For stateful systems, previous conversation history and user context is retrieved and appended.',
              icon: 'document',
              color: 'indigo',
            },
            {
              id: 'model',
              label: 'Model Inference',
              description:
                'The LLM processes the request (with or without context) and generates a response.',
              icon: 'ai',
              color: 'violet',
            },
            {
              id: 'memory',
              label: 'Memory Update',
              description:
                'For stateful systems, the conversation is stored for future context retrieval.',
              icon: 'database',
              color: 'emerald',
            },
            {
              id: 'response',
              label: 'Response',
              description: 'The generated response is returned to the user.',
              icon: 'chat',
              color: 'cyan',
            },
          ]}
          direction="horizontal"
          animated={true}
        />
      </ContentSection>

      <ContentSection title="Tokens, Latency, and Throughput">
        <SubSection title="Tokens">
          <p>
            Tokens are the fundamental unit of LLM processing. Understanding
            tokenization is essential for cost estimation and context
            management.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Definition:</strong> Subword
              units (roughly 4 characters or 0.75 words in English)
            </li>
            <li>
              <strong className="text-slate-200">Input tokens:</strong> Your
              prompt + context
            </li>
            <li>
              <strong className="text-slate-200">Output tokens:</strong> Model's
              response
            </li>
            <li>
              <strong className="text-slate-200">Pricing:</strong> Usually per
              1K or 1M tokens
            </li>
          </ul>

          <InfoBox type="info" title="Token Estimation">
            Rule of thumb: 1 token ≈ 4 characters in English. A 1,000-word
            document is roughly 1,300-1,500 tokens. Always verify with the
            specific tokenizer (tiktoken for OpenAI, sentencepiece for LLaMA).
          </InfoBox>
        </SubSection>

        <SubSection title="Key Performance Metrics">
          <MetricsDashboard
            title="AI System Performance Targets"
            description="Interactive metrics showing typical performance targets for production AI systems."
            metrics={[
              {
                id: 'ttft',
                label: 'Time to First Token',
                value: 500,
                unit: 'ms',
                target: 500,
                trend: 'down',
                trendValue: '-15%',
                icon: 'latency',
                color: 'blue',
                description: 'Time from request to first response byte',
              },
              {
                id: 'tps',
                label: 'Tokens Per Second',
                value: 65,
                unit: 'TPS',
                target: 100,
                trend: 'up',
                trendValue: '+20%',
                icon: 'speed',
                color: 'emerald',
                description: 'Generation speed during streaming',
              },
              {
                id: 'e2e',
                label: 'End-to-End Latency',
                value: 2800,
                unit: 'ms',
                target: 3000,
                trend: 'stable',
                trendValue: '0%',
                icon: 'activity',
                color: 'amber',
                description: 'Total request completion time',
              },
              {
                id: 'p99',
                label: 'P99 Latency',
                value: 4200,
                unit: 'ms',
                target: 6000,
                trend: 'down',
                trendValue: '-8%',
                icon: 'server',
                color: 'rose',
                description: '99th percentile response time',
              },
            ]}
            animated={true}
          />
        </SubSection>

        <SubSection title="Throughput">
          <p>
            The number of requests or tokens your system can process per unit
            time. Critical for capacity planning and cost optimization.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Requests per second (RPS):
              </strong>{' '}
              Total requests handled
            </li>
            <li>
              <strong className="text-slate-200">
                Tokens per second (TPS):
              </strong>{' '}
              Total tokens generated
            </li>
            <li>
              <strong className="text-slate-200">Concurrent requests:</strong>{' '}
              Simultaneous in-flight requests
            </li>
          </ul>

          <InfoBox type="warning" title="Latency vs Throughput Tradeoff">
            Batching increases throughput but adds latency. Streaming reduces
            perceived latency but doesn't change total generation time. Choose
            based on your use case.
          </InfoBox>
        </SubSection>
      </ContentSection>

      <ContentSection title="Model Context Windows">
        <p>
          The context window is the maximum number of tokens a model can process
          in a single request (input + output combined). This is one of the most
          important constraints in AI system design.
        </p>

        <ComparisonTable
          headers={['Model', 'Context Window', 'Notes']}
          rows={[
            ['GPT-4o', '128K tokens', 'Good balance of size and speed'],
            ['Claude 3.5 Sonnet', '200K tokens', 'Largest production context'],
            ['Gemini 1.5 Pro', '1M tokens', 'Experimental, higher latency'],
            ['LLaMA 3.1 70B', '128K tokens', 'Open-weight option'],
            ['Mistral Large', '128K tokens', 'European alternative'],
          ]}
        />

        <SubSection title="Context Window Implications">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">RAG design:</strong> How much
              retrieved context can you include?
            </li>
            <li>
              <strong className="text-slate-200">Conversation history:</strong>{' '}
              How many turns can you maintain?
            </li>
            <li>
              <strong className="text-slate-200">Document processing:</strong>{' '}
              Can you fit entire documents?
            </li>
            <li>
              <strong className="text-slate-200">Cost:</strong> Larger contexts
              = higher costs
            </li>
            <li>
              <strong className="text-slate-200">Latency:</strong> More tokens =
              longer processing time
            </li>
          </ul>
        </SubSection>

        <InfoBox type="critical" title="Context Window ≠ Memory">
          A large context window doesn't mean the model "remembers" everything
          equally. Attention degrades over long contexts. Critical information
          should be placed at the beginning or end of the context, not buried in
          the middle.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Cost vs Performance Tradeoffs">
        <p>
          Every infrastructure decision involves tradeoffs. Understanding these
          helps you make informed choices rather than defaulting to the most
          expensive option.
        </p>

        <SubSection title="The Cost-Performance Spectrum">
          <ComparisonDiagram
            title="Model Selection Tradeoffs"
            description="Compare different models across cost and quality dimensions. Hover to explore."
            options={[
              {
                id: 'budget',
                label: 'Budget',
                description: 'Lower cost, good for high volume',
                color: 'emerald',
              },
              {
                id: 'balanced',
                label: 'Balanced',
                description: 'Best price/performance ratio',
                color: 'blue',
              },
              {
                id: 'premium',
                label: 'Premium',
                description: 'Highest quality, higher cost',
                color: 'violet',
              },
            ]}
            items={[
              {
                feature: 'Example Models',
                values: {
                  budget: 'GPT-3.5, Claude Haiku',
                  balanced: 'GPT-4o-mini, Mistral',
                  premium: 'GPT-4o, Claude Sonnet',
                },
              },
              {
                feature: 'Quality Score',
                values: {
                  budget: '70-80%',
                  balanced: '85-90%',
                  premium: '95-99%',
                },
              },
              {
                feature: 'Cost per 1M tokens',
                values: {
                  budget: '$0.10 - $0.50',
                  balanced: '$0.50 - $2',
                  premium: '$2 - $15',
                },
              },
              {
                feature: 'Latency',
                values: {
                  budget: 'Fast',
                  balanced: 'Medium',
                  premium: 'Slower',
                },
              },
              {
                feature: 'Best For',
                values: {
                  budget: 'Simple tasks, high volume',
                  balanced: 'Most production use',
                  premium: 'Complex reasoning',
                },
              },
            ]}
          />
        </SubSection>

        <SubSection title="Key Tradeoff Dimensions">
          <ComparisonTable
            headers={['Dimension', 'Cheap/Fast', 'Expensive/Slow']}
            rows={[
              ['Model size', 'Smaller (7B-13B)', 'Larger (70B+)'],
              ['Quantization', 'INT4/INT8', 'FP16/FP32'],
              ['Hosting', 'Shared/serverless', 'Dedicated GPUs'],
              ['Context', 'Minimal context', 'Full context'],
              ['Retrieval', 'Simple keyword', 'Hybrid + reranking'],
              ['Caching', 'Aggressive caching', 'No caching'],
            ]}
          />
        </SubSection>

        <SubSection title="Optimization Strategies">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Tiered routing:</strong> Use
              cheap models for simple queries, expensive for complex
            </li>
            <li>
              <strong className="text-slate-200">Caching:</strong> Cache common
              responses (semantic or exact match)
            </li>
            <li>
              <strong className="text-slate-200">Prompt optimization:</strong>{' '}
              Shorter prompts = lower costs
            </li>
            <li>
              <strong className="text-slate-200">Batching:</strong> Group
              requests for better GPU utilization
            </li>
            <li>
              <strong className="text-slate-200">Quantization:</strong> Use INT8
              for inference with minimal quality loss
            </li>
          </ul>
        </SubSection>

        <InfoBox type="tip" title="Start Expensive, Optimize Later">
          Begin with the best model (GPT-4o, Claude Sonnet) to establish quality
          baselines. Then systematically test cheaper alternatives. Premature
          optimization often leads to poor user experience and wasted
          engineering time.
        </InfoBox>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">Next: LLMs →</h3>
        <p className="text-slate-400 mb-4">
          Now that you understand the foundations, dive into model selection,
          deployment options, and the real tradeoffs between open and closed
          models.
        </p>
        <a
          href="/kb/llms"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to LLMs →
        </a>
      </div>
    </Layout>
  )
}
