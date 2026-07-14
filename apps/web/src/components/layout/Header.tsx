import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ASSETS, ROUTES, SITE } from '@/constants/site'
import { CATEGORIES } from '@/data/places'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-sm font-semibold tracking-wide transition-colors ${
    isActive ? 'text-accent-soft' : 'text-white/90 hover:text-white'
  }`

export function Header() {
  const [open, setOpen] = useState(false)
  const [serviciosOpen, setServiciosOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (headerRef.current && !headerRef.current.contains(target)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-40 bg-ink/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 bg-nav/95 backdrop-blur-sm shadow-md"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to={ROUTES.home} className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img
              src={ASSETS.logo}
              alt={SITE.name}
              className="h-11 w-11 object-contain"
              width={44}
              height={44}
            />
            <span className="font-display text-lg font-semibold leading-tight text-white sm:text-xl">
              {SITE.shortName}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            <NavLink to={ROUTES.home} end className={linkClass}>
              Inicio
            </NavLink>
            <div
              className="relative"
              onMouseEnter={() => setServiciosOpen(true)}
              onMouseLeave={() => setServiciosOpen(false)}
            >
              <button
                type="button"
                className="px-3 py-2 text-sm font-semibold tracking-wide text-white/90 hover:text-white"
                aria-expanded={serviciosOpen}
              >
                Servicios
              </button>
              {serviciosOpen && (
                <div className="absolute left-0 top-full min-w-48 rounded-b-lg bg-nav-deep py-2 shadow-xl">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      to={ROUTES.category(c.slug)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-white"
                    >
                      <img src={c.icon} alt="" className="h-5 w-5" />
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <NavLink to={ROUTES.about} className={linkClass}>
              Quiénes somos
            </NavLink>
            <Link
              to={ROUTES.map}
              className="ml-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-ink transition hover:bg-accent-soft"
            >
              Ver mapa
            </Link>
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menú</span>
            <div className="flex w-5 flex-col gap-1.5">
              <span
                className={`h-0.5 bg-white transition ${open ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span className={`h-0.5 bg-white transition ${open ? 'opacity-0' : ''}`} />
              <span
                className={`h-0.5 bg-white transition ${open ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </div>
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 bg-nav-deep md:hidden">
            <nav className="flex flex-col px-4 py-3">
              <NavLink to={ROUTES.home} end className={linkClass} onClick={() => setOpen(false)}>
                Inicio
              </NavLink>
              <p className="mt-2 px-3 text-xs font-bold uppercase tracking-wider text-accent-soft">
                Servicios
              </p>
              {CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  to={ROUTES.category(c.slug)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-white/90"
                  onClick={() => setOpen(false)}
                >
                  <img src={c.icon} alt="" className="h-5 w-5" />
                  {c.label}
                </Link>
              ))}
              <NavLink to={ROUTES.about} className={linkClass} onClick={() => setOpen(false)}>
                Quiénes somos
              </NavLink>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
