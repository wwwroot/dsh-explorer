import React, { useEffect, useRef } from 'react'
import css from '../explorer.module.css'

interface ExplorerEmptyContextMenuProps {
  x: number
  y: number
  onClose: () => void
  onNewFile: () => void
  onNewFolder: () => void
  onToggleSearch: () => void
  onExpandAll: () => void
  onCollapseAll: () => void
  onRefresh: () => void
  onOpenOptions: () => void
}

export const ExplorerEmptyContextMenu: React.FC<ExplorerEmptyContextMenuProps> = ({
  x,
  y,
  onClose,
  onNewFile,
  onNewFolder,
  onToggleSearch,
  onExpandAll,
  onCollapseAll,
  onRefresh,
  onOpenOptions,
}) => {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose()
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const top = Math.min(y, window.innerHeight - 250)
  const left = Math.min(x, window.innerWidth - 200)

  return (
    <div ref={menuRef} className={css.contextMenu} style={{ top, left }}>
      <div
        className={css.menuItem}
        onClick={() => {
          onNewFile()
          onClose()
        }}
      >
        <span>New File...</span>
      </div>
      <div
        className={css.menuItem}
        onClick={() => {
          onNewFolder()
          onClose()
        }}
      >
        <span>New Folder...</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onToggleSearch()
          onClose()
        }}
      >
        <span>Search Files...</span>
        <span className={css.menuShortcut}>Ctrl+F</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onExpandAll()
          onClose()
        }}
      >
        <span>Expand All</span>
      </div>
      <div
        className={css.menuItem}
        onClick={() => {
          onCollapseAll()
          onClose()
        }}
      >
        <span>Collapse All</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onRefresh()
          onClose()
        }}
      >
        <span>Refresh</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onOpenOptions()
          onClose()
        }}
      >
        <span>Display Preferences...</span>
      </div>
    </div>
  )
}
