import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import { ChevronRight, Check, Clock, AlertCircle } from 'lucide-react'

interface PipelineStage {
  id: string
  label: string
  description: string
  duration?: string
  status?: 'pending' | 'running' | 'completed' | 'error'
  substeps?: string[]
}

interface PipelineDiagramProps {
  title: string
  description: string
  stages: PipelineStage[]
  autoPlay?: boolean
  loop?: boolean
}

const statusStyles = {
  pending: {
    bg: 'bg-slate-700/50',
    border: 'border-slate-600',
    text: 'text-slate-400',
    icon: Clock,
  },
  running: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500',
    text: 'text-blue-400',
    icon: Clock,
  },
  completed: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500',
    text: 'text-emerald-400',
    icon: Check,
  },
  error: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500',
    text: 'text-rose-400',
    icon: AlertCircle,
  },
}

export function PipelineDiagram({
  title,
  description,
  stages,
  autoPlay = true,
  loop = true,
}: PipelineDiagramProps) {
  const [currentStage, setCurrentStage] = useState(0)
  const [activeStage, setActiveStage] = useState<string | null>(null)
  const [isPlaying, setIsPlaying] = useState(autoPlay)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentStage((prev) => {
        const next = prev + 1
        if (next >= stages.length) {
          if (loop) return 0
          setIsPlaying(false)
          return prev
        }
        return next
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [isPlaying, loop, stages.length])

  const getStageStatus = (
    index: number,
  ): 'pending' | 'running' | 'completed' => {
    if (index < currentStage) return 'completed'
    if (index === currentStage) return 'running'
    return 'pending'
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30 flex items-center justify-between">
        <div>
          <h4 className="font-semibold text-white text-sm">{title}</h4>
          <p className="text-xs text-slate-400 mt-1">{description}</p>
        </div>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={cn(
            'px-3 py-1 rounded text-xs font-medium transition-colors',
            isPlaying
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50'
              : 'bg-slate-700 text-slate-400 border border-slate-600',
          )}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="p-6">
        <div className="flex items-start gap-2 overflow-x-auto pb-4">
          {stages.map((stage, index) => {
            const status = stage.status || getStageStatus(index)
            const styles = statusStyles[status]
            const StatusIcon = styles.icon
            const isActive = activeStage === stage.id

            return (
              <div key={stage.id} className="flex items-center">
                <motion.div
                  className={cn(
                    'relative rounded-lg border-2 cursor-pointer transition-all duration-200',
                    'flex flex-col items-center p-4 min-w-[140px]',
                    styles.bg,
                    styles.border,
                  )}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onHoverStart={() => setActiveStage(stage.id)}
                  onHoverEnd={() => setActiveStage(null)}
                >
                  {/* Status indicator */}
                  <div
                    className={cn(
                      'absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center',
                      styles.bg,
                      'border',
                      styles.border,
                    )}
                  >
                    {status === 'running' ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                      >
                        <StatusIcon className={cn('w-3 h-3', styles.text)} />
                      </motion.div>
                    ) : (
                      <StatusIcon className={cn('w-3 h-3', styles.text)} />
                    )}
                  </div>

                  <span className={cn('text-sm font-medium mb-1', styles.text)}>
                    {stage.label}
                  </span>
                  {stage.duration && (
                    <span className="text-xs text-slate-500">
                      {stage.duration}
                    </span>
                  )}

                  {/* Substeps */}
                  {stage.substeps && stage.substeps.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-slate-700/50 w-full">
                      {stage.substeps.map((substep, i) => (
                        <div
                          key={i}
                          className="text-xs text-slate-500 flex items-center gap-1"
                        >
                          <div className="w-1 h-1 rounded-full bg-slate-600" />
                          {substep}
                        </div>
                      ))}
                    </div>
                  )}

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl"
                        style={{ width: 200 }}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                      >
                        <p className="text-xs text-slate-300">
                          {stage.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {index < stages.length - 1 && (
                  <motion.div
                    className="mx-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    <ChevronRight
                      className={cn(
                        'w-5 h-5',
                        index < currentStage
                          ? 'text-emerald-500'
                          : 'text-slate-600',
                      )}
                    />
                  </motion.div>
                )}
              </div>
            )
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentStage + 1) / stages.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  )
}
