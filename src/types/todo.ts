export type Filter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}

export interface AppState {
  state: 'idle' | 'loading' | 'error';
  todos: Todo[];
  filter: Filter;
  stats: TodoStats;
}