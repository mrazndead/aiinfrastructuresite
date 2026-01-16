import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import {
  BookOpen,
  Cpu,
  Database,
  Network,
  Shield,
  Zap,
  Sparkles,
  CircuitBoard,
} from 'lucide-react'

export function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white"
      aria-labelledby="hero-heading"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
        aria-hidden="true"
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" aria-hidden="true" />
            <span>The Definitive AI Infrastructure Playbook</span>
          </div>

          {/* Headline - Primary H1 for SEO */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            Build AI Systems That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Actually Work
            </span>
          </h1>

          {/* Subheadline - Important for SEO */}
          <p className="text-lg sm:text-xl text-slate-400 mb-8 max-w-2xl leading-relaxed">
            The complete guide to AI infrastructure — from LLM foundations and
            RAG systems to GPU computing, NVIDIA AI Enterprise, Broadcom
            networking, and enterprise deployment patterns. Free, vendor-neutral
            knowledge for engineers who ship.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16">
            <Link to="/kb">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
              >
                <BookOpen className="w-5 h-5" aria-hidden="true" />
                Start Learning
              </Button>
            </Link>
            <Link to="/kb/nvidia-enterprise">
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10 gap-2"
              >
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                NVIDIA AI Enterprise
              </Button>
            </Link>
            <Link to="/kb/broadcom-infrastructure">
              <Button
                size="lg"
                variant="outline"
                className="border-rose-500/50 text-rose-400 hover:bg-rose-500/10 gap-2"
              >
                <CircuitBoard className="w-5 h-5" aria-hidden="true" />
                Broadcom AI Infra
              </Button>
            </Link>
            <Link to="/kb/patterns">
              <Button
                size="lg"
                variant="outline"
                className="border-slate-700 text-slate-300 hover:bg-slate-800 gap-2"
              >
                View Architectures
              </Button>
            </Link>
          </div>

          {/* Quick stats - Semantic list for SEO */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-800">
            <Stat number="14" label="Core Sections" />
            <Stat number="50+" label="Architecture Patterns" />
            <Stat number="20+" label="Use Cases" />
            <Stat number="100%" label="Vendor Neutral" />
          </dl>
        </div>
      </div>

      {/* Feature pills - Semantic navigation */}
      <nav
        className="relative max-w-7xl mx-auto px-6 pb-24"
        aria-label="Key topics"
      >
        <ul className="flex flex-wrap gap-3" role="list">
          <FeaturePill icon={Cpu} label="Compute & GPUs" href="/kb/compute" />
          <FeaturePill
            icon={Database}
            label="Vector Databases"
            href="/kb/storage"
          />
          <FeaturePill icon={Network} label="RAG Systems" href="/kb/rag" />
          <FeaturePill
            icon={Shield}
            label="Enterprise Security"
            href="/kb/security"
          />
          <FeaturePill
            icon={Sparkles}
            label="NVIDIA AI Enterprise"
            href="/kb/nvidia-enterprise"
            featured
            featuredColor="emerald"
          />
          <FeaturePill
            icon={CircuitBoard}
            label="Broadcom Tomahawk & ASICs"
            href="/kb/broadcom-infrastructure"
            featured
            featuredColor="rose"
          />
        </ul>
      </nav>
    </section>
  )
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-sm text-slate-500 order-2">{label}</dt>
      <dd className="text-2xl sm:text-3xl font-bold text-white order-1">
        {number}
      </dd>
    </div>
  )
}

function FeaturePill({
  icon: Icon,
  label,
  href,
  featured = false,
  featuredColor = 'emerald',
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
  featured?: boolean
  featuredColor?: 'emerald' | 'rose'
}) {
  const colorClasses = {
    emerald: {
      bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20',
      icon: 'text-emerald-400',
    },
    rose: {
      bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20',
      icon: 'text-rose-400',
    },
  }

  const className = `inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm transition-colors ${
    featured
      ? colorClasses[featuredColor].bg
      : 'bg-slate-800/50 border-slate-700/50 text-slate-300 hover:bg-slate-800'
  }`

  return (
    <li>
      <Link to={href} className={className}>
        <Icon
          className={`w-4 h-4 ${featured ? colorClasses[featuredColor].icon : 'text-blue-400'}`}
          aria-hidden="true"
        />
        {label}
      </Link>
    </li>
  )
}
