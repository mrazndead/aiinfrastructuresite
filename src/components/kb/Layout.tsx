import { Link, useLocation } from '@tanstack/react-router'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { cn } from '@/lib/utils'
import { type FAQItem } from './SEO'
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
  ChevronRight,
  Home,
  Sparkles,
  Youtube,
} from 'lucide-react'

const sidebarSections = [
  { title: 'Overview', href: '/kb', icon: Home },
  { title: 'Foundations', href: '/kb/foundations', icon: BookOpen },
  { title: 'LLMs', href: '/kb/llms', icon: Brain },
  { title: 'RAG Systems', href: '/kb/rag', icon: Search },
  { title: 'Memory Systems', href: '/kb/memory', icon: Database },
  { title: 'Compute', href: '/kb/compute', icon: Cpu },
  { title: 'Storage', href: '/kb/storage', icon: HardDrive },
  { title: 'Networking', href: '/kb/networking', icon: Network },
  { title: 'Orchestration', href: '/kb/orchestration', icon: Container },
  {
    title: 'NVIDIA AI Enterprise',
    href: '/kb/nvidia-enterprise',
    icon: Sparkles,
  },
  { title: 'Security', href: '/kb/security', icon: Shield },
  { title: 'Observability', href: '/kb/observability', icon: BarChart3 },
  { title: 'Deployment Patterns', href: '/kb/patterns', icon: Layers },
  { title: 'Use Cases', href: '/kb/use-cases', icon: Briefcase },
  { title: 'Decision Guides', href: '/kb/decisions', icon: GitBranch },
  { title: 'Videos', href: '/kb/videos', icon: Youtube },
]

interface LayoutProps {
  children: React.ReactNode
  title: string
  description?: string
  breadcrumb?: string
  keywords?: string[]
  faqs?: FAQItem[]
  datePublished?: string
  dateModified?: string
}

export function Layout({
  children,
  title,
  description,
  breadcrumb,
}: LayoutProps) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-slate-950">
      <Nav />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <aside
            className="hidden lg:block w-64 flex-shrink-0"
            aria-label="Documentation navigation"
          >
            <nav className="sticky top-24" aria-label="Sections">
              <ul className="space-y-1" role="list">
                {sidebarSections.map((section) => {
                  const isActive = location.pathname === section.href
                  return (
                    <li key={section.href}>
                      <Link
                        to={section.href}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors',
                          isActive
                            ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50',
                        )}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <section.icon className="w-4 h-4" aria-hidden="true" />
                        {section.title}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0" role="main">
            {/* Breadcrumb Navigation */}
            <nav
              className="flex items-center gap-2 text-sm text-slate-500 mb-6"
              aria-label="Breadcrumb"
            >
              <ol
                className="flex items-center gap-2"
                itemScope
                itemType="https://schema.org/BreadcrumbList"
              >
                <li
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/ListItem"
                >
                  <Link
                    to="/kb"
                    className="hover:text-slate-300"
                    itemProp="item"
                  >
                    <span itemProp="name">Documentation</span>
                  </Link>
                  <meta itemProp="position" content="1" />
                </li>
                {breadcrumb && (
                  <>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    <li
                      itemProp="itemListElement"
                      itemScope
                      itemType="https://schema.org/ListItem"
                    >
                      <span className="text-slate-300" itemProp="name">
                        {breadcrumb}
                      </span>
                      <meta itemProp="position" content="2" />
                    </li>
                  </>
                )}
              </ol>
            </nav>

            {/* Page header */}
            <header className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                {title}
              </h1>
              {description && (
                <p className="text-lg text-slate-400 max-w-3xl">
                  {description}
                </p>
              )}
            </header>

            {/* Article Content */}
            <article className="prose prose-invert prose-slate max-w-none">
              {children}
            </article>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  )
}
