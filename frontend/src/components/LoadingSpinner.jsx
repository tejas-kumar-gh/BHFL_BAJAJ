/**
 * LoadingSpinner.jsx - Animated loading indicator
 */
import React from 'react';

const LoadingSpinner = ({ size = 'md', label = 'Processing...' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 animate-fade-in">
      <div className="relative">
        {/* Outer ring */}
        <div
          className={`${sizes[size]} rounded-full border-brand-500/20 border-t-brand-500 animate-spin`}
        />
        {/* Inner ring */}
        <div
          className={`absolute inset-1 rounded-full border border-accent-400/30 border-b-accent-400 animate-spin`}
          style={{ animationDirection: 'reverse', animationDuration: '0.7s' }}
        />
      </div>
      {label && (
        <p className="text-sm text-slate-400 animate-pulse">{label}</p>
      )}
    </div>
  );
};

export default LoadingSpinner;
