import { createContext, useContext } from 'react'
import type { GuidePayload } from '@/types'

export const GuideContext = createContext<GuidePayload | null>(null)

export function useGuide() {
  const guide = useContext(GuideContext)
  if (!guide) throw new Error('La guía todavía no está disponible.')
  return guide
}
