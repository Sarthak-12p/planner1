import React, { useState, useEffect } from 'react';
import { Search, Plus, Play, Sparkles, Code2, FolderGit2, BookOpen, FileText, CheckSquare, GraduationCap, ArrowRight } from 'lucide-react';
import { useApp, type NavTab } from '../../context/AppContext';

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen, setCommandPaletteOpen, setActiveTab,
    tasks, projects, dsaProblems, resources, notes, skills, semesters,
    setAddProblemModalOpen, setAddResourceModalOpen, setNoteEditorModalOpen, setFocusModeOpen, runPlanMyDay, setQuickCaptureOpen
  } = useApp();

  const [query, setQuery] = useState('');

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setCommandPaletteOpen(true);
      } else if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  if (!commandPaletteOpen) return null;

  const navigate = (tab: NavTab) => {
    setActiveTab(tab);
    setCommandPaletteOpen(false);
  };

  // Filter search results
  const q = query.toLowerCase().trim();

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(q)).slice(0, 3);
  const filteredDsa = dsaProblems.filter(p => p.name.toLowerCase().includes(q) || p.topic.toLowerCase().includes(q)).slice(0, 3);
  const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)).slice(0, 3);
  const filteredNotes = notes.filter(n => n.title.toLowerCase().includes(q) || n.tags.some(t => t.toLowerCase().includes(q))).slice(0, 3);
  const filteredResources = resources.filter(r => r.title.toLowerCase().includes(q)).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-bg-border bg-bg-dark/50">
          <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Search tasks, DSA problems, projects, resources, notes... (Press Esc to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-gray-100 placeholder-gray-500 focus:outline-none font-mono"
          />
          <kbd className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-bg-border text-gray-400">
            ESC
          </kbd>
        </div>

        {/* Action & Search Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-4">
          {/* Quick Actions */}
          {q === '' && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-500">
                Quick Actions
              </div>
              <div className="mt-1 space-y-1">
                <button
                  onClick={() => { setQuickCaptureOpen(true); setCommandPaletteOpen(false); }}
                  className="w-full px-3 py-2 text-left rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover hover:text-white flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Plus className="w-4 h-4 text-accent-blue" /> Quick Capture Thought / Task
                  </span>
                  <span className="text-gray-500">Ctrl+N</span>
                </button>
                <button
                  onClick={() => { setAddProblemModalOpen(true); setCommandPaletteOpen(false); }}
                  className="w-full px-3 py-2 text-left rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover hover:text-white flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-accent-emerald" /> Log Solved DSA Problem
                  </span>
                </button>
                <button
                  onClick={() => { setFocusModeOpen(true); setCommandPaletteOpen(false); }}
                  className="w-full px-3 py-2 text-left rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover hover:text-white flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Play className="w-4 h-4 text-accent-purple" /> Start Focus Pomodoro Session
                  </span>
                </button>
                <button
                  onClick={() => { runPlanMyDay(); setCommandPaletteOpen(false); }}
                  className="w-full px-3 py-2 text-left rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover hover:text-white flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent-amber" /> Run "Plan My Day" Generator
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Navigation Shortcuts */}
          {q === '' && (
            <div>
              <div className="px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-gray-500">
                Navigation
              </div>
              <div className="mt-1 grid grid-cols-2 gap-1">
                <button onClick={() => navigate('dashboard')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-accent-blue" /> Dashboard
                </button>
                <button onClick={() => navigate('today')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-accent-amber" /> Today Planner
                </button>
                <button onClick={() => navigate('dsa')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-accent-emerald" /> DSA Hub
                </button>
                <button onClick={() => navigate('projects')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-accent-purple" /> Projects
                </button>
                <button onClick={() => navigate('college')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-accent-cyan" /> College Academics
                </button>
                <button onClick={() => navigate('roadmaps')} className="px-3 py-2 rounded-lg text-xs font-mono text-gray-300 hover:bg-bg-hover flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-accent-indigo" /> Roadmaps & Skills
                </button>
              </div>
            </div>
          )}

          {/* Search Query Results */}
          {q !== '' && (
            <div className="space-y-4">
              {filteredDsa.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-mono font-semibold uppercase text-accent-emerald">DSA Problems</div>
                  {filteredDsa.map(p => (
                    <div key={p.id} onClick={() => navigate('dsa')} className="p-2.5 rounded-lg hover:bg-bg-hover cursor-pointer flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-200">{p.name} ({p.topic})</span>
                      <span className="text-[10px] font-mono text-gray-400">{p.difficulty}</span>
                    </div>
                  ))}
                </div>
              )}

              {filteredProjects.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-mono font-semibold uppercase text-accent-purple">Projects</div>
                  {filteredProjects.map(p => (
                    <div key={p.id} onClick={() => navigate('projects')} className="p-2.5 rounded-lg hover:bg-bg-hover cursor-pointer flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-200">{p.name}</span>
                      <span className="text-[10px] font-mono text-gray-400">{p.progressPercent}%</span>
                    </div>
                  ))}
                </div>
              )}

              {filteredNotes.length > 0 && (
                <div>
                  <div className="px-3 py-1 text-[11px] font-mono font-semibold uppercase text-accent-indigo">Notes</div>
                  {filteredNotes.map(n => (
                    <div key={n.id} onClick={() => navigate('notes')} className="p-2.5 rounded-lg hover:bg-bg-hover cursor-pointer flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-200">{n.title}</span>
                      <span className="text-[10px] font-mono text-gray-400">{n.tags.join(', ')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-bg-dark border-t border-bg-border flex items-center justify-between text-[11px] font-mono text-gray-500">
          <span>Navigate with arrows, select with Enter</span>
          <span>EngOS v4.0</span>
        </div>
      </div>
    </div>
  );
};
