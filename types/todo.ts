export type TodoStatus = 'open' | 'in_progress' | 'done';
export type TodoPriority = 'low' | 'medium' | 'high';
export type TodoColor = 'red' | 'blue' | 'green' | 'yellow' | 'purple' | 'teal';

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  status: TodoStatus;
  priority: TodoPriority;
  color: TodoColor;
  due_date: string | null;
  attachments_count: number;
  created_at: string;
  updated_at: string;
}

export type CreateTodoPayload = {
  title: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
  color?: TodoColor;
  due_date?: string | null;
  attachments_count?: number;
};

export type UpdateTodoPayload = Partial<Omit<Todo, 'id' | 'created_at' | 'updated_at'>>;
