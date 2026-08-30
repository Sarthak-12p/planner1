import React, { useState } from 'react';
import { BookOpen, Plus, ExternalLink, Star, Filter, Bookmark } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';

export const ResourcesView: React.FC = () => {
  const { resources, setAddResourceModalOpen } = useApp();
  const [selectedType, setSelectedType] = useState<string>('ALL');

  const typesList = ['ALL', 'Book', 'Course', 'YouTube', 'Doc', 'GitHub', 'Article'];

  const filteredResources = resources.filter(r => selectedType === 'ALL' || r.type === selectedType);

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-indigo mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Centralized Knowledge Vault</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Engineering Resource Library</h1>
          <p className="text-xs text-gray-400 mt-1">
            Books, courses, documentation, papers, and repositories attached to roadmaps and college subjects.
          </p>
        </div>

        <button
          onClick={() => setAddResourceModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-accent-indigo text-white hover:bg-indigo-600 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Resource
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-bg-border pb-3 text-xs font-mono">
        {typesList.map(type => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedType === type
                ? 'bg-accent-indigo/20 text-accent-indigo border border-accent-indigo/40'
                : 'text-gray-400 hover:text-white hover:bg-bg-hover'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResources.map(r => (
          <div key={r.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3 hover:border-gray-700 transition-colors flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <Badge variant="purple">{r.type}</Badge>
                <div className="flex items-center gap-1 text-accent-amber text-xs font-mono">
                  <Star className="w-3.5 h-3.5 fill-accent-amber" />
                  <span>{r.rating || 5}.0</span>
                </div>
              </div>

              <h3 className="text-sm font-mono font-bold text-gray-100 flex items-center gap-1.5">
                <span>{r.title}</span>
                <a href={r.url} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-accent-indigo">
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </h3>

              <div className="text-[11px] font-mono text-gray-400">
                Skill: <span className="text-gray-200">{r.skillName}</span> • {r.topic}
              </div>

              {r.notes && (
                <p className="text-xs text-gray-400 p-2.5 rounded-lg bg-bg-dark border border-bg-border/60">
                  {r.notes}
                </p>
              )}
            </div>

            <div className="space-y-2 pt-2 border-t border-bg-border/60">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Status: <span className="text-accent-indigo font-bold">{r.status}</span></span>
                <span className="font-mono text-gray-300">{r.progressPercent}%</span>
              </div>
              <ProgressBar progress={r.progressPercent} colorClass="bg-accent-indigo" heightClass="h-1.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
