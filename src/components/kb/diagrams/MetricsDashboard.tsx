import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  Zap,
  Clock,
  Server,
  LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  speed: Zap,
  latency: Clock,
  server: Server,
  up: TrendingUp,
  down: TrendingDown,
}

interface Metric {
  id: string
  label: string
  value: number
  unit: string
  target?: number
  trend?: 'up' | 'down' | 'stable'
  trendValue?: string
  icon?: keyof typeof iconMap
  color?: 'blue' | 'emerald' | 'amber' | 'rose'
  description?: string
}

interface MetricsDashboardProps {
  title: string
  description: string
  metrics: Metric[]
  animated?: boolean
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    bar: 'bg-blue-500',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    bar: 'bg-emerald-500',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    bar: 'bg-amber-500',
  },
  rose: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    text: 'text-rose-400',
    bar: 'bg-rose-500',
  },
}

const trendStyles = {
  up: { icon: TrendingUp, color: 'text-emerald-400' },
  down: { icon: TrendingDown, color: 'text-rose-400' },
  stable: { icon: Minus, color: 'text-slate-400' },
}

export function MetricsDashboard({
  title,
  description,
  metrics,
  animated = true,
}: MetricsDashboardProps) {
  const [displayValues, setDisplayValues] = useState<Record<string, number>>({})

  useEffect(() => {
    if (!animated) {
      const values: Record<string, number> = {}
      metrics.forEach((m) => (values[m.id] = m.value))
      setDisplayValues(values)
      return
    }

    // Animate values counting up
    const duration = 1500
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const eased = 1 - Math.pow(1 - progress, 3) // Ease out cubic

      const values: Record<string, number> = {}
      metrics.forEach((m) => {
        values[m.id] = Math.round(m.value * eased)
      })
      setDisplayValues(values)

      if (step >= steps) {
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [metrics, animated])

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((metric, index) => {
            const styles = colorStyles[metric.color || 'blue']
            const Icon = metric.icon ? iconMap[metric.icon] : Activity
            const TrendIcon = metric.trend
              ? trendStyles[metric.trend].icon
              : null
            const trendColor = metric.trend
              ? trendStyles[metric.trend].color
              : ''
            const displayValue = displayValues[metric.id] ?? 0
            const progress = metric.target
              ? Math.min((displayValue / metric.target) * 100, 100)
              : null

            return (
              <motion.div
                key={metric.id}
                className={cn(
                  'rounded-lg border p-4',
                  styles.bg,
                  styles.border,
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={cn('w-4 h-4', styles.text)} />
                  {TrendIcon && metric.trendValue && (
                    <div className={cn('flex items-center gap-1', trendColor)}>
                      <TrendIcon className="w-3 h-3" />
                      <span className="text-xs">{metric.trendValue}</span>
                    </div>
                  )}
                </div>

                <div className="mb-1">
                  <span className={cn('text-2xl font-bold', styles.text)}>
                    {displayValue.toLocaleString()}
                  </span>
                  <span className="text-sm text-slate-500 ml-1">
                    {metric.unit}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-2">{metric.label}</p>

                {progress !== null && (
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        className={cn('h-full rounded-full', styles.bar)}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
