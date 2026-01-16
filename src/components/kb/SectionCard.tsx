import { Link } from '@tanstack/react-router'
import { ChevronRight, LucideIcon } from 'lucide-react'

interface SectionCardProps {
  title: string
  description: string
  href: string
  icon: LucideIcon
  topics: string[]
  color:
    | 'blue'
    | 'indigo'
    | 'emerald'
    | 'amber'
    | 'rose'
    | 'violet'
    | 'cyan'
    | 'orange'
  featured?: boolean
}

const colorMap = {
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    icon: 'text-blue-400',
    hover: 'group-hover:border-blue-500/40',
  },
  indigo: {
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    icon: 'text-indigo-400',
    hover: 'group-hover:border-indigo-500/40',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    icon: 'text-emerald-400',
    hover: 'group-hover:border-emerald-500/40',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    icon: 'text-amber-400',
    hover: 'group-hover:border-amber-500/40',
  },
  rose: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    icon: 'text-rose-400',
    hover: 'group-hover:border-rose-500/40',
  },
  violet: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    icon: 'text-violet-400',
    hover: 'group-hover:border-violet-500/40',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    icon: 'text-cyan-400',
    hover: 'group-hover:border-cyan-500/40',
  },
  orange: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
    icon: 'text-orange-400',
    hover: 'group-hover:border-orange-500/40',
  },
}

export function SectionCard({
  title,
  description,
  href,
  icon: Icon,
  topics,
  color,
}: SectionCardProps) {
  const colors = colorMap[color]

  return (
    <Link to={href} className="group block">
      <div
        className={`h-full p-6 rounded-xl bg-slate-900/50 border ${colors.border} ${colors.hover} transition-all duration-200 hover:bg-slate-900/80`}
      >
        {/* Icon */}
        <div className={`inline-flex p-3 rounded-lg ${colors.bg} mb-4`}>
          <Icon className={`w-6 h-6 ${colors.icon}`} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          {title}
          <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 group-hover:translate-x-1 transition-all" />
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-4 leading-relaxed">
          {description}
        </p>

        {/* Topics */}
        <div className="flex flex-wrap gap-2">
          {topics.map((topic) => (
            <span
              key={topic}
              className="px-2 py-1 text-xs rounded bg-slate-800 text-slate-500"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
