import React from 'react';
import { Search, Plus, Zap, Sparkles, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NotificationCenter } from '../common/NotificationCenter';

export const Topbar: React.FC = () => {
  const { activeTab, setCommandPaletteOpen, setQuickCaptureOpen, setFocusModeOpen, runPlanMyDay, theme, toggleTheme } = useApp();

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Command Center Dashboard';
      case 'today': return 'Intelligent Daily Planner';
      case 'calendar': return 'Academic & Engineering Calendar';
      case 'inbox': return 'Inbox & Quick Capture';
      case 'dsa': return 'DSA Problem Database & Pattern Engine';
      case 'roadmaps': return 'Learning Roadmaps & Timelines';
      case 'skills': return 'Computer Science Skill Tree & Matrix';
      case 'resources': return 'Resource Library & Reading List';
      case 'notes': return 'Technical Notes & Knowledge Graph';
      case 'projects': return 'Engineering Projects Workspace';
      case 'github': return 'GitHub & Open Source Tracker';
      case 'college': return '4-Year College Academics & CGPA';
      case 'career': return 'Career Goals & Internship Pipeline';
      case 'analytics': return 'Engineering Analytics & Review';
      case 'settings': return 'System Settings & Preferences';
      default: return 'EngOS Command Center';
    }
  };

  return (
    <header className="h-14 bg-bg-dark border-b border-bg-border px-6 flex items-center justify-between shrink-0 z-30 select-none">
      {/* Title & Section Breadcrumb */}
      <div className="flex items-center gap-3">
        <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-100 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse-subtle" />
          {getTitle()}
        </h2>
      </div>

      {/* Global Quick Action Buttons */}
      <div className="flex items-center gap-3">
        {/* Search trigger */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-card border border-bg-border text-xs font-mono text-gray-400 hover:text-white hover:border-gray-700 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-gray-400" />
          <span>Quick search...</span>
          <kbd className="text-[10px] bg-bg-border px-1.5 py-0.5 rounded text-gray-400">⌘K</kbd>
        </button>

        {/* Plan My Day button */}
        <button
          onClick={runPlanMyDay}
          className="px-3 py-1.5 rounded-lg bg-accent-amber/10 border border-accent-amber/30 text-accent-amber hover:bg-accent-amber/20 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Plan My Day</span>
        </button>

        {/* Quick Capture task */}
        <button
          onClick={() => setQuickCaptureOpen(true)}
          className="px-3 py-1.5 rounded-lg bg-accent-blue text-white hover:bg-blue-600 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Task</span>
        </button>

        {/* Focus Mode */}
        <button
          onClick={() => setFocusModeOpen(true)}
          className="p-2 rounded-lg bg-accent-indigo/10 text-accent-indigo border border-accent-indigo/30 hover:bg-accent-indigo/20 transition-colors"
          title="Launch Focus Mode"
        >
          <Zap className="w-4 h-4" />
        </button>

        {/* Theme Toggle (Light / Dark) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-bg-card border border-bg-border hover:border-accent-blue/50 text-gray-400 hover:text-gray-100 transition-all flex items-center justify-center group"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-500 group-hover:-rotate-12 transition-transform duration-300" />
          )}
        </button>

        {/* Notification Center */}
        <NotificationCenter />
      </div>
    </header>
  );
};
