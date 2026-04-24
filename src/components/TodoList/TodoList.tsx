import type { Todo } from '../../types/todo';
import { TodoItem } from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoList({ todos, onToggle, onDelete }: Props) {
  if (todos.length === 0) {
    return <p className={styles.empty}>Henüz görev yok. Yukarıdan bir tane ekleyin!</p>;
  }
  return (
    <div className={styles.list} role="list" aria-label="Görev listesi">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}