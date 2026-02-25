'use client';

import { useState, useEffect, useCallback } from 'react';
import { Todo, CreateTodoPayload, UpdateTodoPayload } from '@/types/todo';
import { api } from '@/lib/api';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await api.getAll();
      setTodos(data);
      setError(null);
    } catch {
      setError('Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const addTodo = useCallback(async (payload: CreateTodoPayload) => {
    const created = await api.create(payload);
    setTodos((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateTodo = useCallback(async (id: number, payload: UpdateTodoPayload) => {
    const updated = await api.update(id, payload);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const deleteTodo = useCallback(async (id: number) => {
    await api.delete(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, loading, error, addTodo, updateTodo, deleteTodo, refetch: fetchTodos };
}
