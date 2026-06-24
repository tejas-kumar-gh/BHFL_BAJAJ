/**
 * HierarchyCard.jsx - Displays all returned hierarchies (trees and cycles)
 */
import React, { useState } from 'react';
import TreeRenderer from './TreeRenderer';

const HierarchyItem = ({ hierarchy, index }) => {
  const [expanded, setExpanded] = useState(true);
  const { root, tree, depth, has_cycle } = hierarchy;

  return (
    <div
      className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        has_cycle
          ? 'border-warn-400/30 bg-amber-950/20'
          : 'border-white/10 bg-white/3'
      }`}
    >
      {/* Header */}
      <button
        id={`hierarchy-toggle-${index}`}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/3 transition-colors duration-150"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
      >
        <div className="flex items-center gap-3 flex-wrap">
          {/* Index badge */}
          <span className="w-6 h-6 rounded-full bg-brand-600/30 text-brand-400 text-xs font-bold flex items-center justify-center shrink-0">
            {index + 1}
          </span>

          {/* Root node */}
          <span className="font-mono font-bold text-slate-100 text-sm">
            Root: <span className="text-brand-300">{root}</span>
          </span>

          {/* Status badge */}
          {has_cycle ? (
            <span className="badge-warn">🔄 Cycle Detected</span>
          ) : (
            <span className="badge-success">✓ Valid Tree</span>
          )}

          {/* Depth badge */}
          {!has_cycle && depth !== undefined && (
            <span className="badge-info">Depth: {depth}</span>
          )}
        </div>

        {/* Expand/collapse icon */}
        <svg
          className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Tree / Cycle content */}
      {expanded && (
        <div className="px-4 pb-4 pt-2 border-t border-white/8">
          {has_cycle ? (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm">
              <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              <span>
                This component contains a <strong>cycle</strong> — tree structure cannot be displayed.
                Root node used: <code className="font-mono text-amber-200">{root}</code>
              </span>
            </div>
          ) : (
            <div className="p-3 rounded-lg bg-black/20">
              <TreeRenderer root={root} tree={tree || {}} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const HierarchyCard = ({ hierarchies }) => {
  const trees = hierarchies.filter((h) => !h.has_cycle);
  const cycles = hierarchies.filter((h) => h.has_cycle);

  return (
    <section className="glass-card p-6 animate-slide-up" aria-label="Hierarchies">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title">
          <span className="w-7 h-7 rounded-lg bg-brand-600/30 flex items-center justify-center text-brand-400">
            🌳
          </span>
          Hierarchies
        </h2>
        <div className="flex gap-2">
          <span className="badge-success">{trees.length} trees</span>
          {cycles.length > 0 && (
            <span className="badge-warn">{cycles.length} cycles</span>
          )}
        </div>
      </div>

      {hierarchies.length === 0 ? (
        <div className="text-center py-8 text-slate-500 text-sm">
          <span className="text-3xl block mb-3">🌿</span>
          No hierarchies found. All edges may have been invalid or empty.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {hierarchies.map((hierarchy, idx) => (
            <HierarchyItem key={`${hierarchy.root}-${idx}`} hierarchy={hierarchy} index={idx} />
          ))}
        </div>
      )}
    </section>
  );
};

export default HierarchyCard;
