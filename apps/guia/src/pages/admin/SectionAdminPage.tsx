import { useState, type FormEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ApiError, moveItem, removeItem, saveSection } from '@/lib/api'
import { Banner } from '@/components/ui'
import { HOURS_SECTIONS, type SectionSlug } from '@/types'
import { useAdmin } from './admin-context'

export function SectionAdminPage() {
  const { slug = '' } = useParams()
  const location = useLocation()
  const admin = useAdmin()
  const section = admin.sections.find((entry) => entry.slug === slug)
  const items = admin.items
    .filter((item) => item.section_slug === slug)
    .sort((a, b) => a.sort_order - b.sort_order)
  const [title, setTitle] = useState(section?.title ?? '')
  const [description, setDescription] = useState(section?.description ?? '')
  const [published, setPublished] = useState(section?.published ?? true)
  const [message, setMessage] = useState(
    () => (location.state as { flash?: string } | null)?.flash ?? '',
  )
  const [error, setError] = useState('')

  if (!section) return <p>Esa sección no existe.</p>

  const saveIntro = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    try {
      await saveSection(section.slug, { title, description, published })
      await admin.reload()
      setMessage('Sección actualizada.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar la sección.')
    }
  }

  const move = async (id: string, direction: 'up' | 'down') => {
    setError('')
    try {
      await moveItem(id, direction)
      await admin.reload()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo reordenar.')
    }
  }

  const remove = async (id: string, titulo: string) => {
    if (!window.confirm(`¿Eliminar “${titulo}”?`)) return
    setError('')
    try {
      await removeItem(id)
      await admin.reload()
      setMessage('Ficha eliminada.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo eliminar.')
    }
  }

  const hours = HOURS_SECTIONS.has(section.slug as SectionSlug)

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl">{section.title}</h1>
        <Link
          to={`/admin/seccion/${section.slug}/nuevo`}
          className="rounded-xl bg-clay px-4 py-2 text-sm font-semibold text-white"
        >
          Nueva ficha
        </Link>
      </div>
      {message && <Banner tone="ok">{message}</Banner>}
      {error && <Banner tone="error">{error}</Banner>}
      {hours && (
        <p className="text-sm text-muted">
          En la guía, esta sección se ordena por cercanía al punto de referencia. El horario es obligatorio.
        </p>
      )}

      <form onSubmit={saveIntro} className="space-y-3 rounded-2xl bg-paper p-4">
        <label className="block text-sm font-semibold">
          Título en el hub
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal"
          />
        </label>
        <label className="block text-sm font-semibold">
          Texto de la sección
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal"
          />
        </label>
        <p className="text-xs text-muted">Podés usar **negrita** y [texto](https://...).</p>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
          Visible en la guía
        </label>
        <button type="submit" className="rounded-xl bg-olive px-4 py-2 text-sm font-semibold text-white">
          Guardar sección
        </button>
      </form>

      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={item.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-paper px-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">
                {item.titulo}{' '}
                {!item.published && <span className="text-xs font-bold text-clay">Borrador</span>}
              </p>
              {item.horario && <p className="text-sm text-muted">{item.horario}</p>}
            </div>
            <button type="button" disabled={index === 0} onClick={() => move(item.id, 'up')} className="text-sm disabled:opacity-30">
              Subir
            </button>
            <button
              type="button"
              disabled={index === items.length - 1}
              onClick={() => move(item.id, 'down')}
              className="text-sm disabled:opacity-30"
            >
              Bajar
            </button>
            <Link to={`/admin/item/${item.id}`} className="text-sm font-semibold text-clay">
              Editar
            </Link>
            <button type="button" onClick={() => remove(item.id, item.titulo)} className="text-sm text-red-700">
              Eliminar
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="text-sm text-muted">Todavía no hay fichas.</li>}
      </ul>
    </div>
  )
}
