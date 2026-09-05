import { useState } from 'react';

export default function RollupBatch() {
  const [txCount, setTxCount] = useState(100);
  const l1GasPerTx = 21000;
  const l2GasPerTx = 800;
  const blobCost = 128000;
  const l1Total = txCount * l1GasPerTx;
  const l2Total = blobCost + txCount * l2GasPerTx;
  const savings = ((1 - l2Total / l1Total) * 100).toFixed(1);

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Rollups batch L2 transactions and post compressed data to L1.
      </p>
      <label className="block">
        <span className="text-xs">Transactions in batch: {txCount}</span>
        <input
          type="range"
          min={10}
          max={1000}
          step={10}
          value={txCount}
          onChange={(e) => setTxCount(Number(e.target.value))}
          className="w-full mt-1"
        />
      </label>
      <div className="grid grid-cols-2 gap-4 font-mono text-xs">
        <div className="rounded border p-3 border-red-500/30">
          <div className="font-semibold mb-2">L1 only</div>
          <div>{l1Total.toLocaleString()} gas</div>
          <div>{l1GasPerTx} gas/tx</div>
        </div>
        <div className="rounded border p-3 border-green-600/30">
          <div className="font-semibold mb-2">Rollup batch</div>
          <div>{l2Total.toLocaleString()} gas total</div>
          <div>{Math.round(l2Total / txCount)} gas/tx avg</div>
        </div>
      </div>
      <p className="text-xs text-[var(--color-accent)]">~{savings}% gas savings vs posting each tx to L1</p>
    </div>
  );
}
