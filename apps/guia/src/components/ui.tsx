import type { ReactNode } from 'react'
import {
  BedDouble,
  CircleHelp,
  Landmark,
  Leaf,
  Trees,
  UtensilsCrossed,
  Wine,
  type LucideIcon,
} from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  trees: Trees,
  landmark: Landmark,
  utensils: UtensilsCrossed,
  help: CircleHelp,
  bed: BedDouble,
  wine: Wine,
  leaf: Leaf,
}

export function SectionIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? CircleHelp
  return <Icon className={className} aria-hidden />
}

function safeHref(href: string) {
  return /^(https?:|mailto:)/i.test(href) ? href : null
}

/** Negrita con **texto** y enlaces [texto](https://...). */
export function RichText({ text, className = '' }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\n+/)
  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="mb-3 whitespace-pre-line leading-relaxed text-muted last:mb-0">
          {paragraph.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, partIndex) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIndex} className="font-semibold text-ink">
                  {part.slice(2, -2)}
                </strong>
              )
            }
            const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
            const href = link ? safeHref(link[2]) : null
            if (link && href) {
              return (
                <a
                  key={partIndex}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-clay underline decoration-peach underline-offset-2"
                >
                  {link[1]}
                </a>
              )
            }
            return <span key={partIndex}>{part}</span>
          })}
        </p>
      ))}
    </div>
  )
}

export function LoadingState({ label = 'Cargando la guía...' }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center text-muted">
      <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-peach border-t-clay" />
      <p>{label}</p>
    </div>
  )
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-clay/20 bg-paper p-6 text-center">
      <p className="text-ink">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-clay px-4 py-2 font-semibold text-white"
        >
          Reintentar
        </button>
      )}
    </div>
  )
}

export function Banner({
  tone,
  children,
}: {
  tone: 'ok' | 'error'
  children: ReactNode
}) {
  return (
    <p
      className={`rounded-xl px-4 py-3 text-sm ${
        tone === 'ok' ? 'bg-olive/10 text-olive' : 'bg-red-50 text-red-800'
      }`}
      role="status"
    >
      {children}
    </p>
  )
}
