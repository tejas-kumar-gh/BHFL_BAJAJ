/**
 * HeroSection.jsx - Landing hero with animated gradient heading
 */
import React from 'react';

const HeroSection = () => {
  return (
    <header className="text-center py-16 px-4 animate-fade-in">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-600/15 border border-brand-500/30 text-brand-300 text-xs font-medium mb-6 animate-bounce-soft">
        <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse-slow" />
        Full Stack Engineering Challenge
      </div>

      {/* Main heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-shadow-glow">
        <span className="gradient-text">Chitkara</span>
        <span className="text-slate-100"> BFHL</span>
      </h1>

      {/* Subheading */}
      <p className="text-xl sm:text-2xl font-semibold text-slate-300 mb-3">
        Hierarchy Builder &amp; Analyzer
      </p>

      {/* Description */}
      <p className="max-w-xl mx-auto text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
        Input edge relationships, detect cycles, build multi-root trees, and
        visualize nested hierarchies — powered by a production-grade REST API.
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {[
          { icon: '🌳', label: 'Multi-Root Trees' },
          { icon: '🔄', label: 'Cycle Detection' },
          { icon: '📊', label: 'Depth Analysis' },
          { icon: '✅', label: 'Validation Engine' },
        ].map(({ icon, label }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400 text-xs font-medium"
          >
            <span>{icon}</span>
            {label}
          </span>
        ))}
      </div>
    </header>
  );
};

export default HeroSection;
