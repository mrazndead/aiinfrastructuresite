import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'

interface Layer {
  id: string
  label: string
  description: string
  items: string[]
  color: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface LayeredArchitectureProps {
  title: string
  description: string
  layers: Layer[]
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/40',
    activeBg: 'bg-blue-500/30',
    activeBorder: 'border-blue-400',
    text: 'text-blue-300',
    itemBg: 'bg-blue-500/10',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/40',
    activeBg: 'bg-indigo-500/30',
    activeBorder: 'border-indigo-400',
    text: 'text-indigo-300',
    itemBg: 'bg-indigo-500/10',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/40',
    activeBg: 'bg-emerald-500/30',
    activeBorder: 'border-emerald-400',
    text: 'text-emerald-300',
    itemBg: 'bg-emerald-500/10',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/40',
    activeBg: 'bg-amber-500/30',
    activeBorder: 'border-amber-400',
    text: 'text-amber-300',
    itemBg: 'bg-amber-500/10',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/40',
    activeBg: 'bg-rose-500/30',
    activeBorder: 'border-rose-400',
    text: 'text-rose-300',
    itemBg: 'bg-rose-500/10',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/40',
    activeBg: 'bg-violet-500/30',
    activeBorder: 'border-violet-400',
    text: 'text-violet-300',
    itemBg: 'bg-violet-500/10',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/40',
    activeBg: 'bg-cyan-500/30',
    activeBorder: 'border-cyan-400',
    text: 'text-cyan-300',
    itemBg: 'bg-cyan-500/10',
  },
}

export function LayeredArchitecture({
  title,
  description,
  layers,
}: LayeredArchitectureProps) {
  const [activeLayer, setActiveLayer] = useState<string | null>(null)

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-4">
        <div className="space-y-2">
          {layers.map((layer, index) => {
            const styles = colorStyles[layer.color]
            const isActive = activeLayer === layer.id

            return (
              <motion.div
                key={layer.id}
                className={cn(
                  'rounded-lg border-2 cursor-pointer transition-all duration-200 overflow-hidden',
                  isActive ? styles.activeBg : styles.bg,
                  isActive ? styles.activeBorder : styles.border,
                )}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setActiveLayer(layer.id)}
                onHoverEnd={() => setActiveLayer(null)}
                whileHover={{ scale: 1.01 }}
              >
                <div className="px-4 py-3">
                  <div className="flex items-center justify-between">
                    <span className={cn('font-semibold text-sm', styles.text)}>
                      {layer.label}
                    </span>
                    <div className="flex flex-wrap gap-2 justify-end">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className={cn(
                            'px-2 py-0.5 rounded text-xs',
                            styles.itemBg,
                            'text-slate-400',
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-slate-400 mt-2 pt-2 border-t border-slate-700/50">
                          {layer.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Connection indicators */}
        <div className="flex justify-center mt-4">
          <div className="flex flex-col items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 rounded-full bg-slate-600"
                animate={{
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-slate-500 mt-2">
          Click or hover on layers to learn more
        </p>
      </div>
    </div>
  )
}
