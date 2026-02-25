import { Todo, CreateTodoPayload, UpdateTodoPayload } from '@/types/todo';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getAll: () => request<Todo[]>('/todos/'),
  create: (payload: CreateTodoPayload) =>
    request<Todo>('/todos/', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: number, payload: UpdateTodoPayload) =>
    request<Todo>(`/todos/${id}/`, { method: 'PATCH', body: JSON.stringify(payload) }),
  delete: (id: number) => request<void>(`/todos/${id}/`, { method: 'DELETE' }),
  clearCompleted: () =>
    request<{ deleted: number }>('/todos/clear-completed/', { method: 'DELETE' }),
};
