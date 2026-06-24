/**
 * hierarchyService.js
 *
 * Core business logic for the BFHL hierarchy processing.
 * Handles validation, deduplication, graph construction,
 * cycle detection, tree building, depth calculation, and summary generation.
 */

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * Regex: valid edge must be single uppercase letter -> single uppercase letter
 * The two letters must be different (A->A is invalid)
 */
const EDGE_REGEX = /^[A-Z]->[A-Z]$/;

// ─── 1. validateEdges ─────────────────────────────────────────────────────────

/**
 * Separates the raw string array into valid edges and invalid entries.
 *
 * Valid format rules:
 *  - After trimming, must match /^[A-Z]->[A-Z]$/
 *  - Source and destination must be different (A->A invalid)
 *
 * @param {string[]} rawData - Raw input array from request body
 * @returns {{ valid: string[], invalid: string[] }}
 */
function validateEdges(rawData) {
  const valid = [];
  const invalid = [];

  for (const item of rawData) {
    const trimmed = String(item).trim();

    if (trimmed === '') {
      invalid.push(item); // empty string
      continue;
    }

    if (!EDGE_REGEX.test(trimmed)) {
      invalid.push(trimmed);
      continue;
    }

    // Additional check: source !== destination
    const [src, dst] = trimmed.split('->');
    if (src === dst) {
      invalid.push(trimmed);
      continue;
    }

    valid.push(trimmed);
  }

  return { valid, invalid };
}

// ─── 2. removeDuplicates ─────────────────────────────────────────────────────

/**
 * Removes duplicate edges, keeping only the first occurrence.
 *
 * @param {string[]} validEdges - Array of valid edge strings
 * @returns {{ unique: string[], duplicates: string[] }}
 */
function removeDuplicates(validEdges) {
  const seen = new Set();
  const unique = [];
  const duplicates = [];

  for (const edge of validEdges) {
    if (seen.has(edge)) {
      // Only record as duplicate the first time we see a repeat
      if (!duplicates.includes(edge)) {
        duplicates.push(edge);
      }
    } else {
      seen.add(edge);
      unique.push(edge);
    }
  }

  return { unique, duplicates };
}

// ─── 3. buildGraph ───────────────────────────────────────────────────────────

/**
 * Builds an adjacency list and parent map from unique edges.
 * Enforces the multi-parent rule: first parent assignment wins.
 *
 * @param {string[]} uniqueEdges - Deduplicated valid edges
 * @returns {{ adjList: Map<string, string[]>, parentMap: Map<string, string>, nodes: Set<string> }}
 */
function buildGraph(uniqueEdges) {
  const adjList = new Map();   // node -> [children]
  const parentMap = new Map(); // child -> parent (first parent wins)
  const nodes = new Set();

  for (const edge of uniqueEdges) {
    const [src, dst] = edge.split('->');

    nodes.add(src);
    nodes.add(dst);

    // Initialize adjacency list entries
    if (!adjList.has(src)) adjList.set(src, []);
    if (!adjList.has(dst)) adjList.set(dst, []);

    // Multi-parent rule: only assign parent if dst has no parent yet
    if (!parentMap.has(dst)) {
      parentMap.set(dst, src);
      adjList.get(src).push(dst);
    }
    // If dst already has a parent, this edge is effectively ignored in tree construction
  }

  return { adjList, parentMap, nodes };
}

// ─── 4. findConnectedComponents ──────────────────────────────────────────────

/**
 * Finds all connected components using Union-Find on undirected graph.
 * Each component is a Set of node names.
 *
 * @param {Set<string>} nodes - All unique node names
 * @param {string[]} uniqueEdges - Deduplicated valid edges
 * @returns {Set<string>[]} - Array of connected component node sets
 */
