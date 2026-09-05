import { useMemo, useState } from 'react';
import { keccak_256 } from '@noble/hashes/sha3';

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function HashPlayground() {
  const [input, setInput] = useState('hello, web3');
  const [flipBit, setFlipBit] = useState(false);

  const displayInput = useMemo(() => {
    if (!flipBit || input.length === 0) return input;
    const chars = input.split('');
    const idx = Math.min(1, chars.length - 1);
    chars[idx] = chars[idx] === 'e' ? 'E' : chars[idx] === 'E' ? 'e' : String.fromCharCode(chars[idx].charCodeAt(0) ^ 1);
    return chars.join('');
  }, [input, flipBit]);

  const hash = useMemo(() => toHex(keccak_256(new TextEncoder().encode(displayInput))), [displayInput]);
  const baseHash = useMemo(() => toHex(keccak_256(new TextEncoder().encode(input))), [input]);

  return (
    <div className="font-sans text-sm space-y-3">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Type text and watch Keccak-256 update. Toggle avalanche to flip one character.
      </p>
      <label className="block">
        <span className="text-xs uppercase tracking-wide">Input</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="mt-1 w-full rounded border border-[var(--color-pane-border)] dark:border-[var(--color-pane-border-dark)] bg-transparent px-3 py-2 font-mono"
        />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={flipBit} onChange={(e) => setFlipBit(e.target.checked)} />
        <span>Flip one character (avalanche effect)</span>
      </label>
      <div>
        <span className="text-xs uppercase tracking-wide">Keccak-256</span>
        <pre className="mt-1 break-all text-xs font-mono bg-[var(--color-collapsed)] dark:bg-[var(--color-collapsed-dark)] p-3 rounded">
          {hash}
        </pre>
      </div>
      {flipBit && hash !== baseHash && (
        <p className="text-xs text-[var(--color-accent)]">
          One character changed — {Math.round((hash.split('').filter((c, i) => c !== baseHash[i]).length / hash.length) * 100)}% of hex digits differ.
        </p>
      )}
    </div>
  );
}
