import React from 'react';
import { GitBranch, GitPullRequest, ExternalLink, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const GithubView: React.FC = () => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-purple mb-1">
            <GitBranch className="w-4 h-4" />
            <span>Open Source & GitHub Tracker</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">GitHub & Open Source Contributions</h1>
          <p className="text-xs text-gray-400 mt-1">
            Track pull requests, open-source issues, repository stars, and contribution streaks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-accent-emerald text-xs font-mono font-bold">
              <GitPullRequest className="w-4 h-4" /> Merged PR #142
            </div>
            <span className="text-[10px] font-mono text-gray-500">Jul 28, 2026</span>
          </div>
          <h4 className="text-xs font-mono font-bold text-gray-100">
            Fix TypeScript type inference error in build pipeline
          </h4>
          <p className="text-xs text-gray-400">
            Contributed bug fix to open-source developer utility repo. Passed unit test matrix across Node 18, 20, 22.
          </p>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-xs font-mono text-accent-blue flex items-center gap-1 hover:underline">
            View Pull Request <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-accent-amber text-xs font-mono font-bold">
              <GitPullRequest className="w-4 h-4" /> Open Issue #89
            </div>
            <span className="text-[10px] font-mono text-gray-500">Aug 12, 2026</span>
          </div>
          <h4 className="text-xs font-mono font-bold text-gray-100">
            Feature Request: Redis cache invalidation webhook handler
          </h4>
          <p className="text-xs text-gray-400">
            Proposed design for event-driven cache invalidation strategy in microservices framework.
          </p>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-xs font-mono text-accent-blue flex items-center gap-1 hover:underline">
            View Issue <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
