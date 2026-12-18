import React, { useEffect, useRef } from 'react'
import css from '../explorer.module.css'
import { useT } from '../i18n.tsx'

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
  const t = useT()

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

  const top = Math.min(y, Math.max(8, window.innerHeight - 300))
  const left = Math.min(x, Math.max(8, window.innerWidth - 220))

  return (
    <div ref={menuRef} className={css.contextMenu} style={{ top, left }}>
      <div
        className={css.menuItem}
        onClick={() => {
          onNewFile()
          onClose()
        }}
      >
        <span>{t('menu.newFile')}</span>
      </div>
      <div
        className={css.menuItem}
        onClick={() => {
          onNewFolder()
          onClose()
        }}
      >
        <span>{t('menu.newFolder')}</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onToggleSearch()
          onClose()
        }}
      >
        <span>{t('menu.search')}</span>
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
        <span>{t('menu.expandAll')}</span>
      </div>
      <div
        className={css.menuItem}
        onClick={() => {
          onCollapseAll()
          onClose()
        }}
      >
        <span>{t('menu.collapseAll')}</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onRefresh()
          onClose()
        }}
      >
        <span>{t('menu.refresh')}</span>
      </div>
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onOpenOptions()
          onClose()
        }}
      >
        <span>{t('menu.options')}</span>
      </div>
    </div>
  )
}
