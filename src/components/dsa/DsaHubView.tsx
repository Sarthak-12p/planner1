import React, { useState } from 'react';
import { Code2, Plus, RefreshCw, Search, ExternalLink, CheckCircle, Brain, Sparkles, Filter, Award } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { getProblemsDueForReview } from '../../utils/reviewEngine';

export const DsaHubView: React.FC = () => {
  const { dsaProblems, dsaPatterns, setAddProblemModalOpen, handleProcessReview } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [activeTabMode, setActiveTabMode] = useState<'database' | 'patterns' | 'review'>('database');

  // Spaced repetition due reviews
  const dueReviews = getProblemsDueForReview(dsaProblems);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const currentReviewProblem = dueReviews[reviewIndex];

  // Filtering
  const filteredProblems = dsaProblems.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.topic.toLowerCase().includes(searchQuery.toLowerCase()) || p.pattern.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopic === 'ALL' || p.topic === selectedTopic;
    const matchesDiff = selectedDifficulty === 'ALL' || p.difficulty === selectedDifficulty;
    const matchesStatus = selectedStatus === 'ALL' || p.status === selectedStatus;
    return matchesSearch && matchesTopic && matchesDiff && matchesStatus;
  });

  const topicsList = Array.from(new Set(dsaProblems.map(p => p.topic)));

  const handleReviewAnswer = (result: 'CORRECT' | 'HINT' | 'FAILED') => {
    if (!currentReviewProblem) return;
    handleProcessReview(currentReviewProblem.id, result);
    setShowSolution(false);
    if (reviewIndex + 1 < dueReviews.length) {
      setReviewIndex(reviewIndex + 1);
    } else {
      setReviewIndex(0);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-emerald mb-1">
            <Code2 className="w-4 h-4" />
            <span>Spaced Repetition Review Engine Active</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">DSA Problem Database & Pattern Matrix</h1>
          <p className="text-xs text-gray-400 mt-1">
            Track problem-solving patterns, spaced repetition reviews, time/space complexities, and interview readiness.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {dueReviews.length > 0 && (
            <button
              onClick={() => setActiveTabMode('review')}
              className="px-3.5 py-2 rounded-xl bg-accent-rose/10 text-accent-rose border border-accent-rose/30 hover:bg-accent-rose/20 text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Review Deck ({dueReviews.length} Due)
            </button>
          )}

          <button
            onClick={() => setAddProblemModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-accent-emerald text-white hover:bg-emerald-600 font-mono text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" /> Log Solved Problem
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex items-center gap-2 border-b border-bg-border pb-3 text-xs font-mono">
        <button
          onClick={() => setActiveTabMode('database')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'database'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Problem Database ({dsaProblems.length})
        </button>

        <button
          onClick={() => setActiveTabMode('patterns')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'patterns'
              ? 'bg-accent-emerald/20 text-accent-emerald border border-accent-emerald/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Pattern Mastery Matrix ({dsaPatterns.length})
        </button>

        <button
          onClick={() => setActiveTabMode('review')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-1.5 ${
            activeTabMode === 'review'
              ? 'bg-accent-rose/20 text-accent-rose border border-accent-rose/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          Spaced Repetition Review Deck
          {dueReviews.length > 0 && (
            <span className="w-2 h-2 rounded-full bg-accent-rose animate-pulse-subtle" />
          )}
        </button>
      </div>

      {/* TAB 1: Problem Database View */}
      {activeTabMode === 'database' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="p-4 rounded-xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 bg-bg-dark border border-bg-border rounded-lg px-3 py-1.5 flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Search problem, topic, pattern, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs text-gray-100 placeholder-gray-500 focus:outline-none font-mono"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="bg-bg-dark border border-bg-border rounded-lg px-2.5 py-1.5 text-xs text-gray-300 font-mono focus:outline-none"
              >
                <option value="ALL">All Topics</option>
                {topicsList.map(t => <option key={t} value={t}>{t}</option>)}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-bg-dark border border-bg-border rounded-lg px-2.5 py-1.5 text-xs text-gray-300 font-mono focus:outline-none"
              >
                <option value="ALL">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>

              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-bg-dark border border-bg-border rounded-lg px-2.5 py-1.5 text-xs text-gray-300 font-mono focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                <option value="Solved">Solved</option>
                <option value="Mastered">Mastered</option>
                <option value="Need Review">Need Review</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="rounded-xl border border-bg-border bg-bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-bg-dark/80 border-b border-bg-border text-[11px] font-mono uppercase text-gray-400">
                    <th className="py-3 px-4">Problem Name</th>
                    <th className="py-3 px-4">Difficulty</th>
                    <th className="py-3 px-4">Topic / Pattern</th>
                    <th className="py-3 px-4">Complexities</th>
                    <th className="py-3 px-4">Confidence</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bg-border/60 text-xs font-mono">
                  {filteredProblems.map(p => (
                    <tr key={p.id} className="hover:bg-bg-hover transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-gray-100 flex items-center gap-1.5">
                          <span>{p.name}</span>
                          <a href={p.url} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-accent-blue">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{p.platform} {p.company && `• Companies: ${p.company.join(', ')}`}</div>
                      </td>

                      <td className="py-3 px-4">
                        <Badge variant={p.difficulty === 'Easy' ? 'success' : p.difficulty === 'Medium' ? 'warning' : 'danger'}>
                          {p.difficulty}
                        </Badge>
                      </td>

                      <td className="py-3 px-4">
                        <div className="text-gray-300 font-medium">{p.topic}</div>
                        <div className="text-[10px] text-accent-emerald">{p.pattern}</div>
                      </td>

                      <td className="py-3 px-4 text-[11px] text-gray-400">
                        <div>Time: {p.timeComplexity || 'O(N)'}</div>
                        <div>Space: {p.spaceComplexity || 'O(1)'}</div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <span
                              key={star}
                              className={`w-2 h-2 rounded-full ${star <= p.confidence ? 'bg-accent-amber' : 'bg-gray-700'}`}
                            />
                          ))}
                          <span className="text-[10px] text-gray-400 ml-1">{p.confidence}/5</span>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <Badge variant={p.status === 'Mastered' ? 'purple' : p.status === 'Solved' ? 'emerald' : 'warning'}>
                          {p.status}
                        </Badge>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleProcessReview(p.id, 'CORRECT')}
                          className="px-2.5 py-1 rounded bg-bg-dark border border-bg-border hover:bg-bg-hover text-[11px] text-accent-blue font-semibold"
                        >
                          Review Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Pattern Mastery Matrix */}
      {activeTabMode === 'patterns' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dsaPatterns.map(pat => (
            <div key={pat.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3 hover:border-gray-700 transition-colors">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono font-bold text-gray-100">{pat.name}</h4>
                <span className="text-xs font-mono font-bold text-accent-emerald">{pat.masteryPercent}%</span>
              </div>

              <p className="text-[11px] text-gray-400 line-clamp-2">{pat.description}</p>

              <ProgressBar progress={pat.masteryPercent} colorClass="bg-accent-emerald" heightClass="h-2" />

              <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 pt-1">
                <span>{pat.solvedCount} of {pat.totalCount} problems solved</span>
                <span className="text-accent-blue cursor-pointer hover:underline">View Problems →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Spaced Repetition Review Deck */}
      {activeTabMode === 'review' && (
        <div className="max-w-2xl mx-auto p-6 rounded-2xl bg-bg-card border border-bg-border shadow-2xl space-y-6">
          {dueReviews.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle className="w-12 h-12 text-accent-emerald mx-auto" />
              <h3 className="text-sm font-mono font-bold text-gray-200">No Problems Due for Review!</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Your spaced repetition memory decay curve is in optimal shape. Solved problems will reappear here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-bg-border pb-3">
                <span className="text-xs font-mono text-gray-400">
                  Reviewing Problem <span className="font-bold text-accent-rose">{reviewIndex + 1}</span> of {dueReviews.length}
                </span>
                <Badge variant="warning">Spaced Repetition Deck</Badge>
              </div>

              <div className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-mono font-bold text-white">{currentReviewProblem.name}</h3>
                  <Badge variant={currentReviewProblem.difficulty === 'Hard' ? 'danger' : 'warning'}>
                    {currentReviewProblem.difficulty}
                  </Badge>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-gray-400">
                  <span>Topic: {currentReviewProblem.topic}</span>
                  <span>•</span>
                  <span>Pattern: {currentReviewProblem.pattern}</span>
                </div>

                <div className="pt-2 text-xs font-mono text-gray-300">
                  <span className="text-gray-500 uppercase text-[10px] block mb-1">Key Intuition Hint:</span>
                  <p className="p-2.5 rounded bg-bg-card border border-bg-border/60">{currentReviewProblem.notes || 'Try thinking about fast/slow pointer or two-pointer techniques.'}</p>
                </div>

                {showSolution ? (
                  <div className="pt-3 border-t border-bg-border space-y-2 animate-fade-in">
                    <span className="text-[10px] font-mono text-accent-emerald uppercase block font-semibold">Verified Solution Code & Complexity:</span>
                    <pre className="p-3 rounded bg-black text-xs font-mono text-emerald-400 overflow-x-auto">
                      {currentReviewProblem.solutionCode || '// Standard optimal O(N) solution'}
                    </pre>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowSolution(true)}
                    className="w-full py-2 rounded-lg bg-bg-card border border-bg-border hover:bg-bg-hover text-xs font-mono text-gray-300 font-semibold"
                  >
                    Show Solution Code
                  </button>
                )}
              </div>

              {/* Recall Assessment Buttons */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-gray-400 uppercase font-semibold block text-center">
                  Can you solve this problem again from memory?
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleReviewAnswer('CORRECT')}
                    className="py-2.5 rounded-xl bg-accent-emerald/20 border border-accent-emerald/40 text-accent-emerald hover:bg-accent-emerald/30 font-mono text-xs font-bold"
                  >
                    ✓ Yes, Solved Easily
                  </button>
                  <button
                    onClick={() => handleReviewAnswer('HINT')}
                    className="py-2.5 rounded-xl bg-accent-amber/20 border border-accent-amber/40 text-accent-amber hover:bg-accent-amber/30 font-mono text-xs font-bold"
                  >
                    ~ Needed Hints
                  </button>
                  <button
                    onClick={() => handleReviewAnswer('FAILED')}
                    className="py-2.5 rounded-xl bg-accent-rose/20 border border-accent-rose/40 text-accent-rose hover:bg-accent-rose/30 font-mono text-xs font-bold"
                  >
                    ✕ Failed / Forgot
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
