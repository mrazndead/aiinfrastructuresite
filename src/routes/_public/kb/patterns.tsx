import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  ContentSection,
  SubSection,
  ComparisonTable,
} from '@/components/kb/ContentSection'
import { NetworkTopology, ComparisonDiagram } from '@/components/kb'

export const Route = createFileRoute('/_public/kb/patterns')({
  component: PatternsPage,
})

function PatternsPage() {
  return (
    <Layout
      title="Deployment Patterns"
      description="Real-world architectures from laptop to enterprise. Stack choices and tradeoffs explained."
      breadcrumb="Deployment Patterns"
    >
      <ContentSection title="Pattern 1: Local AI Assistant">
        <p>
          Run AI completely on your laptop for development, privacy, or offline
          use. Best for individual developers and privacy-conscious users.
        </p>

        <NetworkTopology
          title="Local Architecture"
          description="Everything runs on a single machine. Hover over components to learn more."
          height={280}
          nodes={[
            {
              id: 'app',
              label: 'Application',
              description:
                'Python/Node.js CLI or local web UI. Your interface to the AI system.',
              icon: 'users',
              x: 200,
              y: 20,
              color: 'blue',
            },
            {
              id: 'ollama',
              label: 'Ollama',
              description:
                'Local LLM runtime running Mistral 7B or LLaMA 3 8B (quantized). Requires 8-16GB VRAM.',
              icon: 'cpu',
              x: 200,
              y: 100,
              color: 'violet',
            },
            {
              id: 'vectordb',
              label: 'Chroma DB',
              description:
                'Local vector database for RAG. Stores embeddings on local SSD.',
              icon: 'database',
              x: 80,
              y: 180,
              color: 'emerald',
            },
            {
              id: 'storage',
              label: 'Local SSD',
              description:
                'Fast local storage for models, vectors, and documents.',
              icon: 'storage',
              x: 320,
              y: 180,
              color: 'amber',
            },
          ]}
          connections={[
            { from: 'app', to: 'ollama', animated: true, label: 'Inference' },
            { from: 'ollama', to: 'vectordb', label: 'RAG' },
            { from: 'ollama', to: 'storage', label: 'Models' },
            { from: 'vectordb', to: 'storage' },
          ]}
        />

        <SubSection title="Stack Choices">
          <ComparisonTable
            headers={['Component', 'Recommended', 'Alternative']}
            rows={[
              ['LLM Runtime', 'Ollama', 'llama.cpp, LM Studio'],
              ['Model', 'Mistral 7B Q4', 'LLaMA 3 8B, Phi-3'],
              ['Vector DB', 'Chroma', 'LanceDB, sqlite-vss'],
              ['Embeddings', 'nomic-embed-text', 'all-MiniLM-L6-v2'],
              ['UI', 'Open WebUI', 'CLI, custom'],
            ]}
          />
        </SubSection>

        <SubSection title="Tradeoffs">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <h4 className="font-semibold text-emerald-400 mb-2">Pros</h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Complete privacy</li>
                <li>• No API costs</li>
                <li>• Works offline</li>
                <li>• Full control</li>
              </ul>
            </div>
            <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <h4 className="font-semibold text-rose-400 mb-2">Cons</h4>
              <ul className="text-sm text-slate-400 space-y-1">
                <li>• Limited model quality</li>
                <li>• Hardware investment</li>
                <li>• No scaling</li>
                <li>• Maintenance burden</li>
              </ul>
            </div>
          </div>
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern 2: Small Business RAG">
        <p>
          Cloud-based RAG system for a small team. Uses managed services to
          minimize operational overhead while keeping costs reasonable.
        </p>

        <NetworkTopology
          title="Small Business Architecture"
          description="Managed services with minimal infrastructure. Click components for details."
          height={320}
          nodes={[
            {
              id: 'users',
              label: 'Users',
              description:
                '5-50 employees accessing the AI system through a web interface.',
              icon: 'users',
              x: 200,
              y: 20,
              color: 'blue',
            },
            {
              id: 'vercel',
              label: 'Vercel',
              description:
                'Hosts the Next.js frontend and API routes. Handles auth via Clerk.',
              icon: 'cloud',
              x: 200,
              y: 100,
              color: 'indigo',
            },
            {
              id: 'openai',
              label: 'OpenAI API',
              description:
                'GPT-4o-mini for inference, text-embedding-3-small for embeddings. ~$0.15/1M tokens.',
              icon: 'cpu',
              x: 80,
              y: 200,
              color: 'emerald',
            },
            {
              id: 'pinecone',
              label: 'Pinecone',
              description:
                'Managed vector database. Free tier supports 100K vectors.',
              icon: 'database',
              x: 200,
              y: 200,
              color: 'violet',
            },
            {
              id: 'supabase',
              label: 'Supabase',
              description:
                'PostgreSQL for user data and documents. Free tier includes 500MB.',
              icon: 'database',
              x: 320,
              y: 200,
              color: 'amber',
            },
          ]}
          connections={[
            { from: 'users', to: 'vercel', animated: true },
            { from: 'vercel', to: 'openai', label: 'LLM' },
            { from: 'vercel', to: 'pinecone', label: 'Vectors' },
            { from: 'vercel', to: 'supabase', label: 'Data' },
          ]}
        />

        <SubSection title="Stack Choices">
          <ComparisonTable
            headers={['Component', 'Recommended', 'Cost']}
            rows={[
              ['LLM', 'OpenAI GPT-4o-mini', '$0.15/1M input'],
              ['Embeddings', 'OpenAI text-embedding-3-small', '$0.02/1M'],
              ['Vector DB', 'Pinecone Starter', 'Free (100K vectors)'],
              ['Database', 'Supabase Free', 'Free (500MB)'],
              ['Hosting', 'Vercel Pro', '$20/month'],
              ['Auth', 'Clerk', 'Free (10K MAU)'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern 3: Startup SaaS AI Product">
        <p>
          Production-ready architecture for an AI-powered SaaS product serving
          hundreds to thousands of users with high availability requirements.
        </p>

        <NetworkTopology
          title="SaaS Architecture"
          description="Scalable, multi-tenant AI product. Hover to explore each component."
          height={380}
          nodes={[
            {
              id: 'users',
              label: 'Users',
              description:
                '1K-100K users accessing the SaaS product through web and mobile.',
              icon: 'users',
              x: 200,
              y: 10,
              color: 'blue',
            },
            {
              id: 'cdn',
              label: 'Cloudflare',
              description:
                'CDN, WAF, and DDoS protection. Caches static assets globally.',
              icon: 'globe',
              x: 200,
              y: 70,
              color: 'cyan',
            },
            {
              id: 'lb',
              label: 'Load Balancer',
              description: 'AWS ALB distributing traffic across API pods.',
              icon: 'server',
              x: 200,
              y: 130,
              color: 'indigo',
            },
            {
              id: 'api',
              label: 'API Pods',
              description:
                'Kubernetes pods running the application. Auto-scales with HPA.',
              icon: 'server',
              x: 80,
              y: 200,
              color: 'violet',
            },
            {
              id: 'worker',
              label: 'Worker Pods',
              description:
                'Background workers for embedding, indexing, and async tasks.',
              icon: 'cpu',
              x: 200,
              y: 200,
              color: 'violet',
            },
            {
              id: 'rag',
              label: 'RAG Pipeline',
              description: 'Dedicated pods for retrieval and context assembly.',
              icon: 'search',
              x: 320,
              y: 200,
              color: 'violet',
            },
            {
              id: 'redis',
              label: 'Redis',
              description:
                'Caching layer and job queue. Semantic cache for common queries.',
              icon: 'database',
              x: 50,
              y: 290,
              color: 'rose',
            },
            {
              id: 'postgres',
              label: 'PostgreSQL',
              description:
                'RDS for user data, subscriptions, and application state.',
              icon: 'database',
              x: 170,
              y: 290,
              color: 'emerald',
            },
            {
              id: 'qdrant',
              label: 'Qdrant',
              description:
                'Managed vector database with namespace per tenant for isolation.',
              icon: 'database',
              x: 290,
              y: 290,
              color: 'amber',
            },
            {
              id: 'llm',
              label: 'OpenAI/Anthropic',
              description:
                'External LLM APIs for inference. Rate limited per tenant.',
              icon: 'cloud',
              x: 200,
              y: 350,
              color: 'blue',
            },
          ]}
          connections={[
            { from: 'users', to: 'cdn', animated: true },
            { from: 'cdn', to: 'lb' },
            { from: 'lb', to: 'api' },
            { from: 'lb', to: 'worker' },
            { from: 'lb', to: 'rag' },
            { from: 'api', to: 'redis' },
            { from: 'api', to: 'postgres' },
            { from: 'worker', to: 'qdrant' },
            { from: 'rag', to: 'qdrant' },
            { from: 'rag', to: 'llm', animated: true },
          ]}
        />

        <SubSection title="Key Design Decisions">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">
                Multi-tenant isolation:
              </strong>{' '}
              Namespace per tenant in Qdrant
            </li>
            <li>
              <strong className="text-slate-200">Async processing:</strong>{' '}
              Queue heavy operations (embedding, indexing)
            </li>
            <li>
              <strong className="text-slate-200">Caching:</strong> Redis for
              sessions, semantic cache for common queries
            </li>
            <li>
              <strong className="text-slate-200">Rate limiting:</strong>{' '}
              Per-tenant limits to prevent abuse
            </li>
            <li>
              <strong className="text-slate-200">Observability:</strong> Datadog
              or Grafana stack
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern 4: Enterprise On-Premises">
        <p>
          Fully self-hosted deployment for enterprises with strict data
          sovereignty requirements. All data stays within the corporate network.
        </p>

        <NetworkTopology
          title="On-Premises Architecture"
          description="Air-gapped or private network deployment. All components within corporate network."
          height={380}
          nodes={[
            {
              id: 'lb',
              label: 'F5/HAProxy',
              description:
                'Enterprise load balancer handling internal traffic distribution.',
              icon: 'server',
              x: 200,
              y: 20,
              color: 'cyan',
            },
            {
              id: 'api',
              label: 'API Gateway',
              description:
                'Handles authentication, rate limiting, and request routing.',
              icon: 'security',
              x: 80,
              y: 100,
              color: 'blue',
            },
            {
              id: 'vllm',
              label: 'vLLM Servers',
              description:
                'Self-hosted LLM inference running LLaMA 3.1 70B (INT8).',
              icon: 'cpu',
              x: 200,
              y: 100,
              color: 'violet',
            },
            {
              id: 'rag',
              label: 'RAG Pipeline',
              description:
                'On-prem RAG system with document processing and retrieval.',
              icon: 'search',
              x: 320,
              y: 100,
              color: 'indigo',
            },
            {
              id: 'postgres',
              label: 'PostgreSQL HA',
              description:
                'High-availability PostgreSQL cluster for application data.',
              icon: 'database',
              x: 50,
              y: 200,
              color: 'emerald',
            },
            {
              id: 'milvus',
              label: 'Milvus Cluster',
              description:
                'Self-hosted vector database cluster for enterprise scale.',
              icon: 'database',
              x: 200,
              y: 200,
              color: 'amber',
            },
            {
              id: 'minio',
              label: 'MinIO',
              description:
                'S3-compatible object storage for documents and model weights.',
              icon: 'storage',
              x: 350,
              y: 200,
              color: 'rose',
            },
            {
              id: 'gpu',
              label: 'GPU Cluster',
              description:
                '8x NVIDIA A100 80GB (or H100). Estimated hardware: $500K-2M.',
              icon: 'cpu',
              x: 200,
              y: 300,
              color: 'amber',
            },
          ]}
          connections={[
            { from: 'lb', to: 'api' },
            { from: 'lb', to: 'vllm', animated: true },
            { from: 'lb', to: 'rag' },
            { from: 'api', to: 'postgres' },
            { from: 'vllm', to: 'gpu', animated: true },
            { from: 'rag', to: 'milvus' },
            { from: 'rag', to: 'minio' },
            { from: 'milvus', to: 'gpu' },
          ]}
        />

        <SubSection title="Enterprise Requirements">
          <ComparisonTable
            headers={['Requirement', 'Solution']}
            rows={[
              ['Data sovereignty', 'All data on-prem, no external APIs'],
              ['High availability', 'Multi-node clusters, failover'],
              ['Security', 'Network isolation, encryption, audit logs'],
              ['Compliance', 'SOC2, HIPAA, FedRAMP controls'],
              ['Integration', 'LDAP/AD, existing data sources'],
              ['Support', 'Vendor support contracts, SLAs'],
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern 5: Hybrid Cloud">
        <p>
          Combines on-premises infrastructure for sensitive data with cloud
          services for scalability. Best of both worlds for many enterprises.
        </p>

        <NetworkTopology
          title="Hybrid Architecture"
          description="On-prem for sensitive data, cloud for scale. Data flows securely between environments."
          height={350}
          nodes={[
            {
              id: 'onprem-label',
              label: 'On-Premises',
              description:
                'Secure corporate network for sensitive data processing.',
              icon: 'security',
              x: 80,
              y: 20,
              color: 'rose',
            },
            {
              id: 'pii',
              label: 'PII Handler',
              description:
                'Processes and sanitizes sensitive data before sending to cloud.',
              icon: 'security',
              x: 50,
              y: 100,
              color: 'rose',
            },
            {
              id: 'embed',
              label: 'Embeddings',
              description:
                'Local embedding generation for sensitive documents.',
              icon: 'cpu',
              x: 50,
              y: 180,
              color: 'violet',
            },
            {
              id: 'local-vector',
              label: 'Secure Vectors',
              description:
                'On-prem vector storage for sensitive document embeddings.',
              icon: 'database',
              x: 50,
              y: 260,
              color: 'emerald',
            },
            {
              id: 'vpn',
              label: 'VPN/Private Link',
              description:
                'Secure encrypted connection between on-prem and cloud.',
              icon: 'security',
              x: 200,
              y: 140,
              color: 'cyan',
            },
            {
              id: 'cloud-label',
              label: 'Cloud',
              description:
                'Scalable cloud infrastructure for inference and public data.',
              icon: 'cloud',
              x: 320,
              y: 20,
              color: 'blue',
            },
            {
              id: 'api',
              label: 'API Gateway',
              description:
                'Cloud API handling user requests and orchestration.',
              icon: 'server',
              x: 350,
              y: 100,
              color: 'blue',
            },
            {
              id: 'llm',
              label: 'LLM Inference',
              description: 'Cloud-based LLM inference with sanitized queries.',
              icon: 'cpu',
              x: 350,
              y: 180,
              color: 'indigo',
            },
            {
              id: 'public-rag',
              label: 'Public RAG',
              description: 'RAG system for non-sensitive public knowledge.',
              icon: 'search',
              x: 350,
              y: 260,
              color: 'violet',
            },
          ]}
          connections={[
            { from: 'pii', to: 'embed' },
            { from: 'embed', to: 'local-vector' },
            { from: 'pii', to: 'vpn', animated: true, label: 'Sanitized' },
            { from: 'vpn', to: 'api', animated: true },
            { from: 'api', to: 'llm' },
            { from: 'llm', to: 'public-rag' },
            { from: 'local-vector', to: 'vpn', label: 'Context' },
          ]}
        />

        <SubSection title="Hybrid Considerations">
          <ul className="list-disc list-inside space-y-2 text-slate-400">
            <li>
              <strong className="text-slate-200">Network latency:</strong>{' '}
              On-prem calls add 50-200ms
            </li>
            <li>
              <strong className="text-slate-200">Data classification:</strong>{' '}
              Clear rules for what stays on-prem
            </li>
            <li>
              <strong className="text-slate-200">Failover:</strong> Cloud should
              work if on-prem unavailable
            </li>
            <li>
              <strong className="text-slate-200">Cost:</strong> Pay for both
              on-prem and cloud infrastructure
            </li>
          </ul>
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern 6: High-Traffic AI API">
        <p>
          Architecture for AI products serving millions of requests per day.
          Focus on throughput, cost efficiency, and reliability.
        </p>

        <NetworkTopology
          title="High-Traffic Architecture"
          description="Optimized for scale and cost. Multi-region deployment with intelligent routing."
          height={380}
          nodes={[
            {
              id: 'traffic',
              label: '10M+ req/day',
              description: 'High volume traffic from global users.',
              icon: 'users',
              x: 200,
              y: 10,
              color: 'blue',
            },
            {
              id: 'glb',
              label: 'Global LB',
              description:
                'Cloudflare or AWS Global Accelerator for geo-routing.',
              icon: 'globe',
              x: 200,
              y: 70,
              color: 'cyan',
            },
            {
              id: 'us',
              label: 'US-East',
              description: 'Primary region serving North American traffic.',
              icon: 'server',
              x: 80,
              y: 140,
              color: 'indigo',
            },
            {
              id: 'eu',
              label: 'EU-West',
              description:
                'European region for GDPR compliance and low latency.',
              icon: 'server',
              x: 200,
              y: 140,
              color: 'indigo',
            },
            {
              id: 'ap',
              label: 'AP-South',
              description: 'Asia-Pacific region for global coverage.',
              icon: 'server',
              x: 320,
              y: 140,
              color: 'indigo',
            },
            {
              id: 'cache',
              label: 'Semantic Cache',
              description:
                'Redis-based semantic cache. 30% hit rate = 30% cost savings.',
              icon: 'database',
              x: 50,
              y: 220,
              color: 'emerald',
            },
            {
              id: 'router',
              label: 'Model Router',
              description:
                'Routes simple queries to small models (70% of traffic).',
              icon: 'server',
              x: 170,
              y: 220,
              color: 'violet',
            },
            {
              id: 'limiter',
              label: 'Rate Limiter',
              description: 'Per-user and per-tenant rate limiting.',
              icon: 'security',
              x: 290,
              y: 220,
              color: 'rose',
            },
            {
              id: 'gpu',
              label: 'GPU Cluster',
              description:
                'vLLM with continuous batching. Mix of model sizes for cost optimization.',
              icon: 'cpu',
              x: 200,
              y: 300,
              color: 'amber',
            },
          ]}
          connections={[
            { from: 'traffic', to: 'glb', animated: true },
            { from: 'glb', to: 'us' },
            { from: 'glb', to: 'eu' },
            { from: 'glb', to: 'ap' },
            { from: 'us', to: 'cache' },
            { from: 'us', to: 'router' },
            { from: 'eu', to: 'router' },
            { from: 'ap', to: 'limiter' },
            { from: 'router', to: 'gpu', animated: true },
            { from: 'limiter', to: 'gpu' },
          ]}
        />

        <SubSection title="Scale Optimizations">
          <ComparisonDiagram
            title="Optimization Impact"
            description="Compare different optimization strategies and their impact on cost and complexity."
            options={[
              { id: 'impact', label: 'Cost Impact', color: 'emerald' },
              { id: 'complexity', label: 'Complexity', color: 'amber' },
            ]}
            items={[
              {
                feature: 'Semantic caching',
                description:
                  'Cache similar queries to avoid redundant inference',
                values: { impact: '20-40% reduction', complexity: 'Medium' },
              },
              {
                feature: 'Model routing',
                description: 'Route simple queries to smaller, cheaper models',
                values: { impact: '50-70% reduction', complexity: 'Medium' },
              },
              {
                feature: 'Continuous batching',
                description: 'Use vLLM for efficient GPU utilization',
                values: { impact: '2-4x throughput', complexity: 'Low' },
              },
              {
                feature: 'Quantization',
                description: 'Use INT8 models for inference',
                values: { impact: '2-4x memory', complexity: 'Low' },
              },
              {
                feature: 'Spot instances',
                description: 'Use spot/preemptible instances for batch jobs',
                values: { impact: '60-80% reduction', complexity: 'Medium' },
              },
              {
                feature: 'Edge inference',
                description: 'Deploy small models at edge locations',
                values: { impact: '50% latency', complexity: 'High' },
              },
            ]}
          />
        </SubSection>
      </ContentSection>

      <ContentSection title="Pattern Selection Guide">
        <ComparisonTable
          headers={[
            'Pattern',
            'Users',
            'Budget',
            'Complexity',
            'Data Sensitivity',
          ]}
          rows={[
            ['Local', '1', '$0-2K', 'Low', 'Maximum'],
            ['Small Business', '5-50', '$50-500/mo', 'Low', 'Low-Medium'],
            ['Startup SaaS', '1K-100K', '$2K-20K/mo', 'Medium', 'Medium'],
            ['Enterprise On-Prem', '1K-50K', '$500K-2M+', 'High', 'Maximum'],
            ['Hybrid', '1K-50K', '$100K-500K', 'High', 'High'],
            ['High-Traffic', '100K+', '$50K-500K/mo', 'Very High', 'Variable'],
          ]}
        />
      </ContentSection>

      {/* Next Steps */}
      <div className="mt-16 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
        <h3 className="text-xl font-semibold text-white mb-2">
          Next: Use Cases →
        </h3>
        <p className="text-slate-400 mb-4">
          Explore complete implementation guides for common AI applications with
          infrastructure requirements and cost estimates.
        </p>
        <a
          href="/kb/use-cases"
          className="text-blue-400 hover:text-blue-300 font-medium"
        >
          Continue to Use Cases →
        </a>
      </div>
    </Layout>
  )
}
