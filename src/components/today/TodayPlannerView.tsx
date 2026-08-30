import React, { useState } from 'react';
import { CalendarDays, Clock, Play, Plus, Sparkles, CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';

export const TodayPlannerView: React.FC = () => {
  const { timeBlocks, toggleTimeBlock, addTimeBlock, setFocusModeOpen, runPlanMyDay, tasks } = useApp();

  const [newTitle, setNewTitle] = useState('');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('15:00');
  const [category, setCategory] = useState<'DSA' | 'Project' | 'College' | 'C++' | 'Revision'>('DSA');

  const handleCreateBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    addTimeBlock({
      startTime,
      endTime,
      title: newTitle.trim(),
      category,
      completed: false
    });

    setNewTitle('');
  };

  const completedCount = timeBlocks.filter(tb => tb.completed).length;
  const totalCount = timeBlocks.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-amber mb-1">
            <Sparkles className="w-4 h-4" />
            <span>AI Schedule Engine Active</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Intelligent Daily Planner</h1>
          <p className="text-xs text-gray-400 mt-1">
            Realistic time-blocked schedule balancing DSA, College, Projects, and Deep Work.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runPlanMyDay}
            className="px-4 py-2 rounded-xl bg-accent-amber text-gray-950 hover:bg-amber-400 font-mono text-xs font-bold flex items-center gap-2 transition-colors shadow-sm"
          >
            <Sparkles className="w-4 h-4" /> Auto-Plan My Day
          </button>
        </div>
      </div>

      {/* Grid: Time-blocked Timeline + Quick Add Session */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-4 rounded-xl bg-bg-card border border-bg-border flex items-center justify-between">
            <div className="text-xs font-mono text-gray-300 font-semibold uppercase">
              Today's Schedule ({completedCount}/{totalCount} Completed)
            </div>
            <span className="text-xs font-mono font-bold text-accent-amber">{progress}% Executed</span>
          </div>

          <div className="space-y-3">
            {timeBlocks.map((tb) => (
              <div
                key={tb.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  tb.completed
                    ? 'bg-bg-dark/40 border-bg-border/40 opacity-60'
                    : 'bg-bg-dark border-bg-border hover:border-gray-700'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Time badge */}
                  <div className="px-3 py-1.5 rounded-lg bg-bg-card border border-bg-border font-mono text-xs font-bold text-accent-blue text-center shrink-0">
                    <div>{tb.startTime}</div>
                    <div className="text-[10px] text-gray-500 font-normal">to {tb.endTime}</div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xs font-mono font-bold text-gray-100 ${tb.completed ? 'line-through text-gray-500' : ''}`}>
                        {tb.title}
                      </h4>
                      <Badge variant={tb.category === 'DSA' ? 'emerald' : tb.category === 'Project' ? 'purple' : 'cyan'}>
                        {tb.category}
                      </Badge>
                    </div>
                    {tb.notes && (
                      <p className="text-[11px] font-mono text-gray-400 mt-1">{tb.notes}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setFocusModeOpen(true)}
                    className="p-2 rounded-lg bg-accent-indigo/10 text-accent-indigo border border-accent-indigo/30 hover:bg-accent-indigo/20 transition-colors text-xs font-mono flex items-center gap-1"
                    title="Start Focus Timer"
                  >
                    <Play className="w-3.5 h-3.5" /> Start Timer
                  </button>

                  <button
                    onClick={() => toggleTimeBlock(tb.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors flex items-center gap-1 ${
                      tb.completed
                        ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                        : 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40 hover:bg-accent-emerald/30'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {tb.completed ? 'Completed' : 'Done'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Quick Add Session Form */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
              Add Time Block Session
            </h3>

            <form onSubmit={handleCreateBlock} className="space-y-3">
              <div>
                <label className="block text-[11px] font-mono text-gray-400 mb-1">Session Title</label>
                <input
                  type="text"
                  placeholder="e.g. C++ Smart Pointers Deep Dive"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 placeholder-gray-500 focus:outline-none focus:border-accent-blue font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">Start Time</label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-gray-400 mb-1">End Time</label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-400 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 font-mono"
                >
                  <option value="DSA">DSA</option>
                  <option value="Project">Project</option>
                  <option value="College">College</option>
                  <option value="C++">C++</option>
                  <option value="Revision">Revision</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-accent-blue text-white font-mono text-xs font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center gap-1 mt-2"
              >
                <Plus className="w-3.5 h-3.5" /> Add Time Block
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
