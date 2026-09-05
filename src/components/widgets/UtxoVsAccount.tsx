import { useState } from 'react';

export default function UtxoVsAccount() {
  const [mode, setMode] = useState<'utxo' | 'account'>('utxo');
  const amount = 7;

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Pay Bob 7 coins from Alice — compare UTXO vs account model settlement.
      </p>
      <div className="flex gap-2">
        {(['utxo', 'account'] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`rounded px-3 py-1 text-xs uppercase ${mode === m ? 'bg-[var(--color-accent)] text-white' : 'border border-[var(--color-pane-border)]'}`}
          >
            {m}
          </button>
        ))}
      </div>
      {mode === 'utxo' ? (
        <div className="space-y-2 font-mono text-xs">
          <div className="rounded border p-3 border-[var(--color-pane-border)]">
            <div className="font-semibold mb-2">Inputs (spent)</div>
            <div>UTXO #1: Alice, 5 coins</div>
            <div>UTXO #2: Alice, 4 coins</div>
          </div>
          <div className="text-center">↓</div>
          <div className="rounded border p-3 border-green-600/40">
            <div className="font-semibold mb-2">Outputs (created)</div>
            <div>UTXO #3: Bob, {amount} coins</div>
            <div>UTXO #4: Alice, 2 coins (change)</div>
          </div>
        </div>
      ) : (
        <div className="space-y-2 font-mono text-xs">
          <div className="rounded border p-3 border-[var(--color-pane-border)]">
            <div className="font-semibold mb-2">Before</div>
            <div>Alice: 9</div>
            <div>Bob: 3</div>
          </div>
          <div className="text-center">↓ transfer({amount})</div>
          <div className="rounded border p-3 border-green-600/40">
            <div className="font-semibold mb-2">After</div>
            <div>Alice: 2</div>
            <div>Bob: 10</div>
          </div>
        </div>
      )}
    </div>
  );
}
