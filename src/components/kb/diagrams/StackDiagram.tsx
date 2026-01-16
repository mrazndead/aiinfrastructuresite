import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'

interface StackLayer {
  id: string
  label: string
  description: string
  items?: string[]
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
  height?: number
}

interface StackDiagramProps {
  title: string
  description: string
  layers: StackLayer[]
  direction?: 'up' | 'down'
}

const colorStyles = {
  blue: {
    bg: 'bg-gradient-to-r from-blue-500/30 to-blue-600/20',
    border: 'border-blue-500/50',
    activeBg: 'bg-gradient-to-r from-blue-500/50 to-blue-600/40',
    activeBorder: 'border-blue-400',
    text: 'text-blue-300',
    badge: 'bg-blue-500/30 text-blue-300',
  },
  indigo: {
    bg: 'bg-gradient-to-r from-indigo-500/30 to-indigo-600/20',
    border: 'border-indigo-500/50',
    activeBg: 'bg-gradient-to-r from-indigo-500/50 to-indigo-600/40',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-300',
    badge: 'bg-indigo-500/30 text-indigo-300',
  },
  emerald: {
    bg: 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20',
    border: 'border-emerald-500/50',
    activeBg: 'bg-gradient-to-r from-emerald-500/50 to-emerald-600/40',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-300',
    badge: 'bg-emerald-500/30 text-emerald-300',
  },
  amber: {
    bg: 'bg-gradient-to-r from-amber-500/30 to-amber-600/20',
    border: 'border-amber-500/50',
    activeBg: 'bg-gradient-to-r from-amber-500/50 to-amber-600/40',
    activeBorder: 'border-amber-400',
    text: 'text-amber-300',
    badge: 'bg-amber-500/30 text-amber-300',
  },
  rose: {
    bg: 'bg-gradient-to-r from-rose-500/30 to-rose-600/20',
    border: 'border-rose-500/50',
    activeBg: 'bg-gradient-to-r from-rose-500/50 to-rose-600/40',
    activeBorder: 'border-rose-400',
    text: 'text-rose-300',
    badge: 'bg-rose-500/30 text-rose-300',
  },
  violet: {
    bg: 'bg-gradient-to-r from-violet-500/30 to-violet-600/20',
    border: 'border-violet-500/50',
    activeBg: 'bg-gradient-to-r from-violet-500/50 to-violet-600/40',
    activeBorder: 'border-violet-400',
    text: 'text-violet-300',
    badge: 'bg-violet-500/30 text-violet-300',
  },
  cyan: {
    bg: 'bg-gradient-to-r from-cyan-500/30 to-cyan-600/20',
    border: 'border-cyan-500/50',
    activeBg: 'bg-gradient-to-r from-cyan-500/50 to-cyan-600/40',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-300',
    badge: 'bg-cyan-500/30 text-cyan-300',
  },
}

export function StackDiagram({
  title,
  description,
  layers,
  direction = 'down',
}: StackDiagramProps) {
  const [activeLayer, setActiveLayer] = useState<string | null>(null)

  const orderedLayers = direction === 'up' ? [...layers].reverse() : layers

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-4">
        <div className="space-y-1">
          {orderedLayers.map((layer, index) => {
            const styles = colorStyles[layer.color || 'blue']
            const isActive = activeLayer === layer.id
            const layerHeight = layer.height || 60

            return (
              <motion.div
                key={layer.id}
                className={cn(
                  'relative rounded-lg border-2 cursor-pointer transition-all duration-200',
                  'flex items-center justify-between px-4',
                  isActive ? styles.activeBg : styles.bg,
                  isActive ? styles.activeBorder : styles.border,
                  isActive && 'shadow-lg z-10',
                )}
                style={{ height: layerHeight }}
                initial={{ opacity: 0, y: direction === 'up' ? 20 : -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                onHoverStart={() => setActiveLayer(layer.id)}
                onHoverEnd={() => setActiveLayer(null)}
              >
                <div className="flex-1">
                  <span className={cn('text-sm font-semibold', styles.text)}>
                    {layer.label}
                  </span>
                  {layer.items && layer.items.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {layer.items.map((item, i) => (
                        <span
                          key={i}
                          className={cn(
                            'text-xs px-2 py-0.5 rounded',
                            styles.badge,
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      className="absolute z-50 left-full ml-2 p-3 rounded-lg bg-slate-800 border border-slate-700 shadow-xl"
                      style={{ width: 220 }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                    >
                      <p className="text-xs text-slate-300">
                        {layer.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        {/* Stack direction indicator */}
        <div className="flex justify-center mt-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{direction === 'up' ? 'Lower' : 'Higher'} Level</span>
            <div className="w-8 h-px bg-slate-600" />
            <span>→</span>
            <div className="w-8 h-px bg-slate-600" />
            <span>{direction === 'up' ? 'Higher' : 'Lower'} Level</span>
          </div>
        </div>
      </div>
    </div>
  )
}
