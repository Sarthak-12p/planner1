import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { CategoryType, PriorityLevel } from '../../types';

export const QuickCaptureModal: React.FC = () => {
  const { quickCaptureOpen, setQuickCaptureOpen, addTask } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('DSA');
  const [priority, setPriority] = useState<PriorityLevel>('HIGH');
  const [estimatedMinutes, setEstimatedMinutes] = useState(45);

  if (!quickCaptureOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      category,
      priority,
      estimatedMinutes,
      completed: false,
      deadline: 'Today'
    });

    setTitle('');
    setQuickCaptureOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-blue" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">Quick Capture Task</h3>
          </div>
          <button onClick={() => setQuickCaptureOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">What needs to be done?</label>
            <input
              type="text"
              placeholder="e.g., Solve 3 Binary Tree LCA problems"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-accent-blue font-mono"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryType)}
                className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 focus:outline-none focus:border-accent-blue font-mono"
              >
                <option value="DSA">DSA</option>
                <option value="Project">Project</option>
                <option value="College">College</option>
                <option value="C++">C++</option>
                <option value="Backend">Backend</option>
                <option value="Systems">Systems</option>
                <option value="Revision">Revision</option>
                <option value="Career">Career</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 focus:outline-none focus:border-accent-blue font-mono"
              >
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Est. Time (min)</label>
              <input
                type="number"
                value={estimatedMinutes}
                onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
                min={10}
                step={5}
                className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 focus:outline-none focus:border-accent-blue font-mono"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-bg-border">
            <button
              type="button"
              onClick={() => setQuickCaptureOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white hover:bg-bg-hover"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-blue text-white hover:bg-blue-600 transition-colors flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
