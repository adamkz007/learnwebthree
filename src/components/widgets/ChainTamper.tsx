import { useCallback, useState } from 'react';
import { keccak_256 } from '@noble/hashes/sha3';

interface Block {
  index: number;
  data: string;
  prevHash: string;
  nonce: number;
  hash: string;
}

function hashBlock(index: number, data: string, prevHash: string, nonce: number): string {
  const payload = `${index}:${data}:${prevHash}:${nonce}`;
  return Array.from(keccak_256(new TextEncoder().encode(payload)))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 16);
}

function createChain(): Block[] {
  const genesis = { index: 0, data: 'Genesis', prevHash: '0'.repeat(16), nonce: 0, hash: '' };
  genesis.hash = hashBlock(genesis.index, genesis.data, genesis.prevHash, genesis.nonce);

  const blocks: Block[] = [genesis];
  for (let i = 1; i <= 4; i++) {
    const prev = blocks[i - 1];
    const b = { index: i, data: `Block ${i} txs`, prevHash: prev.hash, nonce: 42, hash: '' };
    b.hash = hashBlock(b.index, b.data, b.prevHash, b.nonce);
    blocks.push(b);
  }
  return blocks;
}

export default function ChainTamper() {
  const [blocks, setBlocks] = useState(createChain);
  const [tamperedIndex, setTamperedIndex] = useState<number | null>(null);

  const isValid = useCallback(
    (block: Block, prevHash: string) => block.hash === hashBlock(block.index, block.data, prevHash, block.nonce),
    [],
  );

  const tamper = (index: number) => {
    setBlocks((prev) => {
      const next = prev.map((b) => ({ ...b }));
      next[index] = { ...next[index], data: next[index].data + ' (TAMPERED)' };
      return next;
    });
    setTamperedIndex(index);
  };

  const remine = () => {
    setBlocks((prev) => {
      const next = prev.map((b) => ({ ...b }));
      const start = tamperedIndex ?? 1;
      for (let i = start; i < next.length; i++) {
        const prevHash = i === 0 ? '0'.repeat(16) : next[i - 1].hash;
        next[i].prevHash = prevHash;
        next[i].hash = hashBlock(next[i].index, next[i].data, prevHash, next[i].nonce);
      }
      return next;
    });
    setTamperedIndex(null);
  };

  return (
    <div className="font-sans text-sm space-y-3">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Edit block 2 and watch the chain break. Re-mine to restore validity.
      </p>
      <div className="space-y-2">
        {blocks.map((block, i) => {
          const prevHash = i === 0 ? '0'.repeat(16) : blocks[i - 1].hash;
          const valid = isValid(block, prevHash) && (i === 0 || block.prevHash === blocks[i - 1].hash);
          return (
            <div
              key={block.index}
              className={`rounded border p-3 font-mono text-xs ${valid ? 'border-green-600/40' : 'border-red-500 bg-red-500/5'}`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-semibold">Block {block.index}</span>
                <span className={valid ? 'text-green-600' : 'text-red-500'}>{valid ? 'valid' : 'invalid'}</span>
              </div>
              <div>data: {block.data}</div>
              <div>prev: {block.prevHash.slice(0, 8)}…</div>
              <div>hash: {block.hash}</div>
              {block.index === 2 && (
                <button
                  type="button"
                  onClick={() => tamper(2)}
                  className="mt-2 text-xs underline text-[var(--color-accent)]"
                >
                  Tamper this block
                </button>
              )}
            </div>
          );
        })}
      </div>
      {tamperedIndex !== null && (
        <button type="button" onClick={remine} className="rounded bg-[var(--color-accent)] text-white px-3 py-1.5 text-xs">
          Re-mine from block {tamperedIndex}
        </button>
      )}
    </div>
  );
}
