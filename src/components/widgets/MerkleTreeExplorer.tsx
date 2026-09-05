import { useMemo, useState } from 'react';
import { keccak_256 } from '@noble/hashes/sha3';

function hash(data: string): string {
  return Array.from(keccak_256(new TextEncoder().encode(data)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 8);
}

function buildTree(leaves: string[]): string[][] {
  if (leaves.length === 0) return [[]];
  let level = leaves.map(hash);
  const levels = [level];
  while (level.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < level.length; i += 2) {
      const left = level[i];
      const right = level[i + 1] ?? left;
      next.push(hash(left + right));
    }
    level = next;
    levels.push(level);
  }
  return levels;
}

function isInProof(levelIndex: number, nodeIndex: number, selectedLeaf: number, depth: number): boolean {
  if (levelIndex === 0) return nodeIndex === selectedLeaf;
  let idx = selectedLeaf;
  for (let step = 0; step < depth; step++) idx = Math.floor(idx / 2);
  const sibling = idx % 2 === 0 ? idx + 1 : idx - 1;
  return nodeIndex === idx || nodeIndex === sibling;
}

export default function MerkleTreeExplorer() {
  const [leaves] = useState(['Alice:10', 'Bob:5', 'Carol:3', 'Dave:7']);
  const [selectedLeaf, setSelectedLeaf] = useState(0);

  const levels = useMemo(() => buildTree(leaves), [leaves]);
  const root = levels[levels.length - 1]?.[0] ?? '';

  return (
    <div className="font-sans text-sm space-y-3">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Select a leaf to highlight its Merkle proof path to the root.
      </p>
      <div className="flex flex-wrap gap-2">
        {leaves.map((leaf, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelectedLeaf(i)}
            className={`rounded px-2 py-1 text-xs font-mono border ${
              selectedLeaf === i ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10' : 'border-[var(--color-pane-border)]'
            }`}
          >
            {leaf}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {levels.map((level, levelIndex) => (
          <div key={levelIndex} className="flex flex-wrap gap-2 items-center">
            <span className="text-xs text-[var(--color-ink-muted)] w-12">L{levelIndex}</span>
            {level.map((node, nodeIndex) => {
              const depth = levels.length - 1 - levelIndex;
              const highlighted = isInProof(levelIndex, nodeIndex, selectedLeaf, depth);
              return (
                <span
                  key={nodeIndex}
                  className={`font-mono text-xs px-2 py-1 rounded ${
                    highlighted
                      ? 'bg-[var(--color-accent)]/20 border border-[var(--color-accent)]'
                      : 'bg-[var(--color-collapsed)] dark:bg-[var(--color-collapsed-dark)]'
                  }`}
                >
                  {node}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="text-xs">
        Root: <code className="font-mono">{root}</code>
      </p>
    </div>
  );
}
