import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import {
  Server,
  Database,
  Cloud,
  Users,
  Shield,
  Cpu,
  HardDrive,
  Globe,
  Search,
  Zap,
  Brain,
  Activity,
  Settings,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  server: Server,
  database: Database,
  cloud: Cloud,
  users: Users,
  security: Shield,
  cpu: Cpu,
  storage: HardDrive,
  globe: Globe,
  search: Search,
  fast: Zap,
  ai: Brain,
  activity: Activity,
  settings: Settings,
}

interface NetworkNode {
  id: string
  label: string
  description: string
  icon: keyof typeof iconMap
  x: number
  y: number
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface NetworkConnection {
  from: string
  to: string
  label?: string
  animated?: boolean
  bidirectional?: boolean
}

interface NetworkTopologyProps {
  title: string
  description: string
  nodes: NetworkNode[]
  connections: NetworkConnection[]
  height?: number
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-blue-500/40',
    activeBorder: 'border-blue-400',
    text: 'text-blue-400',
    line: '#3b82f6',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-indigo-500/40',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-400',
    line: '#6366f1',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-emerald-500/40',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-400',
    line: '#10b981',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-amber-500/40',
    activeBorder: 'border-amber-400',
    text: 'text-amber-400',
    line: '#f59e0b',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-rose-500/40',
    activeBorder: 'border-rose-400',
    text: 'text-rose-400',
    line: '#f43f5e',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-violet-500/40',
    activeBorder: 'border-violet-400',
    text: 'text-violet-400',
    line: '#8b5cf6',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-cyan-500/40',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-400',
    line: '#06b6d4',
  },
}

export function NetworkTopology({
  title,
  description,
  nodes,
  connections,
  height = 350,
}: NetworkTopologyProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [animatedConnection, setAnimatedConnection] = useState(0)

  // Animate through connections
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedConnection((prev) => (prev + 1) % connections.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [connections.length])

  const getNodePosition = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId)
    return node ? { x: node.x + 40, y: node.y + 30 } : { x: 0, y: 0 }
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="relative p-4" style={{ height }}>
        {/* Connections SVG */}
        <svg
          className="absolute inset-0 pointer-events-none"
          style={{ width: '100%', height: '100%' }}
        >
          <defs>
            <marker
              id="network-arrow"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
          </defs>
          {connections.map((conn, index) => {
            const from = getNodePosition(conn.from)
            const to = getNodePosition(conn.to)
            const isAnimated = animatedConnection === index || conn.animated
            const midX = (from.x + to.x) / 2
            const midY = (from.y + to.y) / 2

            return (
              <g key={`${conn.from}-${conn.to}`}>
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isAnimated ? '#3b82f6' : '#475569'}
                  strokeWidth={isAnimated ? 2 : 1}
                  markerEnd="url(#network-arrow)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                />
                {isAnimated && (
                  <motion.circle
                    r="4"
                    fill="#3b82f6"
                    initial={{ cx: from.x, cy: from.y }}
                    animate={{
                      cx: [from.x, to.x],
                      cy: [from.y, to.y],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}
                {conn.label && (
                  <text
                    x={midX}
                    y={midY - 8}
                    fill="#94a3b8"
                    fontSize="9"
                    textAnchor="middle"
                  >
                    {conn.label}
                  </text>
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
          const isConnected =
            activeNode &&
            connections.some(
              (c) =>
                (c.from === activeNode && c.to === node.id) ||
                (c.to === activeNode && c.from === node.id),
            )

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
                left: node.x,
                top: node.y,
                width: 80,
                height: 60,
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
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
