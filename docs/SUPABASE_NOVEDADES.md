# Panel de novedades (Supabase)

SQL canónico del monorepo: [`../supabase/schema.sql`](../supabase/schema.sql)

## 1. Crear / abrir proyecto en Supabase

1. https://supabase.com → tu proyecto
2. Settings → API → copiá **Project URL** y **anon public** key

## 2. Variables en la app

```bash
cd apps/web
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

En **Vercel** (Project → Settings → Environment Variables) las mismas dos, con Root Directory `apps/web`.

## 3. Ejecutar el esquema SQL

Supabase → **SQL Editor** → pegá y corré `supabase/schema.sql`.

## 4. Usuario editor

1. Authentication → Providers → Email ON
2. Desactivar sign ups públicos
3. Users → Add user (email + contraseña)
4. URL Configuration: `http://localhost:5173` + dominio Vercel / `turismopocito.com`

## 5. Usar el panel

- Local: http://localhost:5173/admin/login
- Producción: https://tu-dominio/admin/login

Solo novedades **publicadas** se ven en la portada.
