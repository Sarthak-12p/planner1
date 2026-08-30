import React from 'react';
import {
  LayoutDashboard, CalendarDays, Calendar, Inbox, Code2, Map, GitGraph, BookOpen,
  FileText, FolderGit2, GitBranch, GraduationCap, Briefcase, BarChart3,
  Settings, Command, Zap
} from 'lucide-react';
import { useApp, type NavTab } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, setCommandPaletteOpen, setFocusModeOpen, dsaProblems } = useApp();

  const dueReviewsCount = dsaProblems.filter(p => p.status === 'Need Review' || (p.nextReviewDate && p.nextReviewDate <= new Date().toISOString().split('T')[0])).length;

  const navSection = (title: string, items: { id: NavTab; label: string; icon: React.ReactNode; badge?: string | number; color?: string }[]) => (
    <div className="mb-5">
      <div className="px-3 mb-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500">
        {title}
      </div>
      <div className="space-y-0.5">
        {items.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono transition-all duration-150 group ${
                isActive
                  ? 'bg-bg-subtle text-gray-100 font-semibold border-l-2 border-accent-blue shadow-sm'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-bg-hover'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-4 h-4 shrink-0 transition-colors ${isActive ? (item.color || 'text-accent-blue') : 'text-gray-400 group-hover:text-gray-300'}`}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-accent-rose/20 text-accent-rose border border-accent-rose/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside className="w-64 bg-bg-dark border-r border-bg-border flex flex-col h-screen shrink-0 select-none overflow-hidden">
      {/* Brand Header */}
      <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 via-blue-600 to-purple-600 flex items-center justify-center font-mono font-bold text-white text-xs shadow-md glow-blue">
            OS
          </div>
          <div>
            <h1 className="text-xs font-mono font-bold tracking-wider text-gray-100 uppercase">EngOS</h1>
            <p className="text-[10px] font-mono text-gray-400">CS Student OS v4.0</p>
          </div>
        </div>

        <button
          onClick={() => setFocusModeOpen(true)}
          className="p-1.5 rounded-lg bg-accent-indigo/10 border border-accent-indigo/30 text-accent-indigo hover:bg-accent-indigo/20 transition-colors"
          title="Start Focus Mode"
        >
          <Zap className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Navigation Links Scroll Area */}
      <div className="flex-1 overflow-y-auto p-3 custom-scrollbar">
        {navSection('COMMAND CENTER', [
          { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, color: 'text-accent-blue' },
          { id: 'today', label: 'Today Planner', icon: <CalendarDays className="w-4 h-4" />, color: 'text-accent-amber' },
          { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-4 h-4" /> },
          { id: 'inbox', label: 'Inbox & Quick Capture', icon: <Inbox className="w-4 h-4" /> }
        ])}

        {navSection('LEARNING', [
          { id: 'dsa', label: 'DSA Hub', icon: <Code2 className="w-4 h-4" />, badge: dueReviewsCount > 0 ? `${dueReviewsCount} due` : undefined, color: 'text-accent-emerald' },
          { id: 'roadmaps', label: 'Roadmaps', icon: <Map className="w-4 h-4" />, color: 'text-accent-indigo' },
          { id: 'skills', label: 'Skills Graph', icon: <GitGraph className="w-4 h-4" />, color: 'text-accent-purple' },
          { id: 'resources', label: 'Resource Library', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'notes', label: 'Technical Notes', icon: <FileText className="w-4 h-4" />, color: 'text-accent-cyan' }
        ])}

        {navSection('BUILD', [
          { id: 'projects', label: 'Projects Workspace', icon: <FolderGit2 className="w-4 h-4" />, color: 'text-accent-purple' },
          { id: 'github', label: 'GitHub & Open Source', icon: <GitBranch className="w-4 h-4" /> }
        ])}

        {navSection('COLLEGE', [
          { id: 'college', label: 'Academics & CGPA', icon: <GraduationCap className="w-4 h-4" />, color: 'text-accent-cyan' }
        ])}

        {navSection('CAREER', [
          { id: 'career', label: 'Goals & Internships', icon: <Briefcase className="w-4 h-4" />, color: 'text-accent-emerald' }
        ])}

        {navSection('ANALYTICS', [
          { id: 'analytics', label: 'Progress & Insights', icon: <BarChart3 className="w-4 h-4" />, color: 'text-accent-amber' }
        ])}
      </div>

      {/* Bottom Profile & Command Palette Bar */}
      <div className="p-3 border-t border-bg-border bg-bg-dark space-y-2">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full px-3 py-1.5 rounded-lg bg-bg-card border border-bg-border text-xs font-mono text-gray-400 hover:text-white flex items-center justify-between transition-colors"
        >
          <span className="flex items-center gap-2">
            <Command className="w-3.5 h-3.5 text-accent-blue" /> Search / Cmd+K
          </span>
          <kbd className="text-[9px] bg-bg-border px-1.5 py-0.5 rounded text-gray-400">⌘K</kbd>
        </button>

        <div
          onClick={() => setActiveTab('settings')}
          className="px-3 py-2 rounded-lg bg-bg-card border border-bg-border/60 flex items-center justify-between cursor-pointer hover:bg-bg-hover transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-6 h-6 rounded-full bg-accent-indigo/20 text-accent-indigo flex items-center justify-center font-mono text-xs font-bold border border-accent-indigo/30">
              B
            </div>
            <div className="min-w-0">
              <div className="text-xs font-mono font-semibold text-gray-200 truncate">Bro</div>
              <div className="text-[10px] font-mono text-gray-400 truncate">Year 2 CS Undergrad</div>
            </div>
          </div>
          <Settings className="w-4 h-4 text-gray-400 hover:text-white shrink-0" />
        </div>
      </div>
    </aside>
  );
};
