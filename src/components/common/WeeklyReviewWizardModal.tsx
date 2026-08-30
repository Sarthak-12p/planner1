import React, { useState } from 'react';
import { X, Check, Award, Flame, BookOpen, Code2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateConsistencyScore } from '../../utils/analyticsEngine';

export const WeeklyReviewWizardModal: React.FC = () => {
  const { weeklyReviewWizardOpen, setWeeklyReviewWizardOpen, tasks, timeBlocks, dsaProblems, projects, logActivity } = useApp();

  const [accomplishments, setAccomplishments] = useState('Solved 12 DSA problems, completed JWT Auth & Redis cache on Expense Tracker, scored 92% in OS quiz.');
  const [blockers, setBlockers] = useState('Inconsistent project hours on Thursday due to college lab reports.');
  const [lessonsLearned, setLessonsLearned] = useState('Always use binary search lower_bound template instead of writing custom while condition from scratch.');
  const [nextWeekFocus, setNextWeekFocus] = useState('Graph algorithms (BFS/DFS, Topological Sort), complete WebSocket module in Expense Tracker.');

  if (!weeklyReviewWizardOpen) return null;

  const score = calculateConsistencyScore(tasks, timeBlocks, dsaProblems, projects);
  const dsaCount = dsaProblems.filter(p => p.status === 'Solved' || p.status === 'Mastered').length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logActivity('System', `Completed Weekly Reflection (Consistency Score: ${score}/100)`);
    setWeeklyReviewWizardOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-accent-purple" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">Weekly Engineering Reflection & Review</h3>
          </div>
          <button onClick={() => setWeeklyReviewWizardOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto space-y-4">
          <div className="grid grid-cols-4 gap-3 p-3 bg-bg-dark border border-bg-border rounded-xl">
            <div>
              <span className="text-[10px] font-mono uppercase text-gray-500 block">Consistency Score</span>
              <span className="text-xl font-mono font-bold text-accent-purple">{score}/100</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-gray-500 block">DSA Solved</span>
              <span className="text-xl font-mono font-bold text-accent-emerald">{dsaCount}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-gray-500 block">Project Hours</span>
              <span className="text-xl font-mono font-bold text-accent-blue">14.5 hrs</span>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase text-gray-500 block">College Study</span>
              <span className="text-xl font-mono font-bold text-accent-amber">12.0 hrs</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-300 mb-1 font-semibold">1. Major Accomplishments This Week</label>
            <textarea
              rows={2}
              value={accomplishments}
              onChange={(e) => setAccomplishments(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono focus:outline-none focus:border-accent-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-300 mb-1 font-semibold">2. What Blocked You / Areas for Improvement</label>
            <textarea
              rows={2}
              value={blockers}
              onChange={(e) => setBlockers(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono focus:outline-none focus:border-accent-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-300 mb-1 font-semibold">3. Key Engineering Lessons Learned</label>
            <textarea
              rows={2}
              value={lessonsLearned}
              onChange={(e) => setLessonsLearned(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono focus:outline-none focus:border-accent-purple"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-300 mb-1 font-semibold">4. Primary Focus Next Week</label>
            <textarea
              rows={2}
              value={nextWeekFocus}
              onChange={(e) => setNextWeekFocus(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono focus:outline-none focus:border-accent-purple"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-bg-border">
            <button
              type="button"
              onClick={() => setWeeklyReviewWizardOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-purple text-white hover:bg-purple-600 flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" /> Save Reflection
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
