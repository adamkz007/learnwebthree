import { useCallback, useState } from 'react';
import { secp256k1 } from '@noble/curves/secp256k1';
import { keccak_256 } from '@noble/hashes/sha3';
import { bytesToHex } from '@noble/hashes/utils';

function privateKeyToAddress(privateKey: Uint8Array): string {
  const publicKey = secp256k1.getPublicKey(privateKey, false);
  const hash = keccak_256(publicKey.slice(1));
  return '0x' + bytesToHex(hash.slice(-20));
}

export default function SignatureDemo() {
  const [message, setMessage] = useState('Sign this message');
  const [tampered, setTampered] = useState(false);
  const [keyPair] = useState(() => {
    const privateKey = secp256k1.utils.randomPrivateKey();
    const publicKey = secp256k1.getPublicKey(privateKey);
    return { privateKey, publicKey, address: privateKeyToAddress(privateKey) };
  });
  const [signature, setSignature] = useState<Uint8Array | null>(null);

  const sign = useCallback(() => {
    const msg = tampered ? message + ' ' : message;
    const msgHash = keccak_256(new TextEncoder().encode(msg));
    const sig = secp256k1.sign(msgHash, keyPair.privateKey);
    setSignature(sig.toCompactRawBytes());
  }, [message, tampered, keyPair.privateKey]);

  const verify = useCallback(() => {
    if (!signature) return false;
    const msg = tampered ? message + ' ' : message;
    const msgHash = keccak_256(new TextEncoder().encode(msg));
    try {
      return secp256k1.verify(signature, msgHash, keyPair.publicKey);
    } catch {
      return false;
    }
  }, [message, tampered, signature, keyPair.publicKey]);

  const verified = signature ? verify() : null;

  return (
    <div className="font-sans text-sm space-y-3">
      <p className="text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        Sign a message with secp256k1, then tamper to see verification fail.
      </p>
      <div className="text-xs font-mono">Address: {keyPair.address}</div>
      <label className="block">
        <span className="text-xs uppercase">Message</span>
        <input
          type="text"
          value={message}
          onChange={(e) => { setMessage(e.target.value); setSignature(null); }}
          className="mt-1 w-full rounded border border-[var(--color-pane-border)] dark:border-[var(--color-pane-border-dark)] bg-transparent px-3 py-2 font-mono text-sm"
        />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={tampered} onChange={(e) => setTampered(e.target.checked)} />
        <span>Tamper message after signing</span>
      </label>
      <button type="button" onClick={sign} className="rounded bg-[var(--color-accent)] text-white px-3 py-1.5 text-xs">
        Sign
      </button>
      {signature && (
        <div>
          <div className="text-xs uppercase mb-1">Signature</div>
          <pre className="text-xs font-mono break-all bg-[var(--color-collapsed)] dark:bg-[var(--color-collapsed-dark)] p-2 rounded">
            {bytesToHex(signature)}
          </pre>
          <p className={`mt-2 text-sm ${verified ? 'text-green-600' : 'text-red-500'}`}>
            Verification: {verified ? 'VALID' : 'INVALID'}
          </p>
        </div>
      )}
    </div>
  );
}
