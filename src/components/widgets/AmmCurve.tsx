import { useMemo, useState } from 'react';

export default function AmmCurve() {
  const k = 10000;
  const [x, setX] = useState(50);
  const y = k / x;

  const price = useMemo(() => y / x, [x, y]);

  const tradeAmount = 10;
  const newX = x + tradeAmount;
  const newY = k / newX;
  const received = y - newY;
  const spotPrice = y / x;
  const effectivePrice = tradeAmount / received;
  const slippage = ((effectivePrice - spotPrice) / spotPrice) * 100;

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Constant product AMM: x × y = k. Drag reserves to see price and slippage.
      </p>
      <label className="block">
        <span className="text-xs">Token X reserve: {x.toFixed(1)}</span>
        <input type="range" min={20} max={80} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full mt-1" />
      </label>
      <div className="grid grid-cols-2 gap-4 font-mono text-xs">
        <div>X: {x.toFixed(2)}</div>
        <div>Y: {y.toFixed(2)}</div>
        <div>k: {k}</div>
        <div>Price (Y/X): {price.toFixed(4)}</div>
      </div>
      <div className="rounded border border-[var(--color-pane-border)] p-3 text-xs">
        <div className="font-semibold mb-1">Swap {tradeAmount} X → Y</div>
        <div>Receive: {received.toFixed(3)} Y</div>
        <div>Slippage vs spot: {slippage.toFixed(2)}%</div>
      </div>
    </div>
  );
}
