import type { TodoStats as StatsType } from '../../types/todo';
import styles from './TodoStats.module.css';

interface Props {
  stats: StatsType;
}

export function TodoStats({ stats }: Props) {
  return (
    <div className={styles.stats} aria-label="Görev istatistikleri">
      <div className={styles.stat}>
        <span className={styles.label}>Toplam:</span>
        <span className={styles.value}>{stats.total}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Aktif:</span>
        <span className={styles.value}>{stats.active}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.label}>Tamamlanan:</span>
        <span className={styles.value}>{stats.completed}</span>
      </div>
    </div>
  );
}