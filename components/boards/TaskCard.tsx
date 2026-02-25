'use client';

import { Todo } from '@/types/todo';
import { getAvatarsForTask } from '@/lib/mockData';
import AvatarStack from '@/components/ui/AvatarStack';
import PriorityDots from '@/components/ui/PriorityDots';

interface Props {
  todo: Todo;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, status: Todo['status']) => void;
}

const STATUS_CYCLE: Record<Todo['status'], Todo['status']> = {
  open: 'in_progress',
  in_progress: 'done',
  done: 'open',
};

export default function TaskCard({ todo, onEdit, onDelete, onStatusChange }: Props) {
  const avatars = getAvatarsForTask(todo.id);

  const dueDateObj = todo.due_date ? new Date(todo.due_date) : null;
  const isOverdue = dueDateObj && dueDateObj < new Date() && todo.status !== 'done';

  return (
    <div
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 cursor-pointer group hover:shadow-md transition-shadow animate-slide-up"
      onClick={() => onEdit(todo)}
    >
      {/* Priority color bars */}
      <PriorityDots color={todo.color} priority={todo.priority} />

      {/* Title */}
      <p className="font-semibold text-gray-800 text-[15px] leading-snug mb-1">{todo.title}</p>

      {/* Description */}
      {todo.description && (
        <p className="text-xs text-gray-400 mb-3 line-clamp-2">{todo.description}</p>
      )}

      {/* Bottom row */}
      <div className="flex items-center justify-between mt-3">
        {/* Avatars */}
        <AvatarStack users={avatars} />

        <div className="flex items-center gap-2">
          {/* Due date */}
          {dueDateObj && (
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${isOverdue ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400'}`}>
              {dueDateObj.toLocaleDateString('en', { month: 'short', day: 'numeric' })}
            </span>
          )}

          {/* Attachment badge */}
          {todo.attachments_count > 0 && (
            <span className="flex items-center gap-0.5 text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full font-medium">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
              {todo.attachments_count}
            </span>
          )}

          {/* Move status button */}
          <button
            onClick={(e) => { e.stopPropagation(); onStatusChange(todo.id, STATUS_CYCLE[todo.status]); }}
            className="opacity-0 group-hover:opacity-100 w-6 h-6 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-indigo-100 hover:text-indigo-600 text-gray-400 transition-all"
            title={`Move to ${STATUS_CYCLE[todo.status].replace('_', ' ')}`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Delete button */}
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(todo.id); }}
            className="opacity-0 group-hover:opacity-100 w-6 h-6 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-red-100 hover:text-red-500 text-gray-400 transition-all"
            title="Delete"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
