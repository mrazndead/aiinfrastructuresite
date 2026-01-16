import { Link } from '@tanstack/react-router'
import { Zap } from 'lucide-react'

const footerLinks = {
  'Getting Started': [
    { label: 'Foundations', href: '/kb/foundations' },
    { label: 'LLMs', href: '/kb/llms' },
    { label: 'RAG Systems', href: '/kb/rag' },
    { label: 'Memory', href: '/kb/memory' },
  ],
  Infrastructure: [
    { label: 'Compute', href: '/kb/compute' },
    { label: 'Storage', href: '/kb/storage' },
    { label: 'Networking', href: '/kb/networking' },
    { label: 'Orchestration', href: '/kb/orchestration' },
  ],
  Enterprise: [
    { label: 'NVIDIA AI Enterprise', href: '/kb/nvidia-enterprise' },
    { label: 'Security', href: '/kb/security' },
    { label: 'Observability', href: '/kb/observability' },
    { label: 'Deployment Patterns', href: '/kb/patterns' },
  ],
  Resources: [
    { label: 'Use Cases', href: '/kb/use-cases' },
    { label: 'Decision Guides', href: '/kb/decisions' },
    { label: 'All Documentation', href: '/kb' },
  ],
}

export function Footer() {
  return (
    <footer
      className="bg-slate-950 border-t border-slate-800"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="p-1.5 rounded-lg bg-blue-600">
                <Zap className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="font-bold text-white">AI Infrastructure</span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed">
              The definitive AI infrastructure playbook. Learn about LLMs, RAG
              systems, GPU computing, and enterprise deployment patterns.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h4 className="font-semibold text-white text-sm mb-4">
                {category}
              </h4>
              <ul className="space-y-2" role="list">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} AI Infrastructure Knowledgebase. Built
            for engineers, architects, and technical leaders.
          </p>
          <p className="text-sm text-slate-600">
            Free, vendor-neutral AI infrastructure knowledge.
          </p>
        </div>
      </div>
    </footer>
  )
}
