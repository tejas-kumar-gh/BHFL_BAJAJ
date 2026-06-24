/**
 * InvalidCard.jsx - Displays invalid entries from the API response
 */
import React from 'react';

const InvalidCard = ({ entries }) => {
  if (!entries || entries.length === 0) {
    return (
      <section className="glass-card p-6 animate-slide-up" aria-label="Invalid Entries">
        <h2 className="section-title mb-3">
          <span className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">❌</span>
          Invalid Entries
        </h2>
        <div className="flex items-center gap-2 text-emerald-400 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          All entries are valid — no invalid edges detected.
        </div>
      </section>
    );
  }

  return (
    <section className="glass-card p-6 animate-slide-up" aria-label="Invalid Entries">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">
          <span className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">❌</span>
          Invalid Entries
        </h2>
        <span className="badge-danger">{entries.length} found</span>
      </div>

      <p className="text-xs text-slate-500 mb-3">
        These entries do not match the required format <code className="text-red-400 bg-red-500/10 px-1 rounded">X→Y</code> (single uppercase letters, must be different).
      </p>

      <div className="flex flex-wrap gap-2">
        {entries.map((entry, idx) => (
          <code
            key={idx}
            id={`invalid-entry-${idx}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm font-mono"
          >
            <svg className="w-3 h-3 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            {entry === '' ? <em className="text-red-500/70">empty string</em> : entry}
          </code>
        ))}
      </div>
    </section>
  );
};

export default InvalidCard;
