import { useEffect } from 'react'

interface UseLiveSyncOptions {
  rootPath: string
  onRefresh: () => void
}

export function useLiveSync({ rootPath, onRefresh }: UseLiveSyncOptions): void {
  useEffect(() => {
    if (!rootPath) return

    let debounceTimer: ReturnType<typeof setTimeout> | null = null
    const scheduleRefresh = () => {
      if (debounceTimer) clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        onRefresh()
      }, 100)
    }

    let es: EventSource | null = null
    try {
      const sseUrl = `/dsh-explorer/api/events?dir=${encodeURIComponent(rootPath)}`
      es = new EventSource(sseUrl)
      es.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data)
          if (data.type === 'connected') return
        } catch {}
        scheduleRefresh()
      }
    } catch (err) {
      console.warn('[dsh-explorer] SSE init error:', err)
    }

    let ws: WebSocket | null = null
    try {
      const loc = window.location
      const host = loc.host || (loc.port ? `127.0.0.1:${loc.port}` : '127.0.0.1')
      const wsProtocol = loc.protocol === 'https:' ? 'wss:' : 'ws:'
      const wsUrl = `${wsProtocol}//${host}/dsh-explorer/api/watch?dir=${encodeURIComponent(rootPath)}`
      ws = new WebSocket(wsUrl)
      ws.onmessage = () => {
        scheduleRefresh()
      }
    } catch {}

    const onFocus = () => {
      scheduleRefresh()
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        scheduleRefresh()
      }
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibilityChange)

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        scheduleRefresh()
      }
    }, 3000)

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer)
      clearInterval(interval)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (es) {
        try {
          es.close()
        } catch {}
      }
      if (ws) {
        try {
          ws.close()
        } catch {}
      }
    }
  }, [rootPath, onRefresh])
}
