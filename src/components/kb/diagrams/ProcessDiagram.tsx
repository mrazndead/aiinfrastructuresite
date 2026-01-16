import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import {
  ArrowRight,
  GitBranch,
  GitMerge,
  Circle,
  CheckCircle,
  XCircle,
  LucideIcon,
} from 'lucide-react'

interface ProcessNode {
  id: string
  label: string
  description: string
  type: 'start' | 'process' | 'decision' | 'end' | 'parallel'
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
  outcomes?: { label: string; targetId: string }[]
}

interface ProcessDiagramProps {
  title: string
  description: string
  nodes: ProcessNode[]
  animated?: boolean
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

const typeIcons: Record<string, LucideIcon> = {
  start: Circle,
  process: CheckCircle,
  decision: GitBranch,
  end: XCircle,
  parallel: GitMerge,
}

export function ProcessDiagram({
  title,
  description,
  nodes,
  animated = true,
}: ProcessDiagramProps) {
  const [activeNode, setActiveNode] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    if (!animated) return
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % nodes.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [animated, nodes.length])

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-6 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-center gap-4 min-w-max">
          {nodes.map((node, index) => {
            const styles = colorStyles[node.color || 'blue']
            const Icon = typeIcons[node.type]
            const isActive = activeNode === node.id || currentStep === index
            const isDecision = node.type === 'decision'

            return (
              <div key={node.id} className="flex items-center gap-3">
                <motion.div
                  className={cn(
                    'relative cursor-pointer transition-all duration-200',
                    'flex flex-col items-center justify-center p-4',
                    'border-2',
                    isActive ? styles.activeBg : styles.bg,
                    isActive ? styles.activeBorder : styles.border,
                    isActive && 'shadow-lg',
                    node.type === 'start' || node.type === 'end'
                      ? 'rounded-full w-20 h-20'
                      : isDecision
                        ? 'rounded-lg w-28 h-28'
                        : 'rounded-lg min-w-[120px]',
                  )}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setActiveNode(node.id)}
                  onHoverEnd={() => setActiveNode(null)}
                >
                  <div className={cn(isDecision && '-rotate-0')}>
                    <Icon className={cn('w-5 h-5 mb-1', styles.text)} />
                    <span
                      className={cn(
                        'text-xs font-medium text-center block',
                        styles.text,
                      )}
                    >
                      {node.label}
                    </span>
                  </div>

                  <AnimatePresence>
                    {activeNode === node.id && (
                      <motion.div
                        className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl"
                        style={{ width: 200 }}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                      >
                        <p className="text-xs text-slate-300">
                          {node.description}
                        </p>
                        {node.outcomes && node.outcomes.length > 0 && (
                          <div className="mt-2 pt-2 border-t border-slate-700">
                            <p className="text-xs text-slate-500 mb-1">
                              Outcomes:
                            </p>
                            {node.outcomes.map((outcome, i) => (
                              <span
                                key={i}
                                className="text-xs text-slate-400 mr-2"
                              >
                                → {outcome.label}
                              </span>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {index < nodes.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <ArrowRight
                      className={cn(
                        'w-5 h-5',
                        currentStep === index
                          ? 'text-blue-400'
                          : 'text-slate-600',
                      )}
                    />
                  </motion.div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
