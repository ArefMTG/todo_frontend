'use client';

import { useState } from 'react';

interface Props {
  onAdd: (title: string) => Promise<void>;
}

export default function AddTodo({ onAdd }: Props) {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const title = value.trim();
    if (!title) return;
    setLoading(true);
    await onAdd(title);
    setValue('');
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="کار جدید را اینجا بنویسید…"
        className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-shadow"
        disabled={loading}
      />
      <button
        type="submit"
        disabled={loading || !value.trim()}
        className="px-5 py-2.5 bg-indigo-500 text-white rounded-xl text-sm font-medium hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
      >
        {loading ? '…' : 'افزودن'}
      </button>
    </form>
  );
}
