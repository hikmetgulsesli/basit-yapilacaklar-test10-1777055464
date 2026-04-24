import { useCallback } from 'react';
import { Check, Trash2 } from 'lucide-react';
import type { Todo } from '../../types/todo';
import styles from './TodoItem.module.css';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  const handleToggle = useCallback(() => onToggle(todo.id), [todo.id, onToggle]);
  const handleDelete = useCallback(() => onDelete(todo.id), [todo.id, onDelete]);

  return (
    <div className={`${styles.card} ${todo.completed ? styles.completed : ''}`}>
      <button
        className={`${styles.checkbox} ${todo.completed ? styles.checked : ''}`}
        onClick={handleToggle}
        aria-label={todo.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
        type="button"
      >
        {todo.completed && <Check size={14} className={styles.checkIcon} aria-hidden="true" />}
      </button>
      <span className={styles.title}>{todo.title}</span>
      <button
        className={styles.deleteBtn}
        onClick={handleDelete}
        aria-label="Görevi sil"
        type="button"
      >
        <Trash2 size={18} aria-hidden="true" />
      </button>
    </div>
  );
}