import React, { useEffect, useRef } from 'react'
import css from '../explorer.module.css'
import type { FsEntry } from '../utils/api.ts'
import { useT } from '../i18n.tsx'

interface ContextMenuProps {
  x: number
  y: number
  entry: FsEntry
  relativePath: string
  onClose: () => void
  onOpenFile?: () => void
  onInsertReference: () => void
  onInsertSnippet: () => void
  onReveal: () => void
  onNewFile: () => void
  onNewFolder: () => void
  onRename: () => void
  onDelete: () => void
}

export const ExplorerContextMenu: React.FC<ContextMenuProps> = ({
  x,
  y,
  entry,
  relativePath,
  onClose,
  onOpenFile,
  onInsertReference,
  onInsertSnippet,
  onReveal,
  onNewFile,
  onNewFolder,
  onRename,
  onDelete,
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
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('mousedown', handleOutsideClick)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const top = Math.min(y, Math.max(8, window.innerHeight - 320))
  const left = Math.min(x, Math.max(8, window.innerWidth - 220))

  return (
    <div ref={menuRef} className={css.contextMenu} style={{ top, left }} title={relativePath}>
      {!entry.isDir && onOpenFile && (
        <>
          <div
            className={css.menuItem}
            onClick={() => {
              onOpenFile()
              onClose()
            }}
          >
            <span>{t('menu.openTab')}</span>
            <span className={css.menuShortcut}>{t('menu.openTabHint')}</span>
          </div>
          <div className={css.menuDivider} />
        </>
      )}
      <div
        className={css.menuItem}
        onClick={() => {
          onInsertReference()
          onClose()
        }}
      >
        <span>{t('menu.insertMention')}</span>
        <span className={css.menuShortcut}>@</span>
      </div>
      {!entry.isDir && (
        <div
          className={css.menuItem}
          onClick={() => {
            onInsertSnippet()
            onClose()
          }}
        >
          <span>{t('menu.insertCode')}</span>
          <span className={css.menuShortcut}>{t('menu.insertCodeHint')}</span>
        </div>
      )}
      <div className={css.menuDivider} />
      <div
        className={css.menuItem}
        onClick={() => {
          onReveal()
          onClose()
        }}
      >
        <span>{t('menu.reveal')}</span>
      </div>
      <div className={css.menuDivider} />
      {entry.isDir && (
        <>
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
        </>
      )}
      <div
        className={css.menuItem}
        onClick={() => {
          onRename()
          onClose()
        }}
      >
        <span>{t('menu.rename')}</span>
        <span className={css.menuShortcut}>F2</span>
      </div>
      <div
        className={css.menuItem}
        onClick={() => {
          onDelete()
          onClose()
        }}
      >
        <span style={{ color: '#f44336' }}>{t('menu.delete')}</span>
        <span className={css.menuShortcut}>Del</span>
      </div>
    </div>
  )
}
