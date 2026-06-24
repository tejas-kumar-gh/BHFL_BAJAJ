/**
 * JsonModal.jsx - Pretty JSON modal dialog
 */
import React, { useEffect, useCallback } from 'react';

const JsonModal = ({ data, onClose }) => {
  const formatted = JSON.stringify(data, null, 2);

  // Close on Escape key
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleCopy = () => {
    navigator.clipboard.writeText(formatted);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="JSON Response"
    >
      <div
        className="glass-card w-full max-w-3xl max-h-[80vh] flex flex-col animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-600/30 flex items-center justify-center">
              <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-100">Raw JSON Response</h2>
              <p className="text-xs text-slate-500">Full API response payload</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="json-modal-copy-btn"
              onClick={handleCopy}
              className="btn-secondary py-1.5 px-3 text-xs"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </button>
            <button
              id="json-modal-close-btn"
              onClick={onClose}
              className="btn-secondary py-1.5 px-3 text-xs"
              aria-label="Close modal"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>
        </div>

        {/* JSON Content */}
        <div className="overflow-auto flex-1 p-6">
          <pre className="text-xs font-mono text-slate-300 leading-relaxed whitespace-pre-wrap break-words">
            <code>{formatted}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default JsonModal;
