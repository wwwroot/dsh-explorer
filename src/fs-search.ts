import { readdir } from 'node:fs/promises'
import { join, relative } from 'node:path'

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

const IGNORED_SEARCH_DIRS = new Set([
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

export async function searchDirectory(
  rootDir: string,
  query: string,
  maxResults = 250,
  includeHidden = false
): Promise<SearchResult> {
  const cleanQuery = query.trim().toLowerCase()
  if (!cleanQuery) {
    return { query, matches: [], totalMatches: 0, truncated: false }
  }

  const isExtensionFilter = cleanQuery.startsWith('*.') && cleanQuery.length > 2
  const extensionTarget = isExtensionFilter ? cleanQuery.slice(1) : ''

  const matches: SearchMatch[] = []
  let truncated = false
  let scannedCount = 0
  const maxScanned = 30000

  const queue: string[] = [rootDir]

  while (queue.length > 0 && matches.length < maxResults && scannedCount < maxScanned) {
    const currentDir = queue.shift()!
    let entries
    try {
      entries = await readdir(currentDir, { withFileTypes: true })
    } catch {
      continue
    }

    for (const ent of entries) {
      scannedCount++
      if (scannedCount >= maxScanned) {
        truncated = true
        break
      }

      if (!includeHidden && ent.name.startsWith('.')) {
        continue
      }

      const isDirectory = ent.isDirectory()
      if (isDirectory && IGNORED_SEARCH_DIRS.has(ent.name)) {
        continue
      }

      const fullPath = join(currentDir, ent.name)
      const relPath = relative(rootDir, fullPath).replace(/\\/g, '/')
      const nameLower = ent.name.toLowerCase()
      const relLower = relPath.toLowerCase()

      let isMatch = false
      if (isExtensionFilter) {
        isMatch = !isDirectory && nameLower.endsWith(extensionTarget)
      } else {
        isMatch = nameLower.includes(cleanQuery) || relLower.includes(cleanQuery)
      }

      if (isMatch) {
        matches.push({
          name: ent.name,
          path: fullPath,
          relativePath: relPath,
          isDir: isDirectory,
        })
        if (matches.length >= maxResults) {
          truncated = true
          break
        }
      }

      if (isDirectory) {
        queue.push(fullPath)
      }
    }
  }

  return {
    query,
    matches,
    totalMatches: matches.length,
    truncated,
  }
}
