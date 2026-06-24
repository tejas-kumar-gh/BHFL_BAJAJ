/**
 * HomePage.jsx - Main page orchestrating all sections and state management
 */
import React, { useState, useCallback } from 'react';
import HeroSection from '../components/HeroSection';
import InputSection from '../components/InputSection';
import SummaryCard from '../components/SummaryCard';
import HierarchyCard from '../components/HierarchyCard';
import InvalidCard from '../components/InvalidCard';
import DuplicateCard from '../components/DuplicateCard';
import LoadingSpinner from '../components/LoadingSpinner';
import JsonModal from '../components/JsonModal';
import { processBfhl } from '../services/api';

const HomePage = ({ addToast }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showJson, setShowJson] = useState(false);

  const handleSubmit = useCallback(async (lines) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await processBfhl(lines);
      setResult(data);
      addToast('success', `Analysis complete — ${data.hierarchies?.length ?? 0} component(s) found`);
    } catch (err) {
      const msg = err.message || 'Failed to connect to API';
      setError(msg);
      addToast('error', msg);
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  const handleCopyResponse = useCallback(() => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    addToast('success', 'Response copied to clipboard!');
  }, [result, addToast]);

  return (
    <main className="max-w-5xl mx-auto px-4 pb-16">
      <HeroSection />

      {/* Input Section */}
      <div className="mb-6">
        <InputSection onSubmit={handleSubmit} isLoading={isLoading} />
      </div>

      {/* API Error Banner */}
      {error && !isLoading && (
        <div className="mb-6 p-4 rounded-xl border border-red-500/30 bg-red-950/30 flex items-start gap-3 animate-fade-in">
          <svg className="w-5 h-5 text-red-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <div>
            <p className="text-red-300 font-semibold text-sm">API Error</p>
            <p className="text-red-400/80 text-xs mt-0.5">{error}</p>
            <p className="text-slate-500 text-xs mt-1">
              Make sure <code className="text-slate-400 bg-white/5 px-1 rounded">VITE_API_URL</code> is set in your <code className="text-slate-400 bg-white/5 px-1 rounded">.env</code> file and the backend is running.
            </p>
          </div>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="mb-6">
          <LoadingSpinner size="lg" label="Analyzing hierarchy..." />
        </div>
      )}

      {/* Results */}
      {result && !isLoading && (
        <div className="space-y-6 animate-fade-in">
          {/* Results toolbar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
              <span className="text-sm text-slate-400 font-medium">Analysis Results</span>
            </div>
            <div className="flex gap-2">
              <button
                id="view-json-btn"
                onClick={() => setShowJson(true)}
                className="btn-secondary py-1.5 px-3 text-xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                View JSON
              </button>
              <button
                id="copy-response-btn"
                onClick={handleCopyResponse}
                className="btn-secondary py-1.5 px-3 text-xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy Response
              </button>
            </div>
          </div>

          {/* Meta info */}
          <div className="glass-card p-4 animate-slide-up">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-slate-600">User ID:</span>
                <code className="text-slate-300 bg-white/5 px-2 py-0.5 rounded font-mono">
                  {result.user_id}
                </code>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-slate-600">Email:</span>
                <code className="text-slate-300 bg-white/5 px-2 py-0.5 rounded font-mono truncate">
                  {result.email_id}
                </code>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-slate-600">Roll No:</span>
                <code className="text-slate-300 bg-white/5 px-2 py-0.5 rounded font-mono">
                  {result.college_roll_number}
                </code>
              </div>
            </div>
          </div>

          {/* Summary */}
          {result.summary && <SummaryCard summary={result.summary} />}

          {/* Hierarchies */}
          {result.hierarchies && <HierarchyCard hierarchies={result.hierarchies} />}

          {/* Invalid + Duplicate row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InvalidCard entries={result.invalid_entries} />
            <DuplicateCard edges={result.duplicate_edges} />
          </div>
        </div>
      )}

      {/* Empty state */}
      {!result && !isLoading && !error && (
        <div className="text-center py-16 text-slate-600 animate-fade-in">
          <div className="text-6xl mb-4">🌱</div>
          <p className="text-slate-500 text-base font-medium mb-2">Ready to Analyze</p>
          <p className="text-slate-600 text-sm">Enter some edges above and hit Submit to see the hierarchy.</p>
        </div>
      )}

      {/* JSON Modal */}
      {showJson && result && (
        <JsonModal data={result} onClose={() => setShowJson(false)} />
      )}
    </main>
  );
};

export default HomePage;
