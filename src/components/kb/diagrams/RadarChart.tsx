import { useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface RadarDataset {
  id: string
  label: string
  data: number[]
  color: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
}

interface RadarChartProps {
  title: string
  description: string
  labels: string[]
  datasets: RadarDataset[]
  maxValue?: number
}

const colorStyles = {
  blue: {
    fill: 'rgba(59, 130, 246, 0.3)',
    stroke: '#3b82f6',
    dot: 'bg-blue-500',
  },
  indigo: {
    fill: 'rgba(99, 102, 241, 0.3)',
    stroke: '#6366f1',
    dot: 'bg-indigo-500',
  },
  emerald: {
    fill: 'rgba(16, 185, 129, 0.3)',
    stroke: '#10b981',
    dot: 'bg-emerald-500',
  },
  amber: {
    fill: 'rgba(245, 158, 11, 0.3)',
    stroke: '#f59e0b',
    dot: 'bg-amber-500',
  },
  rose: {
    fill: 'rgba(244, 63, 94, 0.3)',
    stroke: '#f43f5e',
    dot: 'bg-rose-500',
  },
  violet: {
    fill: 'rgba(139, 92, 246, 0.3)',
    stroke: '#8b5cf6',
    dot: 'bg-violet-500',
  },
  cyan: {
    fill: 'rgba(6, 182, 212, 0.3)',
    stroke: '#06b6d4',
    dot: 'bg-cyan-500',
  },
}

export function RadarChart({
  title,
  description,
  labels,
  datasets,
  maxValue = 100,
}: RadarChartProps) {
  const [activeDataset, setActiveDataset] = useState<string | null>(null)
  const [hoveredLabel, setHoveredLabel] = useState<number | null>(null)

  const size = 280
  const center = size / 2
  const radius = size / 2 - 40
  const levels = 5

  const angleStep = (2 * Math.PI) / labels.length

  const getPoint = (index: number, value: number) => {
    const angle = index * angleStep - Math.PI / 2
    const r = (value / maxValue) * radius
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  const getLabelPosition = (index: number) => {
    const angle = index * angleStep - Math.PI / 2
    const r = radius + 25
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    }
  }

  const getPolygonPoints = (data: number[]) => {
    return data
      .map((value, index) => {
        const point = getPoint(index, value)
        return `${point.x},${point.y}`
      })
      .join(' ')
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-4 flex flex-col items-center">
        <svg width={size} height={size} className="overflow-visible">
          {/* Grid circles */}
          {Array.from({ length: levels }).map((_, i) => {
            const r = ((i + 1) / levels) * radius
            return (
              <circle
                key={i}
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke="#334155"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
            )
          })}

          {/* Axis lines */}
          {labels.map((_, index) => {
            const point = getPoint(index, maxValue)
            return (
              <line
                key={index}
                x1={center}
                y1={center}
                x2={point.x}
                y2={point.y}
                stroke="#334155"
                strokeWidth="1"
              />
            )
          })}

          {/* Data polygons */}
          {datasets.map((dataset) => {
            const styles = colorStyles[dataset.color]
            const isActive =
              activeDataset === null || activeDataset === dataset.id

            return (
              <motion.polygon
                key={dataset.id}
                points={getPolygonPoints(dataset.data)}
                fill={styles.fill}
                stroke={styles.stroke}
                strokeWidth="2"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: isActive ? 1 : 0.3,
                  scale: 1,
                }}
                transition={{ duration: 0.3 }}
              />
            )
          })}

          {/* Data points */}
          {datasets.map((dataset) => {
            const styles = colorStyles[dataset.color]
            const isActive =
              activeDataset === null || activeDataset === dataset.id

            return dataset.data.map((value, index) => {
              const point = getPoint(index, value)
              return (
                <motion.circle
                  key={`${dataset.id}-${index}`}
                  cx={point.x}
                  cy={point.y}
                  r={hoveredLabel === index ? 6 : 4}
                  fill={styles.stroke}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0.3 }}
                  transition={{ duration: 0.3 }}
                />
              )
            })
          })}

          {/* Labels */}
          {labels.map((label, index) => {
            const pos = getLabelPosition(index)
            return (
              <text
                key={index}
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-xs fill-slate-400 cursor-pointer"
                onMouseEnter={() => setHoveredLabel(index)}
                onMouseLeave={() => setHoveredLabel(null)}
              >
                {label}
              </text>
            )
          })}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {datasets.map((dataset) => {
            const styles = colorStyles[dataset.color]
            const isActive =
              activeDataset === null || activeDataset === dataset.id

            return (
              <button
                key={dataset.id}
                className={cn(
                  'flex items-center gap-2 px-3 py-1 rounded-lg transition-all',
                  isActive ? 'bg-slate-800' : 'bg-slate-800/50 opacity-50',
                )}
                onClick={() =>
                  setActiveDataset(
                    activeDataset === dataset.id ? null : dataset.id,
                  )
                }
              >
                <div className={cn('w-3 h-3 rounded-full', styles.dot)} />
                <span className="text-xs text-slate-300">{dataset.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
