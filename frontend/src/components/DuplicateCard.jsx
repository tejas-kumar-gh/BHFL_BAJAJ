/**
 * DuplicateCard.jsx - Displays duplicate edge entries from the API response
 */
import React from 'react';

const DuplicateCard = ({ edges }) => {
  if (!edges || edges.length === 0) {
    return (
      <section className="glass-card p-6 animate-slide-up" aria-label="Duplicate Edges">
        <h2 className="section-title mb-3">
          <span className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">🔁</span>
          Duplicate Edges
        </h2>
        <div className="flex items-center gap-2 text-emerald-400 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          No duplicate edges detected — all entries are unique.
        </div>
      </section>
    );
  }

  return (
    <section className="glass-card p-6 animate-slide-up" aria-label="Duplicate Edges">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">
          <span className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">🔁</span>
          Duplicate Edges
        </h2>
        <span className="badge bg-purple-500/15 text-purple-400 border border-purple-500/30">
          {edges.length} {edges.length === 1 ? 'duplicate' : 'duplicates'}
        </span>
      </div>

      <p className="text-xs text-slate-500 mb-3">
        These edges appeared more than once. Only the <strong className="text-slate-300">first occurrence</strong> was used in tree construction.
      </p>

      <div className="flex flex-wrap gap-2">
        {edges.map((edge, idx) => (
          <code
            key={idx}
            id={`duplicate-edge-${idx}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-mono"
          >
            <svg className="w-3 h-3 text-purple-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            {edge}
          </code>
        ))}
      </div>
    </section>
  );
};

export default DuplicateCard;
