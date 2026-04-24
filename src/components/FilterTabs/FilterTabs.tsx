import { useCallback } from 'react';
import type { Filter } from '../../types/todo';
import styles from './FilterTabs.module.css';

interface Props {
  filter: Filter;
  onChange: (filter: Filter) => void;
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'Tümü' },
  { value: 'active', label: 'Aktif' },
  { value: 'completed', label: 'Tamamlanan' },
];

export function FilterTabs({ filter, onChange }: Props) {
  const handleClick = useCallback((f: Filter) => onChange(f), [onChange]);
  return (
    <div className={styles.tabs} role="tablist" aria-label="Filtreler">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`${styles.tab} ${filter === value ? styles.active : ''}`}
          onClick={() => handleClick(value)}
          role="tab"
          aria-selected={filter === value}
          aria-label={`${label} görevleri göster`}
          type="button"
        >
          {label}
        </button>
      ))}
    </div>
  );
}