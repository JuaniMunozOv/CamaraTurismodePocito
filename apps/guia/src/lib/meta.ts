import { useEffect } from 'react'

export function usePageMeta(title: string, noindex = false) {
  useEffect(() => {
    document.title = title
    if (!noindex) return
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => {
      meta.remove()
    }
  }, [noindex, title])
}
