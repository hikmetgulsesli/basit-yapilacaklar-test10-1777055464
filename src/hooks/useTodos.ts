import { useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, Filter, TodoStats } from '../types/todo';
import { loadTodos, saveTodos } from '../utils/storage';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [filter, setFilter] = useState<Filter>('all');
  const [appError, setAppError] = useState<string | null>(null);

  useEffect(() => {
    const ok = saveTodos(todos);
    if (!ok) setAppError('Veriler kaydedilemedi');
  }, [todos]);

  const stats = useMemo<TodoStats>(() => {
    const active = todos.filter(t => !t.completed).length;
    return { total: todos.length, active, completed: todos.length - active };
  }, [todos]);

  const addTodo = useCallback((title: string): boolean => {
    const trimmed = title.trim();
    if (!trimmed) return false;
    if (trimmed.length > 100) return false;
    const newTodo: Todo = {
      id: uuidv4(),
      title: trimmed,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setTodos(prev => [newTodo, ...prev]);
    return true;
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev =>
      prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const clearError = useCallback(() => setAppError(null), []);

  return {
    todos: filteredTodos,
    allTodos: todos,
    stats,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    error: appError,
    clearError,
  };
}