import { useEffect, useState } from 'react'
import { NOVEDADES } from '@/data/novedades'
import { formatDateEs } from '@/lib/format'
import { sanitizeNovedadHtml } from '@/lib/sanitizeHtml'
import { isSupabaseConfigured } from '@/lib/supabase'
import { fetchPublishedNovedades } from '@/services/novedades'
import type { Novelty } from '@/types/place'

type NewsItem = Novelty & { imageUrl?: string | null }

function toNovelty(row: {
  id: string
  title: string
  summary: string
  body: string
  image_url: string | null
  published_at: string | null
  created_at: string
}): NewsItem {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    body: row.body,
    imageUrl: row.image_url,
    date: (row.published_at ?? row.created_at).slice(0, 10),
  }
}

export function NewsSection() {
  const [items, setItems] = useState<NewsItem[]>(NOVEDADES)
  const [loaded, setLoaded] = useState(!isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let cancelled = false
    ;(async () => {
      try {
        const rows = await fetchPublishedNovedades()
        if (!cancelled) {
          setItems(rows.length > 0 ? rows.map(toNovelty) : NOVEDADES)
        }
      } catch {
        if (!cancelled) setItems(NOVEDADES)
      } finally {
        if (!cancelled) setLoaded(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="border-y border-ink/10 bg-white/60 py-16" aria-labelledby="novedades-title">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <div className="mx-auto max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-accent">Actualidad</p>
          <h2
            id="novedades-title"
            className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            Novedades
          </h2>
          <p className="mt-3 text-muted">
            Avisos y eventos de la Cámara. Los editores publican desde el panel privado.
          </p>
        </div>

        {!loaded ? (
          <p className="mt-10 text-muted">Cargando novedades…</p>
        ) : (
          <ul
            className={`mx-auto mt-10 grid max-w-3xl gap-6 ${
              items.length > 1 ? 'md:max-w-5xl md:grid-cols-2' : ''
            }`}
          >
            {items.map((n) => (
              <li
                key={n.id}
                className="overflow-hidden rounded-2xl border border-ink/8 bg-sand/80 text-center shadow-sm"
              >
                {n.imageUrl && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-ink/5">
                    <img
                      src={n.imageUrl}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  <time
                    className="text-xs font-semibold uppercase tracking-wide text-nav"
                    dateTime={n.date}
                  >
                    {formatDateEs(n.date)}
                  </time>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{n.title}</h3>
                  <div
                    className="novedad-content mt-3 text-left text-muted"
                    dangerouslySetInnerHTML={{ __html: sanitizeNovedadHtml(n.summary) }}
                  />
                  {n.body?.trim() && (
                    <div
                      className="novedad-content mt-4 border-t border-ink/10 pt-4 text-left text-muted"
                      dangerouslySetInnerHTML={{ __html: sanitizeNovedadHtml(n.body) }}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
