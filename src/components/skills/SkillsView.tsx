import React, { useState } from 'react';
import { GitGraph, ArrowRight, Award, Zap, Sparkles, BookOpen, GraduationCap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';

export const SkillsView: React.FC = () => {
  const { skills, semesters } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Programming', 'Algorithms', 'Systems', 'AI / ML'];

  const filteredSkills = skills.filter(s => selectedCategory === 'ALL' || s.category === selectedCategory);

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-purple mb-1">
            <GitGraph className="w-4 h-4" />
            <span>Interactive Engineering Competency Graph</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Computer Science Skill Tree</h1>
          <p className="text-xs text-gray-400 mt-1">
            Track current vs target mastery across Programming, Systems, Algorithms, and AI domains.
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 border-b border-bg-border pb-3 text-xs font-mono">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-accent-purple/20 text-accent-purple border border-accent-purple/40'
                : 'text-gray-400 hover:text-white hover:bg-bg-hover'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Visual Skill Graph Nodes & Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map(sk => (
          <div key={sk.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4 hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-accent-purple uppercase font-semibold">{sk.category}</span>
                <h3 className="text-sm font-mono font-bold text-gray-100">{sk.name}</h3>
              </div>
              <Badge variant="purple">{sk.levelLabel}</Badge>
            </div>

            {/* Current vs Target Level Gauge */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Current Level</span>
                <span className="font-bold text-accent-purple">{sk.currentLevel} / {sk.targetLevel} Target</span>
              </div>
              <ProgressBar progress={sk.currentLevel} colorClass="bg-accent-purple" heightClass="h-2.5" />
            </div>

            {/* Recommended Next Action */}
            <div className="p-3 rounded-xl bg-bg-dark border border-bg-border/80 space-y-1">
              <span className="text-[10px] font-mono text-accent-amber font-semibold uppercase flex items-center gap-1">
                <Zap className="w-3 h-3" /> Next Recommended Action:
              </span>
              <p className="text-xs font-mono text-gray-200">{sk.nextRecommendedAction}</p>
            </div>

            {/* Metadata Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-1 border-t border-bg-border/60">
              <span>Last practiced: {sk.lastPracticed}</span>
              <span className="text-accent-blue flex items-center gap-1">
                <GraduationCap className="w-3 h-3" /> Linked to College
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
