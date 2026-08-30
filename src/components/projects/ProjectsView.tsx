import React, { useState } from 'react';
import { FolderGit2, Plus, ExternalLink, GitBranch, CheckCircle2, Clock, Activity, AlertTriangle, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HealthBadge } from '../common/HealthBadge';
import { ProgressBar } from '../common/ProgressBar';

export const ProjectsView: React.FC = () => {
  const { projects, toggleMilestone, addProject } = useApp();
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0]?.id || '');
  const [showAddForm, setShowAddForm] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [techStackStr, setTechStackStr] = useState('Node.js, TypeScript, Redis');
  const [goal, setGoal] = useState('');
  const [deadline, setDeadline] = useState('2026-10-15');

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addProject({
      name: name.trim(),
      description: description.trim(),
      techStack: techStackStr.split(',').map(s => s.trim()).filter(Boolean),
      goal: goal.trim() || 'Build production software',
      status: 'Active',
      startDate: new Date().toISOString().split('T')[0],
      deadline,
      githubUrl: 'https://github.com',
      milestones: [
        { id: `pm-${Date.now()}-1`, title: 'System Architecture & Schema Design', completed: true },
        { id: `pm-${Date.now()}-2`, title: 'Core API Endpoints & Logic', completed: false }
      ]
    });

    setName('');
    setDescription('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-purple mb-1">
            <FolderGit2 className="w-4 h-4" />
            <span>Engineering Portfolio Workspace</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Engineering Projects & Health Engine</h1>
          <p className="text-xs text-gray-400 mt-1">
            Track milestones, milestone velocity, automated project health (🟢/🟡/🔴), architecture notes, and GitHub activity.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-4 py-2 rounded-xl bg-accent-purple text-white hover:bg-purple-600 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Create Project
        </button>
      </div>

      {/* Add Project inline form */}
      {showAddForm && (
        <form onSubmit={handleCreateProject} className="p-5 rounded-2xl bg-bg-card border border-accent-purple/40 space-y-3 animate-fade-in">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-purple">Create New Engineering Project</h3>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Project Name (e.g. LSM-Tree KV Store)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
            />
            <input
              type="text"
              placeholder="Tech Stack (comma separated)"
              value={techStackStr}
              onChange={(e) => setTechStackStr(e.target.value)}
              className="px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
            />
          </div>
          <textarea
            rows={2}
            placeholder="Project Description & System Goal..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="px-3 py-1.5 text-xs font-mono text-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-accent-purple text-white font-mono text-xs font-semibold">Save Project</button>
          </div>
        </form>
      )}

      {/* Projects Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map(p => {
          const isSelected = p.id === selectedProjectId;
          return (
            <div
              key={p.id}
              onClick={() => setSelectedProjectId(p.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-4 ${
                isSelected
                  ? 'bg-bg-subtle border-accent-purple shadow-lg glow-purple'
                  : 'bg-bg-card border-bg-border hover:border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-mono font-bold text-gray-100">{p.name}</h3>
                  <div className="text-[10px] font-mono text-gray-400 mt-0.5">{p.status} • Due {p.deadline}</div>
                </div>
                <HealthBadge health={p.health} />
              </div>

              <p className="text-xs text-gray-400 line-clamp-2">{p.description}</p>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-bold text-accent-purple">{p.progressPercent}%</span>
                </div>
                <ProgressBar progress={p.progressPercent} colorClass="bg-accent-purple" heightClass="h-2" />
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {p.techStack.map(t => (
                  <span key={t} className="px-2 py-0.5 rounded bg-bg-dark text-[10px] font-mono text-gray-300 border border-bg-border">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Project Breakdown & Milestones */}
      {activeProject && (
        <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-bg-border pb-4">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-base font-mono font-bold text-gray-100">{activeProject.name}</h2>
                <HealthBadge health={activeProject.health} />
              </div>
              <p className="text-xs text-gray-400 mt-1">{activeProject.description}</p>
            </div>

            <div className="flex items-center gap-3">
              {activeProject.githubUrl && (
                <a href={activeProject.githubUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-bg-dark border border-bg-border text-xs font-mono text-gray-300 hover:text-white flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5" /> Repository
                </a>
              )}
              {activeProject.demoUrl && (
                <a href={activeProject.demoUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-accent-purple/20 border border-accent-purple/40 text-accent-purple text-xs font-mono font-semibold flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Milestones Checklist */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
                Project Milestones & Deliverables
              </h3>

              <div className="space-y-2">
                {activeProject.milestones.map(m => (
                  <div key={m.id} className="p-3.5 rounded-xl bg-bg-dark border border-bg-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={m.completed}
                        onChange={() => toggleMilestone(activeProject.id, m.id)}
                        className="w-4 h-4 rounded border-gray-700 bg-bg-card text-accent-purple focus:ring-0 cursor-pointer"
                      />
                      <span className={`text-xs font-mono font-medium ${m.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                        {m.title}
                      </span>
                    </div>
                    {m.dueDate && (
                      <span className="text-[10px] font-mono text-gray-500">Due: {m.dueDate}</span>
                    )}
                  </div>
                ))}
              </div>

              {activeProject.architectureNotes && (
                <div className="p-4 rounded-xl bg-bg-dark border border-bg-border/60 space-y-1">
                  <span className="text-[10px] font-mono text-accent-purple uppercase font-semibold">Architecture & System Design Notes:</span>
                  <p className="text-xs font-mono text-gray-300">{activeProject.architectureNotes}</p>
                </div>
              )}
            </div>

            {/* Right Col: Activity Log History */}
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-accent-purple" /> Development Activity Log
              </h3>
              <div className="space-y-3 pt-1">
                {activeProject.activityHistory.map((act, i) => (
                  <div key={i} className="text-xs font-mono space-y-0.5 border-b border-bg-border/40 pb-2 last:border-0">
                    <p className="text-gray-200">{act.message}</p>
                    <span className="text-[10px] text-gray-500">{act.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