function findConnectedComponents(nodes, uniqueEdges) {
  const parent = {};
  const rank = {};

  // Initialize Union-Find
  for (const node of nodes) {
    parent[node] = node;
    rank[node] = 0;
  }

  const find = (x) => {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  };

  const union = (x, y) => {
    const px = find(x);
    const py = find(y);
    if (px === py) return;
    if (rank[px] < rank[py]) {
      parent[px] = py;
    } else if (rank[px] > rank[py]) {
      parent[py] = px;
    } else {
      parent[py] = px;
      rank[px]++;
    }
  };

  // Union nodes connected by edges (undirected)
  for (const edge of uniqueEdges) {
    const [src, dst] = edge.split('->');
    union(src, dst);
  }

  // Group nodes by root representative
  const componentMap = new Map();
  for (const node of nodes) {
    const root = find(node);
    if (!componentMap.has(root)) componentMap.set(root, new Set());
    componentMap.get(root).add(node);
  }

  return Array.from(componentMap.values());
}

// ─── 5. detectCycles ─────────────────────────────────────────────────────────

/**
 * Detects if a directed graph (within a component) has a cycle using DFS.
 * Uses coloring: WHITE (0) = unvisited, GRAY (1) = in stack, BLACK (2) = done.
 *
 * @param {Set<string>} componentNodes - Nodes in this component
 * @param {Map<string, string[]>} adjList - Adjacency list (directed)
 * @returns {boolean} - true if cycle exists
 */
function detectCycles(componentNodes, adjList) {
  const WHITE = 0, GRAY = 1, BLACK = 2;
  const color = {};

  for (const node of componentNodes) {
    color[node] = WHITE;
  }

  const dfs = (node) => {
    color[node] = GRAY;
    const children = adjList.get(node) || [];
    for (const child of children) {
      if (color[child] === GRAY) return true; // back edge → cycle
      if (color[child] === WHITE && dfs(child)) return true;
    }
    color[node] = BLACK;
    return false;
  };

  for (const node of componentNodes) {
    if (color[node] === WHITE) {
      if (dfs(node)) return true;
    }
  }

  return false;
}

// ─── 6. findRoots ────────────────────────────────────────────────────────────

/**
 * Finds root(s) for a connected component.
 * Root = node that never appears as a child in the parentMap.
 * If all nodes appear as children (full cycle), use the lexicographically
 * smallest node as the root.
 *
 * @param {Set<string>} componentNodes - Nodes in this component
 * @param {Map<string, string>} parentMap - Child -> parent mapping
 * @returns {string} - The root node
 */
function findRoot(componentNodes, parentMap) {
  const candidates = [];

  for (const node of componentNodes) {
    if (!parentMap.has(node)) {
      candidates.push(node);
    }
  }

  if (candidates.length === 0) {
    // All nodes are children (cycle component) — use lex smallest
    return Array.from(componentNodes).sort()[0];
  }

  // Return lexicographically smallest root among candidates
  return candidates.sort()[0];
}

// ─── 7. buildNestedTree ──────────────────────────────────────────────────────

/**
 * Recursively builds a nested tree object starting from `rootNode`.
 * Protects against infinite loops from cycles using a visited set.
 *
 * Tree format:
 * {
 *   "A": {
 *     "B": { "D": {} },
 *     "C": { "E": {} }
 *   }
 * }
 *
 * @param {string} rootNode - Starting node
 * @param {Map<string, string[]>} adjList - Adjacency list
 * @param {Set<string>} visited - Visited nodes (prevents infinite loop)
 * @returns {object} - Nested tree object
 */
function buildNestedTree(rootNode, adjList, visited = new Set()) {
  visited.add(rootNode);
  const children = adjList.get(rootNode) || [];
  const subtree = {};

  for (const child of children) {
    if (!visited.has(child)) {
      subtree[child] = buildNestedTree(child, adjList, new Set(visited));
    }
  }

  return subtree;
}

// ─── 8. calculateDepth ───────────────────────────────────────────────────────

