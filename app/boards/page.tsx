'use client';

import { useState } from 'react';
import { Todo, TodoStatus } from '@/types/todo';
import { useTodos } from '@/hooks/useTodos';
import AppShell from '@/components/layout/AppShell';
import BoardColumn from '@/components/boards/BoardColumn';
import CreateTaskModal from '@/components/boards/CreateTaskModal';

const STATUSES: TodoStatus[] = ['open', 'in_progress', 'done'];

export default function BoardsPage() {
  const { todos, loading, error, addTodo, updateTodo, deleteTodo } = useTodos();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<TodoStatus>('open');
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  function openCreate(status: TodoStatus) {
    setEditingTodo(null);
    setModalStatus(status);
    setModalOpen(true);
  }

  function openEdit(todo: Todo) {
    setEditingTodo(todo);
    setModalStatus(todo.status);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingTodo(null);
  }

  const grouped = STATUSES.reduce<Record<TodoStatus, Todo[]>>(
    (acc, s) => { acc[s] = todos.filter((t) => t.status === s); return acc; },
    { open: [], in_progress: [], done: [] }
  );

  const totalByStatus = STATUSES.reduce((acc, s) => {
    acc[s] = grouped[s].length; return acc;
  }, {} as Record<TodoStatus, number>);

  return (
    <AppShell
      title="Boards"
      actions={
        <button
          onClick={() => openCreate('open')}
          className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-xl transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </button>
      }
    >
      {/* Error */}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
          ⚠️ {error} — Make sure Django is running on <strong>port 8000</strong>.
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex items-center justify-center h-64 gap-3">
          <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-400">Loading tasks…</span>
        </div>
      ) : (
        <>
          {/* Status tab strip (mobile friendly summary) */}
          <div className="flex gap-2 mb-6 md:hidden">
            {STATUSES.map((s) => (
              <span key={s} className="text-xs font-medium text-gray-500 bg-white px-3 py-1.5 rounded-full shadow-sm">
                {s.replace('_', ' ')} · {totalByStatus[s]}
              </span>
            ))}
          </div>

          {/* Kanban columns */}
          <div className="flex gap-6 overflow-x-auto pb-4">
            {STATUSES.map((s) => (
              <BoardColumn
                key={s}
                status={s}
                todos={grouped[s]}
                onAdd={() => openCreate(s)}
                onEdit={openEdit}
                onDelete={deleteTodo}
                onStatusChange={(id, newStatus) => updateTodo(id, { status: newStatus })}
              />
            ))}
          </div>
        </>
      )}

      {/* FAB (mobile) */}
      <button
        onClick={() => openCreate('open')}
        className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg flex items-center justify-center text-2xl transition-colors z-30"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      {/* Modal */}
      {modalOpen && (
        <CreateTaskModal
          initialStatus={modalStatus}
          editingTodo={editingTodo}
          onClose={closeModal}
          onSave={addTodo}
          onUpdate={(id, payload) => updateTodo(id, payload)}
        />
      )}
    </AppShell>
  );
}
