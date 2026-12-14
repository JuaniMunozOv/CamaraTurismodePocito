import { useCallback, useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { usePageMeta } from '@/lib/meta'
import { ApiError, fetchAdmin, logoutAdmin } from '@/lib/api'
import { ADMIN_KEY } from '@/lib/access'
import { ErrorState, LoadingState } from '@/components/ui'
import { AdminContext, type AdminState } from './admin-context'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold ${
    isActive ? 'bg-clay text-white' : 'text-ink hover:bg-sand'
  }`

export function AdminLayout() {
  const navigate = useNavigate()
  usePageMeta('Panel — Guía de Pocito', true)
  const [data, setData] = useState<Omit<AdminState, 'reload'> | null>(null)
  const [error, setError] = useState('')

  const reload = useCallback(async () => {
    const payload = await fetchAdmin()
    setData(payload)
    setError('')
  }, [])

  useEffect(() => {
    reload().catch((err: unknown) => {
      if (err instanceof ApiError && err.status === 401) {
        navigate('/admin/login', { replace: true })
        return
      }
      setError(err instanceof Error ? err.message : 'No se pudo abrir el panel.')
    })
  }, [navigate, reload])

  const exit = async () => {
    try {
      await logoutAdmin()
    } catch {
      /* la sesión local se borra igual */
    }
    localStorage.removeItem(ADMIN_KEY)
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[240px_1fr]">
        <aside className="border-b border-clay/10 bg-paper lg:border-r lg:border-b-0">
          <div className="px-4 py-4">
            <p className="font-display text-xl">Guía de Pocito</p>
            <p className="text-xs text-muted">Contenido de la guía</p>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col">
            <NavLink to="/admin" end className={linkClass}>
              Textos y mapa
            </NavLink>
            {data?.sections
              .filter((section) => section.slug !== 'faq')
              .map((section) => (
                <NavLink key={section.slug} to={`/admin/seccion/${section.slug}`} className={linkClass}>
                  {section.title}
                </NavLink>
              ))}
            <NavLink to="/admin/faq" className={linkClass}>
              Preguntas frecuentes
            </NavLink>
            <NavLink to="/guia" className={linkClass}>
              Ver la guía
            </NavLink>
          </nav>
        </aside>
        <div>
          <header className="flex items-center justify-end gap-3 border-b border-clay/10 px-4 py-3">
            <button type="button" onClick={exit} className="text-sm font-semibold text-clay">
              Salir
            </button>
          </header>
          <main className="px-4 py-5">
            {error && <ErrorState message={error} onRetry={() => void reload()} />}
            {!error && !data && <LoadingState label="Abriendo el panel..." />}
            {data && (
              <AdminContext.Provider value={{ ...data, reload }}>
                <Outlet />
              </AdminContext.Provider>
            )}
          </main>
      </div>
    </div>
  )
}
