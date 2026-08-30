import React, { useState } from 'react';
import { FileText, Plus, Search, Tag, Edit3, Bookmark, Code } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';

export const NotesView: React.FC = () => {
  const { notes, setNoteEditorModalOpen } = useApp();
  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');

  const activeNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  const filteredNotes = notes.filter(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan mb-1">
            <FileText className="w-4 h-4" />
            <span>Developer Wiki & Technical Notes</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Technical Notes & Cheat Sheets</h1>
          <p className="text-xs text-gray-400 mt-1">
            Markdown documentation connected to DSA patterns, system architecture, C++, and college subjects.
          </p>
        </div>

        <button
          onClick={() => setNoteEditorModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-accent-cyan text-gray-950 hover:bg-cyan-400 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Create Note
        </button>
      </div>

      {/* Main Grid: Left Notes List + Right Markdown Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 bg-bg-card border border-bg-border rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search notes or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-xs text-gray-100 placeholder-gray-500 focus:outline-none font-mono"
            />
          </div>

          <div className="space-y-2">
            {filteredNotes.map(n => {
              const isSelected = n.id === selectedNoteId;
              return (
                <div
                  key={n.id}
                  onClick={() => setSelectedNoteId(n.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-bg-subtle border-accent-cyan text-white shadow-md'
                      : 'bg-bg-dark border-bg-border hover:border-gray-700 text-gray-300'
                  }`}
                >
                  <h4 className="text-xs font-mono font-bold text-gray-100">{n.title}</h4>
                  <div className="flex flex-wrap gap-1">
                    {n.tags.map(t => (
                      <span key={t} className="px-1.5 py-0.5 rounded bg-bg-card text-[10px] font-mono text-accent-cyan border border-bg-border">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 block">Updated: {n.updatedAt}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Note Preview Column */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          {activeNote ? (
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-bg-border pb-4">
                <div>
                  <h2 className="text-base font-mono font-bold text-gray-100">{activeNote.title}</h2>
                  <div className="flex items-center gap-3 text-xs font-mono text-gray-400 mt-1">
                    <span>Skill: {activeNote.relatedSkill || 'General CS'}</span>
                    <span>•</span>
                    <span>Last updated {activeNote.updatedAt}</span>
                  </div>
                </div>

                <div className="flex gap-1">
                  {activeNote.tags.map(t => (
                    <Badge key={t} variant="cyan">#{t}</Badge>
                  ))}
                </div>
              </div>

              {/* Note Content Display */}
              <div className="p-4 rounded-xl bg-bg-dark border border-bg-border text-xs font-mono text-gray-200 whitespace-pre-wrap leading-relaxed">
                {activeNote.content}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-gray-500">Select a note to view</div>
          )}
        </div>
      </div>
    </div>
  );
};