/**
 * Calculates the depth of a tree = number of nodes in the longest
 * root-to-leaf path.
 *
 * A->B->C has depth 3 (A, B, C).
 *
 * @param {string} rootNode - Starting node
 * @param {Map<string, string[]>} adjList - Adjacency list
 * @param {Set<string>} visited - Prevents cycles
 * @returns {number} - Depth count
 */
function calculateDepth(rootNode, adjList, visited = new Set()) {
  visited.add(rootNode);
  const children = adjList.get(rootNode) || [];
  let maxChildDepth = 0;

  for (const child of children) {
    if (!visited.has(child)) {
      const childDepth = calculateDepth(child, adjList, new Set(visited));
      if (childDepth > maxChildDepth) maxChildDepth = childDepth;
    }
  }

  return 1 + maxChildDepth;
}

// ─── 9. generateSummary ──────────────────────────────────────────────────────

/**
 * Generates the summary object from the processed hierarchies.
 *
 * @param {object[]} hierarchies - Processed hierarchy objects
 * @returns {{ total_trees: number, total_cycles: number, largest_tree_root: string }}
 */
function generateSummary(hierarchies) {
  let totalTrees = 0;
  let totalCycles = 0;
  let largestDepth = -1;
  let largestTreeRoot = '';

  for (const h of hierarchies) {
    if (h.has_cycle) {
      totalCycles++;
    } else {
      totalTrees++;
      // Determine largest tree by depth; tie-break: lex smaller root
      if (
        h.depth > largestDepth ||
        (h.depth === largestDepth && h.root < largestTreeRoot)
      ) {
        largestDepth = h.depth;
        largestTreeRoot = h.root;
      }
    }
  }

  return {
    total_trees: totalTrees,
    total_cycles: totalCycles,
    largest_tree_root: largestTreeRoot || '',
  };
}

// ─── Main Orchestrator ────────────────────────────────────────────────────────

/**
 * processHierarchy - Main entry point that orchestrates all steps.
 *
 * @param {string[]} rawData - Raw input array from request body
 * @returns {object} - Complete processed result
 */
function processHierarchy(rawData) {
  // Step 1: Validate
  const { valid, invalid } = validateEdges(rawData);

  // Step 2: Remove duplicates
  const { unique, duplicates } = removeDuplicates(valid);

  // Step 3: Build directed graph (multi-parent rule applied here)
  const { adjList, parentMap, nodes } = buildGraph(unique);

  // Edge case: no valid edges
  if (nodes.size === 0) {
    return {
      hierarchies: [],
      invalid_entries: invalid,
      duplicate_edges: duplicates,
      summary: { total_trees: 0, total_cycles: 0, largest_tree_root: '' },
    };
  }

  // Step 4: Find connected components
  const components = findConnectedComponents(nodes, unique);

  // Step 5–8: Process each component
  const hierarchies = [];

  for (const componentNodes of components) {
    // Step 5: Detect cycle in this component
    const hasCycle = detectCycles(componentNodes, adjList);

    // Step 6: Find root for this component
    const root = findRoot(componentNodes, parentMap);

    if (hasCycle) {
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true,
      });
    } else {
      // Step 7: Build nested tree
      const tree = buildNestedTree(root, adjList);

      // Step 8: Calculate depth
      const depth = calculateDepth(root, adjList);

      hierarchies.push({
        root,
        tree,
        depth,
        has_cycle: false,
      });
    }
  }

  // Sort hierarchies: trees first (alphabetically), then cycles
  hierarchies.sort((a, b) => {
    if (a.has_cycle !== b.has_cycle) return a.has_cycle ? 1 : -1;
    return a.root.localeCompare(b.root);
  });

  // Step 9: Generate summary
  const summary = generateSummary(hierarchies);

  return {
    hierarchies,
    invalid_entries: invalid,
    duplicate_edges: duplicates,
    summary,
  };
}

module.exports = {
  validateEdges,
  removeDuplicates,
  buildGraph,
  findConnectedComponents,
  detectCycles,
  findRoot,
  buildNestedTree,
  calculateDepth,
  generateSummary,
  processHierarchy,
};
