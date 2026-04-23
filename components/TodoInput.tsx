'use client';

import { useState } from 'react';
import type { Priority } from '@/app/page';

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
  };

  const priorityOptions: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Low', color: 'bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-700 border-red-200 hover:bg-red-200' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-3">
        <input
          type="text"
          value={text}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent text-gray-700 placeholder-gray-300 text-sm transition-all"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="px-5 py-3 bg-gradient-to-r from-violet-500 to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-md shadow-violet-200 hover:shadow-lg hover:shadow-violet-300 hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-md"
        >
          Add
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 font-medium">Priority:</span>
        {priorityOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setPriority(opt.value)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-all duration-150 ${
              priority === opt.value
                ? opt.color + ' ring-2 ring-offset-1 ring-current'
                : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </form>
  );
}
