export const MOCK_USERS = [
  { id: 1, name: 'Alex',  initials: 'A', color: 'bg-orange-400' },
  { id: 2, name: 'Beth',  initials: 'B', color: 'bg-teal-400' },
  { id: 3, name: 'Carl',  initials: 'C', color: 'bg-red-400' },
  { id: 4, name: 'Diana', initials: 'D', color: 'bg-blue-400' },
  { id: 5, name: 'Elena', initials: 'E', color: 'bg-purple-400' },
  { id: 6, name: 'Felix', initials: 'F', color: 'bg-green-400' },
];

export type MockUser = (typeof MOCK_USERS)[number];

/** Deterministically pick 2-4 avatars for a task based on its id */
export function getAvatarsForTask(taskId: number): MockUser[] {
  const count = 2 + (taskId % 3); // 2, 3 or 4
  const start = taskId % MOCK_USERS.length;
  return Array.from({ length: count }, (_, i) => MOCK_USERS[(start + i) % MOCK_USERS.length]);
}
