/**
 * InputSection.jsx - Input panel with textarea, Submit, Load Example, and Clear buttons
 */
import React, { useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

const EXAMPLE_INPUT = `A->B
A->C
B->D
C->E
B->F`;

const InputSection = ({ onSubmit, isLoading }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    // Parse: split by newlines and/or commas, filter empty
    const lines = value
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    onSubmit(lines);
  };

  const handleLoadExample = () => {
    setValue(EXAMPLE_INPUT);
  };

  const handleClear = () => {
    setValue('');
  };

  const lineCount = value.split('\n').filter((l) => l.trim()).length;

  return (
    <section className="glass-card p-6 animate-slide-up" aria-label="Input Section">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">
            <span className="w-7 h-7 rounded-lg bg-brand-600/30 flex items-center justify-center text-brand-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </span>
            Edge Input
          </h2>
          <p className="text-xs text-slate-500 mt-1 ml-9">
            One edge per line — format: <code className="text-brand-400 bg-brand-500/10 px-1 rounded">X→Y</code>
          </p>
        </div>
        {lineCount > 0 && (
          <span className="badge-info">
            {lineCount} {lineCount === 1 ? 'edge' : 'edges'}
          </span>
        )}
      </div>

      {/* Format guide */}
      <div className="mb-4 p-3 rounded-xl bg-white/3 border border-white/8 text-xs text-slate-400 flex flex-wrap gap-x-6 gap-y-1">
        <span>✅ Valid: <code className="text-emerald-400">A-&gt;B</code></span>
        <span>❌ Invalid: <code className="text-red-400">AB-&gt;C</code>, <code className="text-red-400">A-&gt;A</code>, <code className="text-red-400">1-&gt;2</code></span>
        <span>ℹ️ Spaces are trimmed automatically</span>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Textarea */}
        <div className="relative mb-4">
          <textarea
            id="edge-input"
            className="input-base h-52 leading-7"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={"A->B\nA->C\nB->D\nC->E"}
            disabled={isLoading}
            spellCheck={false}
            aria-label="Edge input textarea"
          />
          {/* Line numbers overlay hint */}
          {!value && (
            <div className="absolute top-3 right-4 text-slate-600 text-xs font-mono pointer-events-none select-none">
              ← type or load example
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            id="submit-btn"
            type="submit"
            className="btn-primary flex-1 sm:flex-none justify-center"
            disabled={isLoading || !value.trim()}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Submit
              </>
            )}
          </button>

          <button
            id="load-example-btn"
            type="button"
            className="btn-secondary"
            onClick={handleLoadExample}
            disabled={isLoading}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Load Example
          </button>

          <button
            id="clear-btn"
            type="button"
            className="btn-danger"
            onClick={handleClear}
            disabled={isLoading || !value}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="mt-4">
          <LoadingSpinner size="sm" label="Sending to API..." />
        </div>
      )}
    </section>
  );
};

export default InputSection;
