import React, { useState } from 'react';
import { X, Plus, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { ResourceType, ResourceStatus } from '../../types';

export const AddResourceModal: React.FC = () => {
  const { addResourceModalOpen, setAddResourceModalOpen, addResource } = useApp();

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<ResourceType>('Book');
  const [topic, setTopic] = useState('Systems');
  const [skillName, setSkillName] = useState('Backend Engineering');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [status, setStatus] = useState<ResourceStatus>('Saved');
  const [notes, setNotes] = useState('');

  if (!addResourceModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addResource({
      title: title.trim(),
      url: url.trim() || 'https://github.com',
      type,
      topic,
      skillName,
      difficulty,
      status,
      notes: notes.trim(),
      progressPercent: status === 'Completed' ? 100 : status === 'Currently Learning' ? 40 : 0
    });

    setAddResourceModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-accent-indigo" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">Add Learning Resource</h3>
          </div>
          <button onClick={() => setAddResourceModalOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">Resource Title</label>
            <input
              type="text"
              placeholder="e.g. Designing Data-Intensive Applications"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-accent-indigo font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ResourceType)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 font-mono"
              >
                <option value="Book">Book</option>
                <option value="Course">Course</option>
                <option value="YouTube">YouTube</option>
                <option value="Doc">Doc</option>
                <option value="GitHub">GitHub</option>
                <option value="Article">Article</option>
                <option value="Paper">Paper</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ResourceStatus)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 font-mono"
              >
                <option value="Saved">Saved</option>
                <option value="Currently Learning">Currently Learning</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Caching, Operating Systems"
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">URL</label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-bg-border">
            <button
              type="button"
              onClick={() => setAddResourceModalOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-indigo text-white hover:bg-indigo-600 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Save Resource
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
