import React, { useEffect, useRef, useState } from 'react'
import css from '../explorer.module.css'
import type { FsEntry } from '../utils/api.ts'
import { renderFileIcon } from '../utils/vscode-theme.tsx'

interface ExplorerDeleteModalProps {
  entry: FsEntry
  relativePath: string
  onConfirm: () => Promise<void>
  onClose: () => void
}

export const ExplorerDeleteModal: React.FC<ExplorerDeleteModalProps> = ({
  entry,
  relativePath,
  onConfirm,
  onClose,
}) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    cancelBtnRef.current?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('mousedown', handleMouseDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('mousedown', handleMouseDown)
    }
  }, [onClose])

  const handleDelete = async () => {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      await onConfirm()
      onClose()
    } catch (err: any) {
      setError(err?.message || 'Failed to delete')
      setLoading(false)
    }
  }

  return (
    <div className={css.modalOverlay}>
      <div ref={modalRef} className={css.modalCard} role="dialog" aria-modal="true">
        <div className={css.modalHeader}>
          <div className={css.modalTitleWrap}>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
              <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H14a.5.5 0 0 1 0 1h-.6l-.8 11.2A2 2 0 0 1 10.6 16H5.4a2 2 0 0 1-2-1.8L2.6 3.5H2a.5.5 0 0 1 0-1h4v-1a.5.5 0 0 1 .5-.5zM7 2v.5h2V2H7zm-2.4 12.4a1 1 0 0 0 1 .6h5.2a1 1 0 0 0 1-.9L12.4 3.5H3.6l.8 10.9h.2zm2.9-9.9a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5zm3 0a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5z" />
            </svg>
            <span>{entry.isDir ? 'Delete Folder' : 'Delete File'}</span>
          </div>
          <button className={css.optionsIconBtn} title="Close" onClick={onClose}>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
            </svg>
          </button>
        </div>

        <div className={css.modalBody}>
          <div>
            Are you sure you want to permanently delete this {entry.isDir ? 'directory' : 'file'}?
          </div>

          <div className={css.modalItemPreview}>
            <span className={css.iconWrap}>
              {renderFileIcon(entry.name, entry.isDir, false, 16)}
            </span>
            <div className={css.modalItemInfo}>
              <div className={css.modalItemName}>{entry.name}</div>
              <div className={css.modalItemPath}>{relativePath}</div>
            </div>
          </div>

          {entry.isDir && (
            <div className={css.modalWarning}>
              Warning: All nested files and subdirectories inside this folder will be permanently removed.
            </div>
          )}

          {error && <div className={css.modalErrorBanner}>{error}</div>}
        </div>

        <div className={css.modalFooter}>
          <button
            ref={cancelBtnRef}
            type="button"
            className={css.modalBtnCancel}
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={css.modalBtnDanger}
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
