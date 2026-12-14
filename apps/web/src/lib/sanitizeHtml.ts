import DOMPurify from 'dompurify'

const ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'a',
  'span',
  'h2',
  'h3',
  'ul',
  'ol',
  'li',
  'blockquote',
]

const ALLOWED_ATTR = ['href', 'target', 'rel', 'style', 'class']

/** Sanitiza HTML de novedades para mostrar en el sitio sin riesgo XSS */
export function sanitizeNovedadHtml(html: string): string {
  if (!html) return ''
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  })
}

/** Texto plano para previews / validaciones de longitud */
export function stripHtml(html: string): string {
  if (!html) return ''
  const tmp = document.createElement('div')
  tmp.innerHTML = DOMPurify.sanitize(html, { ALLOWED_TAGS: [] })
  return (tmp.textContent || tmp.innerText || '').replace(/\s+/g, ' ').trim()
}
