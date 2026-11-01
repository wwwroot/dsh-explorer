import React from 'react'
import type { FsEntry } from '../utils/api.ts'

interface FlatRowItem {
  entry: FsEntry
  relativePath: string
}

interface UseKeyboardNavOptions {
  visibleFlatRows: FlatRowItem[]
  focusedPath: string | null
  expanded: Set<string>
  setFocusedPath: (path: string) => void
  setSelected: React.Dispatch<React.SetStateAction<Set<string>>>
  toggleExpand: (path: string) => void
  onMention: (relativePath: string) => void
  onStartRename: (path: string) => void
  onDelete: (entry: FsEntry, relativePath: string) => void
}

export function useKeyboardNav({
  visibleFlatRows,
  focusedPath,
  expanded,
  setFocusedPath,
  setSelected,
  toggleExpand,
  onMention,
  onStartRename,
  onDelete,
}: UseKeyboardNavOptions) {
  return (e: React.KeyboardEvent) => {
    if (visibleFlatRows.length === 0) return
    const currentIndex = visibleFlatRows.findIndex((r) => r.entry.path === focusedPath)

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIndex = currentIndex < visibleFlatRows.length - 1 ? currentIndex + 1 : 0
      const nextRow = visibleFlatRows[nextIndex]
      if (nextRow) {
        setFocusedPath(nextRow.entry.path)
        setSelected(new Set([nextRow.entry.path]))
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : visibleFlatRows.length - 1
      const prevRow = visibleFlatRows[prevIndex]
      if (prevRow) {
        setFocusedPath(prevRow.entry.path)
        setSelected(new Set([prevRow.entry.path]))
      }
    } else if (e.key === 'ArrowRight') {
      const currentRow = visibleFlatRows[currentIndex]
      if (currentRow?.entry.isDir && !expanded.has(currentRow.entry.path)) {
        e.preventDefault()
        toggleExpand(currentRow.entry.path)
      }
    } else if (e.key === 'ArrowLeft') {
      const currentRow = visibleFlatRows[currentIndex]
      if (currentRow?.entry.isDir && expanded.has(currentRow.entry.path)) {
        e.preventDefault()
        toggleExpand(currentRow.entry.path)
      }
    } else if (e.key === 'Enter') {
      const currentRow = visibleFlatRows[currentIndex]
      if (currentRow) {
        e.preventDefault()
        if (currentRow.entry.isDir) {
          toggleExpand(currentRow.entry.path)
        } else {
          onMention(currentRow.relativePath)
        }
      }
    } else if (e.key === 'F2') {
      if (focusedPath) {
        e.preventDefault()
        onStartRename(focusedPath)
      }
    } else if (e.key === 'Delete') {
      if (focusedPath) {
        e.preventDefault()
        const targetRow = visibleFlatRows.find((r) => r.entry.path === focusedPath)
        if (targetRow) {
          onDelete(targetRow.entry, targetRow.relativePath)
        }
      }
    }
  }
}
