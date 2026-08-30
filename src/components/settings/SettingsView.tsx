import React, { useState } from 'react';
import { Settings, RefreshCw, User, Shield, Check, Palette, Sun, Moon } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SettingsView: React.FC = () => {
  const { resetAllData, theme, setTheme } = useApp();
  const [accentColor, setAccentColor] = useState('indigo');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all workspace data to initial demo state?')) {
      resetAllData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400 mb-1">
            <Settings className="w-4 h-4" />
            <span>Preferences & Customization</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">EngOS System Settings</h1>
          <p className="text-xs text-gray-400 mt-1">
            Configure theme aesthetics, target CGPA defaults, week start days, and mock data state.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-6">
        {/* Profile Info */}
        <div className="space-y-3 pb-6 border-b border-bg-border">
          <h3 className="text-xs font-mono font-bold uppercase text-gray-300 flex items-center gap-2">
            <User className="w-4 h-4 text-accent-blue" /> Engineer Profile
          </h3>

          <div className="grid grid-cols-2 gap-4 text-xs font-mono">
            <div>
              <label className="block text-gray-500 mb-1">User Alias</label>
              <input type="text" defaultValue="Bro" className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-gray-100" />
            </div>
            <div>
              <label className="block text-gray-500 mb-1">Academic Status</label>
              <input type="text" defaultValue="Year 2 Computer Science Undergrad" className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-gray-100" />
            </div>
          </div>
        </div>

        {/* Interface Appearance (Light / Dark Mode) */}
        <div className="space-y-3 pb-6 border-b border-bg-border">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase text-gray-300 flex items-center gap-2">
              <Sun className="w-4 h-4 text-accent-amber" /> Interface Appearance
            </h3>
            <span className="text-[11px] font-mono text-gray-400">
              Active: <strong className="text-gray-100 uppercase">{theme} MODE</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {/* Dark Theme Option */}
            <button
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 group ${
                theme === 'dark'
                  ? 'border-accent-blue bg-bg-subtle ring-1 ring-accent-blue/30 shadow-md'
                  : 'border-bg-border bg-bg-dark hover:border-gray-600'
              }`}
            >
              <div className="p-2.5 rounded-lg bg-gray-900 border border-gray-700 text-indigo-400 shrink-0">
                <Moon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-100">Dark Theme</h4>
                  {theme === 'dark' && <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-blue/20 text-accent-blue border border-accent-blue/30 font-bold">Active</span>}
                </div>
                <p className="text-[11px] font-mono text-gray-400 mt-1">
                  Obsidian palette (#0A0A0A) tailored for deep focus and engineering sessions.
                </p>
              </div>
            </button>

            {/* Light Theme Option */}
            <button
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 group ${
                theme === 'light'
                  ? 'border-accent-blue bg-bg-subtle ring-1 ring-accent-blue/30 shadow-md'
                  : 'border-bg-border bg-bg-dark hover:border-gray-600'
              }`}
            >
              <div className="p-2.5 rounded-lg bg-white border border-gray-300 text-amber-500 shrink-0 shadow-sm">
                <Sun className="w-5 h-5 text-amber-500" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-100">Light (White) Theme</h4>
                  {theme === 'light' && <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-blue/20 text-accent-blue border border-accent-blue/30 font-bold">Active</span>}
                </div>
                <p className="text-[11px] font-mono text-gray-400 mt-1">
                  Crisp paper-white canvas (#FFFFFF / #F8FAFC) with deep slate typography.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Accent Color Customization */}
        <div className="space-y-3 pb-6 border-b border-bg-border">
          <h3 className="text-xs font-mono font-bold uppercase text-gray-300 flex items-center gap-2">
            <Palette className="w-4 h-4 text-accent-purple" /> Primary Accent Theme
          </h3>

          <div className="flex items-center gap-3 font-mono text-xs">
            {['blue', 'indigo', 'purple', 'emerald', 'cyan'].map(color => (
              <button
                key={color}
                onClick={() => setAccentColor(color)}
                className={`px-3 py-1.5 rounded-lg border capitalize font-semibold ${
                  accentColor === color
                    ? 'bg-bg-subtle text-white border-accent-blue'
                    : 'bg-bg-dark border-bg-border text-gray-400'
                }`}
              >
                {color} Accent
              </button>
            ))}
          </div>
        </div>

        {/* Reset Data State */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-rose flex items-center gap-2">
            <Shield className="w-4 h-4" /> Reset Workspace State
          </h3>
          <p className="text-xs text-gray-400">
            Resets all local storage state back to the rich 4-year CS engineering demo data.
          </p>

          <button
            onClick={handleReset}
            className="px-4 py-2 rounded-xl bg-accent-rose/20 text-accent-rose border border-accent-rose/40 hover:bg-accent-rose/30 font-mono text-xs font-bold flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Reset Workspace Data
          </button>

          {resetSuccess && (
            <p className="text-xs font-mono text-accent-emerald flex items-center gap-1">
              <Check className="w-4 h-4" /> Workspace data successfully re-initialized!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
