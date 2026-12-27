import type { StatusLabel } from '../../types'

const dot: Record<StatusLabel, string> = {
  Live: 'bg-live',
  'In development': 'bg-signal',
  'Private build': 'bg-ink-soft',
  Concept: 'border border-ink-soft bg-transparent',
}

export default function StatusTag({ label, inverse = false }: { label: StatusLabel; inverse?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-meta uppercase ${
        inverse ? 'border-line-dark text-paper' : 'border-ink/15 text-ink'
      }`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${inverse && label === 'Live' ? 'bg-[#6FCF97]' : dot[label]}`} />
      {label}
    </span>
  )
}
