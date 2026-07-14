import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/site'
import { CATEGORIES } from '@/data/places'

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16" aria-labelledby="rubros-title">
      <div className="mx-auto max-w-2xl text-center">
        <h2 id="rubros-title" className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Explorá Pocito
        </h2>
        <p className="mt-3 text-muted">
          Bodegas, olivares, mesas y rincones para quedarte. Elegí un rubro y conocé a nuestros
          asociados.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            to={ROUTES.category(cat.slug)}
            className="group relative overflow-hidden rounded-2xl bg-nav p-5 text-white shadow-md transition hover:-translate-y-0.5 hover:bg-nav-deep"
          >
            <img
              src={cat.icon}
              alt=""
              className="mb-4 h-12 w-12 object-contain drop-shadow transition group-hover:scale-110"
            />
            <h3 className="font-display text-xl font-semibold">{cat.label}</h3>
            <p className="mt-1 text-sm text-white/80">{cat.short}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
