import { createFileRoute, Link } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import { generateCanonicalUrl } from '@/components/kb/SEO'
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Tag,
  TrendingUp,
  Cpu,
  Network,
  Shield,
  Database,
  Server,
  Brain,
  Zap,
  Building2,
  Cloud,
  Layers,
} from 'lucide-react'

export const Route = createFileRoute('/_public/blog/')({
  component: BlogIndex,
  head: () => ({
    meta: [
      {
        title: 'AI Infrastructure Blog - Expert Insights & Best Practices',
      },
      {
        name: 'description',
        content:
          'Expert insights on AI infrastructure, GPU computing, networking for AI, enterprise deployment patterns, and best practices for building production AI systems.',
      },
      {
        name: 'keywords',
        content:
          'AI infrastructure blog, GPU computing articles, AI networking, enterprise AI, MLOps best practices, AI deployment, machine learning infrastructure',
      },
      {
        property: 'og:title',
        content: 'AI Infrastructure Blog - Expert Insights',
      },
      {
        property: 'og:description',
        content:
          'Expert insights on AI infrastructure, GPU computing, and enterprise deployment patterns.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/blog'),
      },
    ],
  }),
})

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: string
  tags: string[]
  featured?: boolean
  icon: React.ComponentType<{ className?: string }>
}

