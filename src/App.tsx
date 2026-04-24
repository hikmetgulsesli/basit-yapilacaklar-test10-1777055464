import { useState, useCallback } from 'react';
import { X } from 'lucide-react';
import { TodoForm } from './components/TodoForm/TodoForm';
import { TodoList } from './components/TodoList/TodoList';
import { FilterTabs } from './components/FilterTabs/FilterTabs';
import { TodoStats } from './components/TodoStats/TodoStats';
import { ConfirmModal } from './components/ConfirmModal/ConfirmModal';
import { useTodos } from './hooks/useTodos';
import type { Filter } from './types/todo';
import styles from './App.module.css';

export function App() {
  const {
    todos,
    stats,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    error,
    clearError,
  } = useTodos();

  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const handleDeleteClick = useCallback((id: string) => {
    setDeleteTarget(id);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (deleteTarget) deleteTodo(deleteTarget);
    setDeleteTarget(null);
  }, [deleteTarget, deleteTodo]);

  const handleCancelDelete = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  const handleFilterChange = useCallback((f: Filter) => {
    setFilter(f);
  }, [setFilter]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Yapılacaklar</h1>
          <p className={styles.subtitle}>Görevlerinizi kolayca yönetin</p>
        </header>

        <main className={styles.mainCard}>
          {error && (
            <div className={styles.errorBanner} role="alert">
              <span>{error}</span>
              <button
                className={styles.closeBtn}
                onClick={clearError}
                aria-label="Hatayı kapat"
                type="button"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          )}

          <TodoForm onAdd={addTodo} />

          <FilterTabs filter={filter} onChange={handleFilterChange} />

          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={handleDeleteClick}
          />

          <TodoStats stats={stats} />
        </main>

        <ConfirmModal
          open={deleteTarget !== null}
          message="Bu görevi silmek istediğinizden emin misiniz?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      </div>
    </div>
  );
}