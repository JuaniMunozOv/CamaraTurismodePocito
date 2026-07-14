import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthProvider'

export function RequireAuth() {
  const { user, loading, configured } = useAuth()
  const location = useLocation()

  if (!configured) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink">Falta configurar Supabase</h1>
        <p className="mt-3 text-muted">
          Copiá <code className="rounded bg-sand px-1">.env.example</code> a{' '}
          <code className="rounded bg-sand px-1">.env</code>, completá la URL y la anon key, y
          reiniciá el servidor.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-muted">
        Comprobando sesión…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}
