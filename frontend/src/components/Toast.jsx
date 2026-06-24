/**
 * Toast.jsx - Toast notification system
 */
import React, { useEffect, useRef } from 'react';

const ICONS = {
  success: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  error: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  warn: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    </svg>
  ),
  info: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

const STYLES = {
  success: 'bg-emerald-900/80 border-emerald-500/40 text-emerald-200',
  error:   'bg-red-900/80 border-red-500/40 text-red-200',
  warn:    'bg-amber-900/80 border-amber-500/40 text-amber-200',
  info:    'bg-brand-900/80 border-brand-500/40 text-brand-200',
};

const ICON_STYLES = {
  success: 'text-emerald-400',
  error:   'text-red-400',
  warn:    'text-amber-400',
  info:    'text-brand-400',
};

/**
 * Toast - Single toast notification
 */
const Toast = ({ id, type = 'info', message, onDismiss, duration = 4000 }) => {
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => onDismiss(id), duration);
    return () => clearTimeout(timerRef.current);
  }, [id, duration, onDismiss]);

  return (
    <div
      className={`
        flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-md
        shadow-lg shadow-black/30 max-w-sm w-full
        animate-slide-up cursor-pointer select-none
        ${STYLES[type] || STYLES.info}
      `}
      onClick={() => onDismiss(id)}
      role="alert"
    >
      <span className={`mt-0.5 shrink-0 ${ICON_STYLES[type]}`}>
        {ICONS[type]}
      </span>
      <p className="text-sm font-medium leading-snug flex-1">{message}</p>
      <button
        className="shrink-0 opacity-60 hover:opacity-100 transition-opacity mt-0.5"
        onClick={(e) => { e.stopPropagation(); onDismiss(id); }}
        aria-label="Dismiss"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

/**
 * ToastContainer - Renders all active toasts
 */
export const ToastContainer = ({ toasts, onDismiss }) => {
  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <Toast {...t} onDismiss={onDismiss} />
        </div>
      ))}
    </div>
  );
};

export default Toast;
