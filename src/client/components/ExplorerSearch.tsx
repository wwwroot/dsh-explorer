import React, { useRef, useEffect } from 'react'
import css from '../explorer.module.css'
import { useT } from '../i18n.tsx'

interface ExplorerSearchProps {
  value: string
  loading?: boolean
  matchCount?: number | null
  onChange: (val: string) => void
  onClose: () => void
}

export const ExplorerSearch: React.FC<ExplorerSearchProps> = ({
  value,
  loading = false,
  matchCount = null,
  onChange,
  onClose,
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const t = useT()

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div className={css.searchBar}>
      <input
        ref={inputRef}
        type="text"
        className={css.searchInput}
        placeholder={t('search.placeholder')}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {loading && <div className={css.searchSpinner} title={t('search.searching')} />}
      {!loading && matchCount !== null && value.trim() !== '' && (
        <span className={css.matchCountBadge} title={t('search.matches', { count: matchCount })}>
          {matchCount}
        </span>
      )}
      {value && (
        <button className={css.clearSearchBtn} title={t('search.clear')} onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  )
}
