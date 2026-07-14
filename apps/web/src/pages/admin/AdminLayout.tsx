import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/features/auth/AuthProvider'
import { ASSETS, SITE } from '@/constants/site'

export function AdminLayout() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-dvh bg-sand">
      <header className="border-b border-ink/10 bg-nav text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <img src={ASSETS.logo} alt="" className="h-9 w-9 object-contain" />
            <div>
              <p className="text-sm font-bold">Panel de novedades</p>
              <p className="text-xs text-white/70">{SITE.shortName}</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                isActive ? 'font-semibold text-accent-soft' : 'text-white/85 hover:text-white'
              }
            >
              Listado
            </NavLink>
            <NavLink
              to="/admin/nueva"
              className={({ isActive }) =>
                isActive ? 'font-semibold text-accent-soft' : 'text-white/85 hover:text-white'
              }
            >
              Nueva
            </NavLink>
            <Link to="/" className="text-white/85 hover:text-white">
              Ver sitio
            </Link>
            {user && (
              <button
                type="button"
                onClick={() => void signOut()}
                className="rounded-full bg-white/15 px-3 py-1.5 font-semibold hover:bg-white/25"
              >
                Salir
              </button>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
