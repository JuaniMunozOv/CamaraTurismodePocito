import { createContext, useContext } from 'react'
import type { AdminPayload } from '@/types'

export interface AdminState extends AdminPayload {
  reload: () => Promise<void>
}

export const AdminContext = createContext<AdminState | null>(null)

export function useAdmin() {
  const value = useContext(AdminContext)
  if (!value) throw new Error('El panel no está listo.')
  return value
}
