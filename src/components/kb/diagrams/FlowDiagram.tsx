import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import {
  ArrowRight,
  ArrowDown,
  Database,
  Server,
  Cloud,
  Cpu,
  HardDrive,
  Network,
  Shield,
  Zap,
  Brain,
  MessageSquare,
  Search,
  FileText,
  Users,
  Globe,
  Settings,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  server: Server,
  cloud: Cloud,
  cpu: Cpu,
  storage: HardDrive,
  network: Network,
  security: Shield,
  fast: Zap,
  ai: Brain,
  chat: MessageSquare,
  search: Search,
  document: FileText,
  users: Users,
  globe: Globe,
  settings: Settings,
}

interface FlowStep {
  id: string
  label: string
  description: string
  icon?: keyof typeof iconMap
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface FlowDiagramProps {
  title: string
  description: string
  steps: FlowStep[]
  direction?: 'horizontal' | 'vertical'
  animated?: boolean
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-blue-500/40',
    activeBorder: 'border-blue-400',
    text: 'text-blue-400',
    icon: 'text-blue-400',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-indigo-500/40',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-400',
    icon: 'text-indigo-400',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-emerald-500/40',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-400',
    icon: 'text-emerald-400',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-amber-500/40',
    activeBorder: 'border-amber-400',
    text: 'text-amber-400',
    icon: 'text-amber-400',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-rose-500/40',
    activeBorder: 'border-rose-400',
    text: 'text-rose-400',
    icon: 'text-rose-400',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-violet-500/40',
    activeBorder: 'border-violet-400',
    text: 'text-violet-400',
    icon: 'text-violet-400',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-cyan-500/40',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-400',
    icon: 'text-cyan-400',
  },
}

export function FlowDiagram({
  title,
  description,
  steps,
  direction = 'horizontal',
  animated = true,
}: FlowDiagramProps) {
  const [activeStep, setActiveStep] = useState<string | null>(null)
  const [animatingStep, setAnimatingStep] = useState(0)

  // Auto-animate through steps
  useEffect(() => {
    if (!animated) return
    const interval = setInterval(() => {
      setAnimatingStep((prev) => (prev + 1) % steps.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [animated, steps.length])

  const isHorizontal = direction === 'horizontal'
  const ArrowIcon = isHorizontal ? ArrowRight : ArrowDown

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-6">
        <div
          className={cn(
            'flex items-center justify-center gap-2',
            isHorizontal ? 'flex-row flex-wrap' : 'flex-col',
          )}
        >
          {steps.map((step, index) => {
            const styles = colorStyles[step.color || 'blue']
            const Icon = step.icon ? iconMap[step.icon] : null
            const isActive = activeStep === step.id || animatingStep === index

            return (
              <div
                key={step.id}
                className={cn(
                  'flex items-center gap-2',
                  isHorizontal ? 'flex-row' : 'flex-col',
                )}
              >
                <motion.div
                  className={cn(
                    'relative rounded-lg border-2 cursor-pointer transition-all duration-200',
                    'flex flex-col items-center justify-center text-center p-4',
                    isActive ? styles.activeBg : styles.bg,
                    isActive ? styles.activeBorder : styles.border,
                    isActive && 'shadow-lg',
                  )}
                  style={{ minWidth: 120, minHeight: 80 }}
                  whileHover={{ scale: 1.05 }}
                  onHoverStart={() => setActiveStep(step.id)}
                  onHoverEnd={() => setActiveStep(null)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {Icon && <Icon className={cn('w-6 h-6 mb-2', styles.icon)} />}
                  <span className={cn('text-sm font-medium', styles.text)}>
                    {step.label}
                  </span>

                  <AnimatePresence>
                    {activeStep === step.id && (
                      <motion.div
                        className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl max-w-xs"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                      >
                        <p className="text-xs text-slate-300">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <ArrowIcon
                      className={cn(
                        'w-5 h-5 text-slate-600',
                        animated && animatingStep === index && 'text-blue-400',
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
