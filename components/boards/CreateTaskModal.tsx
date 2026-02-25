'use client';

import { useState, useEffect, useRef } from 'react';
import { Todo, CreateTodoPayload, TodoStatus, TodoColor, TodoPriority } from '@/types/todo';
import { COLOR_MAP, PRIORITY_MAP, STATUS_MAP } from '@/lib/config';

interface Props {
  initialStatus?: TodoStatus;
  editingTodo?: Todo | null;
  onClose: () => void;
  onSave: (payload: CreateTodoPayload) => Promise<unknown>;
  onUpdate?: (id: number, payload: Partial<Todo>) => Promise<unknown>;
}

const COLORS: TodoColor[] = ['red', 'blue', 'green', 'yellow', 'purple', 'teal'];
const PRIORITIES: TodoPriority[] = ['low', 'medium', 'high'];
const STATUSES: TodoStatus[] = ['open', 'in_progress', 'done'];

export default function CreateTaskModal({ initialStatus = 'open', editingTodo, onClose, onSave, onUpdate }: Props) {
  const [title, setTitle] = useState(editingTodo?.title ?? '');
  const [description, setDescription] = useState(editingTodo?.description ?? '');
  const [status, setStatus] = useState<TodoStatus>(editingTodo?.status ?? initialStatus);
  const [color, setColor] = useState<TodoColor>(editingTodo?.color ?? 'blue');
  const [priority, setPriority] = useState<TodoPriority>(editingTodo?.priority ?? 'medium');
  const [dragOver, setDragOver] = useState(false);
  const [saving, setSaving] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      if (editingTodo && onUpdate) {
        await onUpdate(editingTodo.id, { title: title.trim(), description, status, color, priority });
      } else {
        await onSave({ title: title.trim(), description, status, color, priority });
      }
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 animate-fade-in" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md pointer-events-auto animate-scale-in overflow-hidden">

          {/* Close button */}
          <div className="flex justify-center pt-4 pb-2">
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="px-6 pb-6">

            {/* Task name */}
            <input
              ref={titleRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task name or type '/' for commands"
              className="w-full text-base text-gray-700 placeholder-gray-300 border-none outline-none bg-transparent mb-4 font-medium"
            />

            {/* In / For row */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-gray-400 flex-shrink-0">In</span>
              {/* Status picker */}
              <div className="flex-1 relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TodoStatus)}
                  className="w-full appearance-none pl-3 pr-8 py-1.5 text-xs font-medium rounded-lg border border-gray-200 bg-gray-50 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{STATUS_MAP[s].label}</option>
                  ))}
                </select>
                <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">For</span>
              {/* Avatar placeholder */}
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-300 to-pink-400 border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-indigo-400 transition-colors">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </div>
            </div>

            {/* Description */}
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description or type '/' for commands"
              rows={3}
              className="w-full text-sm text-gray-600 placeholder-gray-300 border border-gray-100 rounded-xl p-3 resize-none outline-none focus:ring-2 focus:ring-indigo-200 focus:border-transparent bg-gray-50 mb-4 transition-shadow"
            />

            {/* Color & Priority row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {/* Color */}
              <div>
                <p className="text-[11px] text-gray-400 mb-2 font-medium uppercase tracking-wide">Color</p>
                <div className="flex gap-1.5 flex-wrap">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-5 h-5 rounded-full ${COLOR_MAP[c].bar} transition-transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-1 ring-indigo-400 scale-110' : ''}`}
                    />
                  ))}
                </div>
              </div>
              {/* Priority */}
              <div>
                <p className="text-[11px] text-gray-400 mb-2 font-medium uppercase tracking-wide">Priority</p>
                <div className="flex gap-1.5">
                  {PRIORITIES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`text-[10px] font-semibold px-2 py-1 rounded-lg border transition-all ${
                        priority === p
                          ? `${PRIORITY_MAP[p].dot === 'bg-red-400' ? 'bg-red-50 text-red-600 border-red-200' : priority === 'medium' ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-green-50 text-green-600 border-green-200'}`
                          : 'bg-gray-50 text-gray-400 border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {PRIORITY_MAP[p].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sub-task + Checklist */}
            <div className="flex gap-3 mb-4">
              {[{ label: 'Add Subtask' }, { label: 'Add Checklist' }].map(({ label }) => (
                <button
                  key={label}
                  type="button"
                  className="flex items-center gap-1.5 text-xs text-gray-500 font-medium hover:text-indigo-600 transition-colors"
                >
                  <span className="w-4 h-4 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-indigo-100 hover:text-indigo-600 transition-colors">
                    <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                  {label}
                </button>
              ))}
            </div>

            {/* Drag & Drop */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); }}
              className={`rounded-xl border-2 border-dashed p-5 flex flex-col items-center justify-center gap-2 mb-5 transition-colors cursor-pointer ${
                dragOver ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 bg-gray-50 hover:border-gray-300'
              }`}
            >
              <p className="text-xs text-gray-400 text-center">
                Drag &amp; Drop files to attach
              </p>
              <label className="cursor-pointer">
                <span className="text-xs font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 hover:bg-amber-100 transition-colors">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                  Browse
                </span>
                <input type="file" className="hidden" multiple />
              </label>
            </div>

            {/* Bottom toolbar + Submit */}
            <div className="flex items-center gap-2">
              {/* Toolbar icons */}
              <div className="flex items-center gap-1 flex-1">
                {[
                  // flag
                  <svg key="flag" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" /></svg>,
                  // calendar
                  <svg key="cal" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
                  // tag
                  <svg key="tag" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" /></svg>,
                  // list
                  <svg key="list" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>,
                ].map((icon, i) => (
                  <button key={i} type="button" className="w-8 h-8 flex items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                    {icon}
                  </button>
                ))}
              </div>

              {/* Create / Update button */}
              <button
                type="submit"
                disabled={saving || !title.trim()}
                className="flex items-center gap-0 rounded-xl overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="px-4 py-2.5 bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors">
                  {saving ? 'Saving…' : editingTodo ? 'Update Task' : 'Create Task'}
                </span>
                <span className="px-2 py-2.5 bg-emerald-600 text-white border-l border-emerald-500 hover:bg-emerald-700 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
