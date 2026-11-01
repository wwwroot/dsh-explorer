import { baseName } from './conversation-draft.ts'

export function safeService<T = any>(ctx: any, name: string): T | undefined {
  if (!ctx) return undefined
  try {
    if (typeof ctx.get === 'function') {
      const val = ctx.get(name)
      if (val !== undefined) return val
    }
    return ctx[name]
  } catch {
    return undefined
  }
}

export function openFileInTab(ctx: any, sessionId: string, filePath: string, relPath: string): void {
  const normPath = filePath.replace(/\\/g, '/')
  const fileName = baseName(filePath)

  try {
    const betterSidebar = safeService(ctx, 'betterSidebar')
    if (betterSidebar && typeof betterSidebar.openTab === 'function') {
      betterSidebar.openTab({
        type: 'editor',
        title: fileName,
        path: filePath,
        id: `editor:${filePath}`,
      })
      return
    }
  } catch {}

  try {
    const sidebarRight = safeService(ctx, 'sidebarRight')
    if (sidebarRight && typeof sidebarRight.openResource === 'function') {
      const normRel = relPath.replace(/\\/g, '/')
      const encodePath = (p: string) =>
        p
          .split('/')
          .map((seg) => encodeURIComponent(seg).replace(/%3A/gi, ':'))
          .join('/')
      const address = sessionId
        ? `dsh-resource://file/session/${encodeURIComponent(sessionId)}/${encodePath(normRel)}`
        : `dsh-resource://file/absolute/${encodePath(normPath.replace(/^\/+/, ''))}`
      sidebarRight.openResource(address)
      return
    }
  } catch {}

  try {
    const tabs = safeService(ctx, 'tabs')
    if (tabs && typeof tabs.open === 'function') {
      tabs.open({ path: filePath, title: fileName })
      return
    }
  } catch {}

  try {
    const remote = ctx?.remote?.session
    if (remote && typeof remote.openWorkspacePath === 'function') {
      remote.openWorkspacePath({ path: filePath })
      return
    }
  } catch {}

  try {
    window.open(`/dsh-explorer/api/read-file?path=${encodeURIComponent(filePath)}`, '_blank')
  } catch {}
}
