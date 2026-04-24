import { describe, it, expect } from 'vitest';
import type { Todo, Filter, TodoStats, AppState } from './todo';

describe('Todo Type', () => {
  it('should have correct structure', () => {
    const todo: Todo = {
      id: 'test-id-123',
      title: 'Test görevi',
      completed: false,
      createdAt: 1710000000000,
      updatedAt: 1710000000000,
    };
    expect(todo.id).toBe('test-id-123');
    expect(todo.title).toBe('Test görevi');
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBe(1710000000000);
    expect(todo.updatedAt).toBe(1710000000000);
  });

  it('should allow completed state', () => {
    const todo: Todo = {
      id: 'test-id',
      title: 'Tamamlanmış görev',
      completed: true,
      createdAt: 1710000000000,
      updatedAt: 1710000000000,
    };
    expect(todo.completed).toBe(true);
  });
});

describe('Filter Type', () => {
  it('should accept all filter values', () => {
    const filters: Filter[] = ['all', 'active', 'completed'];
    expect(filters).toContain('all');
    expect(filters).toContain('active');
    expect(filters).toContain('completed');
  });
});

describe('TodoStats Type', () => {
  it('should have correct structure', () => {
    const stats: TodoStats = {
      total: 10,
      active: 7,
      completed: 3,
    };
    expect(stats.total).toBe(10);
    expect(stats.active).toBe(7);
    expect(stats.completed).toBe(3);
  });
});

describe('AppState Type', () => {
  it('should have correct state values', () => {
    const states: AppState['state'][] = ['idle', 'loading', 'error'];
    expect(states).toContain('idle');
    expect(states).toContain('loading');
    expect(states).toContain('error');
  });
});