import React from 'react';
import {
  CheckCircle2, Clock, Code2, FolderGit2, Flame, GraduationCap, Award, Sparkles,
  ArrowUpRight, AlertTriangle, Play, ChevronRight, RefreshCw, BarChart2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';
import { HealthBadge } from '../common/HealthBadge';
import { calculateOverallCgpa, calculateConsistencyScore } from '../../utils/analyticsEngine';

export const DashboardView: React.FC = () => {
  const {
    tasks, timeBlocks, projects, dsaProblems, dsaPatterns, semesters,
    insights, activities, toggleTask, setFocusModeOpen, runPlanMyDay, setActiveTab, setReviewDeckModalOpen
  } = useApp();

  // Calculate today's stats
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const totalTasksCount = tasks.length;
  const todayProgress = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 78;

  const solvedDsaCount = dsaProblems.filter(p => p.status === 'Solved' || p.status === 'Mastered').length;
  const activeProjectsCount = projects.filter(p => p.status === 'Active').length;
  const { currentCgpa } = calculateOverallCgpa(semesters);
  const consistencyScore = calculateConsistencyScore(tasks, timeBlocks, dsaProblems, projects);

  const dueReviewsCount = dsaProblems.filter(p => p.status === 'Need Review' || (p.nextReviewDate && p.nextReviewDate <= new Date().toISOString().split('T')[0])).length;

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Top Greeting & Today Progress Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-bg-card via-bg-subtle to-bg-card border border-bg-border relative overflow-hidden shadow-xl">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-accent-blue/5 blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-1">
              <span>Thursday, August 20, 2026</span>
              <span>•</span>
              <span className="text-accent-emerald flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse-subtle" /> Year 2 CS Undergrad
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-white tracking-tight">
              Good evening, Bro.
            </h1>
            <p className="text-xs text-gray-400 mt-1 max-w-xl">
              Everything you need to become a highly skilled software engineer in college, connected in one system.
            </p>
          </div>

          {/* Today Overall Progress Card */}
          <div className="p-4 rounded-xl bg-bg-dark border border-bg-border/80 min-w-[280px] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">Today's Execution</span>
              <span className="font-bold text-accent-blue">{todayProgress}% Completed</span>
            </div>
            <ProgressBar progress={todayProgress} colorClass="bg-gradient-to-r from-blue-500 to-indigo-500" heightClass="h-2.5" />
            <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-1">
              <span>{completedTasksCount} of {totalTasksCount} tasks done</span>
              <span>Streak: 30 days 🔥</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">Study Time</span>
            <Clock className="w-4 h-4 text-accent-amber" />
          </div>
          <div className="text-xl font-mono font-bold text-white">4.5 hrs</div>
          <div className="text-[10px] font-mono text-accent-emerald mt-1">+1.2h vs avg</div>
        </div>

        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">Tasks Done</span>
            <CheckCircle2 className="w-4 h-4 text-accent-blue" />
          </div>
          <div className="text-xl font-mono font-bold text-white">{completedTasksCount}/{totalTasksCount}</div>
          <div className="text-[10px] font-mono text-gray-400 mt-1">{todayProgress}% velocity</div>
        </div>

        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">DSA Solved</span>
            <Code2 className="w-4 h-4 text-accent-emerald" />
          </div>
          <div className="text-xl font-mono font-bold text-white">{solvedDsaCount}</div>
          <div className="text-[10px] font-mono text-accent-rose mt-1">{dueReviewsCount} due for review</div>
        </div>

        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">Active Projects</span>
            <FolderGit2 className="w-4 h-4 text-accent-purple" />
          </div>
          <div className="text-xl font-mono font-bold text-white">{activeProjectsCount}</div>
          <div className="text-[10px] font-mono text-accent-emerald mt-1">2 Healthy</div>
        </div>

        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">Current CGPA</span>
            <GraduationCap className="w-4 h-4 text-accent-cyan" />
          </div>
          <div className="text-xl font-mono font-bold text-white">{currentCgpa}</div>
          <div className="text-[10px] font-mono text-gray-400 mt-1">Target: 9.20</div>
        </div>

        <div className="p-4 rounded-xl bg-bg-card border border-bg-border hover:border-gray-700 transition-colors">
          <div className="flex items-center justify-between text-gray-400 mb-2">
            <span className="text-[11px] font-mono uppercase">Consistency</span>
            <Flame className="w-4 h-4 text-accent-rose" />
          </div>
          <div className="text-xl font-mono font-bold text-accent-rose">{consistencyScore}/100</div>
          <div className="text-[10px] font-mono text-accent-emerald mt-1">Top 5% student</div>
        </div>
      </div>

      {/* Main Grid: Today Priorities + Active Projects + Engineering Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Today Priorities (2 Cols wide on desktop) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Priorities */}
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-blue" />
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-200">
                  Today's Priority Tasks
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={runPlanMyDay}
                  className="px-2.5 py-1 rounded-lg bg-accent-amber/10 text-accent-amber border border-accent-amber/30 text-xs font-mono font-medium hover:bg-accent-amber/20 flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Plan Day
                </button>
                <button
                  onClick={() => setActiveTab('today')}
                  className="text-xs font-mono text-gray-400 hover:text-white flex items-center gap-1"
                >
                  View Planner <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {tasks.map(t => (
                <div
                  key={t.id}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    t.completed
                      ? 'bg-bg-dark/40 border-bg-border/40 opacity-60'
                      : 'bg-bg-dark border-bg-border hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => toggleTask(t.id)}
                      className="w-4 h-4 rounded border-gray-700 bg-bg-card text-accent-blue focus:ring-0 cursor-pointer"
                    />
                    <div className="min-w-0">
                      <div className={`text-xs font-mono font-medium text-gray-100 truncate ${t.completed ? 'line-through text-gray-500' : ''}`}>
                        {t.title}
                      </div>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400 mt-0.5">
                        <span className="text-gray-300">{t.category}</span>
                        <span>•</span>
                        <span>{t.estimatedMinutes} min</span>
                        {t.deadline && (
                          <>
                            <span>•</span>
                            <span className="text-accent-amber">{t.deadline}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Badge variant={t.priority === 'HIGH' ? 'danger' : t.priority === 'MEDIUM' ? 'warning' : 'default'}>
                      {t.priority}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Current Engineering Projects */}
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderGit2 className="w-4 h-4 text-accent-purple" />
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-200">
                  Active Engineering Projects
                </h3>
              </div>
              <button
                onClick={() => setActiveTab('projects')}
                className="text-xs font-mono text-gray-400 hover:text-white flex items-center gap-1"
              >
                All Workspace <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.slice(0, 2).map(p => (
                <div key={p.id} className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-3 hover:border-gray-700 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-mono font-bold text-gray-100">{p.name}</h4>
                      <p className="text-[11px] text-gray-400 line-clamp-2 mt-0.5">{p.description}</p>
                    </div>
                    <HealthBadge health={p.health} />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                      <span>Progress</span>
                      <span className="font-bold text-gray-200">{p.progressPercent}%</span>
                    </div>
                    <ProgressBar progress={p.progressPercent} colorClass="bg-accent-purple" heightClass="h-2" />
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {p.techStack.slice(0, 3).map(tech => (
                        <span key={tech} className="px-1.5 py-0.5 rounded bg-bg-border text-gray-300">{tech}</span>
                      ))}
                    </div>
                    <span>Due: {p.deadline}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Engineering Insights + DSA Pattern Mastery + Upcoming Deadlines */}
        <div className="space-y-6">
          {/* Engineering Insights Widget */}
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
            <div className="flex items-center gap-2 text-accent-amber">
              <Sparkles className="w-4 h-4" />
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-200">
                Engineering Insights
              </h3>
            </div>

            <div className="space-y-2.5">
              {insights.map(ins => (
                <div
                  key={ins.id}
                  className={`p-3 rounded-xl border text-xs font-mono space-y-2 ${
                    ins.type === 'warning'
                      ? 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                      : ins.type === 'success'
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                      : 'bg-blue-500/10 border-blue-500/20 text-blue-300'
                  }`}
                >
                  <p className="leading-relaxed">{ins.message}</p>
                  {ins.actionText && (
                    <button
                      onClick={() => {
                        if (ins.actionKey === 'dsa') setReviewDeckModalOpen(true);
                        else if (ins.actionKey) setActiveTab(ins.actionKey as any);
                      }}
                      className="text-[11px] underline font-bold hover:opacity-80 flex items-center gap-1"
                    >
                      {ins.actionText} →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* DSA Pattern Snapshot */}
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-accent-emerald" />
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-gray-200">
                  DSA Pattern Mastery
                </h3>
              </div>
              <button onClick={() => setActiveTab('dsa')} className="text-xs font-mono text-gray-400 hover:text-white">
                All Patterns →
              </button>
            </div>

            <div className="space-y-2.5 pt-1">
              {dsaPatterns.slice(0, 4).map(pat => (
                <div key={pat.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-300">{pat.name}</span>
                    <span className="font-bold text-accent-emerald">{pat.masteryPercent}%</span>
                  </div>
                  <ProgressBar progress={pat.masteryPercent} colorClass="bg-accent-emerald" heightClass="h-1.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">
              Recent Engineering Activity
            </h3>
            <div className="space-y-3 pt-1">
              {activities.slice(0, 3).map(act => (
                <div key={act.id} className="flex items-start gap-2.5 text-xs font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-blue mt-1.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-200 line-clamp-1">{act.description}</p>
                    <span className="text-[10px] text-gray-500">{act.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
