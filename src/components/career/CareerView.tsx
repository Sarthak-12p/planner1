import React, { useState } from 'react';
import { Briefcase, Award, Plus, ExternalLink, CheckCircle, Flame, Trophy, FileText, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import type { InternshipStatus } from '../../types';

export const CareerView: React.FC = () => {
  const { careerGoals, internships, achievements, updateInternshipStatus, addInternship } = useApp();

  const [activeTabMode, setActiveTabMode] = useState<'pipeline' | 'goals' | 'achievements'>('pipeline');
  const [showAddModal, setShowAddModal] = useState(false);

  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('Software Engineering Intern');
  const [location, setLocation] = useState('Remote / SF');
  const [status, setStatus] = useState<InternshipStatus>('Applied');

  const pipelineStages: InternshipStatus[] = ['Wishlist', 'Preparing', 'Applied', 'OA', 'Interview', 'Offer', 'Rejected'];

  const handleAddInternship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim()) return;

    addInternship({
      company: company.trim(),
      position,
      location,
      appliedDate: new Date().toISOString().split('T')[0],
      deadline: '2026-10-30',
      status,
      referral: false
    });

    setCompany('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-emerald mb-1">
            <Briefcase className="w-4 h-4" />
            <span>Career & Internship Engine</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Career Goals & Internship Pipeline</h1>
          <p className="text-xs text-gray-400 mt-1">
            Manage application stages (Wishlist → Applied → OA → Interview → Offer), track career goals, and showcase achievements.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(!showAddModal)}
          className="px-4 py-2 rounded-xl bg-accent-emerald text-white hover:bg-emerald-600 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Application
        </button>
      </div>

      {/* Add Application Form Modal */}
      {showAddModal && (
        <form onSubmit={handleAddInternship} className="p-5 rounded-2xl bg-bg-card border border-accent-emerald/40 space-y-3 animate-fade-in">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-emerald">Add Internship Application</h3>
          <div className="grid grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Company Name (e.g. Stripe, Vercel)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
              className="px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
            />
            <input
              type="text"
              placeholder="Position Title"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as InternshipStatus)}
              className="px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-200"
            >
              {pipelineStages.map(st => <option key={st} value={st}>{st}</option>)}
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddModal(false)} className="px-3 py-1.5 text-xs font-mono text-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-accent-emerald text-white font-mono text-xs font-semibold">Save Application</button>
          </div>
        </form>
      )}

      {/* Tabs Selector */}
      <div className="flex items-center gap-2 border-b border-bg-border pb-3 text-xs font-mono">
        <button
          onClick={() => setActiveTabMode('pipeline')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'pipeline'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Internship Pipeline Kanban ({internships.length})
        </button>

        <button
          onClick={() => setActiveTabMode('goals')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'goals'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Career Goals & Milestones ({careerGoals.length})
        </button>

        <button
          onClick={() => setActiveTabMode('achievements')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'achievements'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Achievements Showcase & Resume Bullets ({achievements.length})
        </button>
      </div>

      {/* TAB 1: Internship Pipeline Kanban View */}
      {activeTabMode === 'pipeline' && (
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-3 overflow-x-auto pb-4">
          {pipelineStages.map(stage => {
            const apps = internships.filter(i => i.status === stage);
            return (
              <div key={stage} className="p-3 rounded-2xl bg-bg-card border border-bg-border flex flex-col space-y-3 min-w-[200px]">
                <div className="flex items-center justify-between border-b border-bg-border pb-2">
                  <span className="text-xs font-mono font-bold text-gray-200">{stage}</span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-bg-dark text-gray-400 border border-bg-border">
                    {apps.length}
                  </span>
                </div>

                <div className="space-y-2 flex-1">
                  {apps.map(app => (
                    <div key={app.id} className="p-3 rounded-xl bg-bg-dark border border-bg-border space-y-2 hover:border-gray-700 transition-colors">
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs font-mono font-bold text-gray-100">{app.company}</h4>
                        {app.referral && <Badge variant="purple">Referral</Badge>}
                      </div>
                      <p className="text-[10px] font-mono text-gray-400">{app.position}</p>
                      {app.interviewStage && (
                        <p className="text-[10px] font-mono text-accent-amber p-1.5 rounded bg-amber-500/10 border border-amber-500/20">
                          {app.interviewStage}
                        </p>
                      )}

                      {/* Status Change Dropdown */}
                      <select
                        value={app.status}
                        onChange={(e) => updateInternshipStatus(app.id, e.target.value as InternshipStatus)}
                        className="w-full text-[10px] font-mono bg-bg-card border border-bg-border text-gray-300 rounded px-1.5 py-1 focus:outline-none"
                      >
                        {pipelineStages.map(st => <option key={st} value={st}>Move to {st}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: Career Goals View */}
      {activeTabMode === 'goals' && (
        <div className="space-y-4">
          {careerGoals.map(cg => (
            <div key={cg.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono text-accent-emerald font-bold uppercase">{cg.health}</span>
                  <h3 className="text-sm font-mono font-bold text-gray-100">{cg.title}</h3>
                </div>
                <div className="text-xs font-mono text-gray-400">Target Date: {cg.targetDate}</div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-400">Goal Velocity</span>
                  <span className="font-bold text-accent-emerald">{cg.progressPercent}%</span>
                </div>
                <ProgressBar progress={cg.progressPercent} colorClass="bg-accent-emerald" heightClass="h-2.5" />
              </div>

              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Sub-milestones:</span>
                {cg.milestones.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-gray-300">
                    <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] ${m.completed ? 'bg-accent-emerald text-white' : 'bg-bg-dark border border-bg-border text-gray-500'}`}>
                      {m.completed ? '✓' : ''}
                    </span>
                    <span className={m.completed ? 'line-through text-gray-500' : ''}>{m.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Achievements Showcase & Resume Exporter */}
      {activeTabMode === 'achievements' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map(ach => (
              <div key={ach.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border flex items-start gap-4">
                <div className="p-3 rounded-xl bg-accent-amber/10 border border-accent-amber/30 text-accent-amber shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-mono font-bold text-gray-100">{ach.title}</h4>
                    <Badge variant="warning">{ach.category}</Badge>
                  </div>
                  <p className="text-xs text-gray-400">{ach.description}</p>
                  <span className="text-[10px] font-mono text-gray-500 block pt-1">Unlocked on {ach.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Resume Bullet Point Generator Box */}
          <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase text-accent-emerald flex items-center gap-2">
              <FileText className="w-4 h-4" /> Markdown Resume Bullet Point Exporter
            </h3>
            <pre className="p-4 rounded-xl bg-bg-dark border border-bg-border text-xs font-mono text-emerald-400 overflow-x-auto">
{`• Engineered microservices-based Distributed Expense Tracker handling 1,000 req/sec with PostgreSQL composite indexing and Redis TTL caching.
• Solved 100+ Data Structures & Algorithms problems across LeetCode & Codeforces maintaining 83% pattern mastery in Binary Search & Graphs.
• Contributed bug fixes to open-source TypeScript infrastructure tooling.
• Maintained 8.70 Cumulative CGPA across 4 semesters of Computer Science coursework.`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
