/**
 * SummaryCard.jsx - Displays total trees, cycles, and largest tree root
 */
import React from 'react';

const StatBlock = ({ icon, label, value, colorClass }) => (
  <div className="flex flex-col items-center p-4 rounded-xl bg-white/3 border border-white/8 group hover:border-white/15 transition-all duration-200">
    <span className={`text-3xl font-black mb-1 tabular-nums ${colorClass}`}>{value}</span>
    <span className="text-xs text-slate-500 font-medium">{label}</span>
    <span className="text-lg mt-1">{icon}</span>
  </div>
);

const SummaryCard = ({ summary }) => {
  const { total_trees, total_cycles, largest_tree_root } = summary;

  return (
    <section className="glass-card p-6 animate-slide-up" aria-label="Summary">
      <h2 className="section-title mb-5">
        <span className="w-7 h-7 rounded-lg bg-accent-400/20 flex items-center justify-center">
          <svg className="w-4 h-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </span>
        Summary
      </h2>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <StatBlock
          icon="🌳"
          label="Total Trees"
          value={total_trees}
          colorClass="text-accent-400"
        />
        <StatBlock
          icon="🔄"
          label="Total Cycles"
          value={total_cycles}
          colorClass={total_cycles > 0 ? 'text-warn-400' : 'text-slate-400'}
        />
        <StatBlock
          icon="👑"
          label="Largest Root"
          value={largest_tree_root || '—'}
          colorClass="text-brand-400"
        />
      </div>

      {/* Detail row */}
      <div className="flex flex-wrap gap-2 text-xs">
        {total_trees > 0 && (
          <span className="badge-success">
            ✓ {total_trees} valid {total_trees === 1 ? 'tree' : 'trees'}
          </span>
        )}
        {total_cycles > 0 && (
          <span className="badge-warn">
            ⚠ {total_cycles} cyclic {total_cycles === 1 ? 'component' : 'components'}
          </span>
        )}
        {largest_tree_root && (
          <span className="badge-info">
            Deepest root: {largest_tree_root}
          </span>
        )}
        {total_trees === 0 && total_cycles === 0 && (
          <span className="badge-danger">No components detected</span>
        )}
      </div>
    </section>
  );
};

export default SummaryCard;
