import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteNovedad, fetchAllNovedades, updateNovedad } from '@/services/novedades'
import type { NovedadRow } from '@/types/database'
import { formatDateEs } from '@/lib/format'

export function AdminNovedadesPage() {
  const [items, setItems] = useState<NovedadRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      setItems(await fetchAllNovedades())
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function togglePublished(item: NovedadRow) {
    setBusyId(item.id)
    try {
      await updateNovedad(item.id, { published: !item.published })
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo actualizar')
    } finally {
      setBusyId(null)
    }
  }

  async function remove(item: NovedadRow) {
    if (!window.confirm(`¿Eliminar “${item.title}”? Esta acción no se puede deshacer.`)) return
    setBusyId(item.id)
    try {
      await deleteNovedad(item.id)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink">Novedades</h1>
          <p className="mt-1 text-sm text-muted">
            Creá, editá y publicá contenido para la portada del sitio.
          </p>
        </div>
        <Link
          to="/admin/nueva"
          className="rounded-full bg-nav px-5 py-2.5 text-sm font-bold text-white hover:bg-nav-deep"
        >
          + Nueva novedad
        </Link>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
      )}

      {loading ? (
        <p className="text-muted">Cargando…</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/20 bg-white p-10 text-center">
          <p className="text-muted">Todavía no hay novedades.</p>
          <Link to="/admin/nueva" className="mt-3 inline-block font-semibold text-nav underline">
            Crear la primera
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-ink/5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-display text-xl font-semibold text-ink">
                    {item.title}
                  </h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      item.published
                        ? 'bg-olive/15 text-olive'
                        : 'bg-ink/10 text-muted'
                    }`}
                  >
                    {item.published ? 'Publicada' : 'Borrador'}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted">{item.summary}</p>
                <p className="mt-1 text-xs text-muted">
                  Actualizada: {formatDateEs(item.updated_at.slice(0, 10))}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to={`/admin/editar/${item.id}`}
                  className="rounded-full border border-ink/15 px-3 py-1.5 text-sm font-semibold text-ink hover:bg-sand"
                >
                  Editar
                </Link>
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => void togglePublished(item)}
                  className="rounded-full border border-nav/30 px-3 py-1.5 text-sm font-semibold text-nav hover:bg-nav/5 disabled:opacity-50"
                >
                  {item.published ? 'Despublicar' : 'Publicar'}
                </button>
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => void remove(item)}
                  className="rounded-full border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
