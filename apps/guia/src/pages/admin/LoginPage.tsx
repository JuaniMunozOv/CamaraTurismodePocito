import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { ApiError, loginAdmin } from '@/lib/api'
import { ADMIN_KEY } from '@/lib/access'
import { usePageMeta } from '@/lib/meta'

export function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const existing = localStorage.getItem(ADMIN_KEY)
  usePageMeta('Entrar al panel — Guía de Pocito', true)

  if (existing) return <Navigate to="/admin" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setPending(true)
    setError('')
    try {
      const { token } = await loginAdmin(username.trim(), password)
      localStorage.setItem(ADMIN_KEY, token)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo entrar.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
        <form onSubmit={submit} className="w-full max-w-sm rounded-3xl bg-paper p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive">Guía de Pocito</p>
          <h1 className="mt-2 font-display text-3xl">Panel de gestión</h1>
          <label className="mt-6 block text-sm font-semibold" htmlFor="user">
            Usuario
          </label>
          <input
            id="user"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-3"
            autoComplete="username"
          />
          <label className="mt-4 block text-sm font-semibold" htmlFor="pass">
            Contraseña
          </label>
          <input
            id="pass"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 w-full rounded-xl border border-clay/20 px-3 py-3"
            autoComplete="current-password"
          />
          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={pending}
            className="mt-5 w-full rounded-xl bg-clay py-3 font-semibold text-white disabled:opacity-60"
          >
            {pending ? 'Entrando...' : 'Entrar'}
          </button>
      </form>
    </div>
  )
}
