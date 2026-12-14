export const ACCESS_KEY = 'pocito-guia-acceso'
export const ADMIN_KEY = 'pocito-guia-admin-token'

export function captureAccessFromUrl() {
  const params = new URLSearchParams(window.location.search)
  let token = params.get('acceso')
  const hashQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : ''
  if (!token && hashQuery) {
    token = new URLSearchParams(hashQuery).get('acceso')
  }
  if (!token) return
  localStorage.setItem(ACCESS_KEY, token)
  params.delete('acceso')
  const search = params.toString()
  const hash = window.location.hash.split('?')[0] ?? ''
  const next = `${window.location.pathname}${search ? `?${search}` : ''}${hash}`
  window.history.replaceState(null, '', next)
}

export function publicGuideLink(token: string) {
  const url = new URL(window.location.href)
  url.search = token ? `?acceso=${encodeURIComponent(token)}` : ''
  url.hash = '#/'
  return url.toString()
}
