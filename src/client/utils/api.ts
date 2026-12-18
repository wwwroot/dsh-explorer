export interface CompactSegment {
  name: string
  path: string
}

export interface FsEntry {
  name: string
  path: string
  isDir: boolean
  hidden: boolean
  isSymlink: boolean
  broken: boolean
  compact?: boolean
  compactName?: string
  compactPath?: string
  compactChain?: CompactSegment[]
}

export interface FsListing {
  path: string
  entries: FsEntry[]
  truncated: boolean
}

export interface GitStatusEntry {
  path: string
  xy: string
}

export interface GitStatusResult {
  isRepo: boolean
  branch?: string
  entries: GitStatusEntry[]
}

export async function fetchTree(sessionId?: string, dir?: string): Promise<FsListing> {
  const params = new URLSearchParams()
  if (sessionId) params.set('sessionId', sessionId)
  if (dir) params.set('dir', dir)
  const res = await fetch(`/dsh-explorer/api/tree?${params.toString()}`)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`)
  }
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to fetch directory')
  return json.listing
}

export async function fetchBatchTree(paths: string[]): Promise<Record<string, FsListing>> {
  const res = await fetch('/dsh-explorer/api/batch-tree', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ paths }),
  })
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to fetch batch trees')
  return json.results
}

export async function fetchGitStatus(
  dirOrOpts?: string | { dir?: string; sessionId?: string },
  sessionId?: string
): Promise<GitStatusResult> {
  const params = new URLSearchParams()
  if (typeof dirOrOpts === 'object' && dirOrOpts !== null) {
    if (dirOrOpts.dir) params.set('dir', dirOrOpts.dir)
    if (dirOrOpts.sessionId) params.set('sessionId', dirOrOpts.sessionId)
  } else {
    if (dirOrOpts) params.set('dir', dirOrOpts)
    if (sessionId) params.set('sessionId', sessionId)
  }
  const res = await fetch(`/dsh-explorer/api/git-status?${params.toString()}`)
  if (!res.ok) return { isRepo: false, entries: [] }
  const json = await res.json()
  if (!json.ok) return { isRepo: false, entries: [] }
  return json.git
}

export interface SearchMatch {
  name: string
  path: string
  relativePath: string
  isDir: boolean
}

export interface SearchResult {
  query: string
  matches: SearchMatch[]
  totalMatches: number
  truncated: boolean
}

export async function crawlClientSearch(
  rootDir: string,
  query: string,
  sessionId?: string,
  signal?: AbortSignal,
  maxResults = 250
): Promise<SearchResult> {
  const cleanQ = query.trim().toLowerCase()
  if (!cleanQ) return { query, matches: [], totalMatches: 0, truncated: false }

  const matches: SearchMatch[] = []
  const queue: string[] = [rootDir]
  const visited = new Set<string>()
  const ignored = new Set([
    'node_modules',
    '.agent',
    '.git',
    'dist',
    'target',
    'build',
    '.system_generated',
    '.cache',
    '.dsh',
    '.gemini',
    '.vscode',
    '.idea',
  ])

  let scanned = 0
  const maxScanned = 1500

  while (queue.length > 0 && matches.length < maxResults && scanned < maxScanned) {
    if (signal?.aborted) break
    const current = queue.shift()!
    if (visited.has(current)) continue
    visited.add(current)

    try {
      const listing = await fetchTree(sessionId, current)
      if (!listing?.entries) continue

      for (const ent of listing.entries) {
        if (!ent || ent.name.startsWith('.')) continue
        scanned++
        const normRoot = rootDir.replace(/\\/g, '/').replace(/\/+$/, '')
        const normTarget = ent.path.replace(/\\/g, '/')
        const relPath = normTarget.toLowerCase().startsWith(`${normRoot.toLowerCase()}/`)
          ? normTarget.slice(normRoot.length + 1)
          : ent.path

        const nameLower = ent.name.toLowerCase()
        const relLower = relPath.toLowerCase()

        if (nameLower.includes(cleanQ) || relLower.includes(cleanQ)) {
          matches.push({
            name: ent.name,
            path: ent.path,
            relativePath: relPath,
            isDir: ent.isDir,
          })
          if (matches.length >= maxResults) break
        }

        if (ent.isDir && !ignored.has(ent.name)) {
          queue.push(ent.path)
        }
      }
    } catch {
      continue
    }
  }

  return {
    query,
    matches,
    totalMatches: matches.length,
    truncated: scanned >= maxScanned,
  }
}

export async function fetchSearchWorkspace(
  dir: string,
  query: string,
  sessionId?: string,
  signal?: AbortSignal
): Promise<SearchResult> {
  const params = new URLSearchParams({ dir, q: query })
  if (sessionId) params.set('sessionId', sessionId)
  try {
    const res = await fetch(`/dsh-explorer/api/search?${params.toString()}`, { signal })
    if (res.status === 404) {
      return crawlClientSearch(dir, query, sessionId, signal)
    }
    if (!res.ok) {
      return crawlClientSearch(dir, query, sessionId, signal)
    }
    const json = await res.json()
    if (!json.ok || !json.result) {
      return crawlClientSearch(dir, query, sessionId, signal)
    }
    return json.result
  } catch (err: any) {
    if (err?.name === 'AbortError') throw err
    return crawlClientSearch(dir, query, sessionId, signal)
  }
}

export async function fetchFileContent(path: string): Promise<string> {
  const params = new URLSearchParams({ path })
  const res = await fetch(`/dsh-explorer/api/read-file?${params.toString()}`)
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to read file')
  return json.text
}

export async function apiCreateNewFile(dir: string, name: string): Promise<{ path: string }> {
  const res = await fetch('/dsh-explorer/api/new-file', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dir, name }),
  })
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to create file')
  return json
}

export async function apiCreateDirectory(dir: string, name: string): Promise<{ path: string }> {
  const res = await fetch('/dsh-explorer/api/mkdir', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dir, name }),
  })
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to create folder')
  return json
}

export async function apiRename(path: string, newName: string): Promise<{ oldPath: string; newPath: string }> {
  const res = await fetch('/dsh-explorer/api/rename', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, newName }),
  })
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to rename')
  return json
}

export async function apiDelete(path: string): Promise<void> {
  const res = await fetch('/dsh-explorer/api/delete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path }),
  })
  const json = await res.json()
  if (!json.ok) throw new Error(json.message || 'Failed to delete')
}

/** Ask the host to open the OS file manager with `path` selected. */
export async function apiReveal(path: string): Promise<void> {
  const res = await fetch('/dsh-explorer/api/reveal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path }),
  })
  const json = await res.json().catch(() => ({ ok: false }))
  if (!json.ok) throw new Error(json.message || 'Failed to reveal path')
}

