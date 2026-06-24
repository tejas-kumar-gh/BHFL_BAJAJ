/**
 * TreeRenderer.jsx - Recursively renders a nested tree as ASCII-style lines
 * with visual connecting characters (├──, └──, │)
 */
import React from 'react';

/**
 * Converts the nested tree object to an array of display lines.
 * Example output:
 *   A
 *   ├── B
 *   │   └── D
 *   └── C
 *       └── E
 *
 * @param {string} nodeKey - Current node name
 * @param {object} subtree - Children subtree
 * @param {string} prefix - Current ASCII prefix string
 * @param {boolean} isLast - Whether this node is the last child
 * @returns {string[]} - Array of formatted lines
 */
const buildLines = (nodeKey, subtree, prefix = '', isLast = true) => {
  const connector = prefix === '' ? '' : isLast ? '└── ' : '├── ';
  const lines = [`${prefix}${connector}${nodeKey}`];

  const childKeys = Object.keys(subtree);
  const childPrefix = prefix + (prefix === '' ? '' : isLast ? '    ' : '│   ');

  childKeys.forEach((child, idx) => {
    const childIsLast = idx === childKeys.length - 1;
    const childLines = buildLines(child, subtree[child], childPrefix, childIsLast);
    lines.push(...childLines);
  });

  return lines;
};

const TreeRenderer = ({ root, tree }) => {
  const lines = buildLines(root, tree);

  return (
    <div className="font-mono text-sm overflow-x-auto">
      {lines.map((line, idx) => {
        // Color the root differently
        const isRoot = idx === 0;
        const isConnector = line.includes('├──') || line.includes('└──') || line.includes('│');

        return (
          <div
            key={idx}
            className={`leading-7 whitespace-pre ${
              isRoot
                ? 'text-brand-300 font-bold text-base'
                : isConnector
                ? 'text-slate-300'
                : 'text-slate-400'
            }`}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

export default TreeRenderer;
