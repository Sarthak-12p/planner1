import React, { useState } from 'react';
import { X, Plus, Code2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { DSADifficulty, DSAConfidence, DSAStatus } from '../../types';

export const AddProblemModal: React.FC = () => {
  const { addProblemModalOpen, setAddProblemModalOpen, addDsaProblem } = useApp();

  const [name, setName] = useState('');
  const [platform, setPlatform] = useState<'LeetCode' | 'Codeforces' | 'GeeksforGeeks' | 'InterviewBit' | 'Custom'>('LeetCode');
  const [url, setUrl] = useState('');
  const [difficulty, setDifficulty] = useState<DSADifficulty>('Medium');
  const [topic, setTopic] = useState('Arrays');
  const [pattern, setPattern] = useState('Sliding Window');
  const [confidence, setConfidence] = useState<DSAConfidence>(4);
  const [status, setStatus] = useState<DSAStatus>('Solved');
  const [timeComplexity, setTimeComplexity] = useState('O(N)');
  const [spaceComplexity, setSpaceComplexity] = useState('O(1)');
  const [notes, setNotes] = useState('');
  const [mistakes, setMistakes] = useState('');

  if (!addProblemModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    addDsaProblem({
      name: name.trim(),
      platform,
      url: url.trim() || 'https://leetcode.com',
      difficulty,
      topic,
      pattern,
      confidence,
      status,
      timeComplexity,
      spaceComplexity,
      notes: notes.trim(),
      mistakes: mistakes.trim(),
      tags: [topic, pattern]
    });

    setAddProblemModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-bg-card border border-bg-border rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-4 border-b border-bg-border flex items-center justify-between bg-bg-dark/50">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-accent-emerald" />
            <h3 className="text-sm font-mono font-semibold uppercase text-gray-200">Log DSA Problem</h3>
          </div>
          <button onClick={() => setAddProblemModalOpen(false)} className="text-gray-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-mono text-gray-400 mb-1">Problem Name</label>
              <input
                type="text"
                placeholder="e.g. Trapping Rain Water"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-accent-emerald font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Platform</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as any)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 focus:outline-none font-mono"
              >
                <option value="LeetCode">LeetCode</option>
                <option value="Codeforces">Codeforces</option>
                <option value="GeeksforGeeks">GeeksforGeeks</option>
                <option value="InterviewBit">InterviewBit</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DSADifficulty)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 focus:outline-none font-mono"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Topic</label>
              <input
                type="text"
                placeholder="e.g. Arrays, Trees, DP"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Pattern</label>
              <input
                type="text"
                placeholder="e.g. Two Pointers"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as DSAStatus)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 font-mono"
              >
                <option value="Solved">Solved</option>
                <option value="Mastered">Mastered</option>
                <option value="Need Review">Need Review</option>
                <option value="Attempted">Attempted</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Confidence (1-5)</label>
              <select
                value={confidence}
                onChange={(e) => setConfidence(Number(e.target.value) as DSAConfidence)}
                className="w-full px-2.5 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-200 font-mono"
              >
                <option value={1}>1 - Don't understand</option>
                <option value={2}>2 - Struggling</option>
                <option value={3}>3 - Solved with hints</option>
                <option value={4}>4 - Independent</option>
                <option value={5}>5 - Mastered</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Time Complexity</label>
              <input
                type="text"
                value={timeComplexity}
                onChange={(e) => setTimeComplexity(e.target.value)}
                placeholder="O(N)"
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Space Complexity</label>
              <input
                type="text"
                value={spaceComplexity}
                onChange={(e) => setSpaceComplexity(e.target.value)}
                placeholder="O(1)"
                className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs font-mono text-gray-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1">Key Intuition & Notes</label>
            <textarea
              rows={2}
              placeholder="Core algorithm trick or edge case..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 bg-bg-dark border border-bg-border rounded-lg text-xs text-gray-100 focus:outline-none font-mono"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-bg-border">
            <button
              type="button"
              onClick={() => setAddProblemModalOpen(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-accent-emerald text-white hover:bg-emerald-600 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Save Problem
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
