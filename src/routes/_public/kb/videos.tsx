import { createFileRoute } from '@tanstack/react-router'
import { Layout } from '@/components/kb/Layout'
import { generateCanonicalUrl } from '@/components/kb/SEO'
import { Play, ExternalLink, Clock, Youtube } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_public/kb/videos')({
  component: VideosPage,
  head: () => ({
    meta: [
      {
        title: 'AI Infrastructure Video Library - Tutorials & Deep Dives',
      },
      {
        name: 'description',
        content:
          'Watch curated video tutorials and deep dives on AI infrastructure, GPU computing, networking, and enterprise deployment patterns.',
      },
      {
        name: 'keywords',
        content:
          'AI infrastructure videos, GPU tutorials, AI networking videos, machine learning tutorials, AI deployment guides',
      },
      {
        property: 'og:title',
        content: 'AI Infrastructure Video Library',
      },
      {
        property: 'og:description',
        content:
          'Curated video tutorials and deep dives on AI infrastructure topics.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
    links: [
      {
        rel: 'canonical',
        href: generateCanonicalUrl('/kb/videos'),
      },
    ],
  }),
})

interface Video {
  id: string
  title: string
  description: string
  category: string
  duration?: string
}

const videos: Video[] = [
  {
    id: 'FD5cf7uZDhg',
    title: 'AI Infrastructure Overview',
    description:
      'A comprehensive overview of modern AI infrastructure components and architecture.',
    category: 'Fundamentals',
    duration: '12:45',
  },
  {
    id: '9cDnHMIWsMQ',
    title: 'Building Production AI Systems',
    description:
      'Best practices for deploying and scaling AI systems in production environments.',
    category: 'Deployment',
    duration: '18:30',
  },
  {
    id: 'Dlbsha8oSgg',
    title: 'AI Infrastructure Fundamentals',
    description:
      'Core concepts and architecture patterns for building scalable AI systems.',
    category: 'Fundamentals',
    duration: '15:30',
  },
  {
    id: 'RRKwmeyIc24',
    title: 'GPU Computing Deep Dive',
    description:
      'Understanding GPU architecture, CUDA cores, and memory optimization.',
    category: 'Compute',
    duration: '22:45',
  },
  {
    id: '5LEbBOC2T8Y',
    title: 'High-Performance Networking',
    description: 'InfiniBand, RoCE, and network topologies for AI clusters.',
    category: 'Networking',
    duration: '18:20',
  },
  {
    id: 'wymv9RPFh3o',
    title: 'RAG Systems Architecture',
    description: 'Building retrieval-augmented generation pipelines at scale.',
    category: 'RAG',
    duration: '25:10',
  },
  {
    id: 'aba1aLvr07o',
    title: 'Vector Database Selection',
    description:
      'Comparing Pinecone, Weaviate, Milvus, and other vector stores.',
    category: 'Storage',
    duration: '19:55',
  },
  {
    id: '-s_Ui5j0Guw',
    title: 'Kubernetes for AI Workloads',
    description: 'Orchestrating GPU workloads with Kubernetes and operators.',
    category: 'Orchestration',
    duration: '28:30',
  },
  {
    id: 'rAsQ9EgsxYE',
    title: 'LLM Deployment Strategies',
    description: 'Production deployment patterns for large language models.',
    category: 'Deployment',
    duration: '21:15',
  },
  {
    id: 'GhIJs4zbH0o',
    title: 'AI Security Best Practices',
    description:
      'Securing AI infrastructure, model protection, and compliance.',
    category: 'Security',
    duration: '17:40',
  },
  {
    id: 'lpGhXMIiGaw',
    title: 'Cost Optimization Techniques',
    description: 'Reducing cloud costs while maintaining AI performance.',
    category: 'Operations',
    duration: '16:25',
  },
  {
    id: 'Rk3nTUfRZmo',
    title: 'Enterprise AI Patterns',
    description: 'Real-world architectures from production AI deployments.',
    category: 'Patterns',
    duration: '24:50',
  },
]

const categories = [
  'All',
  ...Array.from(new Set(videos.map((v) => v.category))),
]

function VideoCard({ video }: { video: Video }) {
  const [isHovered, setIsHovered] = useState(false)
  const thumbnailUrl = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
  const videoUrl = `https://www.youtube.com/watch?v=${video.id}`

  return (
    <a
      href={videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article className="relative overflow-hidden rounded-xl bg-slate-900/50 border border-slate-800/50 transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1">
        {/* Thumbnail Container */}
        <div className="relative aspect-video overflow-hidden bg-slate-800">
          <img
            src={thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

          {/* Play Button Overlay */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/30 transform transition-transform duration-300 group-hover:scale-110">
              <Play className="w-7 h-7 text-white ml-1" fill="white" />
            </div>
          </div>

          {/* Duration Badge */}
          {video.duration && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/80 text-white text-xs font-medium">
              <Clock className="w-3 h-3" />
              {video.duration}
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-blue-500/90 text-white text-xs font-semibold uppercase tracking-wide">
            {video.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
            {video.title}
          </h3>
          <p className="text-sm text-slate-400 line-clamp-2 mb-3">
            {video.description}
          </p>

          {/* Watch Link */}
          <div className="flex items-center gap-2 text-sm text-slate-500 group-hover:text-blue-400 transition-colors">
            <Youtube className="w-4 h-4" />
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </article>
    </a>
  )
}

function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredVideos =
    selectedCategory === 'All'
      ? videos
      : videos.filter((v) => v.category === selectedCategory)

  return (
    <Layout
      title="Video Library"
      description="Curated video tutorials and deep dives covering AI infrastructure, from GPU fundamentals to enterprise deployment patterns."
      breadcrumb="Videos"
      keywords={[
        'AI infrastructure videos',
        'GPU tutorials',
        'machine learning videos',
        'AI deployment tutorials',
      ]}
    >
      {/* Hero Section */}
      <section className="mb-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/20 via-slate-900 to-blue-500/20 border border-slate-800 p-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-64 h-64 bg-red-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl" />
          </div>

          <div className="relative flex items-center gap-6">
            <div className="hidden sm:flex w-20 h-20 rounded-2xl bg-red-600 items-center justify-center shadow-lg shadow-red-600/30">
              <Youtube className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Learn by Watching
              </h2>
              <p className="text-slate-400 max-w-2xl">
                Explore our curated collection of {videos.length} video
                tutorials covering everything from AI fundamentals to advanced
                deployment patterns. Each video is hand-picked to help you build
                production-grade AI systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-700/50'
              }`}
            >
              {category}
              {category !== 'All' && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({videos.filter((v) => v.category === category).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Video Grid */}
      <section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500">No videos found in this category.</p>
          </div>
        )}
      </section>
    </Layout>
  )
}
