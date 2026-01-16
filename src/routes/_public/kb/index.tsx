import { createFileRoute, Link } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import {
  generateCourseSchema,
  defaultSEO,
  generateCanonicalUrl,
} from '@/components/kb/SEO'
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
  ArrowRight,
  Sparkles,
  Server,
  LucideIcon,
  CircuitBoard,
} from 'lucide-react'

export const Route = createFileRoute('/_public/kb/')({
  component: KBIndex,
  head: () => ({
    meta: [
      {
        title:
          'AI Infrastructure Knowledgebase - Complete Guide to Building AI Systems',
      },
      {
        name: 'description',
        content:
          'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, NVIDIA AI Enterprise, vector databases, and enterprise deployment patterns. Free, comprehensive knowledge for engineers.',
      },
      {
        name: 'keywords',
        content:
          'AI infrastructure 101, AI infrastructure basics, AI infrastructure guide, AI infrastructure tutorial, LLM deployment, RAG systems, vector databases, GPU computing, NVIDIA AI Enterprise, NIM microservices, machine learning infrastructure, AI engineering, MLOps, AI platform, enterprise AI',
      },
      {
        property: 'og:title',
        content: 'AI Infrastructure Knowledgebase - Complete Guide',
      },
      {
        property: 'og:description',
        content:
          'The definitive guide to AI infrastructure. Learn about LLMs, RAG systems, GPU computing, and enterprise deployment patterns.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/kb'),
      },
    ],
  }),
})

const learningPaths = [
  {
    title: 'New to AI Infrastructure',
    description: 'Start with the fundamentals and build up systematically.',
    steps: [
      { label: 'Foundations', href: '/kb/foundations' },
      { label: 'LLMs', href: '/kb/llms' },
      { label: 'RAG Systems', href: '/kb/rag' },
      { label: 'Compute', href: '/kb/compute' },
    ],
  },
  {
    title: 'Building a RAG System',
    description: 'Everything you need to build retrieval-augmented generation.',
    steps: [
      { label: 'RAG Systems', href: '/kb/rag' },
      { label: 'Memory', href: '/kb/memory' },
      { label: 'Storage', href: '/kb/storage' },
      { label: 'Observability', href: '/kb/observability' },
    ],
  },
  {
    title: 'Enterprise Deployment',
    description: 'Security, compliance, and production-grade patterns.',
    steps: [
      { label: 'NVIDIA Enterprise', href: '/kb/nvidia-enterprise' },
      { label: 'Broadcom Infrastructure', href: '/kb/broadcom-infrastructure' },
      { label: 'Security', href: '/kb/security' },
      { label: 'Patterns', href: '/kb/patterns' },
    ],
  },
]

interface SectionItem {
  title: string
  href: string
  icon: LucideIcon
  desc: string
  featured?: boolean
}

interface Section {
  category: string
  items: SectionItem[]
}

const sections: Section[] = [
  {
    category: 'Fundamentals',
    items: [
      {
        title: 'Foundations',
        href: '/kb/foundations',
        icon: BookOpen,
        desc: 'Core concepts and terminology',
      },
      {
        title: 'LLMs',
        href: '/kb/llms',
        icon: Brain,
        desc: 'Model types, selection, deployment',
      },
      {
        title: 'RAG Systems',
        href: '/kb/rag',
        icon: Search,
        desc: 'Retrieval-augmented generation',
      },
      {
        title: 'Memory Systems',
        href: '/kb/memory',
        icon: Database,
        desc: 'Context and state management',
      },
    ],
  },
  {
    category: 'Infrastructure',
    items: [
      {
        title: 'Compute',
        href: '/kb/compute',
        icon: Cpu,
        desc: 'GPUs, TPUs, scaling strategies',
      },
      {
        title: 'Storage',
        href: '/kb/storage',
        icon: HardDrive,
        desc: 'Data, models, artifacts',
      },
      {
        title: 'Networking',
        href: '/kb/networking',
        icon: Network,
        desc: 'Latency, load balancing, edge',
      },
      {
        title: 'Orchestration',
        href: '/kb/orchestration',
        icon: Container,
        desc: 'Kubernetes, serving, CI/CD',
      },
    ],
  },
  {
    category: 'Enterprise Platforms',
    items: [
      {
        title: 'NVIDIA AI Enterprise',
        href: '/kb/nvidia-enterprise',
        icon: Sparkles,
        desc: 'NIM, NeMo, enterprise deployment',
        featured: true,
      },
      {
        title: 'Broadcom AI Infrastructure',
        href: '/kb/broadcom-infrastructure',
        icon: CircuitBoard,
        desc: 'Tomahawk 6, ASICs, networking',
        featured: true,
      },
    ],
  },
  {
    category: 'Operations',
    items: [
      {
        title: 'Security',
        href: '/kb/security',
        icon: Shield,
        desc: 'Compliance, access control, PII',
      },
      {
        title: 'Observability',
        href: '/kb/observability',
        icon: BarChart3,
        desc: 'Monitoring, costs, debugging',
      },
    ],
  },
  {
    category: 'Reference',
    items: [
      {
        title: 'Deployment Patterns',
        href: '/kb/patterns',
        icon: Layers,
        desc: 'Real-world architectures',
      },
      {
        title: 'Use Cases',
        href: '/kb/use-cases',
        icon: Briefcase,
        desc: 'Complete implementation guides',
      },
      {
        title: 'Decision Guides',
        href: '/kb/decisions',
        icon: GitBranch,
        desc: 'Flowcharts and frameworks',
      },
    ],
  },
]

