import React, { useState } from 'react';
import { Map, CheckCircle, Clock, BookOpen, ChevronRight, Layers, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProgressBar } from '../common/ProgressBar';

export const RoadmapsView: React.FC = () => {
  const { roadmaps, resources } = useApp();
  const [selectedRoadmapId, setSelectedRoadmapId] = useState<string>(roadmaps[0]?.id || '');

  const currentRoadmap = roadmaps.find(r => r.id === selectedRoadmapId) || roadmaps[0];

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-indigo mb-1">
            <Map className="w-4 h-4" />
            <span>Curated Engineering Paths</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Learning Roadmaps & Skill Sequences</h1>
          <p className="text-xs text-gray-400 mt-1">
            Break down complex engineering domain goals into structured multi-stage learning milestones.
          </p>
        </div>
      </div>

      {/* Roadmap Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roadmaps.map(rm => {
          const isSelected = rm.id === selectedRoadmapId;
          return (
            <div
              key={rm.id}
              onClick={() => setSelectedRoadmapId(rm.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                isSelected
                  ? 'bg-bg-subtle border-accent-indigo shadow-lg glow-purple'
                  : 'bg-bg-card border-bg-border hover:border-gray-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono text-accent-indigo uppercase font-semibold">{rm.category}</span>
                  <h3 className="text-sm font-mono font-bold text-gray-100 mt-0.5">{rm.title}</h3>
                </div>
                <span className="text-xs font-mono font-bold text-accent-indigo">{rm.overallProgress}%</span>
              </div>

              <p className="text-xs text-gray-400 line-clamp-2">{rm.description}</p>

              <ProgressBar progress={rm.overallProgress} colorClass="bg-accent-indigo" heightClass="h-2" />

              <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-1">
                <span>{rm.stages.length} Structured Stages</span>
                <span>Target: {rm.targetGoal}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Roadmap Timeline Detail */}
      {currentRoadmap && (
        <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-6">
          <div className="flex items-center justify-between border-b border-bg-border pb-4">
            <div>
              <h3 className="text-base font-mono font-bold text-gray-100">{currentRoadmap.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{currentRoadmap.description}</p>
            </div>
            <span className="text-sm font-mono font-bold text-accent-indigo">
              Overall Progress: {currentRoadmap.overallProgress}%
            </span>
          </div>

          {/* Stages Visual Timeline */}
          <div className="relative space-y-6 before:absolute before:left-[19px] before:top-3 before:bottom-3 before:w-0.5 before:bg-bg-border">
            {currentRoadmap.stages.map((stg) => (
              <div key={stg.id} className="relative flex items-start gap-4 pl-10">
                {/* Number Circle Badge */}
                <div className={`absolute left-0 top-0.5 w-10 h-10 rounded-full font-mono text-xs font-bold flex items-center justify-center border ${
                  stg.completed
                    ? 'bg-accent-indigo text-white border-indigo-400 shadow-md'
                    : 'bg-bg-dark text-gray-400 border-bg-border'
                }`}>
                  {stg.completed ? <CheckCircle className="w-5 h-5" /> : stg.stageNumber}
                </div>

                {/* Stage Details Card */}
                <div className="flex-1 p-4 rounded-xl bg-bg-dark border border-bg-border space-y-3 hover:border-gray-700 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-accent-indigo uppercase font-semibold">Stage {stg.stageNumber}</span>
                      <h4 className="text-xs font-mono font-bold text-gray-100">{stg.title}</h4>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono">
                      <span className="text-gray-400">{stg.estimatedHours} est. hours</span>
                      <span className={`font-bold ${stg.completed ? 'text-accent-emerald' : 'text-accent-amber'}`}>
                        {stg.completed ? 'Completed' : `${stg.progressPercent}%`}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400">{stg.description}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {stg.topics.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded bg-bg-subtle text-[11px] font-mono text-gray-300 border border-bg-border/60">
                        {t}
                      </span>
                    ))}
                  </div>

                  <ProgressBar progress={stg.progressPercent} colorClass={stg.completed ? 'bg-accent-emerald' : 'bg-accent-indigo'} heightClass="h-1.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
