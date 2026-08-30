import React, { useState, useEffect } from 'react';
import { X, Play, Pause, RotateCcw, CheckCircle, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FocusModeModal: React.FC = () => {
  const { focusModeOpen, setFocusModeOpen, tasks, logActivity } = useApp();

  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [ambientSound, setAmbientSound] = useState(false);
  const [sessionNotes, setSessionNotes] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  const activeTask = tasks.find(t => t.id === selectedTaskId) || tasks.find(t => !t.completed) || tasks[0];

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isRunning && secondsLeft > 0) {
      timer = setInterval(() => setSecondsLeft(prev => prev - 1), 1000);
    } else if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      logActivity('System', `Completed Focus Session on "${activeTask?.title || 'Deep Work'}"`);
    }
    return () => clearInterval(timer);
  }, [isRunning, secondsLeft, activeTask, logActivity]);

  if (!focusModeOpen) return null;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainderSecs).padStart(2, '0')}`;
  };

  const handleComplete = () => {
    setIsRunning(false);
    logActivity('System', `Finished Focus session on "${activeTask?.title || 'Deep Work'}". Notes: ${sessionNotes}`);
    setFocusModeOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-md animate-fade-in text-gray-100">
      <div className="w-full max-w-2xl flex flex-col items-center justify-between min-h-[500px] p-8 border border-bg-border rounded-2xl bg-bg-card shadow-2xl relative">
        {/* Top Control Header */}
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-indigo" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-accent-indigo">
              Engineering Deep Work Focus Mode
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setAmbientSound(!ambientSound)}
              className={`p-2 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors ${
                ambientSound ? 'bg-accent-indigo/20 text-accent-indigo border border-accent-indigo/30' : 'text-gray-400 hover:bg-bg-hover'
              }`}
            >
              {ambientSound ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{ambientSound ? 'Ambient Sound: ON' : 'Ambient: OFF'}</span>
            </button>
            <button
              onClick={() => setFocusModeOpen(false)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-bg-hover"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Middle Timer & Active Task Display */}
        <div className="flex flex-col items-center justify-center text-center my-6 space-y-6">
          <div className="w-full max-w-md">
            <label className="text-[11px] font-mono uppercase text-gray-500 mb-1 block">Current Target Task</label>
            <select
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="w-full bg-bg-dark border border-bg-border rounded-xl px-4 py-2 text-sm text-gray-200 focus:outline-none font-mono"
            >
              {tasks.filter(t => !t.completed).map(t => (
                <option key={t.id} value={t.id}>{t.title} ({t.category})</option>
              ))}
            </select>
          </div>

          {/* Large Countdown Display */}
          <div className="font-mono text-7xl md:text-8xl font-extrabold tracking-tighter text-white glow-purple py-4 px-8 rounded-2xl bg-bg-dark border border-bg-border/60">
            {formatTime(secondsLeft)}
          </div>

          {/* Preset Buttons */}
          <div className="flex gap-2">
            <button onClick={() => { setSecondsLeft(25 * 60); setIsRunning(false); }} className="px-3 py-1 bg-bg-dark border border-bg-border hover:bg-bg-hover rounded-lg text-xs font-mono text-gray-300">
              25 min (Pomodoro)
            </button>
            <button onClick={() => { setSecondsLeft(50 * 60); setIsRunning(false); }} className="px-3 py-1 bg-bg-dark border border-bg-border hover:bg-bg-hover rounded-lg text-xs font-mono text-gray-300">
              50 min (Deep Work)
            </button>
            <button onClick={() => { setSecondsLeft(15 * 60); setIsRunning(false); }} className="px-3 py-1 bg-bg-dark border border-bg-border hover:bg-bg-hover rounded-lg text-xs font-mono text-gray-300">
              15 min (Sprint)
            </button>
          </div>
        </div>

        {/* Timer Control Buttons */}
        <div className="w-full max-w-md space-y-4">
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-8 py-3 rounded-xl font-mono text-sm font-bold flex items-center gap-2 transition-all shadow-lg ${
                isRunning
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-accent-indigo text-white hover:bg-indigo-600'
              }`}
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isRunning ? 'Pause Session' : 'Start Focus'}
            </button>

            <button
              onClick={() => { setSecondsLeft(25 * 60); setIsRunning(false); }}
              className="p-3 bg-bg-dark border border-bg-border hover:bg-bg-hover text-gray-400 rounded-xl"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={handleComplete}
              className="px-6 py-3 rounded-xl font-mono text-sm font-bold bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40 hover:bg-accent-emerald/30 flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" /> Finish & Log
            </button>
          </div>

          <input
            type="text"
            placeholder="Quick session notes or breakthrough insight..."
            value={sessionNotes}
            onChange={(e) => setSessionNotes(e.target.value)}
            className="w-full bg-bg-dark border border-bg-border rounded-xl px-4 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none font-mono"
          />
        </div>
      </div>
    </div>
  );
};
