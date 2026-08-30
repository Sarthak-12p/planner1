import React, { useState } from 'react';
import { X, Sparkles, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateSmartDailyPlan } from '../../utils/plannerEngine';

export const PlanMyDayModal: React.FC = () => {
  const { planMyDayModalOpen, setPlanMyDayModalOpen, tasks, timeBlocks, runPlanMyDay } = useApp();

  const [energyLevel, setEnergyLevel] = useState<'High' | 'Medium' | 'Low'>('High');
  const plan = generateSmartDailyPlan(tasks, timeBlocks);

  if (!planMyDayModalOpen) return null;

  const handleApply = () => {
    runPlanMyDay();
    setPlanMyDayModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent-amber" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">Smart Daily Schedule Generator</h3>
          </div>
          <button onClick={() => setPlanMyDayModalOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="p-3 rounded-lg bg-bg-subtle border border-bg-border/60 text-xs font-mono text-gray-300">
            Engine evaluated your <span className="text-accent-amber font-semibold">{tasks.filter(t => !t.completed).length} open tasks</span> against deadline urgency, category weights, and priority matrix.
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">Select Current Energy Level</label>
            <div className="grid grid-cols-3 gap-2">
              {(['High', 'Medium', 'Low'] as const).map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setEnergyLevel(lvl)}
                  className={`py-2 px-3 rounded-lg text-xs font-mono font-medium border transition-colors ${
                    energyLevel === lvl
                      ? 'bg-accent-amber/20 text-accent-amber border-accent-amber/50'
                      : 'bg-bg-dark border-bg-border text-gray-400 hover:bg-bg-hover'
                  }`}
                >
                  {lvl} Energy
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 mb-2">Recommended Daily Order</h4>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {plan.recommendedTasks.map((t, idx) => (
                <div key={t.id} className="p-2.5 rounded-lg bg-bg-dark border border-bg-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-accent-amber/10 text-accent-amber font-mono text-xs font-bold flex items-center justify-center border border-accent-amber/30">
                      {idx + 1}
                    </span>
                    <div>
                      <div className="text-xs font-medium text-gray-200">{t.title}</div>
                      <div className="text-[10px] font-mono text-gray-500">{t.category} • {t.priority} • Est: {t.estimatedMinutes}m</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-accent-emerald bg-accent-emerald/10 px-2 py-0.5 rounded border border-accent-emerald/20">
                    High Priority
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-bg-border flex items-center justify-between">
            <span className="text-xs font-mono text-gray-500">
              Generates {plan.generatedTimeBlocks.length} time-blocked sessions
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPlanMyDayModalOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleApply}
                className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-amber text-gray-950 hover:bg-amber-400 flex items-center gap-1"
              >
                Apply Schedule <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
