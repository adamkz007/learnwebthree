import { useMemo, useState } from 'react';

const TARGET = 50;
const MAX = 100;

function nextBaseFee(current: number, fullness: number): number {
  const delta = Math.max(-current / 8, Math.min(current / 8, ((fullness - TARGET) / TARGET) * current / 8));
  return Math.max(1, Math.round(current + delta));
}

export default function FeeMarket() {
  const [baseFee, setBaseFee] = useState(30);
  const [history, setHistory] = useState<number[]>([30]);
  const [fullness, setFullness] = useState(75);

  const blocks = useMemo(() => history.slice(-12), [history]);

  const mineBlock = () => {
    const next = nextBaseFee(baseFee, fullness);
    setBaseFee(next);
    setHistory((h) => [...h, next]);
  };

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        EIP-1559: base fee rises when blocks are &gt;50% full, falls when under.
      </p>
      <label className="block">
        <span className="text-xs">Block fullness: {fullness}%</span>
        <input
          type="range"
          min={0}
          max={MAX}
          value={fullness}
          onChange={(e) => setFullness(Number(e.target.value))}
          className="w-full mt-1"
        />
      </label>
      <div className="flex items-end gap-1 h-24">
        {blocks.map((fee, i) => (
          <div
            key={i}
            className="flex-1 bg-[var(--color-accent)]/70 rounded-t"
            style={{ height: `${(fee / 60) * 100}%` }}
            title={`Block ${i + 1}: ${fee} gwei`}
          />
        ))}
      </div>
      <div className="flex justify-between text-xs font-mono">
        <span>Base fee: {baseFee} gwei</span>
        <button type="button" onClick={mineBlock} className="rounded bg-[var(--color-accent)] text-white px-3 py-1">
          Mine block
        </button>
      </div>
    </div>
  );
}
