import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import { Check, X, Minus } from 'lucide-react'

interface ComparisonItem {
  feature: string
  description?: string
  values: Record<string, boolean | string | number | null>
}

interface ComparisonOption {
  id: string
  label: string
  description?: string
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface ComparisonDiagramProps {
  title: string
  description: string
  options: ComparisonOption[]
  items: ComparisonItem[]
  highlightBest?: boolean
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-blue-500/30',
    text: 'text-blue-400',
    header: 'bg-blue-500/10',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-indigo-500/30',
    text: 'text-indigo-400',
    header: 'bg-indigo-500/10',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-emerald-500/30',
    text: 'text-emerald-400',
    header: 'bg-emerald-500/10',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-amber-500/30',
    text: 'text-amber-400',
    header: 'bg-amber-500/10',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-rose-500/30',
    text: 'text-rose-400',
    header: 'bg-rose-500/10',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-violet-500/30',
    text: 'text-violet-400',
    header: 'bg-violet-500/10',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-cyan-500/30',
    text: 'text-cyan-400',
    header: 'bg-cyan-500/10',
  },
}

export function ComparisonDiagram({
  title,
  description,
  options,
  items,
}: ComparisonDiagramProps) {
  const [activeOption, setActiveOption] = useState<string | null>(null)
  const [activeFeature, setActiveFeature] = useState<string | null>(null)

  const renderValue = (value: boolean | string | number | null) => {
    if (value === true) {
      return (
        <div className="flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <Check className="w-4 h-4 text-emerald-400" />
          </div>
        </div>
      )
    }
    if (value === false) {
      return (
        <div className="flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center">
            <X className="w-4 h-4 text-rose-400" />
          </div>
        </div>
      )
    }
    if (value === null) {
      return (
        <div className="flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center">
            <Minus className="w-4 h-4 text-slate-500" />
          </div>
        </div>
      )
    }
    return (
      <span className="text-sm text-slate-300 text-center block">{value}</span>
    )
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="text-left py-3 px-4 text-slate-400 font-medium text-sm w-1/4">
                Feature
              </th>
              {options.map((option) => {
                const styles = colorStyles[option.color || 'blue']
                const isActive = activeOption === option.id

                return (
                  <th
                    key={option.id}
                    className={cn(
                      'py-3 px-4 text-center cursor-pointer transition-colors',
                      isActive ? styles.activeBg : styles.header,
                    )}
                    onMouseEnter={() => setActiveOption(option.id)}
                    onMouseLeave={() => setActiveOption(null)}
                  >
                    <span className={cn('font-semibold text-sm', styles.text)}>
                      {option.label}
                    </span>
                    <AnimatePresence>
                      {isActive && option.description && (
                        <motion.p
                          className="text-xs text-slate-400 mt-1 font-normal"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {option.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => {
              const isActive = activeFeature === item.feature

              return (
                <motion.tr
                  key={item.feature}
                  className={cn(
                    'border-b border-slate-800/50 transition-colors',
                    isActive && 'bg-slate-800/30',
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onMouseEnter={() => setActiveFeature(item.feature)}
                  onMouseLeave={() => setActiveFeature(null)}
                >
                  <td className="py-3 px-4">
                    <span className="text-sm text-slate-300 font-medium">
                      {item.feature}
                    </span>
                    <AnimatePresence>
                      {isActive && item.description && (
                        <motion.p
                          className="text-xs text-slate-500 mt-1"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          {item.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </td>
                  {options.map((option) => {
                    const value = item.values[option.id]
                    const styles = colorStyles[option.color || 'blue']
                    const isColumnActive = activeOption === option.id

                    return (
                      <td
                        key={option.id}
                        className={cn(
                          'py-3 px-4 transition-colors',
                          isColumnActive && styles.bg,
                        )}
                      >
                        {renderValue(value)}
                      </td>
                    )
                  })}
                </motion.tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