const blogPosts: BlogPost[] = [
  {
    slug: 'definitive-guide-building-ai-infrastructure',
    title: 'The Definitive Guide to Building AI Infrastructure in 2025',
    excerpt:
      'A comprehensive guide covering everything from hardware selection to orchestration strategies for enterprise AI deployments.',
    author: 'AI Infrastructure Team',
    date: '2025-01-08',
    readTime: '25 min',
    category: 'Fundamentals',
    tags: ['AI Infrastructure', 'Enterprise', 'Best Practices'],
    featured: true,
    icon: Building2,
  },
  {
    slug: 'gpu-selection-guide-h100-vs-a100',
    title: 'GPU Selection Guide: H100 vs A100 vs L4 for AI Workloads',
    excerpt:
      'Deep dive into NVIDIA GPU architectures, performance benchmarks, and cost analysis for different AI workload types.',
    author: 'AI Infrastructure Team',
    date: '2025-01-07',
    readTime: '18 min',
    category: 'Compute',
    tags: ['GPU', 'NVIDIA', 'Hardware'],
    featured: true,
    icon: Cpu,
  },
  {
    slug: 'high-performance-networking-ai-clusters',
    title: 'High-Performance Networking for AI Infrastructure at Scale',
    excerpt:
      'How to design low-latency, high-bandwidth networks for GPU clusters using RDMA, RoCE, and modern interconnects.',
    author: 'AI Infrastructure Team',
    date: '2025-01-06',
    readTime: '15 min',
    category: 'Networking',
    tags: ['Networking', 'RDMA', 'Performance'],
    featured: true,
    icon: Network,
  },
  {
    slug: 'kubernetes-gpu-orchestration-best-practices',
    title: 'Kubernetes for AI: GPU Orchestration Best Practices',
    excerpt:
      'Master GPU scheduling, resource management, and auto-scaling for AI workloads on Kubernetes.',
    author: 'AI Infrastructure Team',
    date: '2025-01-05',
    readTime: '20 min',
    category: 'Orchestration',
    tags: ['Kubernetes', 'GPU', 'Orchestration'],
    icon: Layers,
  },
  {
    slug: 'securing-ai-infrastructure-enterprise',
    title: 'Securing AI Infrastructure: A Complete Enterprise Guide',
    excerpt:
      'Comprehensive security strategies for AI systems including data protection, model security, and compliance frameworks.',
    author: 'AI Infrastructure Team',
    date: '2025-01-04',
    readTime: '22 min',
    category: 'Security',
    tags: ['Security', 'Compliance', 'Enterprise'],
    icon: Shield,
  },
  {
    slug: 'vector-databases-production-rag',
    title: 'Vector Databases for Production RAG: A Comparison Guide',
    excerpt:
      'Compare Pinecone, Weaviate, Qdrant, Milvus, and pgvector for enterprise RAG deployments.',
    author: 'AI Infrastructure Team',
    date: '2025-01-03',
    readTime: '16 min',
    category: 'Storage',
    tags: ['Vector DB', 'RAG', 'Storage'],
    icon: Database,
  },
  {
    slug: 'inference-optimization-techniques',
    title: '10 Inference Optimization Techniques for Production LLMs',
    excerpt:
      'From quantization to continuous batching: practical techniques to reduce latency and cost.',
    author: 'AI Infrastructure Team',
    date: '2025-01-02',
    readTime: '14 min',
    category: 'Performance',
    tags: ['Inference', 'Optimization', 'LLM'],
    icon: Zap,
  },
  {
    slug: 'ai-factory-architecture-patterns',
    title: 'AI Factory Architecture: From Data to Intelligence',
    excerpt:
      'Design patterns for building AI factories that transform raw data into actionable intelligence at scale.',
    author: 'AI Infrastructure Team',
    date: '2025-01-01',
    readTime: '19 min',
    category: 'Architecture',
    tags: ['AI Factory', 'Architecture', 'Scale'],
    icon: Building2,
  },
  {
    slug: 'rdma-networking-gpu-clusters',
    title: 'RDMA Networking: The Backbone of Modern GPU Clusters',
    excerpt:
      'Understanding RDMA, RoCE v2, and InfiniBand for ultra-low latency AI training and inference.',
    author: 'AI Infrastructure Team',
    date: '2024-12-30',
    readTime: '17 min',
    category: 'Networking',
    tags: ['RDMA', 'Networking', 'GPU'],
    icon: Network,
  },
  {
    slug: 'cost-optimization-ai-infrastructure',
    title: 'Cost Optimization Strategies for AI Infrastructure',
    excerpt:
      'Practical strategies to reduce AI infrastructure costs by 50-70% without sacrificing performance.',
    author: 'AI Infrastructure Team',
    date: '2024-12-28',
    readTime: '13 min',
    category: 'Operations',
    tags: ['Cost', 'Optimization', 'FinOps'],
    icon: TrendingUp,
  },
  {
    slug: 'multi-gpu-scaling-strategies',
    title: 'Multi-GPU Scaling: Tensor, Pipeline, and Data Parallelism',
    excerpt:
      'Deep dive into parallelism strategies for training and serving large models across multiple GPUs.',
    author: 'AI Infrastructure Team',
    date: '2024-12-26',
    readTime: '21 min',
    category: 'Compute',
    tags: ['Multi-GPU', 'Scaling', 'Training'],
    icon: Server,
  },
  {
    slug: 'llm-serving-vllm-tgi-comparison',
    title: 'LLM Serving Frameworks: vLLM vs TGI vs TensorRT-LLM',
    excerpt:
      'Comprehensive comparison of inference engines for production LLM deployment.',
    author: 'AI Infrastructure Team',
    date: '2024-12-24',
    readTime: '15 min',
    category: 'Inference',
    tags: ['vLLM', 'TGI', 'Inference'],
    icon: Brain,
  },
  {
    slug: 'building-rag-pipelines-scale',
    title: 'Building RAG Pipelines That Scale to Millions of Documents',
    excerpt:
      'Architecture patterns and best practices for enterprise-scale retrieval-augmented generation.',
    author: 'AI Infrastructure Team',
    date: '2024-12-22',
    readTime: '18 min',
    category: 'RAG',
    tags: ['RAG', 'Scale', 'Architecture'],
    icon: Database,
  },
  {
    slug: 'ai-infrastructure-cloud-vs-onprem',
    title: 'Cloud vs On-Premises AI Infrastructure: A Decision Framework',
    excerpt:
      'When to use cloud, on-prem, or hybrid approaches for AI workloads based on your requirements.',
    author: 'AI Infrastructure Team',
    date: '2024-12-20',
    readTime: '14 min',
    category: 'Strategy',
    tags: ['Cloud', 'On-Prem', 'Hybrid'],
    icon: Cloud,
  },
  {
    slug: 'monitoring-observability-ai-systems',
    title: 'Monitoring and Observability for AI Systems',
    excerpt:
      'Essential metrics, tools, and practices for maintaining healthy AI infrastructure.',
    author: 'AI Infrastructure Team',
    date: '2024-12-18',
    readTime: '16 min',
    category: 'Operations',
    tags: ['Monitoring', 'Observability', 'MLOps'],
    icon: TrendingUp,
  },
  {
    slug: 'data-pipelines-ai-training',
    title: 'Designing Data Pipelines for AI Training at Scale',
    excerpt:
      'From data ingestion to feature engineering: building efficient pipelines for ML workloads.',
    author: 'AI Infrastructure Team',
    date: '2024-12-16',
    readTime: '17 min',
    category: 'Data',
    tags: ['Data Pipeline', 'Training', 'ETL'],
    icon: Database,
  },
  {
    slug: 'edge-ai-deployment-strategies',
    title: 'Edge AI Deployment: Strategies for Low-Latency Inference',
    excerpt:
      'Deploying AI models at the edge for real-time applications with minimal latency.',
    author: 'AI Infrastructure Team',
    date: '2024-12-14',
    readTime: '13 min',
    category: 'Edge',
    tags: ['Edge AI', 'Latency', 'Deployment'],
    icon: Zap,
  },
  {
    slug: 'ai-infrastructure-team-structure',
    title: 'Building an AI Infrastructure Team: Roles and Responsibilities',
    excerpt:
      'How to structure your team for successful AI infrastructure development and operations.',
    author: 'AI Infrastructure Team',
    date: '2024-12-12',
    readTime: '11 min',
    category: 'Organization',
    tags: ['Team', 'Organization', 'Hiring'],
    icon: Building2,
  },
  {
    slug: 'storage-architecture-ai-workloads',
    title:
      'Storage Architecture for AI Workloads: NVMe, Object, and File Systems',
    excerpt:
      'Choosing the right storage tiers and architectures for training data, models, and artifacts.',
    author: 'AI Infrastructure Team',
    date: '2024-12-10',
    readTime: '15 min',
    category: 'Storage',
    tags: ['Storage', 'NVMe', 'Architecture'],
    icon: Database,
  },
  {
    slug: 'future-ai-infrastructure-trends',
    title: 'The Future of AI Infrastructure: Trends for 2025 and Beyond',
    excerpt:
      'Emerging technologies and trends shaping the next generation of AI infrastructure.',
    author: 'AI Infrastructure Team',
    date: '2024-12-08',
    readTime: '12 min',
    category: 'Trends',
    tags: ['Future', 'Trends', 'Innovation'],
    icon: TrendingUp,
  },
]

