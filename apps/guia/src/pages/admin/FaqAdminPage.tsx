import { useState, type FormEvent } from 'react'
import { ApiError, moveFaq, removeFaq, saveFaq, saveSection } from '@/lib/api'
import { Banner } from '@/components/ui'
import { useAdmin } from './admin-context'

export function FaqAdminPage() {
  const admin = useAdmin()
  const section = admin.sections.find((entry) => entry.slug === 'faq')
  const [title, setTitle] = useState(section?.title ?? 'Preguntas frecuentes')
  const [description, setDescription] = useState(section?.description ?? '')
  const [published, setPublished] = useState(section?.published ?? true)
  const [pregunta, setPregunta] = useState('')
  const [respuesta, setRespuesta] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const saveIntro = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    try {
      await saveSection('faq', { title, description, published })
      await admin.reload()
      setMessage('Sección actualizada.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar la sección.')
    }
  }

  const saveQuestion = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    try {
      await saveFaq(editing, { pregunta, respuesta, published: true })
      await admin.reload()
      setPregunta('')
      setRespuesta('')
      setEditing(null)
      setMessage(editing ? 'Pregunta actualizada.' : 'Pregunta publicada.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar la pregunta.')
    }
  }

  const startEdit = (id: string) => {
    const faq = admin.faq.find((entry) => entry.id === id)
    if (!faq) return
    setEditing(id)
    setPregunta(faq.pregunta)
    setRespuesta(faq.respuesta)
  }

  const remove = async (id: string) => {
    if (!window.confirm('¿Eliminar esta pregunta?')) return
    setError('')
    try {
      await removeFaq(id)
      await admin.reload()
      setMessage('Pregunta eliminada.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo eliminar.')
    }
  }

  const move = async (id: string, direction: 'up' | 'down') => {
    try {
      await moveFaq(id, direction)
      await admin.reload()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo reordenar.')
    }
  }

  const toggle = async (id: string, next: boolean) => {
    const faq = admin.faq.find((entry) => entry.id === id)
    if (!faq) return
    try {
      await saveFaq(id, { pregunta: faq.pregunta, respuesta: faq.respuesta, published: next })
      await admin.reload()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo cambiar la visibilidad.')
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="font-display text-3xl">Preguntas frecuentes</h1>
      {message && <Banner tone="ok">{message}</Banner>}
      {error && <Banner tone="error">{error}</Banner>}

      <form onSubmit={saveIntro} className="space-y-3 rounded-2xl bg-paper p-4">
        <label className="block text-sm font-semibold">
          Título en el hub
          <input value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal" />
        </label>
        <label className="block text-sm font-semibold">
          Texto de la sección
          <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal" />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} />
          Visible en la guía
        </label>
        <button type="submit" className="rounded-xl bg-olive px-4 py-2 text-sm font-semibold text-white">
          Guardar sección
        </button>
      </form>

      <form onSubmit={saveQuestion} className="space-y-3 rounded-2xl bg-paper p-4">
        <h2 className="font-semibold">{editing ? 'Editar pregunta' : 'Nueva pregunta'}</h2>
        <label className="block text-sm font-semibold">
          Pregunta
          <input value={pregunta} onChange={(event) => setPregunta(event.target.value)} className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal" />
        </label>
        <label className="block text-sm font-semibold">
          Respuesta
          <textarea value={respuesta} onChange={(event) => setRespuesta(event.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal" />
        </label>
        <p className="text-xs text-muted">Podés usar **negrita** y [texto](https://...).</p>
        <div className="flex gap-2">
          <button type="submit" className="rounded-xl bg-clay px-4 py-2 text-sm font-semibold text-white">
            {editing ? 'Actualizar' : 'Publicar'}
          </button>
          {editing && (
            <button
              type="button"
              className="text-sm font-semibold"
              onClick={() => {
                setEditing(null)
                setPregunta('')
                setRespuesta('')
              }}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <ul className="space-y-2">
        {admin.faq.map((faq, index) => (
          <li key={faq.id} className="rounded-2xl bg-paper px-3 py-3">
            <p className="font-semibold">
              {faq.pregunta} {!faq.published && <span className="text-xs text-clay">Oculta</span>}
            </p>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{faq.respuesta}</p>
            <div className="mt-2 flex flex-wrap gap-3 text-sm">
              <button type="button" disabled={index === 0} onClick={() => move(faq.id, 'up')} className="disabled:opacity-30">
                Subir
              </button>
              <button
                type="button"
                disabled={index === admin.faq.length - 1}
                onClick={() => move(faq.id, 'down')}
                className="disabled:opacity-30"
              >
                Bajar
              </button>
              <button type="button" className="font-semibold text-clay" onClick={() => startEdit(faq.id)}>
                Editar
              </button>
              <button type="button" onClick={() => toggle(faq.id, !faq.published)}>
                {faq.published ? 'Ocultar' : 'Publicar'}
              </button>
              <button type="button" className="text-red-700" onClick={() => remove(faq.id)}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
