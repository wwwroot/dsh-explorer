import React, { useRef, useEffect } from 'react'
import css from '../explorer.module.css'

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
        placeholder="Search files and folders by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {loading && <div className={css.searchSpinner} title="Searching workspace..." />}
      {!loading && matchCount !== null && value.trim() !== '' && (
        <span className={css.matchCountBadge} title={`${matchCount} matches found`}>
          {matchCount}
        </span>
      )}
      {value && (
        <button className={css.clearSearchBtn} title="Clear search (Esc)" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  )
}
