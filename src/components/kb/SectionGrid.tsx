import { SectionCard } from './SectionCard'
import {
  BookOpen,
  Brain,
  Search,
  Database,
  Cpu,
  HardDrive,
  Network,
  Container,
  Shield,
  BarChart3,
  Layers,
  Briefcase,
  GitBranch,
  Sparkles,
} from 'lucide-react'

const sections = [
  {
    title: 'Foundations',
    description:
      "Core concepts every AI engineer must understand. Start here if you're new to infrastructure.",
    href: '/kb/foundations',
    icon: BookOpen,
    color: 'blue' as const,
    topics: ['Inference vs Training', 'Latency & Throughput', 'Cost Tradeoffs'],
  },
  {
    title: 'LLMs',
    description:
      'Model selection, deployment options, and the real tradeoffs between open and closed models.',
    href: '/kb/llms',
    icon: Brain,
    color: 'indigo' as const,
    topics: ['OpenAI vs Open-Weight', 'Quantization', 'Fine-tuning'],
  },
  {
    title: 'RAG Systems',
    description:
      'Build retrieval-augmented generation from simple to enterprise-grade. Chunking, embeddings, and evaluation.',
    href: '/kb/rag',
    icon: Search,
    color: 'emerald' as const,
    topics: ['Vector Search', 'Hybrid Retrieval', 'Hallucination Control'],
  },
  {
    title: 'Memory Systems',
    description:
      'Beyond RAG: conversation memory, episodic recall, and user-specific context management.',
    href: '/kb/memory',
    icon: Database,
    color: 'violet' as const,
    topics: ['Short vs Long-term', 'Redis', 'Semantic Memory'],
  },
  {
    title: 'Compute',
    description:
      'GPU selection, VRAM planning, multi-GPU scaling, and cost optimization strategies.',
    href: '/kb/compute',
    icon: Cpu,
    color: 'amber' as const,
    topics: ['GPU vs TPU', 'VRAM Planning', 'Batching'],
  },
  {
    title: 'Storage',
    description:
      'Object storage, model artifacts, data versioning, and hot/cold storage strategies.',
    href: '/kb/storage',
    icon: HardDrive,
    color: 'cyan' as const,
    topics: ['S3/MinIO', 'Model Artifacts', 'Data Versioning'],
  },
  {
    title: 'Networking',
    description:
      'Latency optimization, load balancing, streaming responses, and edge inference.',
    href: '/kb/networking',
    icon: Network,
    color: 'rose' as const,
    topics: ['Latency', 'Load Balancing', 'Edge Inference'],
  },
  {
    title: 'Orchestration',
    description:
      'Docker, Kubernetes, Ray, and model serving frameworks for production deployment.',
    href: '/kb/orchestration',
    icon: Container,
    color: 'orange' as const,
    topics: ['Kubernetes', 'vLLM', 'CI/CD'],
  },
  {
    title: 'NVIDIA AI Enterprise',
    description:
      "Complete guide to NVIDIA's enterprise AI platform: NIM microservices, NeMo, and production deployment.",
    href: '/kb/nvidia-enterprise',
    icon: Sparkles,
    color: 'emerald' as const,
    topics: ['NIM Microservices', 'GPU Operators', 'DGX Systems'],
    featured: true,
  },
  {
    title: 'Security',
    description:
      'Data isolation, PII handling, access control, and compliance for enterprise AI.',
    href: '/kb/security',
    icon: Shield,
    color: 'rose' as const,
    topics: ['Data Isolation', 'SOC2/HIPAA', 'Audit Logs'],
  },
  {
    title: 'Observability',
    description:
      'Token tracking, latency monitoring, cost dashboards, and debugging hallucinations.',
    href: '/kb/observability',
    icon: BarChart3,
    color: 'emerald' as const,
    topics: ['Token Usage', 'Cost Tracking', 'Eval Pipelines'],
  },
  {
    title: 'Deployment Patterns',
    description:
      'Real-world architectures from laptop to enterprise. Stack choices and tradeoffs explained.',
    href: '/kb/patterns',
    icon: Layers,
    color: 'blue' as const,
    topics: ['Local AI', 'Hybrid Cloud', 'Enterprise'],
  },
  {
    title: 'Use Cases',
    description:
      'Complete infrastructure blueprints for common AI applications with cost estimates.',
    href: '/kb/use-cases',
    icon: Briefcase,
    color: 'indigo' as const,
    topics: ['Support Bots', 'Copilots', 'Document AI'],
  },
  {
    title: 'Decision Guides',
    description:
      'Flowcharts and decision trees for build vs buy, local vs cloud, and model selection.',
    href: '/kb/decisions',
    icon: GitBranch,
    color: 'violet' as const,
    topics: ['Build vs Buy', 'Model Selection', 'Vendor Choice'],
  },
]

export function SectionGrid() {
  return (
    <section className="bg-slate-950 py-20" aria-labelledby="sections-heading">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <header className="max-w-2xl mb-12">
          <h2
            id="sections-heading"
            className="text-3xl font-bold text-white mb-4"
          >
            Everything You Need to Build AI Infrastructure
          </h2>
          <p className="text-slate-400 text-lg">
            14 comprehensive sections covering the full stack. Each section
            includes architecture diagrams, code examples, and real-world
            tradeoffs.
          </p>
        </header>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {sections.map((section) => (
            <SectionCard key={section.title} {...section} />
          ))}
        </div>
      </div>
    </section>
  )
}
