'use client';

import { useState } from 'react';
import type { Todo, Priority } from '@/app/page';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const priorityConfig: Record<Priority, { dot: string; badge: string; label: string }> = {
  low: {
    dot: 'bg-emerald-400',
    badge: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    label: 'Low',
  },
  medium: {
    dot: 'bg-amber-400',
    badge: 'bg-amber-50 text-amber-600 border border-amber-100',
    label: 'Medium',
  },
  high: {
    dot: 'bg-red-400',
    badge: 'bg-red-50 text-red-600 border border-red-100',
    label: 'High',
  },
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editText.trim()) {
      onEdit(todo.id, editText);
    }
    setIsEditing(false);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const config = priorityConfig[todo.priority];

  return (
    <li
      className={`group flex items-center gap-3 p-3.5 rounded-2xl border transition-all duration-200 ${
        todo.completed
          ? 'bg-gray-50 border-gray-100 opacity-60'
          : 'bg-white border-gray-100 hover:border-violet-100 hover:shadow-sm hover:shadow-violet-50'
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? 'bg-gradient-to-br from-violet-500 to-indigo-600 border-transparent'
            : 'border-gray-300 hover:border-violet-400'
        }`}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <form onSubmit={handleEditSubmit}>
            <input
              autoFocus
              type="text"
              value={editText}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
              onKeyDown={handleEditKeyDown}
              className="w-full px-2 py-1 text-sm rounded-lg border border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-transparent text-gray-700"
            />
          </form>
        ) : (
          <div className="flex items-center gap-2">
            <span
              className={`text-sm font-medium truncate ${
                todo.completed ? 'line-through text-gray-400' : 'text-gray-700'
              }`}
            >
              {todo.text}
            </span>
            <span className={`flex-shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium ${config.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
              {config.label}
            </span>
          </div>
        )}
      </div>

      {/* Actions */}
      {!isEditing && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => {
              setEditText(todo.text);
              setIsEditing(true);
            }}
            className="p-1.5 rounded-lg text-gray-400 hover:text-violet-500 hover:bg-violet-50 transition-colors duration-150"
            aria-label="Edit task"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors duration-150"
            aria-label="Delete task"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      )}

      {/* Edit submit hint */}
      {isEditing && (
        <button
          type="button"
          onClick={() => {
            if (editText.trim()) onEdit(todo.id, editText);
            setIsEditing(false);
          }}
          className="flex-shrink-0 px-2.5 py-1 bg-violet-500 text-white text-xs rounded-lg hover:bg-violet-600 transition-colors"
        >
          Save
        </button>
      )}
    </li>
  );
}