// Generate course schema for SEO
const courseSchema = generateCourseSchema(
  'AI Infrastructure 101 - Complete Guide',
  'Comprehensive course covering AI infrastructure from fundamentals to enterprise deployment. Learn about LLMs, RAG systems, GPU computing, and production patterns.',
  defaultSEO.siteName,
  `${defaultSEO.siteUrl}/kb`,
)

function KBIndex() {
  return (
    <Layout
      title="AI Infrastructure Knowledgebase"
      description="The definitive guide to building AI systems that actually work. From LLM foundations to enterprise deployment patterns."
      keywords={[
        'AI infrastructure 101',
        'AI infrastructure basics',
        'AI infrastructure guide',
        'AI infrastructure tutorial',
        'how to build AI systems',
        'AI engineering guide',
        'MLOps tutorial',
      ]}
    >
      {/* Structured Data for Course */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseSchema),
        }}
      />

      {/* Introduction Section for SEO */}
      <section className="mb-12">
        <div className="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20">
          <h2 className="text-xl font-semibold text-white mb-3">
            What You'll Learn
          </h2>
          <p className="text-slate-400 mb-4">
            This knowledgebase covers everything you need to build production AI
            systems: from understanding LLM fundamentals and RAG architectures
            to GPU selection, Kubernetes orchestration, and enterprise security
            patterns. Whether you're building your first chatbot or scaling to
            millions of users, you'll find practical, vendor-neutral guidance
            here.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2 text-slate-300">
              <Server className="w-4 h-4 text-blue-400" />
              <span>13 Core Sections</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Layers className="w-4 h-4 text-blue-400" />
              <span>50+ Architecture Patterns</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Briefcase className="w-4 h-4 text-blue-400" />
              <span>20+ Use Cases</span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="mb-16" aria-labelledby="learning-paths-heading">
        <h2
          id="learning-paths-heading"
          className="text-2xl font-bold text-white mb-6"
        >
          Learning Paths
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {learningPaths.map((path) => (
            <article
              key={path.title}
              className="p-6 rounded-xl bg-slate-900/50 border border-slate-800"
            >
              <h3 className="font-semibold text-white mb-2">{path.title}</h3>
              <p className="text-sm text-slate-400 mb-4">{path.description}</p>
              <ol className="space-y-2">
                {path.steps.map((step, i) => (
                  <li key={step.href}>
                    <Link
                      to={step.href}
                      className="flex items-center gap-2 text-sm text-slate-300 hover:text-blue-400 transition-colors"
                    >
                      <span className="w-5 h-5 rounded-full bg-slate-800 text-xs flex items-center justify-center text-slate-500">
                        {i + 1}
                      </span>
                      {step.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      {/* All Sections */}
      <section aria-labelledby="all-docs-heading">
        <h2
          id="all-docs-heading"
          className="text-2xl font-bold text-white mb-6"
        >
          All Documentation
        </h2>
        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.category}>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                {section.category}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`group flex items-start gap-4 p-4 rounded-lg border transition-all ${
                      item.featured
                        ? 'bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/30 hover:border-emerald-500/50'
                        : 'bg-slate-900/30 border-slate-800/50 hover:border-slate-700 hover:bg-slate-900/50'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg ${
                        item.featured ? 'bg-emerald-500/20' : 'bg-slate-800/50'
                      }`}
                    >
                      <item.icon
                        className={`w-5 h-5 transition-colors ${
                          item.featured
                            ? 'text-emerald-400 group-hover:text-emerald-300'
                            : 'text-slate-400 group-hover:text-blue-400'
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white flex items-center gap-2">
                        {item.title}
                        {item.featured && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                            New
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                      </div>
                      <div className="text-sm text-slate-500">{item.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="mt-16 prose prose-invert prose-slate max-w-none">
        <h2 className="text-2xl font-bold text-white mb-4">
          About This Knowledgebase
        </h2>
        <p className="text-slate-400">
          The AI Infrastructure Knowledgebase is a comprehensive, vendor-neutral
          resource for engineers building production AI systems. Whether you're
          deploying your first LLM, designing a RAG pipeline, or scaling to
          enterprise workloads with NVIDIA AI Enterprise, this guide provides
          practical, battle-tested knowledge.
        </p>
        <p className="text-slate-400">
          Topics covered include: GPU selection and VRAM planning, vector
          database comparison, Kubernetes orchestration for AI workloads,
          security and compliance patterns, cost optimization strategies, and
          real-world deployment architectures used by leading AI companies.
        </p>
      </section>
    </Layout>
  )
}
