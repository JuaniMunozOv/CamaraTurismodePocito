import { useCallback, useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { ApiError, fetchGuide } from '@/lib/api'
import { captureAccessFromUrl } from '@/lib/access'
import type { GuidePayload } from '@/types'
import { AccessGate } from './AccessGate'
import { ErrorState, LoadingState } from './ui'
import { GuideContext } from './guide-context'

export function PublicShell() {
  useState(() => {
    captureAccessFromUrl()
    return true
  })
  const [status, setStatus] = useState<'loading' | 'ready' | 'denied' | 'error'>('loading')
  const [guide, setGuide] = useState<GuidePayload | null>(null)
  const [message, setMessage] = useState('')

  const load = useCallback(() => {
    setStatus('loading')
    fetchGuide()
      .then((data) => {
        setGuide(data)
        setStatus('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof ApiError && error.code === 'PRIVATE') {
          setStatus('denied')
          return
        }
        setMessage(error instanceof Error ? error.message : 'No se pudo abrir la guía.')
        setStatus('error')
      })
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (status === 'loading') {
    return (
      <div className="px-4 py-16">
        <LoadingState />
      </div>
    )
  }
  if (status === 'denied') return <AccessGate onUnlocked={load} />
  if (status === 'error' || !guide) {
    return (
      <div className="px-4 py-16">
        <ErrorState message={message} onRetry={load} />
      </div>
    )
  }

  return (
    <GuideContext.Provider value={guide}>
      <Outlet />
    </GuideContext.Provider>
  )
}
