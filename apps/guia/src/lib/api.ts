import { ACCESS_KEY, ADMIN_KEY } from './access'
import type { AdminPayload, FaqItem, GuideItem, GuidePayload, Section } from '../types'

const BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''

export class ApiError extends Error {
  status: number
  code?: string

  constructor(status: number, message: string, code?: string) {
    super(message)
    this.status = status
    this.code = code
  }
}

export function mediaUrl(url: string | null | undefined) {
  if (!url) return null
  if (/^https?:\/\//i.test(url)) return url
  if (url.startsWith('/uploads/')) return `${BASE}${url}`
  return url
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  const admin = localStorage.getItem(ADMIN_KEY)
  if (admin && path.startsWith('/api/admin') && path !== '/api/admin/login') {
    headers.set('Authorization', `Bearer ${admin}`)
  }
  const access = localStorage.getItem(ACCESS_KEY)
  if (access) headers.set('x-guia-acceso', access)

  let response: Response
  try {
    response = await fetch(`${BASE}${path}`, { ...options, headers })
  } catch {
    throw new ApiError(0, 'No se pudo conectar con la guía. Comprobá que la API esté en marcha.')
  }

  const data = (await response.json().catch(() => ({}))) as { error?: string; code?: string }
  if (response.status === 401 && data.code === 'AUTH') {
    localStorage.removeItem(ADMIN_KEY)
  }
  if (!response.ok) {
    throw new ApiError(response.status, data.error || 'No se pudo completar la acción.', data.code)
  }
  return data as T
}

export function fetchGuide() {
  return request<GuidePayload>('/api/guide')
}

export function loginAdmin(username: string, password: string) {
  return request<{ token: string }>('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function logoutAdmin() {
  return request<{ ok: boolean }>('/api/admin/logout', { method: 'POST' })
}

export function fetchAdmin() {
  return request<AdminPayload>('/api/admin/bootstrap')
}

export function saveItem(id: string | null, body: unknown) {
  if (!id) {
    return request<{ item: GuideItem }>('/api/admin/items', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }
  return request<{ item: GuideItem }>(`/api/admin/items/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function removeItem(id: string) {
  return request<{ ok: boolean }>(`/api/admin/items/${id}`, { method: 'DELETE' })
}

export function moveItem(id: string, direction: 'up' | 'down') {
  return request<{ ok: boolean }>(`/api/admin/items/${id}/move`, {
    method: 'POST',
    body: JSON.stringify({ direction }),
  })
}

export function saveSection(slug: string, body: Pick<Section, 'title' | 'description' | 'published'>) {
  return request<{ section: Section }>(`/api/admin/sections/${slug}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function saveFaq(id: string | null, body: unknown) {
  if (!id) {
    return request<{ faq: FaqItem }>('/api/admin/faq', {
      method: 'POST',
      body: JSON.stringify(body),
    })
  }
  return request<{ faq: FaqItem }>(`/api/admin/faq/${id}`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function removeFaq(id: string) {
  return request<{ ok: boolean }>(`/api/admin/faq/${id}`, { method: 'DELETE' })
}

export function moveFaq(id: string, direction: 'up' | 'down') {
  return request<{ ok: boolean }>(`/api/admin/faq/${id}/move`, {
    method: 'POST',
    body: JSON.stringify({ direction }),
  })
}

export function saveConfig(body: unknown) {
  return request<{ config: AdminPayload['config'] }>('/api/admin/config', {
    method: 'PUT',
    body: JSON.stringify(body),
  })
}

export function rotateAccess() {
  return request<{ access_token: string }>('/api/admin/access/rotate', { method: 'POST' })
}

export function clearAccess() {
  return request<{ access_token: string }>('/api/admin/access/clear', { method: 'POST' })
}

export async function uploadImage(file: File) {
  const body = new FormData()
  body.set('file', file)
  return request<{ url: string }>('/api/admin/uploads', { method: 'POST', body })
}
