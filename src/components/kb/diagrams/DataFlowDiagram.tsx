import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import {
  Database,
  Server,
  Cloud,
  Users,
  Shield,
  Cpu,
  HardDrive,
  Globe,
  Search,
  Brain,
  Zap,
  Lock,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  server: Server,
  cloud: Cloud,
  users: Users,
  security: Shield,
  cpu: Cpu,
  storage: HardDrive,
  globe: Globe,
  search: Search,
  ai: Brain,
  fast: Zap,
  lock: Lock,
}

interface DataFlowNode {
  id: string
  label: string
  description: string
  icon: keyof typeof iconMap
  position: { x: number; y: number }
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface DataFlowEdge {
  from: string
  to: string
  label?: string
  dataType?: string
  animated?: boolean
}

interface DataFlowDiagramProps {
  title: string
  description: string
  nodes: DataFlowNode[]
  edges: DataFlowEdge[]
  height?: number
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-blue-500/40',
    activeBorder: 'border-blue-400',
    text: 'text-blue-400',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-indigo-500/40',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-400',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-emerald-500/40',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-400',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-amber-500/40',
    activeBorder: 'border-amber-400',
    text: 'text-amber-400',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-rose-500/40',
    activeBorder: 'border-rose-400',
    text: 'text-rose-400',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-violet-500/40',
    activeBorder: 'border-violet-400',
    text: 'text-violet-400',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-cyan-500/40',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-400',
  },
}

export function DataFlowDiagram({
  title,
  description,
  nodes,
  edges,
  height = 400,
}: DataFlowDiagramProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [animatedEdge, setAnimatedEdge] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedEdge((prev) => (prev + 1) % edges.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [edges.length])

  const getNodeCenter = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId)
    if (!node) return { x: 0, y: 0 }
    return {
      x: node.position.x + 50,
      y: node.position.y + 35,
    }
  }

  const isNodeConnected = (nodeId: string) => {
    if (!activeNode) return false
    return edges.some(
      (e) =>
        (e.from === activeNode && e.to === nodeId) ||
        (e.to === activeNode && e.from === nodeId),
    )
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="relative p-4" style={{ height }}>
        {/* Edges SVG */}
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <marker
              id="dataflow-arrow"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
            <marker
              id="dataflow-arrow-active"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
            </marker>
          </defs>
          {edges.map((edge, index) => {
            const from = getNodeCenter(edge.from)
            const to = getNodeCenter(edge.to)
            const isActive = animatedEdge === index || edge.animated
            const isHighlighted =
              activeNode === edge.from || activeNode === edge.to
            const midX = (from.x + to.x) / 2
            const midY = (from.y + to.y) / 2

            // Calculate control point for curved line
            const dx = to.x - from.x
            const dy = to.y - from.y
            const controlX = midX - dy * 0.2
            const controlY = midY + dx * 0.2

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <motion.path
                  d={`M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}`}
                  fill="none"
                  stroke={isActive || isHighlighted ? '#3b82f6' : '#475569'}
                  strokeWidth={isActive || isHighlighted ? 2 : 1}
                  markerEnd={
                    isActive || isHighlighted
                      ? 'url(#dataflow-arrow-active)'
                      : 'url(#dataflow-arrow)'
                  }
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                />
                {isActive && (
                  <motion.circle
                    r="4"
                    fill="#3b82f6"
                    initial={{ offsetDistance: '0%' }}
                    animate={{ offsetDistance: '100%' }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    style={{
                      offsetPath: `path("M ${from.x} ${from.y} Q ${controlX} ${controlY} ${to.x} ${to.y}")`,
                    }}
                  />
                )}
                {edge.label && (
                  <g>
                    <rect
                      x={midX - 30}
                      y={midY - 10}
                      width={60}
                      height={16}
                      fill="#1e293b"
                      rx={4}
                    />
                    <text
                      x={midX}
                      y={midY + 2}
                      fill="#94a3b8"
                      fontSize="9"
                      textAnchor="middle"
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            )
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node, index) => {
          const styles = colorStyles[node.color || 'blue']
          const Icon = iconMap[node.icon]
          const isActive = activeNode === node.id
          const isConnected = isNodeConnected(node.id)

          return (
            <motion.div
              key={node.id}
              className={cn(
                'absolute rounded-lg border-2 cursor-pointer transition-all duration-200',
                'flex flex-col items-center justify-center p-3',
                isActive || isConnected ? styles.activeBg : styles.bg,
                isActive || isConnected ? styles.activeBorder : styles.border,
                isActive && 'shadow-lg z-10',
              )}
              style={{
                left: node.position.x,
                top: node.position.y,
                width: 100,
                height: 70,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              onHoverStart={() => setActiveNode(node.id)}
              onHoverEnd={() => setActiveNode(null)}
            >
              <Icon className={cn('w-5 h-5 mb-1', styles.text)} />
              <span
                className={cn('text-xs font-medium text-center', styles.text)}
              >
                {node.label}
              </span>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl"
                    style={{ width: 180 }}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    <p className="text-xs text-slate-300">{node.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
