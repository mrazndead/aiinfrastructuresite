import { cn } from '@/lib/utils'

interface ContentSectionProps {
  id?: string
  title: string
  children: React.ReactNode
  className?: string
}

export function ContentSection({
  id,
  title,
  children,
  className,
}: ContentSectionProps) {
  return (
    <section id={id} className={cn('mb-12', className)}>
      <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-slate-800">
        {title}
      </h2>
      <div className="text-slate-300 space-y-4">{children}</div>
    </section>
  )
}

interface SubSectionProps {
  id?: string
  title: string
  children: React.ReactNode
}

export function SubSection({ id, title, children }: SubSectionProps) {
  return (
    <div id={id} className="mb-8">
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <div className="text-slate-400 space-y-3">{children}</div>
    </div>
  )
}

interface InfoBoxProps {
  type: 'info' | 'warning' | 'tip' | 'critical'
  title?: string
  children: React.ReactNode
}

const infoBoxStyles = {
  info: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
  warning: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
  tip: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
  critical: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
}

export function InfoBox({ type, title, children }: InfoBoxProps) {
  return (
    <div className={cn('p-4 rounded-lg border', infoBoxStyles[type])}>
      {title && <div className="font-semibold mb-2">{title}</div>}
      <div className="text-sm">{children}</div>
    </div>
  )
}

interface ComparisonTableProps {
  headers: string[]
  rows: (string | React.ReactNode)[][]
}

export function ComparisonTable({ headers, rows }: ComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-700">
            {headers.map((header, i) => (
              <th
                key={i}
                className="text-left py-3 px-4 text-slate-300 font-semibold"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-slate-800">
              {row.map((cell, j) => (
                <td key={j} className="py-3 px-4 text-slate-400">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface CodeBlockProps {
  language?: string
  title?: string
  children: string
}

export function CodeBlock({ title, children }: CodeBlockProps) {
  return (
    <div className="rounded-lg overflow-hidden bg-slate-900 border border-slate-800">
      {title && (
        <div className="px-4 py-2 bg-slate-800/50 border-b border-slate-800 text-sm text-slate-400">
          {title}
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-slate-300 font-mono">{children}</code>
      </pre>
    </div>
  )
}

interface DiagramBlockProps {
  title: string
  description: string
  children?: React.ReactNode
}

export function DiagramBlock({
  title,
  description,
  children,
}: DiagramBlockProps) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900/50 p-6">
      <h4 className="font-semibold text-white mb-2">{title}</h4>
      <p className="text-sm text-slate-400 mb-4">{description}</p>
      {children && (
        <div className="bg-slate-950 rounded-lg p-4 font-mono text-sm text-slate-300">
          {children}
        </div>
      )}
    </div>
  )
}
