/** Utilidades compartidas */

export function formatDateEs(iso: string) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso))
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, '')}`
}
