import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthProvider'
import { ASSETS, SITE } from '@/constants/site'

export function AdminLoginPage() {
  const { signIn, user, loading, configured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  if (!loading && user) {
    return <Navigate to={from} replace />
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      await signIn(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-sand px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md ring-1 ring-ink/5">
        <div className="mb-6 flex flex-col items-center text-center">
          <img src={ASSETS.logo} alt="" className="mb-3 h-16 w-16 object-contain" />
          <h1 className="font-display text-2xl font-semibold text-ink">Acceso editores</h1>
          <p className="mt-1 text-sm text-muted">{SITE.name}</p>
        </div>

        {!configured && (
          <p className="mb-4 rounded-lg bg-accent/20 px-3 py-2 text-sm text-ink">
            Configurá <code>.env</code> con las claves de Supabase antes de entrar.
          </p>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-left text-sm font-semibold text-ink">
            Correo
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-sand/40 px-3 py-2 font-normal outline-none ring-nav focus:ring-2"
            />
          </label>
          <label className="block text-left text-sm font-semibold text-ink">
            Contraseña
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-sand/40 px-3 py-2 font-normal outline-none ring-nav focus:ring-2"
            />
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || !configured}
            className="w-full rounded-full bg-nav px-4 py-2.5 text-sm font-bold text-white transition hover:bg-nav-deep disabled:opacity-50"
          >
            {submitting ? 'Ingresando…' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  )
}
