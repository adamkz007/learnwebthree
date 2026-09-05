import { useMemo, useState } from 'react';

/** Simplified educational demo: polynomial evaluation consistency check (not real KZG crypto). */
export default function KzgVisualizer() {
  // coeffs[0] + coeffs[1]*x + coeffs[2]*x^2
  const [c0, setC0] = useState(3);
  const [c1, setC1] = useState(2);
  const [c2, setC2] = useState(1);
  const [x, setX] = useState(4);

  const poly = useMemo(() => c0 + c1 * x + c2 * x * x, [c0, c1, c2, x]);

  // Toy commitment: hash-like fingerprint from coefficients (educational only)
  const commitment = useMemo(() => {
    const s = `${c0},${c1},${c2}`;
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h.toString(16).padStart(8, '0');
  }, [c0, c1, c2]);

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        KZG commits to a polynomial; anyone can verify an evaluation matches the commitment. This toy demo uses a simplified fingerprint—not real pairings.
      </p>
      <div className="grid grid-cols-3 gap-2 text-xs">
        <label>
          c₀
          <input type="number" value={c0} onChange={(e) => setC0(Number(e.target.value))} className="w-full border rounded px-1 mt-0.5" />
        </label>
        <label>
          c₁
          <input type="number" value={c1} onChange={(e) => setC1(Number(e.target.value))} className="w-full border rounded px-1 mt-0.5" />
        </label>
        <label>
          c₂
          <input type="number" value={c2} onChange={(e) => setC2(Number(e.target.value))} className="w-full border rounded px-1 mt-0.5" />
        </label>
      </div>
      <label className="block text-xs">
        Evaluate at x = {x}
        <input type="range" min={-5} max={10} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full mt-1" />
      </label>
      <div className="rounded border border-[var(--color-pane-border)] p-3 font-mono text-xs space-y-1">
        <div>f(x) = {c0} + {c1}x + {c2}x²</div>
        <div>Commitment (toy): 0x{commitment}</div>
        <div>Claimed evaluation f({x}) = {poly}</div>
        <div className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
          Real KZG uses elliptic-curve commitments and succinct proofs; blob data in EIP-4844 uses this machinery.
        </div>
      </div>
    </div>
  );
}
