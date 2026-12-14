# Guía turística de Pocito

Ebook para visitantes (no es el sitio institucional) y panel para editar todo el contenido sin tocar código.

| Qué | Dónde |
| --- | --- |
| Guía pública | http://localhost:5174/#/ |
| Panel | http://localhost:5174/#/admin/login |
| API | http://localhost:4010 |

Secciones: actividades al aire libre, puntos históricos y culturales, dónde comer, preguntas frecuentes, dónde alojarte, ruta del vino y ruta del olivo. Comer y alojar muestran horario. “Cómo llegar” sale desde el punto de referencia (por defecto Plaza Libertad, Villa Aberastain), editable en el panel.

Los lugares iniciales salen del directorio del sitio. Donde no había un horario publicado, la ficha dice **A confirmar con el local** para completarlo en el panel.

## Correr en local

En dos terminales:

```bash
cd apps/guia-api
cp .env.example .env
npm install
npm run dev
```

```bash
cd apps/guia
npm install
npm run dev
```

Acceso local del panel: usuario `admin`, contraseña `pocito-admin`.

## Qué puede hacer el panel

- Crear, editar, eliminar y reordenar fichas de todas las secciones.
- Cargar horario, coordenadas, enlace, teléfono y una imagen (URL o archivo).
- Publicar u ocultar cada ficha.
- Editar la portada, el hub y el punto desde el que se miden las distancias.
- Editar las preguntas frecuentes.
- Dejar la guía pública o generar un enlace privado (`?acceso=...`). Quien entra con ese enlace queda habilitado en ese navegador.

Los cambios aparecen al recargar la guía. No hace falta volver a buildear el frontend.

## Publicar

La API usa un archivo SQLite (`apps/guia-api/data/guia.sqlite`) y la carpeta `uploads/`. Necesita un servidor con disco persistente (Railway, Fly.io o un VPS). No la despliegues en una función serverless: el archivo se pierde en cada arranque.

1. Cambiá `ADMIN_PASSWORD` y `ADMIN_USER` en el entorno.
2. Build del frontend: `cd apps/guia && npm run build`.
3. En la API, `SERVE_STATIC=1` sirve `apps/guia/dist` junto con `/api`.
4. `cd apps/guia-api && npm run build && npm start`.

La guía usa hash (`/#/guia`, `/#/admin`) y `base: './'`, así que también puede vivir en una subcarpeta de Apache sin rewrite.

Si el frontend y la API van en dominios distintos, definí `VITE_API_URL` al buildear la guía (por ejemplo `https://api.tudominio.com`).

Enlaces:

- Guía: `https://tu-dominio/#/`
- Panel: `https://tu-dominio/#/admin/login`
- Si la hiciste privada: `https://tu-dominio/?acceso=TOKEN#/`
