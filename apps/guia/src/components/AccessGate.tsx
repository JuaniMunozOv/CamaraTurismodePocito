import { useState, type FormEvent } from 'react'
import { Lock } from 'lucide-react'
import { ACCESS_KEY } from '@/lib/access'
import { usePageMeta } from '@/lib/meta'

export function AccessGate({ onUnlocked }: { onUnlocked: () => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  usePageMeta('Guía privada — Pocito', true)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const token = code.trim()
    if (!token) {
      setError('Ingresá el código del enlace.')
      return
    }
    localStorage.setItem(ACCESS_KEY, token)
    onUnlocked()
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
        <img src="./images/logo.png" alt="" className="mb-5 h-20 w-20 object-contain" />
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-clay/10 text-clay">
          <Lock className="h-7 w-7" />
        </div>
        <h1 className="font-display text-3xl text-ink">Esta guía es privada</h1>
        <p className="mt-3 max-w-sm text-muted">
          Pedile el enlace a la Cámara de Turismo de Pocito o ingresá el código que te pasaron.
        </p>
        <form onSubmit={submit} className="mt-6 w-full max-w-sm space-y-3 text-left">
          <label className="block text-sm font-semibold" htmlFor="acceso">
            Código de acceso
          </label>
          <input
            id="acceso"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            className="w-full rounded-xl border border-clay/20 bg-paper px-4 py-3"
            autoComplete="off"
          />
          {error && <p className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="w-full rounded-xl bg-clay py-3 font-semibold text-white">
            Entrar
          </button>
        </form>
    </div>
  )
}
