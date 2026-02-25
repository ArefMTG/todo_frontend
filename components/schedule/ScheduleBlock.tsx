import { Todo } from '@/types/todo';
import { COLOR_MAP } from '@/lib/config';
import { getAvatarsForTask } from '@/lib/mockData';
import AvatarStack from '@/components/ui/AvatarStack';

interface Props {
  todo: Todo;
  onClick: () => void;
}

export default function ScheduleBlock({ todo, onClick }: Props) {
  const cfg = COLOR_MAP[todo.color];
  const avatars = getAvatarsForTask(todo.id);

  const startDate = todo.due_date ? new Date(todo.due_date) : new Date();
  const endDate = new Date(startDate.getTime() + 90 * 60 * 1000); // +90 min

  const fmt = (d: Date) =>
    d.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <div
      onClick={onClick}
      className={`${cfg.bg} border border-white rounded-2xl p-3.5 cursor-pointer hover:shadow-md transition-shadow`}
    >
      <p className={`font-semibold text-[13px] ${cfg.text} mb-0.5`}>{todo.title}</p>
      {todo.description && (
        <p className="text-[11px] text-gray-400 mb-2">{todo.description}</p>
      )}
      <div className="flex items-center justify-between mt-2">
        <AvatarStack users={avatars} size="sm" />
        <span className="text-[10px] text-gray-400 font-medium">
          {fmt(startDate)} – {fmt(endDate)}
        </span>
      </div>
    </div>
  );
}
