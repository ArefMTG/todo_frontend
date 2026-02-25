'use client';

import { useState, useMemo } from 'react';
import { Todo } from '@/types/todo';
import { useTodos } from '@/hooks/useTodos';
import AppShell from '@/components/layout/AppShell';
import DateStrip from '@/components/schedule/DateStrip';
import ScheduleBlock from '@/components/schedule/ScheduleBlock';
import CreateTaskModal from '@/components/boards/CreateTaskModal';

const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 8 – 20

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();
}

export default function SchedulePage() {
  const { todos, loading, error, addTodo, updateTodo } = useTodos();
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date(); d.setHours(0, 0, 0, 0); return d;
  });
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [selectedMonth] = useState(() =>
    new Date().toLocaleString('en', { month: 'long' })
  );

  // Tasks that have a due_date on the selected day
  const dayTodos = useMemo(() =>
    todos.filter((t) => {
      if (!t.due_date) return false;
      return isSameDay(new Date(t.due_date), selectedDate);
    }),
    [todos, selectedDate]
  );

  // Group by hour slot
  const byHour = useMemo(() => {
    const map: Record<number, Todo[]> = {};
    dayTodos.forEach((t) => {
      const h = new Date(t.due_date!).getHours();
      if (!map[h]) map[h] = [];
      map[h].push(t);
    });
    return map;
  }, [dayTodos]);

  const now = new Date();
  const showNowLine = isSameDay(now, selectedDate);

  return (
    <AppShell
      title="Schedule"
      actions={
        <div className="flex items-center gap-2">
          <div className="relative">
            <select className="appearance-none pl-3 pr-7 py-1.5 text-sm font-medium bg-white border border-gray-200 rounded-xl text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer">
              {['January','February','March','April','May','June','July','August','September','October','November','December'].map((m) => (
                <option key={m} selected={m === selectedMonth}>{m}</option>
              ))}
            </select>
            <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <div className="relative">
            <select className="appearance-none pl-3 pr-7 py-1.5 text-sm font-medium bg-white border border-gray-200 rounded-xl text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer">
              <option>All Project</option>
              <option>My Tasks</option>
              <option>Team Tasks</option>
            </select>
            <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      }
    >
      {/* Date strip */}
      <div className="overflow-x-auto pb-2 mb-6">
        <DateStrip selectedDate={selectedDate} onChange={setSelectedDate} />
      </div>

      {/* Error / Loading */}
      {error && (
        <div className="mb-4 px-4 py-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
          ⚠️ {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-48 gap-3">
          <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-gray-400">Loading…</span>
        </div>
      ) : (
        <div className="relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Timeline */}
          {HOURS.map((h) => {
            return (
              <div key={h} className="flex items-start group">
                {/* Hour label */}
                <div className="w-14 flex-shrink-0 pt-3 pr-3 text-right">
                  <span className="text-xs text-gray-300 font-medium tabular-nums">
                    {String(h).padStart(2, '0')}:00
                  </span>
                </div>

                {/* Slot */}
                <div className="flex-1 border-t border-gray-100 min-h-[72px] pt-2 pb-2 pr-4 relative">
                  {/* Now indicator */}
                  {showNowLine && h === now.getHours() && (
                    <div
                      className="absolute left-0 right-0 flex items-center z-10 pointer-events-none"
                      style={{ top: `${((now.getMinutes()) / 60) * 72}px` }}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400 -ml-1.5 flex-shrink-0" />
                      <div className="flex-1 border-t border-red-400 border-dashed" />
                    </div>
                  )}

                  {/* Tasks for this hour */}
                  {byHour[h] && (
                    <div className="flex flex-col gap-2">
                      {byHour[h].map((todo) => (
                        <ScheduleBlock
                          key={todo.id}
                          todo={todo}
                          onClick={() => setEditingTodo(todo)}
                        />
                      ))}
                    </div>
                  )}

                  {/* Empty slot hover dots */}
                  {!byHour[h] && (
                    <div className="absolute inset-0 flex items-center">
                      <span className="text-gray-100 text-xs ml-2 select-none">– – – –</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* No tasks message */}
          {dayTodos.length === 0 && !loading && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-gray-300 text-sm">No tasks scheduled for this day</p>
                <p className="text-gray-200 text-xs mt-1">Tasks with due dates on {selectedDate.toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' })} will appear here</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Edit modal */}
      {editingTodo && (
        <CreateTaskModal
          editingTodo={editingTodo}
          onClose={() => setEditingTodo(null)}
          onSave={addTodo}
          onUpdate={(id, payload) => updateTodo(id, payload)}
        />
      )}
    </AppShell>
  );
}
