const LAYERS = [
  { id: 'execution', label: 'Execution (L2 rollups)', desc: 'Transactions, EVM, apps' },
  { id: 'settlement', label: 'Settlement (L1 Ethereum)', desc: 'State roots, proofs, bridges' },
  { id: 'da', label: 'Data availability', desc: 'Blobs, sampling, KZG commitments' },
  { id: 'consensus', label: 'Consensus', desc: 'Validators, finality, fork choice' },
];

export default function ModularStackDiagram() {
  return (
    <div className="font-sans text-sm space-y-3">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Modular stacks split roles across layers; monolithic chains combine them on one network.
      </p>
      <div className="space-y-2">
        {LAYERS.map((layer, i) => (
          <div key={layer.id} className="relative">
            <div className="rounded border border-[var(--color-pane-border)] p-3 bg-[var(--color-pane-bg)] dark:bg-[var(--color-pane-bg-dark)]">
              <div className="font-semibold text-xs">{layer.label}</div>
              <div className="text-xs text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)] mt-0.5">
                {layer.desc}
              </div>
            </div>
            {i < LAYERS.length - 1 && (
              <div className="flex justify-center py-1 text-[var(--color-ink-muted)]" aria-hidden>
                ↓
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Rollups post batch data to DA/settlement; L1 validators secure the base layer.
      </p>
    </div>
  );
}
