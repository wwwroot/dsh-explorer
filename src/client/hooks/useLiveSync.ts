import { useEffect, useRef } from 'react'

interface UseLiveSyncOptions {
  rootPath: string
  onRefresh: () => void
  /** Quiet window used to coalesce a burst of file system events. */
  debounceMs?: number
  /** Safety poll cadence, only used while no live transport exists. */
  fallbackPollMs?: number
}

/**
 * Keep the explorer in sync with the workspace.
 *
 * One transport is used at a time (SSE, falling back to a WebSocket only when
 * SSE never connected), the refresh callback is read through a ref so changing
 * the callback never reconnects the stream, and the old unconditional 3 s poll
 * is gone — it forced every expanded directory to refetch and the whole tree to
 * re-render three times a second, which is what looked like a constant flicker.
 */
export function useLiveSync({
  rootPath,
  onRefresh,
  debounceMs = 180,
  fallbackPollMs = 20000,
}: UseLiveSyncOptions): void {
  const refreshRef = useRef(onRefresh)
  useEffect(() => {
    refreshRef.current = onRefresh
  }, [onRefresh])

  useEffect(() => {
    if (!rootPath) return

    let disposed = false
    let timer: ReturnType<typeof setTimeout> | null = null
    let sseOpened = false
    let webSocketOpen = false

    const scheduleRefresh = (delay = debounceMs) => {
      if (disposed) return
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        timer = null
        if (!disposed) refreshRef.current()
      }, delay)
    }

    let es: EventSource | null = null
    let ws: WebSocket | null = null

    const connectWebSocket = () => {
      if (disposed || ws) return
      try {
        const loc = window.location
        const host = loc.host || (loc.port ? `127.0.0.1:${loc.port}` : '127.0.0.1')
        const wsProtocol = loc.protocol === 'https:' ? 'wss:' : 'ws:'
        const wsUrl = `${wsProtocol}//${host}/dsh-explorer/api/watch?dir=${encodeURIComponent(rootPath)}`
        ws = new WebSocket(wsUrl)
        ws.onopen = () => {
          webSocketOpen = true
        }
        ws.onclose = () => {
          webSocketOpen = false
          ws = null
        }
        ws.onmessage = () => {
          scheduleRefresh()
        }
      } catch {
        ws = null
      }
    }

    try {
      const sseUrl = `/dsh-explorer/api/events?dir=${encodeURIComponent(rootPath)}`
      es = new EventSource(sseUrl)
      es.onopen = () => {
        sseOpened = true
      }
      es.onmessage = (e) => {
        sseOpened = true
        try {
          const data = JSON.parse(e.data)
          if (data?.type === 'connected') return
        } catch {}
        scheduleRefresh()
      }
      es.onerror = () => {
        // EventSource retries on its own; only use the WebSocket path when SSE
        // never managed to connect at all (avoids duplicate event streams).
        if (!sseOpened) connectWebSocket()
      }
    } catch (err) {
      console.warn('[dsh-explorer] SSE init error:', err)
      connectWebSocket()
    }

    // Coming back to the window is a genuine "I may have missed something"
    // moment, but throttle it so alt-tabbing cannot trigger repeated reloads.
    let lastFocusRefresh = 0
    const onFocus = () => {
      const now = Date.now()
      if (now - lastFocusRefresh < 1500) return
      lastFocusRefresh = now
      scheduleRefresh(80)
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') onFocus()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibilityChange)

    // Last-resort poll: only when neither transport is live.
    const interval = setInterval(() => {
      if (disposed || sseOpened || webSocketOpen) return
      if (document.visibilityState !== 'visible') return
      refreshRef.current()
    }, fallbackPollMs)

    return () => {
      disposed = true
      if (timer) clearTimeout(timer)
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
  }, [rootPath, debounceMs, fallbackPollMs])
}
