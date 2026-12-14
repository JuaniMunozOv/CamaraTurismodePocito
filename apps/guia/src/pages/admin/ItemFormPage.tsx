import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ApiError, mediaUrl, saveItem, uploadImage } from '@/lib/api'
import { pinUrl } from '@/lib/geo'
import { Banner } from '@/components/ui'
import { HOURS_SECTIONS, SECTION_SLUGS, type ItemDraft, type SectionSlug } from '@/types'
import { useAdmin } from './admin-context'

const EMPTY = (section: SectionSlug): ItemDraft => ({
  section_slug: section,
  titulo: '',
  descripcion: '',
  imagen_url: '',
  link_url: '',
  lat: '',
  lng: '',
  direccion: '',
  telefono: '',
  notas: '',
  horario: '',
  recomendado: false,
  published: true,
})

export function ItemFormPage() {
  const { id, slug } = useParams()
  const admin = useAdmin()
  const navigate = useNavigate()
  const current = id ? admin.items.find((item) => item.id === id) : undefined
  const initialSection = (current?.section_slug ?? slug ?? 'actividades') as SectionSlug
  const [form, setForm] = useState<ItemDraft>(
    current
      ? {
          section_slug: current.section_slug,
          titulo: current.titulo,
          descripcion: current.descripcion,
          imagen_url: current.imagen_url ?? '',
          link_url: current.link_url ?? '',
          lat: current.lat?.toString() ?? '',
          lng: current.lng?.toString() ?? '',
          direccion: current.direccion ?? '',
          telefono: current.telefono ?? '',
          notas: current.notas ?? '',
          horario: current.horario ?? '',
          recomendado: current.recomendado,
          published: current.published,
        }
      : EMPTY(initialSection),
  )
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const needsHours = HOURS_SECTIONS.has(form.section_slug)

  const set = <K extends keyof ItemDraft>(key: K, value: ItemDraft[K]) => {
    setForm((state) => ({ ...state, [key]: value }))
  }

  const onFile = async (file: File | undefined) => {
    if (!file) return
    setError('')
    try {
      const { url } = await uploadImage(file)
      set('imagen_url', url)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo subir la imagen.')
    }
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (needsHours && !form.horario.trim()) {
      setError('El horario es obligatorio en Dónde comer y Dónde alojarte.')
      return
    }
    setPending(true)
    setError('')
    try {
      await saveItem(current?.id ?? null, {
        ...form,
        lat: form.lat.trim() === '' ? null : Number(form.lat),
        lng: form.lng.trim() === '' ? null : Number(form.lng),
      })
      await admin.reload()
      navigate(`/admin/seccion/${form.section_slug}`, { state: { flash: 'Ficha guardada.' } })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar.')
    } finally {
      setPending(false)
    }
  }

  if (id && !current) return <p>No encontramos esa ficha.</p>

  const lat = Number(form.lat)
  const lng = Number(form.lng)
  const hasCoords = form.lat.trim() !== '' && form.lng.trim() !== '' && Number.isFinite(lat) && Number.isFinite(lng)
  const image = mediaUrl(form.imagen_url)

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="font-display text-3xl">{current ? 'Editar ficha' : 'Nueva ficha'}</h1>
        <Link to={`/admin/seccion/${form.section_slug}`} className="text-sm font-semibold text-clay">
          Volver
        </Link>
      </div>
      {error && <Banner tone="error">{error}</Banner>}

      <label className="block text-sm font-semibold">
        Sección
        <select
          value={form.section_slug}
          onChange={(event) => set('section_slug', event.target.value as SectionSlug)}
          className="mt-1 w-full rounded-xl border border-clay/20 bg-paper px-3 py-2 font-normal"
        >
          {SECTION_SLUGS.filter((entry) => entry !== 'faq').map((entry) => (
            <option key={entry} value={entry}>
              {admin.sections.find((section) => section.slug === entry)?.title ?? entry}
            </option>
          ))}
        </select>
      </label>

      <Text label="Título" value={form.titulo} onChange={(value) => set('titulo', value)} />
      <Area
        label="Descripción"
        hint="**negrita** y [texto](https://...)"
        value={form.descripcion}
        onChange={(value) => set('descripcion', value)}
      />
      <Text
        label={needsHours ? 'Horario (obligatorio)' : 'Horario'}
        hint="Ej. Lun–Vie 9–13 y 17–22 · Sáb 10–00"
        value={form.horario}
        onChange={(value) => set('horario', value)}
      />
      <Text label="Dirección" value={form.direccion} onChange={(value) => set('direccion', value)} />
      <Text label="Teléfono" value={form.telefono} onChange={(value) => set('telefono', value)} />
      <Text label="Enlace (web o Instagram)" value={form.link_url} onChange={(value) => set('link_url', value)} />
      <Area label="Notas" value={form.notas} onChange={(value) => set('notas', value)} />

      <div className="rounded-2xl bg-paper p-4">
        <Text label="URL de la imagen" value={form.imagen_url} onChange={(value) => set('imagen_url', value)} />
        <label className="mt-3 block text-sm font-semibold">
          O subir un archivo
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="mt-1 block font-normal"
            onChange={(event) => void onFile(event.target.files?.[0])}
          />
        </label>
        {image && <img src={image} alt="" className="mt-3 h-40 w-full rounded-xl object-cover" />}
      </div>

      <div className="grid gap-3 rounded-2xl bg-paper p-4 sm:grid-cols-2">
        <Text label="Latitud" value={form.lat} onChange={(value) => set('lat', value)} />
        <Text label="Longitud" value={form.lng} onChange={(value) => set('lng', value)} />
        {hasCoords && (
          <div className="sm:col-span-2">
            <iframe
              title="Vista previa del mapa"
              className="h-52 w-full rounded-xl border-0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`}
            />
            <a className="mt-2 inline-block text-sm font-semibold text-clay" href={pinUrl(lat, lng)} target="_blank" rel="noreferrer">
              Abrir en Google Maps
            </a>
          </div>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          checked={form.recomendado}
          onChange={(event) => set('recomendado', event.target.checked)}
        />
        Recomendado
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(event) => set('published', event.target.checked)}
        />
        Publicado en la guía
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-clay px-5 py-3 font-semibold text-white disabled:opacity-60"
      >
        {pending ? 'Guardando...' : 'Guardar ficha'}
      </button>
    </form>
  )
}

function Text({
  label,
  value,
  onChange,
  hint,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal"
      />
      {hint && <span className="mt-1 block text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}

function Area({
  label,
  value,
  onChange,
  hint,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <textarea
        value={value}
        rows={4}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2 font-normal"
      />
      {hint && <span className="mt-1 block text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}
