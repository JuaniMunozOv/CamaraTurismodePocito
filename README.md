# Cámara de Turismo de Pocito

Repositorio del portal **turismopocito.com**.

| Pieza | Ubicación |
|--------|-----------|
| Sitio React (producción) | [`apps/web`](apps/web) |
| Guía turística (ebook + panel) | [`apps/guia`](apps/guia) y API en [`apps/guia-api`](apps/guia-api) |
| SQL / Supabase | [`supabase/schema.sql`](supabase/schema.sql) |
| Docs (panel, setup) | [`docs/`](docs) |
| Propuestas Word | [`docs/propuestas/`](docs/propuestas) |
| Sitio HTML anterior | [`archive/static-v1/`](archive/static-v1) (solo referencia) |

---

## Stack actual

- React 19 + Vite + TypeScript + Tailwind
- React Router + Leaflet
- Supabase (auth + novedades + storage)
- Deploy recomendado: **Vercel**

---

## Desarrollo local

```bash
cd apps/web
cp .env.example .env   # completar VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```

- Sitio: http://localhost:5173  
- Panel: http://localhost:5173/admin/login  

Guía Supabase: [`docs/SUPABASE_NOVEDADES.md`](docs/SUPABASE_NOVEDADES.md)

---

## Desplegar TODO el repo en Vercel

1. [vercel.com](https://vercel.com) → **Add New Project** → Importar este repo de GitHub.
2. Configuración del proyecto:
   - **Root Directory:** `apps/web`  ← importante
   - Framework: Vite (auto)
   - Build: `npm run build`
   - Output: `dist`
3. **Environment Variables** (Production + Preview):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy.
5. Domains → agregar `turismopocito.com` y `www` (DNS según indique Vercel).
6. En Supabase → Authentication → URL Configuration, agregar la URL de Vercel y el dominio.

Cada push a `main` vuelve a desplegar solo.

> El HTML viejo en `archive/` **no** se publica. Producción = `apps/web`.

---

## Estructura

```
CamaraTurismodePocito/
├── apps/
│   ├── web/                 # Sitio institucional (Vercel)
│   ├── guia/                # Ebook + panel
│   └── guia-api/            # API Express + SQLite
├── supabase/
│   └── schema.sql           # Tabla novedades + RLS + storage
├── docs/
│   ├── SUPABASE_NOVEDADES.md
│   └── propuestas/          # Documentos comerciales
├── archive/
│   └── static-v1/           # Sitio HTML legacy (no deploy)
├── .gitignore
└── README.md
```

---

## Guía turística (ebook)

Es una app aparte del sitio institucional: se comparte por link o QR. El panel de novedades sigue en `apps/web` (`/admin`). El contenido de la guía se edita en su propio panel y queda guardado en SQLite, sin redeploy.

Manual completo: [`apps/guia/README.md`](apps/guia/README.md).

```bash
cd apps/guia-api && cp .env.example .env && npm install && npm run dev
cd apps/guia && npm install && npm run dev
```

- Guía: http://localhost:5174/#/
- Panel: http://localhost:5174/#/admin/login  
  Usuario `admin` / contraseña `pocito-admin` (cambiala en `apps/guia-api/.env` antes de publicar).
