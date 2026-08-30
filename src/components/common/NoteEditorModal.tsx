import React, { useState } from 'react';
import { X, Plus, FileText, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NoteEditorModal: React.FC = () => {
  const { noteEditorModalOpen, setNoteEditorModalOpen, addNote } = useApp();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('DSA, C++');
  const [relatedSkill, setRelatedSkill] = useState('');

  if (!noteEditorModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addNote({
      title: title.trim(),
      content: content.trim(),
      tags: tagsStr.split(',').map(t => t.trim()).filter(Boolean),
      relatedSkill: relatedSkill.trim() || undefined
    });

    setNoteEditorModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-accent-cyan" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">New Technical Note</h3>
          </div>
          <button onClick={() => setNoteEditorModalOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 flex-1 overflow-y-auto space-y-4">
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">Title</label>
            <input
              type="text"
              placeholder="e.g., C++ Move Semantics & Smart Pointers"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-accent-cyan font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Tags (comma separated)</label>
              <input
                type="text"
                placeholder="C++, Systems, Memory"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Related Skill / Subject</label>
              <input
                type="text"
                placeholder="e.g. C++ or Operating Systems"
                value={relatedSkill}
                onChange={(e) => setRelatedSkill(e.target.value)}
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-mono text-gray-400 mb-1">Note Content (Markdown supported)</label>
            <textarea
              rows={10}
              placeholder="# Code snippets, formulas, or key design principles..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 placeholder-gray-600 focus:outline-none font-mono"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-bg-border">
            <button
              type="button"
              onClick={() => setNoteEditorModalOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-cyan text-gray-950 hover:bg-cyan-400 flex items-center gap-1"
            >
              <Save className="w-3.5 h-3.5" /> Save Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
