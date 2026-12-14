import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { RichTextEditor } from '@/components/admin/RichTextEditor'
import { stripHtml } from '@/lib/sanitizeHtml'
import {
  createNovedad,
  fetchNovedadById,
  updateNovedad,
  uploadNovedadImage,
} from '@/services/novedades'

type FormState = {
  title: string
  summary: string
  body: string
  image_url: string
  published: boolean
}

const empty: FormState = {
  title: '',
  summary: '',
  body: '',
  image_url: '',
  published: false,
}

export function AdminNovedadFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [form, setForm] = useState<FormState>(empty)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    ;(async () => {
      try {
        const row = await fetchNovedadById(id)
        if (!row) {
          setError('No se encontró la novedad')
          return
        }
        if (!cancelled) {
          setForm({
            title: row.title,
            summary: row.summary,
            body: row.body,
            image_url: row.image_url ?? '',
            published: row.published,
          })
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Error al cargar')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [id])

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  async function onUpload(file: File | null) {
    if (!file) return
    setUploading(true)
    setError(null)
    try {
      const url = await uploadNovedadImage(file)
      setField('image_url', url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al subir imagen')
    } finally {
      setUploading(false)
    }
  }

  async function onSubmit(e: FormEvent, publish?: boolean) {
    e.preventDefault()
    setSaving(true)
    setError(null)

    const title = form.title.trim()
    const summary = form.summary.trim()
    const body = form.body.trim()
    const plainSummary = stripHtml(summary)

    if (title.length < 3) {
      setError('El título debe tener al menos 3 caracteres.')
      setSaving(false)
      return
    }
    if (plainSummary.length < 3) {
      setError('El resumen debe tener al menos 3 caracteres de texto.')
      setSaving(false)
      return
    }

    const payload = {
      title,
      summary,
      body,
      image_url: form.image_url.trim() || null,
      published: publish ?? form.published,
    }
    try {
      if (isEdit && id) {
        await updateNovedad(id, payload)
      } else {
        await createNovedad(payload)
      }
      navigate('/admin')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-muted">Cargando…</p>
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <Link to="/admin" className="text-sm font-semibold text-nav hover:underline">
          ← Volver al listado
        </Link>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
          {isEdit ? 'Editar novedad' : 'Nueva novedad'}
        </h1>
      </div>

      <form
        onSubmit={(e) => void onSubmit(e)}
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5"
      >
        <label className="block text-sm font-semibold text-ink">
          Título *
          <input
            required
            minLength={3}
            maxLength={160}
            value={form.title}
            onChange={(e) => setField('title', e.target.value)}
            className="mt-1 w-full rounded-lg border border-ink/15 bg-sand/40 px-3 py-2 font-normal outline-none focus:ring-2 focus:ring-nav"
          />
        </label>

        <RichTextEditor
          label="Resumen (aparece en la portada) *"
          value={form.summary}
          onChange={(html) => setField('summary', html)}
          placeholder="Resumen con formato, enlaces, etc."
          minHeight="6rem"
        />

        <RichTextEditor
          label="Texto completo (opcional)"
          value={form.body}
          onChange={(html) => setField('body', html)}
          placeholder="Detalle de la novedad…"
          minHeight="10rem"
        />

        <div>
          <p className="text-sm font-semibold text-ink">Imagen de portada</p>
          <p className="mt-1 text-xs font-normal text-muted">
            Subí un archivo (JPG/PNG/WebP/GIF, máx. 3 MB) o pegá una URL pública.
          </p>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
            className="mt-2 block w-full text-sm font-normal text-muted"
            disabled={uploading}
            onChange={(e) => void onUpload(e.target.files?.[0] ?? null)}
          />
          <label className="mt-3 block text-sm font-semibold text-ink">
            O URL de imagen
            <input
              type="url"
              placeholder="https://…"
              value={form.image_url}
              onChange={(e) => setField('image_url', e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-sand/40 px-3 py-2 font-normal outline-none focus:ring-2 focus:ring-nav"
            />
          </label>
          {uploading && <p className="mt-1 text-sm font-normal text-muted">Subiendo…</p>}
          {form.image_url && (
            <img
              src={form.image_url}
              alt="Vista previa"
              className="mt-3 max-h-48 w-full rounded-lg object-cover"
              onError={() =>
                setError('La imagen no se pudo cargar. Revisá la URL o volvé a subir el archivo.')
              }
            />
          )}
        </div>

        <label className="flex items-center gap-2 text-sm font-semibold text-ink">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setField('published', e.target.checked)}
            className="h-4 w-4 accent-nav"
          />
          Publicar en el sitio (si no, queda como borrador)
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-nav px-5 py-2.5 text-sm font-bold text-white hover:bg-nav-deep disabled:opacity-50"
          >
            {saving ? 'Guardando…' : 'Guardar'}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={(e) => void onSubmit(e, true)}
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink hover:bg-accent-soft disabled:opacity-50"
          >
            Guardar y publicar
          </button>
        </div>
      </form>
    </div>
  )
}
