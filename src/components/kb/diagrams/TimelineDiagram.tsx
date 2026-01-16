import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import { Clock, CheckCircle, Circle, AlertCircle } from 'lucide-react'

interface TimelineEvent {
  id: string
  label: string
  description: string
  duration?: string
  status?: 'completed' | 'current' | 'upcoming' | 'warning'
  details?: string[]
}

interface TimelineDiagramProps {
  title: string
  description: string
  events: TimelineEvent[]
  orientation?: 'horizontal' | 'vertical'
  showDurations?: boolean
}

const statusStyles = {
  completed: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500',
    text: 'text-emerald-400',
    icon: CheckCircle,
    line: 'bg-emerald-500',
  },
  current: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500',
    text: 'text-blue-400',
    icon: Clock,
    line: 'bg-blue-500',
  },
  upcoming: {
    bg: 'bg-slate-700/50',
    border: 'border-slate-600',
    text: 'text-slate-400',
    icon: Circle,
    line: 'bg-slate-600',
  },
  warning: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500',
    text: 'text-amber-400',
    icon: AlertCircle,
    line: 'bg-amber-500',
  },
}

export function TimelineDiagram({
  title,
  description,
  events,
  orientation = 'horizontal',
  showDurations = true,
}: TimelineDiagramProps) {
  const [activeEvent, setActiveEvent] = useState<string | null>(null)
  const isHorizontal = orientation === 'horizontal'

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-6 overflow-x-auto">
        <div
          className={cn(
            'flex gap-4',
            isHorizontal ? 'flex-row items-start min-w-max' : 'flex-col',
          )}
        >
          {events.map((event, index) => {
            const status = event.status || 'upcoming'
            const styles = statusStyles[status]
            const StatusIcon = styles.icon
            const isActive = activeEvent === event.id

            return (
              <div
                key={event.id}
                className={cn(
                  'flex items-center',
                  isHorizontal ? 'flex-col' : 'flex-row',
                )}
              >
                <motion.div
                  className={cn(
                    'relative rounded-lg border-2 cursor-pointer transition-all duration-200',
                    'flex flex-col items-center justify-center p-4',
                    styles.bg,
                    styles.border,
                    isActive && 'shadow-lg',
                  )}
                  style={{
                    minWidth: isHorizontal ? 140 : 200,
                    minHeight: 80,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onHoverStart={() => setActiveEvent(event.id)}
                  onHoverEnd={() => setActiveEvent(null)}
                >
                  <StatusIcon className={cn('w-5 h-5 mb-2', styles.text)} />
                  <span
                    className={cn(
                      'text-sm font-medium text-center',
                      styles.text,
                    )}
                  >
                    {event.label}
                  </span>
                  {showDurations && event.duration && (
                    <span className="text-xs text-slate-500 mt-1">
                      {event.duration}
                    </span>
                  )}

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        className="absolute z-50 top-full mt-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl"
                        style={{ width: 220 }}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                      >
                        <p className="text-xs text-slate-300 mb-2">
                          {event.description}
                        </p>
                        {event.details && event.details.length > 0 && (
                          <ul className="text-xs text-slate-400 space-y-1">
                            {event.details.map((detail, i) => (
                              <li key={i} className="flex items-start gap-1">
                                <span className="text-slate-600">•</span>
                                {detail}
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {index < events.length - 1 && (
                  <motion.div
                    className={cn(
                      isHorizontal ? 'w-12 h-1 my-4' : 'h-8 w-1 mx-4',
                      styles.line,
                    )}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
