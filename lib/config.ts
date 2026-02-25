import { TodoColor, TodoPriority, TodoStatus } from '@/types/todo';

export const COLOR_MAP: Record<
  TodoColor,
  { bar: string; bg: string; text: string; light: string; hex: string }
> = {
  red:    { bar: 'bg-red-400',    bg: 'bg-red-50',    text: 'text-red-600',    light: 'bg-red-100',    hex: '#F87171' },
  blue:   { bar: 'bg-blue-400',   bg: 'bg-blue-50',   text: 'text-blue-600',   light: 'bg-blue-100',   hex: '#60A5FA' },
  green:  { bar: 'bg-emerald-400',bg: 'bg-emerald-50',text: 'text-emerald-600',light: 'bg-emerald-100',hex: '#34D399' },
  yellow: { bar: 'bg-amber-400',  bg: 'bg-amber-50',  text: 'text-amber-600',  light: 'bg-amber-100',  hex: '#FBBF24' },
  purple: { bar: 'bg-purple-400', bg: 'bg-purple-50', text: 'text-purple-600', light: 'bg-purple-100', hex: '#C084FC' },
  teal:   { bar: 'bg-teal-400',   bg: 'bg-teal-50',   text: 'text-teal-600',   light: 'bg-teal-100',   hex: '#2DD4BF' },
};

export const PRIORITY_MAP: Record<
  TodoPriority,
  { label: string; bar: string; dot: string }
> = {
  high:   { label: 'High',   bar: 'bg-red-400',   dot: 'bg-red-400' },
  medium: { label: 'Medium', bar: 'bg-amber-400',  dot: 'bg-amber-400' },
  low:    { label: 'Low',    bar: 'bg-green-400',  dot: 'bg-green-400' },
};

export const STATUS_MAP: Record<
  TodoStatus,
  { label: string; accent: string; bg: string; text: string }
> = {
  open:        { label: 'Open',        accent: 'bg-rose-400',    bg: 'bg-rose-50',    text: 'text-rose-600' },
  in_progress: { label: 'In Progress', accent: 'bg-amber-400',   bg: 'bg-amber-50',   text: 'text-amber-600' },
  done:        { label: 'Done',        accent: 'bg-emerald-400', bg: 'bg-emerald-50', text: 'text-emerald-600' },
};
