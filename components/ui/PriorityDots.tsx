import { TodoColor, TodoPriority } from '@/types/todo';
import { COLOR_MAP, PRIORITY_MAP } from '@/lib/config';

interface Props {
  color: TodoColor;
  priority: TodoPriority;
}

/** Two small pill-shaped bars at the top of each task card */
export default function PriorityDots({ color, priority }: Props) {
  return (
    <div className="flex items-center gap-1.5 mb-3">
      <span className={`block h-1.5 w-7 rounded-full ${COLOR_MAP[color].bar}`} />
      <span className={`block h-1.5 w-4 rounded-full ${PRIORITY_MAP[priority].bar}`} />
    </div>
  );
}
