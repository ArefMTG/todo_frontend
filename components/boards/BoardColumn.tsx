'use client';

import { Todo, TodoStatus } from '@/types/todo';
import { STATUS_MAP } from '@/lib/config';
import TaskCard from './TaskCard';

interface Props {
  status: TodoStatus;
  todos: Todo[];
  onAdd: () => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: TodoStatus) => void;
}

export default function BoardColumn({ status, todos, onAdd, onEdit, onDelete, onStatusChange }: Props) {
  const cfg = STATUS_MAP[status];

  return (
    <div className="flex flex-col min-w-[300px] max-w-[340px] w-full">
      {/* Column header */}
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.accent}`} />
          <span className="font-semibold text-gray-700 text-sm">{cfg.label}</span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.text}`}>
            {todos.length}
          </span>
        </div>
        <button
          onClick={onAdd}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white border border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
          title={`Add to ${cfg.label}`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-1 pb-4" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        {todos.length === 0 ? (
          <div
            onClick={onAdd}
            className="h-24 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center text-gray-300 text-xs cursor-pointer hover:border-indigo-300 hover:text-indigo-400 transition-colors"
          >
            + Add a task
          </div>
        ) : (
          todos.map((todo) => (
            <TaskCard
              key={todo.id}
              todo={todo}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
