import { MockUser } from '@/lib/mockData';

interface Props {
  users: MockUser[];
  size?: 'sm' | 'md';
}

export default function AvatarStack({ users, size = 'sm' }: Props) {
  const dim = size === 'sm' ? 'w-7 h-7 text-[10px]' : 'w-9 h-9 text-xs';
  const overlap = size === 'sm' ? '-ml-2' : '-ml-3';

  return (
    <div className="flex items-center">
      {users.map((u, i) => (
        <div
          key={u.id}
          title={u.name}
          className={`${dim} ${u.color} rounded-full border-2 border-white flex items-center justify-center font-semibold text-white uppercase flex-shrink-0 ${i > 0 ? overlap : ''}`}
          style={{ zIndex: users.length - i }}
        >
          {u.initials}
        </div>
      ))}
    </div>
  );
}
