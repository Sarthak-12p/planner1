import React from 'react';
import { Inbox, Plus, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const InboxView: React.FC = () => {
  const { tasks, toggleTask, setQuickCaptureOpen } = useApp();

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-blue mb-1">
            <Inbox className="w-4 h-4" />
            <span>Fast Entry Vault</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Inbox & Quick Capture</h1>
          <p className="text-xs text-gray-400 mt-1">
            Unprocessed thoughts, quick tasks, articles to read, and DSA problems to attempt later.
          </p>
        </div>

        <button
          onClick={() => setQuickCaptureOpen(true)}
          className="px-4 py-2 rounded-xl bg-accent-blue text-white font-mono text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Quick Capture
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3">
        <h3 className="text-xs font-mono font-bold uppercase text-gray-400">All Logged Tasks & Quick Captures</h3>
        <div className="space-y-2">
          {tasks.map(t => (
            <div key={t.id} className="p-3.5 rounded-xl bg-bg-dark border border-bg-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleTask(t.id)}
                  className="w-4 h-4 rounded border-gray-700 bg-bg-card text-accent-blue cursor-pointer"
                />
                <span className={`text-xs font-mono font-medium ${t.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                  {t.title} ({t.category})
                </span>
              </div>
              <span className="text-[10px] font-mono text-gray-500">{t.priority} • {t.estimatedMinutes}m</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
