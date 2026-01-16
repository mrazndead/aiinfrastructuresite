import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/lib/utils'
import { ChevronRight, Folder, File, Box, LucideIcon } from 'lucide-react'

interface HierarchyNode {
  id: string
  label: string
  description?: string
  icon?: 'folder' | 'file' | 'box'
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet' | 'cyan'
  children?: HierarchyNode[]
}

interface HierarchyDiagramProps {
  title: string
  description: string
  root: HierarchyNode
  defaultExpanded?: boolean
}

const iconMap: Record<string, LucideIcon> = {
  folder: Folder,
  file: File,
  box: Box,
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/50',
    text: 'text-blue-400',
    hover: 'hover:bg-blue-500/30',
  },
  indigo: {
    bg: 'bg-indigo-500/20',
    border: 'border-indigo-500/50',
    text: 'text-indigo-400',
    hover: 'hover:bg-indigo-500/30',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/50',
    text: 'text-emerald-400',
    hover: 'hover:bg-emerald-500/30',
  },
  amber: {
    bg: 'bg-amber-500/20',
    border: 'border-amber-500/50',
    text: 'text-amber-400',
    hover: 'hover:bg-amber-500/30',
  },
  rose: {
    bg: 'bg-rose-500/20',
    border: 'border-rose-500/50',
    text: 'text-rose-400',
    hover: 'hover:bg-rose-500/30',
  },
  violet: {
    bg: 'bg-violet-500/20',
    border: 'border-violet-500/50',
    text: 'text-violet-400',
    hover: 'hover:bg-violet-500/30',
  },
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/50',
    text: 'text-cyan-400',
    hover: 'hover:bg-cyan-500/30',
  },
}

function HierarchyNodeComponent({
  node,
  level,
  defaultExpanded,
}: {
  node: HierarchyNode
  level: number
  defaultExpanded: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)
  const [isHovered, setIsHovered] = useState(false)
  const hasChildren = node.children && node.children.length > 0
  const styles = colorStyles[node.color || 'blue']
  const Icon = iconMap[node.icon || 'box']

  return (
    <div className="select-none">
      <motion.div
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
          styles.bg,
          styles.hover,
          'border',
          styles.border,
        )}
        style={{ marginLeft: level * 24 }}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: level * 0.05 }}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        {hasChildren ? (
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="w-4 h-4 text-slate-500" />
          </motion.div>
        ) : (
          <div className="w-4" />
        )}
        <Icon className={cn('w-4 h-4', styles.text)} />
        <span className={cn('text-sm font-medium', styles.text)}>
          {node.label}
        </span>

        <AnimatePresence>
          {isHovered && node.description && (
            <motion.div
              className="absolute z-50 left-full ml-2 p-2 rounded-lg bg-slate-800 border border-slate-700 shadow-xl max-w-xs"
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
            >
              <p className="text-xs text-slate-300">{node.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isExpanded && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1 space-y-1"
          >
            {node.children!.map((child) => (
              <HierarchyNodeComponent
                key={child.id}
                node={child}
                level={level + 1}
                defaultExpanded={defaultExpanded}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function HierarchyDiagram({
  title,
  description,
  root,
  defaultExpanded = true,
}: HierarchyDiagramProps) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-slate-800/30">
        <h4 className="font-semibold text-white text-sm">{title}</h4>
        <p className="text-xs text-slate-400 mt-1">{description}</p>
      </div>
      <div className="p-4 space-y-1">
        <HierarchyNodeComponent
          node={root}
          level={0}
          defaultExpanded={defaultExpanded}
        />
      </div>
    </div>
  )
}
