import { useState, ReactNode } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'

interface DiagramNodeProps {
  id: string
  label: string
  description?: string
  icon?: ReactNode
  x: number
  y: number
  width?: number
  height?: number
  color?:
    | 'blue'
    | 'indigo'
    | 'emerald'
    | 'amber'
    | 'rose'
    | 'violet'
    | 'cyan'
    | 'slate'
  onClick?: () => void
  isActive?: boolean
  isHighlighted?: boolean
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-blue-500/40',
    activeBorder: 'border-blue-400',
    text: 'text-blue-300',
    glow: 'shadow-blue-500/20',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-indigo-500/40',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-300',
    glow: 'shadow-indigo-500/20',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-emerald-500/40',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-300',
    glow: 'shadow-emerald-500/20',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-amber-500/40',
    activeBorder: 'border-amber-400',
    text: 'text-amber-300',
    glow: 'shadow-amber-500/20',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-rose-500/40',
    activeBorder: 'border-rose-400',
    text: 'text-rose-300',
    glow: 'shadow-rose-500/20',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-violet-500/40',
    activeBorder: 'border-violet-400',
    text: 'text-violet-300',
    glow: 'shadow-violet-500/20',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-cyan-500/40',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-300',
    glow: 'shadow-cyan-500/20',
  },
  slate: {
    bg: 'bg-slate-700/50',
    border: 'border-slate-600',
    activeBg: 'bg-slate-600/70',
    activeBorder: 'border-slate-500',
    text: 'text-slate-300',
    glow: 'shadow-slate-500/20',
  },
}

export function DiagramNode({
  label,
  description,
  icon,
  x,
  y,
  width = 140,
  height = 60,
  color = 'blue',
  onClick,
  isActive,
  isHighlighted,
}: DiagramNodeProps) {
  const [isHovered, setIsHovered] = useState(false)
  const styles = colorStyles[color]

  return (
    <motion.div
      className={cn(
        'absolute rounded-lg border-2 cursor-pointer transition-all duration-200',
        'flex flex-col items-center justify-center text-center p-2',
        isActive || isHighlighted ? styles.activeBg : styles.bg,
        isActive || isHighlighted ? styles.activeBorder : styles.border,
        isActive && `shadow-lg ${styles.glow}`,
      )}
      style={{
        left: x,
        top: y,
        width,
        height,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
    >
      {icon && <div className={cn('mb-1', styles.text)}>{icon}</div>}
      <span className={cn('text-xs font-medium', styles.text)}>{label}</span>

      <AnimatePresence>
        {isHovered && description && (
          <motion.div
            className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl max-w-xs"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
          >
            <p className="text-xs text-slate-300">{description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

interface DiagramConnectionProps {
  from: { x: number; y: number }
  to: { x: number; y: number }
  animated?: boolean
  color?: string
  dashed?: boolean
  label?: string
  bidirectional?: boolean
}

export function DiagramConnection({
  from,
  to,
  animated = false,
  color = '#64748b',
  dashed = false,
  label,
  bidirectional = false,
}: DiagramConnectionProps) {
  const midX = (from.x + to.x) / 2
  const midY = (from.y + to.y) / 2

  return (
    <svg
      className="absolute inset-0 pointer-events-none overflow-visible"
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0, 10 3.5, 0 7" fill={color} />
        </marker>
        <marker
          id="arrowhead-reverse"
          markerWidth="10"
          markerHeight="7"
          refX="1"
          refY="3.5"
          orient="auto"
        >
          <polygon points="10 0, 0 3.5, 10 7" fill={color} />
        </marker>
      </defs>
      <motion.line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={color}
        strokeWidth="2"
        strokeDasharray={dashed ? '5,5' : undefined}
        markerEnd="url(#arrowhead)"
        markerStart={bidirectional ? 'url(#arrowhead-reverse)' : undefined}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5 }}
      />
      {animated && (
        <motion.circle
          r="4"
          fill={color}
          initial={{ cx: from.x, cy: from.y }}
          animate={{
            cx: [from.x, to.x],
            cy: [from.y, to.y],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
      {label && (
        <text
          x={midX}
          y={midY - 8}
          fill="#94a3b8"
          fontSize="10"
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </svg>
  )
}

interface InteractiveDiagramProps {
  title: string
  description: string
  children: ReactNode
  height?: number
  className?: string
}

export function InteractiveDiagram({
  title,
  description,
  children,
  height = 400,
  className,
}: InteractiveDiagramProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden',
        className,
      )}
    >
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="relative p-4" style={{ height }}>
        {children}
      </div>
    </div>
  )
}

interface DiagramLegendItem {
  color: keyof typeof colorStyles
  label: string
}

interface DiagramLegendProps {
  items: DiagramLegendItem[]
}

export function DiagramLegend({ items }: DiagramLegendProps) {
  return (
    <div className="absolute bottom-4 right-4 flex flex-wrap gap-3 bg-slate-800/80 rounded-lg px-3 py-2">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div
            className={cn(
              'w-3 h-3 rounded',
              colorStyles[item.color].bg,
              colorStyles[item.color].border,
              'border',
            )}
          />
          <span className="text-xs text-slate-400">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
