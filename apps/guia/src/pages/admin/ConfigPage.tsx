import { useState, type FormEvent } from 'react'
import { ApiError, clearAccess, rotateAccess, saveConfig } from '@/lib/api'
import { publicGuideLink } from '@/lib/access'
import { pinUrl } from '@/lib/geo'
import { Banner } from '@/components/ui'
import { useAdmin } from './admin-context'

type ConfigForm = {
  brand_name: string
  welcome_kicker: string
  welcome_title: string
  welcome_text: string
  hub_kicker: string
  hub_title: string
  hub_text: string
  origin_name: string
  origin_address: string
  origin_lat: string
  origin_lng: string
  origin_maps_query: string
  site_url: string
  instagram_url: string
  access_token: string
}

export function ConfigPage() {
  const admin = useAdmin()
  const [form, setForm] = useState<ConfigForm>({
    brand_name: admin.config.brand_name,
    welcome_kicker: admin.config.welcome_kicker,
    welcome_title: admin.config.welcome_title,
    welcome_text: admin.config.welcome_text,
    hub_kicker: admin.config.hub_kicker,
    hub_title: admin.config.hub_title,
    hub_text: admin.config.hub_text,
    origin_name: admin.config.origin_name,
    origin_address: admin.config.origin_address,
    origin_lat: String(admin.config.origin_lat),
    origin_lng: String(admin.config.origin_lng),
    origin_maps_query: admin.config.origin_maps_query,
    site_url: admin.config.site_url,
    instagram_url: admin.config.instagram_url,
    access_token: admin.config.access_token,
  })
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const set = (key: keyof ConfigForm, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setPending(true)
    setError('')
    setMessage('')
    try {
      await saveConfig({
        ...form,
        origin_lat: Number(form.origin_lat),
        origin_lng: Number(form.origin_lng),
      })
      await admin.reload()
      setMessage('Textos y punto de referencia guardados.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar.')
    } finally {
      setPending(false)
    }
  }

  const rotate = async () => {
    setError('')
    try {
      const { access_token } = await rotateAccess()
      setForm((current) => ({ ...current, access_token }))
      await admin.reload()
      setMessage('Listo. Copiá el enlace nuevo: el anterior dejó de servir.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo generar el acceso.')
    }
  }

  const openGuide = async () => {
    setError('')
    try {
      await clearAccess()
      setForm((current) => ({ ...current, access_token: '' }))
      await admin.reload()
      setMessage('La guía quedó pública. Cualquiera con el link puede verla.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo abrir la guía.')
    }
  }

  const lat = Number(form.origin_lat)
  const lng = Number(form.origin_lng)
  const preview = Number.isFinite(lat) && Number.isFinite(lng)

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-3xl">Textos y punto de referencia</h1>
        <p className="mt-2 text-sm text-muted">
          La portada, el hub y el origen de “Cómo llegar”. Los cambios se ven en la guía sin volver a publicar el sitio.
        </p>
      </div>
      {message && <Banner tone="ok">{message}</Banner>}
      {error && <Banner tone="error">{error}</Banner>}

      <fieldset className="space-y-3 rounded-2xl bg-paper p-4">
        <legend className="px-1 font-semibold">Portada</legend>
        <Field label="Marca" value={form.brand_name} onChange={(value) => set('brand_name', value)} />
        <Field label="Antetítulo" value={form.welcome_kicker} onChange={(value) => set('welcome_kicker', value)} />
        <Field label="Título" value={form.welcome_title} onChange={(value) => set('welcome_title', value)} />
        <Area label="Texto" value={form.welcome_text} onChange={(value) => set('welcome_text', value)} />
      </fieldset>

      <fieldset className="space-y-3 rounded-2xl bg-paper p-4">
        <legend className="px-1 font-semibold">Hub</legend>
        <Field label="Antetítulo" value={form.hub_kicker} onChange={(value) => set('hub_kicker', value)} />
        <Field label="Título" value={form.hub_title} onChange={(value) => set('hub_title', value)} />
        <Area label="Texto" value={form.hub_text} onChange={(value) => set('hub_text', value)} />
        <Field label="Sitio web" value={form.site_url} onChange={(value) => set('site_url', value)} />
        <Field label="Instagram" value={form.instagram_url} onChange={(value) => set('instagram_url', value)} />
      </fieldset>

      <fieldset className="space-y-3 rounded-2xl bg-paper p-4">
        <legend className="px-1 font-semibold">Desde dónde se calculan las distancias</legend>
        <Field label="Nombre" value={form.origin_name} onChange={(value) => set('origin_name', value)} />
        <Field label="Dirección" value={form.origin_address} onChange={(value) => set('origin_address', value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Latitud" value={form.origin_lat} onChange={(value) => set('origin_lat', value)} />
          <Field label="Longitud" value={form.origin_lng} onChange={(value) => set('origin_lng', value)} />
        </div>
        <Field
          label="Búsqueda en Google Maps"
          value={form.origin_maps_query}
          onChange={(value) => set('origin_maps_query', value)}
        />
        {preview && (
          <p className="text-sm">
            <a className="font-semibold text-clay" href={pinUrl(lat, lng)} target="_blank" rel="noreferrer">
              Ver el punto en Google Maps
            </a>
          </p>
        )}
      </fieldset>

      <fieldset className="space-y-3 rounded-2xl bg-paper p-4">
        <legend className="px-1 font-semibold">Acceso de la guía</legend>
        <p className="text-sm text-muted">
          {form.access_token
            ? 'Hoy la guía pide este enlace. Quien no lo tenga ve la pantalla de bloqueo.'
            : 'Hoy la guía es pública.'}
        </p>
        {form.access_token && (
          <p className="break-all rounded-xl bg-sand px-3 py-2 text-sm">{publicGuideLink(form.access_token)}</p>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={rotate} className="rounded-xl bg-olive px-4 py-2 text-sm font-semibold text-white">
            {form.access_token ? 'Generar otro enlace' : 'Hacerla privada'}
          </button>
          {form.access_token && (
            <button type="button" onClick={openGuide} className="rounded-xl border border-clay/20 px-4 py-2 text-sm font-semibold">
              Dejarla pública
            </button>
          )}
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-clay px-5 py-3 font-semibold text-white disabled:opacity-60"
      >
        {pending ? 'Guardando...' : 'Guardar'}
      </button>
    </form>
  )
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2"
      />
    </label>
  )
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="block text-sm">
      <span className="font-semibold">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-2"
      />
    </label>
  )
}
