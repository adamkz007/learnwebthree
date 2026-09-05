import { type ComponentType } from 'react';
import HashPlayground from './widgets/HashPlayground';
import ChainTamper from './widgets/ChainTamper';
import MerkleTreeExplorer from './widgets/MerkleTreeExplorer';
import SignatureDemo from './widgets/SignatureDemo';
import UtxoVsAccount from './widgets/UtxoVsAccount';
import FeeMarket from './widgets/FeeMarket';
import AmmCurve from './widgets/AmmCurve';
import RollupBatch from './widgets/RollupBatch';
import SlippageCalculator from './widgets/SlippageCalculator';
import KzgVisualizer from './widgets/KzgVisualizer';
import ModularStackDiagram from './widgets/ModularStackDiagram';

const WIDGETS: Record<string, ComponentType> = {
  HashPlayground,
  ChainTamper,
  MerkleTreeExplorer,
  SignatureDemo,
  UtxoVsAccount,
  FeeMarket,
  AmmCurve,
  RollupBatch,
  SlippageCalculator,
  KzgVisualizer,
  ModularStackDiagram,
};

interface Props {
  widget: string;
}

export default function WidgetRenderer({ widget }: Props) {
  const Component = WIDGETS[widget];
  if (!Component) return null;
  return (
    <div className="widget-box">
      <Component />
    </div>
  );
}