const categories = [
  { name: 'All', count: blogPosts.length },
  {
    name: 'Fundamentals',
    count: blogPosts.filter((p) => p.category === 'Fundamentals').length,
  },
  {
    name: 'Compute',
    count: blogPosts.filter((p) => p.category === 'Compute').length,
  },
  {
    name: 'Networking',
    count: blogPosts.filter((p) => p.category === 'Networking').length,
  },
  {
    name: 'Storage',
    count: blogPosts.filter((p) => p.category === 'Storage').length,
  },
  {
    name: 'Security',
    count: blogPosts.filter((p) => p.category === 'Security').length,
  },
  {
    name: 'Operations',
    count: blogPosts.filter((p) => p.category === 'Operations').length,
  },
  {
    name: 'Orchestration',
    count: blogPosts.filter((p) => p.category === 'Orchestration').length,
  },
  {
    name: 'RAG',
    count: blogPosts.filter((p) => p.category === 'RAG').length,
  },
]

function BlogIndex() {
  const featuredPosts = blogPosts.filter((p) => p.featured)
  const recentPosts = blogPosts.filter((p) => !p.featured)

  return (
    <Layout
      title="AI Infrastructure Blog"
      description="Expert insights, tutorials, and best practices for building production AI systems. From GPU selection to enterprise deployment patterns."
      breadcrumb="Blog"
      keywords={[
        'AI infrastructure blog',
        'GPU computing articles',
        'AI networking tutorials',
        'enterprise AI guides',
        'MLOps best practices',
      ]}
    >
      {/* Featured Posts */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6">
          Featured Articles
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block"
            >
              <article className="h-full p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20 hover:border-blue-500/40 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <post.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mb-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 hover:text-white transition-colors"
            >
              {cat.name} <span className="text-slate-500">({cat.count})</span>
            </button>
          ))}
        </div>
      </section>

      {/* All Posts */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">All Articles</h2>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group block"
            >
              <article className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 hover:bg-slate-900/70 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-slate-800/50 shrink-0">
                    <post.icon className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-400"
                        >
                          <Tag className="w-2.5 h-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="mt-16 p-8 rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 text-center">
        <h3 className="text-xl font-semibold text-white mb-2">Stay Updated</h3>
        <p className="text-slate-400 mb-4 max-w-lg mx-auto">
          Get the latest AI infrastructure insights, tutorials, and best
          practices delivered to your inbox.
        </p>
        <div className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <button className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-500 transition-colors">
            Subscribe
          </button>
        </div>
      </section>
    </Layout>
  )
}
