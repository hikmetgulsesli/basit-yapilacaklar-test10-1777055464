import { describe, it, expect, beforeEach } from 'vitest';
import { loadTodos, saveTodos } from './storage';
import type { Todo } from '../types/todo';

const createTodo = (id: string, title: string, completed = false): Todo => ({
  id,
  title,
  completed,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

describe('loadTodos', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should return empty array when no data', () => {
    const todos = loadTodos();
    expect(todos).toEqual([]);
  });

  it('should load valid todos from localStorage', () => {
    const todos: Todo[] = [
      createTodo('1', 'İlk görev'),
      createTodo('2', 'İkinci görev', true),
    ];
    localStorage.setItem('todos', JSON.stringify(todos));
    const loaded = loadTodos();
    expect(loaded).toHaveLength(2);
    expect(loaded[0].id).toBe('1');
    expect(loaded[1].completed).toBe(true);
  });

  it('should return empty array for invalid JSON', () => {
    localStorage.setItem('todos', 'not valid json');
    const todos = loadTodos();
    expect(todos).toEqual([]);
  });

  it('should filter out malformed todo objects', () => {
    const validTodo = createTodo('1', 'Geçerli');
    const badTodo = { id: '2', title: 'Eksik' } as unknown as Todo;
    localStorage.setItem('todos', JSON.stringify([validTodo, badTodo]));
    const loaded = loadTodos();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].id).toBe('1');
  });

  it('should return empty array when stored data is not an array', () => {
    localStorage.setItem('todos', JSON.stringify({ data: [] }));
    const todos = loadTodos();
    expect(todos).toEqual([]);
  });
});

describe('saveTodos', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should save todos to localStorage', () => {
    const todos = [createTodo('1', 'Test görevi')];
    const ok = saveTodos(todos);
    expect(ok).toBe(true);
    const stored = localStorage.getItem('todos');
    expect(stored).toBe(JSON.stringify(todos));
  });
});