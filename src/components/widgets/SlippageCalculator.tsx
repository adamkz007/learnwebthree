import { useMemo, useState } from 'react';

export default function SlippageCalculator() {
  const k = 10000;
  const [x, setX] = useState(50);
  const [tradeAmount, setTradeAmount] = useState(10);

  const y = k / x;
  const spotPrice = y / x;

  const { received, effectivePrice, slippage } = useMemo(() => {
    const newX = x + tradeAmount;
    const newY = k / newX;
    const recv = y - newY;
    const eff = tradeAmount / recv;
    const slip = ((eff - spotPrice) / spotPrice) * 100;
    return { received: recv, effectivePrice: eff, slippage: slip };
  }, [x, y, tradeAmount, spotPrice]);

  return (
    <div className="font-sans text-sm space-y-4">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Constant product pool: x × y = k. Adjust reserves and trade size to see price impact and slippage.
      </p>
      <label className="block">
        <span className="text-xs">Token X reserve: {x.toFixed(1)}</span>
        <input type="range" min={20} max={200} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full mt-1" />
      </label>
      <label className="block">
        <span className="text-xs">Trade amount (X in): {tradeAmount.toFixed(1)}</span>
        <input type="range" min={1} max={50} value={tradeAmount} onChange={(e) => setTradeAmount(Number(e.target.value))} className="w-full mt-1" />
      </label>
      <div className="grid grid-cols-2 gap-2 font-mono text-xs">
        <div>Spot price (Y/X): {spotPrice.toFixed(4)}</div>
        <div>Pool k: {k}</div>
      </div>
      <div className="rounded border border-[var(--color-pane-border)] p-3 text-xs space-y-1">
        <div className="font-semibold">Swap result</div>
        <div>Receive: {received.toFixed(3)} Y</div>
        <div>Effective price: {effectivePrice.toFixed(4)} Y per X</div>
        <div className={slippage > 5 ? 'text-red-600 dark:text-red-400' : ''}>
          Slippage vs spot: {slippage.toFixed(2)}%
        </div>
      </div>
    </div>
  );
}
