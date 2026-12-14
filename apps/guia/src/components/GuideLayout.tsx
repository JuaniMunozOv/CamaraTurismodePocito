import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

interface GuideLayoutProps {
  children: ReactNode
  brand: string
  backTo?: string
  backLabel?: string
}

export function GuideLayout({ children, brand, backTo, backLabel = 'Volver' }: GuideLayoutProps) {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-clay/10 bg-sand/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          {backTo ? (
            <Link
              to={backTo}
              className="inline-flex items-center gap-1 text-sm font-semibold text-clay"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </Link>
          ) : (
            <Link to="/" className="flex items-center gap-2">
              <img src="./images/logo.png" alt="" className="h-9 w-9 object-contain" />
              <span className="font-display text-lg leading-none text-ink">{brand}</span>
            </Link>
          )}
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </div>
  )
}
