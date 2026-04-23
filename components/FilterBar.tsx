'use client';

import type { Filter } from '@/app/page';

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  activeCount: number;
  completedCount: number;
}

export default function FilterBar({ filter, onFilterChange, activeCount, completedCount }: FilterBarProps) {
  const filters: { value: Filter; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: activeCount + completedCount },
    { value: 'active', label: 'Active', count: activeCount },
    { value: 'completed', label: 'Completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all duration-200 ${
            filter === f.value
              ? 'bg-white text-violet-600 shadow-sm'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {f.label}
          <span
            className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-xs ${
              filter === f.value ? 'bg-violet-100 text-violet-600' : 'bg-gray-200 text-gray-500'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
