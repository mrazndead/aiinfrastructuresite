import { Link, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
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
  Menu,
  X,
  Zap,
  ChevronDown,
  FileText,
  Sparkles,
  CircuitBoard,
  Youtube,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navSections = [
  { title: 'Foundations', href: '/kb/foundations', icon: BookOpen },
  { title: 'LLMs', href: '/kb/llms', icon: Brain },
  { title: 'RAG Systems', href: '/kb/rag', icon: Search },
  { title: 'Memory', href: '/kb/memory', icon: Database },
  { title: 'Compute', href: '/kb/compute', icon: Cpu },
  { title: 'Storage', href: '/kb/storage', icon: HardDrive },
  { title: 'Networking', href: '/kb/networking', icon: Network },
  { title: 'Orchestration', href: '/kb/orchestration', icon: Container },
  { title: 'Security', href: '/kb/security', icon: Shield },
  { title: 'Observability', href: '/kb/observability', icon: BarChart3 },
  { title: 'Patterns', href: '/kb/patterns', icon: Layers },
  { title: 'Use Cases', href: '/kb/use-cases', icon: Briefcase },
  { title: 'Decisions', href: '/kb/decisions', icon: GitBranch },
]

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [docsDropdownOpen, setDocsDropdownOpen] = useState(false)
  const [platformsDropdownOpen, setPlatformsDropdownOpen] = useState(false)
  const location = useLocation()

  const isKbPage = location.pathname.startsWith('/kb')

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-600">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-white text-lg">AI Infra</span>
            <span className="text-slate-500 text-sm hidden sm:inline">
              Knowledgebase
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800',
                  location.pathname === '/' && 'text-white bg-slate-800',
                )}
              >
                Home
              </Button>
            </Link>

            {/* Docs Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800 gap-1',
                  isKbPage && 'text-white bg-slate-800',
                )}
                onClick={() => setDocsDropdownOpen(!docsDropdownOpen)}
              >
                Documentation
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform',
                    docsDropdownOpen && 'rotate-180',
                  )}
                />
              </Button>

              {docsDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDocsDropdownOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-lg shadow-xl z-20 py-2 max-h-96 overflow-y-auto">
                    <Link
                      to="/kb"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                      onClick={() => setDocsDropdownOpen(false)}
                    >
                      <BookOpen className="w-4 h-4 text-blue-400" />
                      Overview
                    </Link>
                    <div className="border-t border-slate-800 my-2" />
                    {navSections.map((section) => (
                      <Link
                        key={section.href}
                        to={section.href}
                        className={cn(
                          'flex items-center gap-3 px-4 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white',
                          location.pathname === section.href &&
                            'text-white bg-slate-800/50',
                        )}
                        onClick={() => setDocsDropdownOpen(false)}
                      >
                        <section.icon className="w-4 h-4 text-slate-500" />
                        {section.title}
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Enterprise Platforms Dropdown */}
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800 gap-1',
                  (location.pathname === '/kb/nvidia-enterprise' ||
                    location.pathname === '/kb/broadcom-infrastructure') &&
                    'text-white bg-slate-800',
                )}
                onClick={() => setPlatformsDropdownOpen(!platformsDropdownOpen)}
              >
                Platforms
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform',
                    platformsDropdownOpen && 'rotate-180',
                  )}
                />
              </Button>

              {platformsDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setPlatformsDropdownOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-lg shadow-xl z-20 py-2">
                    <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Enterprise Platforms
                    </div>
                    <Link
                      to="/kb/nvidia-enterprise"
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 text-sm hover:bg-slate-800 text-slate-300',
                        location.pathname === '/kb/nvidia-enterprise' &&
                          'text-white bg-slate-800/50',
                      )}
                      onClick={() => setPlatformsDropdownOpen(false)}
                    >
                      <div className="p-1.5 rounded-lg bg-emerald-500/20">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div>
                        <div className="font-medium">NVIDIA AI Enterprise</div>
                        <div className="text-xs text-slate-500">
                          NIM, NeMo, GPU software stack
                        </div>
                      </div>
                    </Link>
                    <Link
                      to="/kb/broadcom-infrastructure"
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 text-sm hover:bg-slate-800 text-slate-300',
                        location.pathname === '/kb/broadcom-infrastructure' &&
                          'text-white bg-slate-800/50',
                      )}
                      onClick={() => setPlatformsDropdownOpen(false)}
                    >
                      <div className="p-1.5 rounded-lg bg-rose-500/20">
                        <CircuitBoard className="w-4 h-4 text-rose-400" />
                      </div>
                      <div>
                        <div className="font-medium">
                          Broadcom AI Infrastructure
                        </div>
                        <div className="text-xs text-slate-500">
                          Tomahawk 6, ASICs, networking
                        </div>
                      </div>
                    </Link>
                  </div>
                </>
              )}
            </div>

            <Link to="/blog">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800',
                  location.pathname.startsWith('/blog') &&
                    'text-white bg-slate-800',
                )}
              >
                Blog
              </Button>
            </Link>

            <Link to="/kb/videos">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800',
                  location.pathname === '/kb/videos' &&
                    'text-white bg-slate-800',
                )}
              >
                Videos
              </Button>
            </Link>

            <Link to="/kb/patterns">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800',
                  location.pathname === '/kb/patterns' &&
                    'text-white bg-slate-800',
                )}
              >
                Architectures
              </Button>
            </Link>

            <Link to="/kb/decisions">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'text-slate-400 hover:text-white hover:bg-slate-800',
                  location.pathname === '/kb/decisions' &&
                    'text-white bg-slate-800',
                )}
              >
                Decision Guides
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-slate-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950">
          <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
            <Link
              to="/"
              className="block px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/kb"
              className="block px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              Documentation Overview
            </Link>
            <Link
              to="/blog"
              className={cn(
                'flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg',
                location.pathname.startsWith('/blog') &&
                  'text-white bg-slate-800',
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              <FileText className="w-4 h-4" />
              Blog
            </Link>
            <Link
              to="/kb/videos"
              className={cn(
                'flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg',
                location.pathname === '/kb/videos' && 'text-white bg-slate-800',
              )}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Youtube className="w-4 h-4 text-red-500" />
              Videos
            </Link>

            {/* Enterprise Platforms Section */}
            <div className="border-t border-slate-800 my-2 pt-2">
              <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Enterprise Platforms
              </div>
              <Link
                to="/kb/nvidia-enterprise"
                className={cn(
                  'flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg',
                  location.pathname === '/kb/nvidia-enterprise' &&
                    'text-white bg-slate-800',
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                NVIDIA AI Enterprise
              </Link>
              <Link
                to="/kb/broadcom-infrastructure"
                className={cn(
                  'flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-800 rounded-lg',
                  location.pathname === '/kb/broadcom-infrastructure' &&
                    'text-white bg-slate-800',
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <CircuitBoard className="w-4 h-4 text-rose-400" />
                Broadcom AI Infrastructure
              </Link>
            </div>

            <div className="border-t border-slate-800 my-2" />
            {navSections.map((section) => (
              <Link
                key={section.href}
                to={section.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-2 text-slate-400 hover:bg-slate-800 rounded-lg',
                  location.pathname === section.href &&
                    'text-white bg-slate-800',
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                <section.icon className="w-4 h-4" />
                {section.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
