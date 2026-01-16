import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  InfoBox,
  ComparisonTable,
  DiagramBlock,
} from '@/components/kb/ContentSection'
import {
  FlowDiagram,
  ComparisonDiagram,
  RadarChart,
  ProcessDiagram,
  NetworkTopology,
  PipelineDiagram,
} from '@/components/kb'

export const Route = createFileRoute('/_public/kb/llms')({
  component: LLMsPage,
})

function LLMsPage() {
  return (
    <Layout
      title="Large Language Models"
      description="Model selection, deployment options, and the real tradeoffs between open and closed models."
      breadcrumb="LLMs"
    >
      <ContentSection title="Closed vs Open-Weight Models">
        <p>
          The first major decision in AI infrastructure is whether to use closed
          API-based models or open-weight models you can self-host. This choice
          affects cost, control, compliance, and operational complexity.
        </p>

        <ComparisonDiagram
          title="Closed vs Open-Weight Models"
          description="Compare the key differences between API-based and self-hosted models. Hover to explore each dimension."
          options={[
            {
              id: 'closed',
              label: 'Closed (API)',
              description: 'Proprietary models accessed via API',
              color: 'blue',
            },
            {
              id: 'open',
              label: 'Open-Weight',
              description: 'Models you can download and self-host',
              color: 'emerald',
            },
          ]}
          items={[
            {
              feature: 'Data Privacy',
              description: 'Where your data is processed',
              values: {
                closed: 'Leaves your environment',
                open: 'Stays in your infrastructure',
              },
            },
            {
              feature: 'Cost Model',
              description: 'How you pay for usage',
              values: {
                closed: 'Pay per token',
                open: 'Fixed infrastructure cost',
              },
            },
            {
              feature: 'Customization',
              description: 'Ability to modify the model',
              values: {
                closed: 'Limited (fine-tuning only)',
                open: 'Full (weights accessible)',
              },
            },
            {
              feature: 'Operational Burden',
              description: 'Infrastructure management required',
              values: {
                closed: 'Zero (managed)',
                open: 'High (self-managed)',
              },
            },
            {
              feature: 'Model Quality',
              description: 'State-of-the-art capabilities',
              values: {
                closed: 'Frontier models',
                open: 'Catching up quickly',
              },
            },
            {
              feature: 'Rate Limits',
              description: 'Usage restrictions',
              values: {
                closed: 'Provider-imposed',
                open: 'None (your hardware)',
              },
            },
          ]}
        />

        <SubSection title="Closed Models (API-based)">
          <p>
            Proprietary models accessed via API. You pay per token and have no
            access to weights.
          </p>
          <ComparisonTable
            headers={['Provider', 'Top Models', 'Strengths']}
            rows={[
              [
                'OpenAI',
                'GPT-4o, GPT-4 Turbo, o1',
                'Best general reasoning, largest ecosystem',
              ],
              [
                'Anthropic',
                'Claude 3.5 Sonnet, Claude 3 Opus',
                'Longest context, best for analysis',
              ],
              [
                'Google',
                'Gemini 1.5 Pro, Gemini Ultra',
                'Multimodal, 1M context window',
              ],
              ['Cohere', 'Command R+', 'Enterprise RAG, multilingual'],
            ]}
          />

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-400 mb-2">
                Advantages
              </h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Zero infrastructure management</li>
                <li>• Instant access to latest models</li>
                <li>• Automatic scaling</li>
                <li>• No GPU procurement</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <h4 className="font-semibold text-rose-400 mb-2">
                Disadvantages
              </h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Data leaves your environment</li>
                <li>• Vendor lock-in risk</li>
                <li>• Cost scales linearly with usage</li>
                <li>• Rate limits and quotas</li>
              </ul>
            </div>
          </div>
        </SubSection>

        <SubSection title="Open-Weight Models">
          <p>
            Models with publicly available weights that you can download,
            modify, and self-host.
          </p>
          <ComparisonTable
            headers={['Model Family', 'Sizes', 'License', 'Best For']}
            rows={[
              [
                'LLaMA 3.1',
                '8B, 70B, 405B',
                'Meta License',
                'General purpose, fine-tuning',
              ],
              [
                'Mistral',
                '7B, 8x7B, Large',
                'Apache 2.0',
                'Efficiency, European compliance',
              ],
              [
                'Qwen 2.5',
                '7B, 14B, 72B',
                'Apache 2.0',
                'Multilingual, coding',
              ],
              ['DeepSeek', 'V2, Coder', 'MIT', 'Coding, math, reasoning'],
              ['Phi-3', '3.8B, 14B', 'MIT', 'Small footprint, edge'],
            ]}
          />

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-400 mb-2">
                Advantages
              </h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Data stays in your environment</li>
                <li>• Fixed costs at scale</li>
                <li>• Full customization (fine-tuning)</li>
                <li>• No rate limits</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <h4 className="font-semibold text-rose-400 mb-2">
                Disadvantages
              </h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• GPU infrastructure required</li>
                <li>• Operational complexity</li>
                <li>• Quality gap vs frontier models</li>
                <li>• Slower access to improvements</li>
              </ul>
            </div>
          </div>
        </SubSection>

        <InfoBox type="info" title="The Hybrid Approach">
          Most production systems use both: closed models for complex reasoning
          tasks, open models for high-volume simple tasks. This optimizes cost
          while maintaining quality.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Model Capabilities Comparison">
        <p>
          Different models excel at different tasks. Understanding their
          strengths helps you choose the right model for each use case.
        </p>

        <RadarChart
          title="Model Capability Profiles"
          description="Compare model strengths across different dimensions. Click on legend items to focus on specific models."
          labels={[
            'Reasoning',
            'Coding',
            'Creative',
            'Speed',
            'Context',
            'Cost Efficiency',
          ]}
          datasets={[
            {
              id: 'gpt4o',
              label: 'GPT-4o',
              data: [95, 90, 92, 75, 85, 60],
              color: 'blue',
            },
            {
              id: 'claude',
              label: 'Claude 3.5 Sonnet',
              data: [92, 88, 95, 70, 95, 65],
              color: 'violet',
            },
            {
              id: 'llama',
              label: 'LLaMA 3.1 70B',
              data: [82, 80, 78, 85, 85, 90],
              color: 'emerald',
            },
            {
              id: 'mistral',
              label: 'Mistral Large',
              data: [78, 82, 75, 90, 80, 85],
              color: 'amber',
            },
          ]}
          maxValue={100}
        />
      </ContentSection>

      <ContentSection title="Model Selection Decision Matrix">
        <p>
          Choosing the right model depends on your specific requirements. Use
          this matrix to narrow down options based on your constraints.
        </p>

        <ProcessDiagram
          title="Model Selection Decision Flow"
          description="Follow the decision process to find the right model for your use case."
          nodes={[
            {
              id: 'start',
              label: 'Start',
              description:
                'Begin the model selection process by identifying your primary constraint.',
              type: 'start',
              color: 'blue',
            },
            {
              id: 'privacy',
              label: 'Data Privacy?',
              description:
                'Does your data need to stay on-premises due to regulations or policy?',
              type: 'decision',
              color: 'amber',
              outcomes: [
                { label: 'Yes', targetId: 'open' },
                { label: 'No', targetId: 'quality' },
              ],
            },
            {
              id: 'quality',
              label: 'Quality Priority?',
              description:
                'Is output quality more important than cost or speed?',
              type: 'decision',
              color: 'amber',
              outcomes: [
                { label: 'Yes', targetId: 'frontier' },
                { label: 'No', targetId: 'cost' },
              ],
            },
            {
              id: 'cost',
              label: 'Cost Sensitive?',
              description: 'Is minimizing cost your primary concern?',
              type: 'decision',
              color: 'amber',
              outcomes: [
                { label: 'Yes', targetId: 'tiered' },
                { label: 'No', targetId: 'balanced' },
              ],
            },
            {
              id: 'end',
              label: 'Selected',
              description:
                'Model selection complete based on your requirements.',
              type: 'end',
              color: 'emerald',
            },
          ]}
          animated={true}
        />

        <DiagramBlock
          title="Model Selection Flowchart"
          description="Start with your primary constraint and follow the decision tree."
        >
          <pre className="text-xs">
            {`START: What's your primary constraint?
│
├─► DATA PRIVACY (must stay on-prem)
│   └─► Open-weight models
│       ├─► High quality needed? → LLaMA 3.1 70B/405B
│       ├─► Limited GPU? → Mistral 7B, Phi-3
│       └─► Coding focus? → DeepSeek Coder, Qwen
│
├─► QUALITY (best possible output)
│   └─► Closed models
│       ├─► Complex reasoning? → GPT-4o, Claude Opus
│       ├─► Long documents? → Claude Sonnet (200K)
│       └─► Multimodal? → GPT-4o, Gemini Pro
│
├─► COST (minimize spend)
│   └─► Tiered approach
│       ├─► Simple tasks → GPT-3.5, Claude Haiku
│       ├─► Medium tasks → Mistral Large, GPT-4o-mini
│       └─► Complex only → GPT-4o, Claude Sonnet
│
└─► LATENCY (fastest response)
    └─► Smaller models + optimization
        ├─► API → GPT-4o-mini, Claude Haiku
        └─► Self-hosted → Mistral 7B + vLLM`}
          </pre>
        </DiagramBlock>

        <SubSection title="Model Comparison by Use Case">
          <ComparisonTable
            headers={['Use Case', 'Recommended', 'Alternative', 'Avoid']}
            rows={[
              [
                'Customer support',
                'Claude Sonnet',
                'GPT-4o-mini',
                'Small open models',
              ],
              [
                'Code generation',
                'GPT-4o, DeepSeek',
                'Claude Sonnet',
                'Generic small models',
              ],
              [
                'Document analysis',
                'Claude Sonnet',
                'Gemini 1.5 Pro',
                'Short-context models',
              ],
              [
                'Data extraction',
                'GPT-4o',
                'Mistral Large',
                'Instruction-tuned only',
              ],
              ['Creative writing', 'Claude Opus', 'GPT-4o', 'Small models'],
              [
                'High-volume simple',
                'GPT-3.5, Haiku',
                'Mistral 7B',
                'Large expensive models',
              ],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Model Serving Architecture">
        <p>
          Understanding how models are served helps you design efficient
          inference infrastructure. Different serving patterns suit different
          use cases.
        </p>

        <NetworkTopology
          title="Model Serving Infrastructure"
          description="Typical architecture for serving LLMs in production. Hover over components to learn more."
          nodes={[
            {
              id: 'client',
              label: 'Clients',
              description:
                'Web apps, mobile apps, and API consumers sending inference requests.',
              icon: 'users',
              x: 20,
              y: 140,
              color: 'blue',
            },
            {
              id: 'lb',
              label: 'Load Balancer',
              description:
                'Distributes requests across model servers based on queue depth and latency.',
              icon: 'globe',
              x: 150,
              y: 140,
              color: 'indigo',
            },
            {
              id: 'gateway',
              label: 'API Gateway',
              description:
                'Handles authentication, rate limiting, and request validation.',
              icon: 'security',
              x: 280,
              y: 80,
              color: 'violet',
            },
            {
              id: 'cache',
              label: 'Cache',
              description:
                'Semantic cache for common queries to reduce inference load.',
              icon: 'database',
              x: 280,
              y: 200,
              color: 'cyan',
            },
            {
              id: 'server1',
              label: 'GPU Server 1',
              description:
                'Model inference server running vLLM or TGI with continuous batching.',
              icon: 'cpu',
              x: 420,
              y: 60,
              color: 'emerald',
            },
            {
              id: 'server2',
              label: 'GPU Server 2',
              description:
                'Replica for high availability and load distribution.',
              icon: 'cpu',
              x: 420,
              y: 140,
              color: 'emerald',
            },
            {
              id: 'server3',
              label: 'GPU Server 3',
              description: 'Additional capacity for handling traffic spikes.',
              icon: 'cpu',
              x: 420,
              y: 220,
              color: 'emerald',
            },
          ]}
          connections={[
            { from: 'client', to: 'lb', animated: true },
            { from: 'lb', to: 'gateway' },
            { from: 'lb', to: 'cache' },
            { from: 'gateway', to: 'server1', animated: true },
            { from: 'gateway', to: 'server2' },
            { from: 'gateway', to: 'server3' },
            { from: 'cache', to: 'gateway', label: 'Cache Hit' },
          ]}
          height={320}
        />
      </ContentSection>

      <ContentSection title="Local Inference vs Hosted APIs">
        <SubSection title="When to Self-Host">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Data sovereignty:</strong>{' '}
              Regulated industries (healthcare, finance, government)
            </li>
            <li>
              <strong className="text-slate-200">High volume:</strong> &gt;1M
              tokens/day makes self-hosting cost-effective
            </li>
            <li>
              <strong className="text-slate-200">Customization:</strong> Need
              fine-tuned models for specific domains
            </li>
            <li>
              <strong className="text-slate-200">Latency control:</strong> Need
              guaranteed low-latency in specific regions
            </li>
            <li>
              <strong className="text-slate-200">Offline operation:</strong>{' '}
              Air-gapped or edge deployments
            </li>
          </ul>
        </SubSection>

        <SubSection title="When to Use APIs">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Early stage:</strong>{' '}
              Validating product-market fit
            </li>
            <li>
              <strong className="text-slate-200">Variable load:</strong>{' '}
              Unpredictable or spiky traffic
            </li>
            <li>
              <strong className="text-slate-200">Quality critical:</strong> Need
              frontier model capabilities
            </li>
            <li>
              <strong className="text-slate-200">Small team:</strong> No ML
              infrastructure expertise
            </li>
            <li>
              <strong className="text-slate-200">Rapid iteration:</strong>{' '}
              Testing multiple models quickly
            </li>
          </ul>
        </SubSection>

        <SubSection title="Cost Crossover Analysis">
          <ComparisonDiagram
            title="API vs Self-Hosted Cost Comparison"
            description="At what volume does self-hosting become cheaper? Compare costs across different scales."
            options={[
              {
                id: 'api',
                label: 'API (OpenAI)',
                description: 'Pay-per-token pricing',
                color: 'blue',
              },
              {
                id: 'selfhost',
                label: 'Self-Hosted',
                description: 'Fixed infrastructure cost',
                color: 'emerald',
              },
            ]}
            items={[
              {
                feature: '100K tokens/month',
                values: { api: '$0.50', selfhost: '$500+' },
              },
              {
                feature: '1M tokens/month',
                values: { api: '$5', selfhost: '$500+' },
              },
              {
                feature: '10M tokens/month',
                values: { api: '$50', selfhost: '$500+' },
              },
              {
                feature: '100M tokens/month',
                values: { api: '$500', selfhost: '$500-800' },
              },
              {
                feature: '500M tokens/month',
                values: { api: '$2,500', selfhost: '$800-1,200' },
              },
              {
                feature: '1B+ tokens/month',
                values: { api: '$5,000+', selfhost: '$1,000-2,000' },
              },
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Inference Optimization Pipeline">
        <p>
          Optimizing inference involves multiple stages, from model preparation
          to runtime optimization. Each stage offers opportunities for
          improvement.
        </p>

        <PipelineDiagram
          title="Model Optimization Pipeline"
          description="Steps to optimize a model for production inference. Watch the pipeline progress."
          stages={[
            {
              id: 'baseline',
              label: 'Baseline',
              description:
                'Start with the original model weights in FP32 or FP16 format.',
              duration: 'Reference',
              substeps: ['Load weights', 'Measure baseline'],
            },
            {
              id: 'quantize',
              label: 'Quantize',
              description:
                'Reduce precision to INT8 or INT4 to decrease memory and increase speed.',
              duration: '2-4x speedup',
              substeps: ['GPTQ/AWQ', 'Calibration'],
            },
            {
              id: 'compile',
              label: 'Compile',
              description:
                'Use torch.compile or TensorRT to optimize computation graphs.',
              duration: '1.2-2x speedup',
              substeps: ['Graph optimization', 'Kernel fusion'],
            },
            {
              id: 'batch',
              label: 'Batch',
              description:
                'Enable continuous batching to maximize GPU utilization.',
              duration: '2-4x throughput',
              substeps: ['vLLM/TGI', 'Dynamic batching'],
            },
            {
              id: 'cache',
              label: 'Cache',
              description:
                'Implement KV cache and semantic caching for repeated queries.',
              duration: '30-50% savings',
              substeps: ['KV cache', 'Semantic cache'],
            },
            {
              id: 'deploy',
              label: 'Deploy',
              description:
                'Deploy optimized model with monitoring and auto-scaling.',
              duration: 'Production ready',
              substeps: ['Health checks', 'Metrics'],
            },
          ]}
          autoPlay={true}
          loop={true}
        />
      </ContentSection>

      <ContentSection title="Fine-Tuning vs Prompt Engineering">
        <p>
          Before investing in fine-tuning, exhaust prompt engineering options.
          Fine-tuning is expensive and creates maintenance burden.
        </p>

        <FlowDiagram
          title="Optimization Strategy Decision Flow"
          description="Start with the simplest approach and escalate only when needed."
          steps={[
            {
              id: 'prompt',
              label: 'Prompt Engineering',
              description:
                'Start here: system prompts, few-shot examples, chain-of-thought. Zero cost, immediate results.',
              icon: 'chat',
              color: 'blue',
            },
            {
              id: 'rag',
              label: 'RAG',
              description:
                'Add retrieval if the model needs domain knowledge. Medium cost, days to implement.',
              icon: 'search',
              color: 'indigo',
            },
            {
              id: 'finetune',
              label: 'Fine-Tuning',
              description:
                'Only if prompt+RAG insufficient. High cost, weeks to implement, ongoing maintenance.',
              icon: 'ai',
              color: 'violet',
            },
            {
              id: 'custom',
              label: 'Custom Training',
              description:
                'Last resort: train from scratch. Very high cost, months of work, specialized team needed.',
              icon: 'cpu',
              color: 'rose',
            },
          ]}
          direction="horizontal"
          animated={true}
        />

        <SubSection title="Prompt Engineering First">
          <p>
            Most use cases can be solved with good prompts + RAG. Try these
            before fine-tuning:
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">System prompts:</strong> Define
              persona, constraints, output format
            </li>
            <li>
              <strong className="text-slate-200">Few-shot examples:</strong>{' '}
              Include 3-5 examples in the prompt
            </li>
            <li>
              <strong className="text-slate-200">Chain-of-thought:</strong> Ask
              model to reason step-by-step
            </li>
            <li>
              <strong className="text-slate-200">RAG:</strong> Inject relevant
              context dynamically
            </li>
            <li>
              <strong className="text-slate-200">Output parsing:</strong>{' '}
              Structured output (JSON mode)
            </li>
          </ul>
        </SubSection>

        <SubSection title="When Fine-Tuning Makes Sense">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Consistent style:</strong>{' '}
              Brand voice, specific formatting
            </li>
            <li>
              <strong className="text-slate-200">Domain knowledge:</strong>{' '}
              Specialized terminology, rare topics
            </li>
            <li>
              <strong className="text-slate-200">Cost reduction:</strong>{' '}
              Replace expensive model with fine-tuned smaller model
            </li>
            <li>
              <strong className="text-slate-200">Latency:</strong> Smaller
              fine-tuned model faster than large general model
            </li>
            <li>
              <strong className="text-slate-200">Behavior modification:</strong>{' '}
              Specific response patterns
            </li>
          </ul>

          <InfoBox type="warning" title="Fine-Tuning Requirements">
            You need: 1,000+ high-quality examples, clear evaluation metrics,
            infrastructure for training, and a plan for model versioning. Budget
            $1K-$50K+ depending on model size and data volume.
          </InfoBox>
        </SubSection>

        <ComparisonTable
          headers={['Approach', 'Cost', 'Time to Deploy', 'Maintenance']}
          rows={[
            ['Prompt engineering', 'Low ($0)', 'Hours', 'Low'],
            ['RAG', 'Medium ($100-1K)', 'Days', 'Medium'],
            ['Fine-tuning (API)', 'Medium ($100-10K)', 'Days', 'Medium'],
            ['Fine-tuning (self-host)', 'High ($1K-50K+)', 'Weeks', 'High'],
          ]}
        />
      </ContentSection>

      <ContentSection title="Quantization">
        <p>
          Quantization reduces model precision to decrease memory usage and
          increase inference speed, with minimal quality loss. Essential for
          self-hosting large models.
        </p>

        <SubSection title="Quantization Levels">
          <ComparisonTable
            headers={[
              'Format',
              'Bits',
              'Memory Reduction',
              'Quality Impact',
              'Use Case',
            ]}
            rows={[
              ['FP32', '32', 'Baseline', 'None', 'Training only'],
              ['FP16', '16', '2x', 'Negligible', 'Default inference'],
              ['BF16', '16', '2x', 'Negligible', 'Training + inference'],
              ['INT8', '8', '4x', 'Minimal (<1%)', 'Production inference'],
              ['INT4', '4', '8x', 'Noticeable (2-5%)', 'Resource-constrained'],
              ['GPTQ/AWQ', '4', '8x', 'Minimal', 'Optimized 4-bit'],
            ]}
          />
        </SubSection>

        <SubSection title="VRAM Requirements by Quantization">
          <DiagramBlock
            title="LLaMA 3.1 70B VRAM Requirements"
            description="Memory needed for different quantization levels."
          >
            <pre className="text-xs">
              {`Quantization    VRAM Required    GPU Options
────────────────────────────────────────────────
FP16            140 GB           2x A100 80GB
INT8            70 GB            1x A100 80GB
INT4 (GPTQ)     35 GB            1x A100 40GB
INT4 (AWQ)      35 GB            1x A100 40GB

For LLaMA 3.1 8B:
FP16            16 GB            RTX 4090, A10
INT8            8 GB             RTX 4080, L4
INT4            4 GB             RTX 3080, T4`}
            </pre>
          </DiagramBlock>
        </SubSection>

        <InfoBox type="tip" title="Recommended Approach">
          Start with INT8 quantization (via bitsandbytes or GPTQ). It offers the
          best quality-to-efficiency ratio. Only use INT4 if you're severely
          memory-constrained. Always benchmark quality on your specific use
          case.
        </InfoBox>
      </ContentSection>

      <ContentSection title="Enterprise Considerations">
        <SubSection title="Compliance & Data Handling">
          <ComparisonTable
            headers={[
              'Provider',
              'SOC2',
              'HIPAA BAA',
              'GDPR',
              'Data Retention',
            ]}
            rows={[
              ['OpenAI', '✓', '✓ (Enterprise)', '✓', 'Configurable'],
              ['Anthropic', '✓', '✓', '✓', '30 days default'],
              ['Google (Vertex)', '✓', '✓', '✓', 'Configurable'],
              ['Azure OpenAI', '✓', '✓', '✓', 'No retention option'],
              ['AWS Bedrock', '✓', '✓', '✓', 'No retention'],
            ]}
          />
        </SubSection>

        <SubSection title="Enterprise Features Checklist">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">SSO/SAML:</strong> Enterprise
              identity integration
            </li>
            <li>
              <strong className="text-slate-200">Audit logs:</strong> Track all
              API calls and users
            </li>
            <li>
              <strong className="text-slate-200">Rate limits:</strong>{' '}
              Guaranteed capacity
            </li>
            <li>
              <strong className="text-slate-200">SLAs:</strong> Uptime
              guarantees (99.9%+)
            </li>
            <li>
              <strong className="text-slate-200">Support:</strong> Dedicated
              account management
            </li>
            <li>
              <strong className="text-slate-200">Private endpoints:</strong> VPC
              connectivity
            </li>
            <li>
              <strong className="text-slate-200">Custom models:</strong>{' '}
              Fine-tuning support
            </li>
          </ul>
        </SubSection>

        <InfoBox type="critical" title="Data Processing Agreements">
          For regulated industries, ensure you have a signed DPA (Data
          Processing Agreement) before sending any data to third-party APIs.
          Azure OpenAI and AWS Bedrock often have simpler compliance paths for
          enterprises already on those clouds.
        </InfoBox>
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: RAG Systems →
        </h3>
        <p className="text-slate-400 mb-4">
          Learn how to augment LLMs with your own data using retrieval-augmented
          generation. Covers chunking, embeddings, vector databases, and
          evaluation.
        </p>
        <a
          href="/kb/rag"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to RAG Systems →
        </a>
      </div>
    </Layout>
  )
}
