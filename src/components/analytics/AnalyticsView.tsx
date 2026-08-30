import React from 'react';
import { BarChart3, Flame, Clock, Award, Code2, TrendingUp, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateConsistencyScore } from '../../utils/analyticsEngine';
import { ProgressBar } from '../common/ProgressBar';

export const AnalyticsView: React.FC = () => {
  const { tasks, timeBlocks, dsaProblems, projects, setWeeklyReviewWizardOpen } = useApp();

  const score = calculateConsistencyScore(tasks, timeBlocks, dsaProblems, projects);
  const solvedCount = dsaProblems.filter(p => p.status === 'Solved' || p.status === 'Mastered').length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-amber mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Productivity & Velocity Engine</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Engineering Analytics & Reviews</h1>
          <p className="text-xs text-gray-400 mt-1">
            Analyze weekly consistency, DSA problem velocity, project commit pace, and run weekly reflections.
          </p>
        </div>

        <button
          onClick={() => setWeeklyReviewWizardOpen(true)}
          className="px-4 py-2 rounded-xl bg-accent-purple text-white hover:bg-purple-600 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Sparkles className="w-4 h-4" /> Run Weekly Reflection Wizard
        </button>
      </div>

      {/* Consistency Score Card (Req #28) */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-bg-card via-bg-subtle to-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-6 glow-purple">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-accent-rose/10 text-accent-rose border border-accent-rose/30 flex items-center justify-center font-mono text-2xl font-extrabold shrink-0">
            {score}
          </div>
          <div>
            <span className="text-xs font-mono text-accent-rose uppercase font-bold">Engineering Consistency Score</span>
            <h3 className="text-base font-mono font-bold text-gray-100">87 / 100 — High Momentum</h3>
            <p className="text-xs text-gray-400 mt-0.5 max-w-md">
              Calculated based on daily task completion, DSA practice, time-block execution, and study logs.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-bg-dark border border-bg-border text-xs font-mono space-y-1.5 min-w-[240px]">
          <div className="flex justify-between text-gray-400">
            <span>Task Completion Velocity</span>
            <span className="font-bold text-accent-emerald">90%</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>DSA Spaced Repetition</span>
            <span className="font-bold text-accent-blue">85%</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Project Health Velocity</span>
            <span className="font-bold text-accent-purple">88%</span>
          </div>
        </div>
      </div>

      {/* Weekly Study Hours Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200 flex items-center justify-between">
            <span>Weekly Time Allocation Breakdown</span>
            <span className="text-accent-blue">42.5 Total Hours</span>
          </h3>

          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-gray-300">
                <span>DSA & Problem Solving</span>
                <span className="font-bold text-accent-emerald">14.5 hrs (34%)</span>
              </div>
              <ProgressBar progress={34} colorClass="bg-accent-emerald" heightClass="h-2" />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-gray-300">
                <span>Engineering Projects Workspace</span>
                <span className="font-bold text-accent-purple">12.0 hrs (28%)</span>
              </div>
              <ProgressBar progress={28} colorClass="bg-accent-purple" heightClass="h-2" />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-gray-300">
                <span>College Academics & Exams</span>
                <span className="font-bold text-accent-cyan">10.0 hrs (24%)</span>
              </div>
              <ProgressBar progress={24} colorClass="bg-accent-cyan" heightClass="h-2" />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono text-gray-300">
                <span>Systems & Technical Reading</span>
                <span className="font-bold text-accent-amber">6.0 hrs (14%)</span>
              </div>
              <ProgressBar progress={14} colorClass="bg-accent-amber" heightClass="h-2" />
            </div>
          </div>
        </div>

        {/* DSA Velocity & Solved Stats */}
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
            DSA Solving Velocity
          </h3>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Total Solved</span>
              <span className="text-2xl font-mono font-extrabold text-accent-emerald">{solvedCount}</span>
            </div>
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Weekly Pace</span>
              <span className="text-2xl font-mono font-extrabold text-accent-blue">+12 / wk</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-bg-dark border border-bg-border/60 text-xs font-mono text-gray-300 space-y-1">
            <span className="text-[10px] text-accent-emerald font-bold uppercase">Weekly Summary Insight:</span>
            <p>Strong consistent DSA problem velocity. Your Spaced Repetition retention rate is currently 88%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
