# learnwebthree — Note Map

Atomic notes for learning web3. Each note links densely to neighbours. **Tier 1** notes are the spine (write first).

## Clusters

| Cluster | Slug prefix | Description |
|---------|-------------|-------------|
| Cryptographic primitives | `crypto` | Hashing, signatures, Merkle trees, ZK |
| Distributed systems | `distributed` | P2P, BFT, consensus foundations |
| Blockchain core | `chain` | Blocks, transactions, state models |
| Consensus mechanisms | `consensus` | PoW, PoS, finality |
| Ethereum and the EVM | `ethereum` | EVM, gas, accounts, EIPs |
| Smart contracts | `contracts` | Solidity, tokens, oracles |
| Scaling and L2 | `scaling` | Rollups, DA, trilemma |
| DeFi and applications | `apps` | AMMs, lending, MEV, DAOs |
| Wallets, RPC, storage | `infra` | Wallets, RPC, IPFS, tooling |
| Meta and critique | `meta` | What web3 claims, tradeoffs |

---

## Tier 1 spine (~40 notes)

| Slug | Title | Cluster | Summary | Links to |
|------|-------|---------|---------|----------|
| hash-function | Hash function | crypto | One-way fingerprint of any input | collision-resistance, avalanche-effect, keccak-256 |
| collision-resistance | Collision resistance | crypto | Hard to find two inputs with same hash | hash-function, merkle-tree |
| avalanche-effect | Avalanche effect | crypto | Tiny input change → totally different hash | hash-function |
| keccak-256 | Keccak-256 | crypto | Ethereum's hash function | hash-function, block-header |
| merkle-tree | Merkle tree | crypto | Binary tree of hashes for efficient proofs | merkle-proof, block-header |
| merkle-proof | Merkle proof | crypto | Prove one leaf without sending whole tree | merkle-tree |
| public-key-cryptography | Public-key cryptography | crypto | Key pairs: encrypt/sign with one, verify with other | digital-signature, ecdsa-secp256k1 |
| digital-signature | Digital signature | crypto | Prove authorship without revealing private key | public-key-cryptography, ecdsa-secp256k1, transaction |
| ecdsa-secp256k1 | ECDSA and secp256k1 | crypto | Curve used by Bitcoin and Ethereum | digital-signature, key-to-address |
| key-to-address | Key pair to address | crypto | Derive Ethereum address from public key | ecdsa-secp256k1, eoa |
| peer-to-peer-network | Peer-to-peer network | distributed | Nodes talk directly, no central server | gossip-protocol, node-types |
| gossip-protocol | Gossip protocol | distributed | Spread messages by random forwarding | peer-to-peer-network, mempool |
| byzantine-fault | Byzantine fault | distributed | Nodes may lie or go silent arbitrarily | byzantine-fault-tolerance, consensus |
| byzantine-fault-tolerance | Byzantine fault tolerance | distributed | System works despite malicious nodes | byzantine-fault, proof-of-stake |
| consensus | Consensus | distributed | Agreement on one history of events | byzantine-fault-tolerance, proof-of-work, proof-of-stake |
| double-spend-problem | Double-spend problem | distributed | Same coin spent twice without a bank | consensus, utxo-model, account-model |
| blockchain | Blockchain | chain | Linked list of blocks secured by hash chain | block, hash-function |
| block | Block | chain | Batch of transactions + header | block-header, blockchain |
| block-header | Block header | chain | Metadata: prev hash, root, nonce, timestamp | block, merkle-tree, proof-of-work |
| transaction | Transaction | chain | Signed instruction to change state | digital-signature, mempool, account-model |
| mempool | Mempool | chain | Pending transactions waiting for inclusion | transaction, gossip-protocol |
| utxo-model | UTXO model | crypto | Coins as unspent outputs (Bitcoin) | double-spend-problem, account-model |
| account-model | Account model | chain | Balances keyed by address (Ethereum) | double-spend-problem, utxo-model, world-state |
| world-state | World state | chain | All accounts and balances at a block | account-model, merkle-patricia-trie |
| merkle-patricia-trie | Merkle Patricia trie | chain | Ethereum's authenticated state tree | world-state, merkle-tree |
| proof-of-work | Proof of work | consensus | Miners burn compute to win block rights | mining, block-header, hash-function |
| mining | Mining | consensus | Search for valid block hash | proof-of-work, hashrate, difficulty-adjustment |
| proof-of-stake | Proof of stake | consensus | Validators stake coins to propose blocks | validator, staking-slashing, byzantine-fault-tolerance |
| validator | Validator | consensus | Staked node that proposes/attests blocks | proof-of-stake, attestation |
| ethereum | Ethereum | ethereum | Programmable blockchain with smart contracts | evm, smart-contract |
| evm | The EVM | ethereum | Stack machine executing bytecode | ethereum, gas, smart-contract |
| gas | Gas | ethereum | Unit of computation cost on Ethereum | evm, eip-1559 |
| eip-1559 | EIP-1559 | ethereum | Base fee + priority fee fee market | gas, transaction |
| eoa | EOA vs contract account | ethereum | Externally owned vs code-controlled accounts | key-to-address, smart-contract |
| smart-contract | Smart contract | contracts | Code deployed on-chain with persistent state | evm, solidity, eoa |
| solidity | Solidity | contracts | Primary Ethereum smart contract language | smart-contract, abi |
| erc-20 | ERC-20 | contracts | Fungible token standard | smart-contract, approve-transferfrom |
| blockchain-trilemma | Blockchain trilemma | scaling | Security, decentralisation, scalability tradeoff | layer-2, proof-of-work |
| layer-2 | Layer 2 | scaling | Execution off L1, security anchored to L1 | rollup, blockchain-trilemma |
| rollup | Rollup | scaling | Batch L2 txs, post proof/data to L1 | layer-2, optimistic-rollup, zk-rollup |
| defi | DeFi | apps | Financial apps without intermediaries | automated-market-maker, lending |
| automated-market-maker | Automated market maker | apps | Price set by formula, not order book | defi, constant-product-formula, liquidity-pool |
| wallet | Wallet | infra | Holds keys, signs transactions | key-to-address, custodial-vs-self-custody |
| what-is-web3 | What web3 claims | meta | Decentralised, user-owned internet narrative | blockchain, trust-minimisation |

---

## Full corpus

### Cryptographic primitives

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| hash-function | Hash function | 1 | collision-resistance, avalanche-effect, keccak-256 |
| collision-resistance | Collision resistance | 2 | hash-function, preimage-resistance |
| preimage-resistance | Preimage resistance | 2 | hash-function, collision-resistance |
| avalanche-effect | Avalanche effect | 1 | hash-function |
| keccak-256 | Keccak-256 | 1 | hash-function, sha-256 |
| sha-256 | SHA-256 | 2 | hash-function, keccak-256 |
| merkle-tree | Merkle tree | 1 | merkle-proof, hash-function |
| merkle-proof | Merkle proof | 1 | merkle-tree |
| public-key-cryptography | Public-key cryptography | 1 | digital-signature, ecdsa-secp256k1 |
| digital-signature | Digital signature | 1 | public-key-cryptography, ecdsa-secp256k1 |
| ecdsa-secp256k1 | ECDSA and secp256k1 | 1 | digital-signature, key-to-address |
| key-to-address | Key pair to address | 1 | ecdsa-secp256k1, eoa |
| seed-phrase-bip39 | Seed phrase (BIP-39) | 2 | hd-wallets-bip32, wallet |
| hd-wallets-bip32 | HD wallets (BIP-32) | 2 | seed-phrase-bip39, key-to-address |
| commitment-scheme | Commitment scheme | 2 | hash-function, zero-knowledge-proof |
| zero-knowledge-proof | Zero-knowledge proof | 2 | commitment-scheme, snark-vs-stark |
| snark-vs-stark | SNARK vs STARK | 2 | zero-knowledge-proof, zk-rollup |
| encodings | Encodings (hex, base58, bech32, RLP) | 2 | transaction, key-to-address |

### Distributed systems

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| peer-to-peer-network | Peer-to-peer network | 1 | gossip-protocol, node-types |
| gossip-protocol | Gossip protocol | 1 | peer-to-peer-network, mempool |
| byzantine-fault | Byzantine fault | 1 | byzantine-fault-tolerance |
| byzantine-fault-tolerance | Byzantine fault tolerance | 1 | byzantine-fault, consensus |
| consensus | Consensus | 1 | proof-of-work, proof-of-stake |
| state-machine-replication | State machine replication | 2 | consensus, blockchain |
| double-spend-problem | Double-spend problem | 1 | consensus, utxo-model |
| sybil-attack | Sybil attack | 2 | proof-of-work, proof-of-stake |
| finality | Finality | 2 | proof-of-stake, fork-and-reorg |
| fork-and-reorg | Fork and reorg | 2 | finality, proof-of-work |
| node-types | Node types | 2 | peer-to-peer-network, json-rpc |

### Blockchain core

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| blockchain | Blockchain | 1 | block, hash-function |
| block | Block | 1 | block-header, blockchain |
| block-header | Block header | 1 | merkle-tree, proof-of-work |
| transaction | Transaction | 1 | digital-signature, mempool |
| nonce-disambiguation | Nonce (disambiguation) | 2 | transaction, mining |
| mempool | Mempool | 1 | transaction, gossip-protocol |
| utxo-model | UTXO model | 1 | account-model, double-spend-problem |
| account-model | Account model | 1 | world-state, utxo-model |
| world-state | World state | 1 | merkle-patricia-trie, account-model |
| merkle-patricia-trie | Merkle Patricia trie | 1 | merkle-tree, world-state |
| genesis-block | Genesis block | 2 | blockchain, block |
| block-time-difficulty | Block time and difficulty | 2 | proof-of-work, difficulty-adjustment |
| ledger | Ledger | 2 | blockchain, world-state |

### Consensus mechanisms

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| proof-of-work | Proof of work | 1 | mining, hash-function |
| mining | Mining | 1 | proof-of-work, hashrate |
| hashrate | Hashrate | 2 | mining, difficulty-adjustment |
| difficulty-adjustment | Difficulty adjustment | 2 | mining, block-time-difficulty |
| fifty-one-percent-attack | 51% attack | 2 | proof-of-work, hashrate |
| proof-of-stake | Proof of stake | 1 | validator, staking-slashing |
| validator | Validator | 1 | proof-of-stake, attestation |
| staking-slashing | Staking and slashing | 2 | proof-of-stake, validator |
| slots-and-epochs | Slots and epochs | 2 | proof-of-stake, attestation |
| attestation | Attestation | 2 | validator, finality |
| casper-ffg-lmd-ghost | Casper FFG and LMD-GHOST | 2 | proof-of-stake, finality |
| nothing-at-stake | Nothing-at-stake | 2 | proof-of-stake, fork-and-reorg |
| liquid-staking | Liquid staking | 2 | proof-of-stake, defi |

### Ethereum and the EVM

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| ethereum | Ethereum | 1 | evm, smart-contract |
| evm | The EVM | 1 | gas, smart-contract |
| gas | Gas | 1 | evm, eip-1559 |
| gas-limit-price | Gas limit and gas price | 2 | gas, eip-1559 |
| eip-1559 | EIP-1559 | 1 | gas, transaction |
| opcodes-bytecode | Opcodes and bytecode | 2 | evm, smart-contract |
| eoa | EOA vs contract account | 1 | smart-contract, key-to-address |
| evm-memory-model | Stack, memory, storage, calldata | 2 | evm, smart-contract |
| transaction-lifecycle | Transaction lifecycle | 2 | transaction, mempool, block |
| receipts-event-logs | Receipts and event logs | 2 | transaction, smart-contract |
| precompiles | Precompiles | 2 | evm, ecdsa-secp256k1 |
| account-abstraction-erc4337 | Account abstraction (ERC-4337) | 2 | eoa, smart-contract |
| eip-erc-process | EIP/ERC process | 2 | erc-20, eip-1559 |

### Smart contracts

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| smart-contract | Smart contract | 1 | evm, solidity |
| solidity | Solidity | 1 | smart-contract, abi |
| contract-deployment | Contract deployment | 2 | smart-contract, transaction |
| abi | The ABI | 2 | solidity, function-selector |
| function-selector | Function selector | 2 | abi, smart-contract |
| call-delegatecall-staticcall | call vs delegatecall vs staticcall | 2 | smart-contract, proxy-upgradeability |
| reentrancy | Reentrancy | 2 | smart-contract, call-delegatecall-staticcall |
| proxy-upgradeability | Proxy upgradeability | 2 | smart-contract, immutability-tradeoffs |
| immutability-tradeoffs | Immutability tradeoffs | 2 | smart-contract, proxy-upgradeability |
| oracle-problem | Oracle problem | 2 | smart-contract, price-feeds |
| price-feeds | Price feeds | 2 | oracle-problem, defi |
| erc-20 | ERC-20 | 1 | approve-transferfrom, smart-contract |
| erc-721 | ERC-721 | 2 | erc-20, nft |
| erc-1155 | ERC-1155 | 2 | erc-721, erc-20 |
| approve-transferfrom | approve/transferFrom | 2 | erc-20, smart-contract |

### Scaling and L2

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| blockchain-trilemma | Blockchain trilemma | 1 | layer-2, proof-of-work |
| layer-2 | Layer 2 | 1 | rollup, blockchain-trilemma |
| rollup | Rollup | 1 | optimistic-rollup, zk-rollup |
| optimistic-rollup | Optimistic rollup | 2 | rollup, fraud-proof |
| fraud-proof | Fraud proof and challenge period | 2 | optimistic-rollup, rollup |
| zk-rollup | ZK rollup | 2 | rollup, snark-vs-stark |
| data-availability | Data availability | 2 | rollup, eip-4844-blobs |
| eip-4844-blobs | EIP-4844 blobs | 2 | data-availability, rollup |
| sidechain | Sidechain | 2 | layer-2, bridges |
| state-channel | State channel | 2 | layer-2, peer-to-peer-network |
| sharding | Sharding | 2 | blockchain-trilemma, ethereum |
| sequencer-centralisation | Sequencer centralisation | 2 | rollup, layer-2 |
| bridges-wrapped-assets | Bridges and wrapped assets | 2 | layer-2, erc-20 |

### DeFi and applications

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| defi | DeFi | 1 | automated-market-maker, lending |
| automated-market-maker | Automated market maker | 1 | constant-product-formula, liquidity-pool |
| constant-product-formula | Constant product formula | 2 | automated-market-maker, impermanent-loss |
| liquidity-pool | Liquidity pool | 2 | automated-market-maker, defi |
| impermanent-loss | Impermanent loss | 2 | liquidity-pool, constant-product-formula |
| lending | Lending and over-collateralisation | 2 | defi, liquidation |
| liquidation | Liquidation | 2 | lending, price-feeds |
| stablecoins | Stablecoins | 2 | defi, erc-20 |
| mev | MEV | 2 | transaction, front-running |
| front-running | Front-running and sandwich attacks | 2 | mev, mempool |
| proposer-builder-separation | Proposer-builder separation | 2 | mev, proof-of-stake |
| flash-loans | Flash loans | 2 | defi, smart-contract |
| dao | DAO | 2 | governance-token, smart-contract |
| governance-token | Governance token | 2 | dao, erc-20 |
| nft | NFT | 2 | erc-721, defi |
| tokenomics | Tokenomics | 2 | erc-20, governance-token |

### Wallets, RPC, storage

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| wallet | Wallet | 1 | key-to-address, custodial-vs-self-custody |
| custodial-vs-self-custody | Custodial vs self-custody | 2 | wallet, seed-phrase-bip39 |
| eip-712 | EIP-712 typed-data signing | 2 | digital-signature, wallet |
| sign-in-with-ethereum | Sign-in with Ethereum | 2 | digital-signature, wallet |
| ens | ENS | 2 | key-to-address, wallet |
| json-rpc | JSON-RPC | 2 | node-types, ethereum |
| rpc-centralisation | RPC provider centralisation | 2 | json-rpc, wallet |
| ipfs | IPFS and content addressing | 2 | hash-function, nft |
| arweave | Arweave | 2 | ipfs, nft |
| the-graph | The Graph | 2 | smart-contract, json-rpc |
| viem-wagmi | viem and wagmi | 2 | json-rpc, wallet |
| testnets-faucets | Testnets, faucets and devnets | 2 | ethereum, wallet |

### Meta and critique

| Slug | Title | Tier | Links |
|------|-------|------|-------|
| what-is-web3 | What web3 claims | 1 | blockchain, trust-minimisation |
| trust-minimisation | Trust minimisation vs trustlessness | 2 | what-is-web3, smart-contract |
| decentralisation-theatre | Decentralisation theatre | 2 | what-is-web3, sequencer-centralisation |
| energy-cost-argument | Energy cost argument | 2 | proof-of-work, what-is-web3 |
| regulatory-surface | Regulatory surface | 2 | defi, stablecoins |

---

## Widget assignments

| Widget | Note slug |
|--------|-----------|
| HashPlayground | hash-function |
| ChainTamper | blockchain |
| MerkleTreeExplorer | merkle-tree |
| SignatureDemo | digital-signature |
| UtxoVsAccount | utxo-model |
| FeeMarket | eip-1559 |
| AmmCurve | constant-product-formula |
| SlippageCalculator | slippage |
| RollupBatch | rollup |
| SlippageCalculator | slippage |
| KzgVisualizer | kzg-commitments |
| ModularStackDiagram | ethereum-roadmap |

---

## Expansion notes (77 added)

### Cryptographic primitives (new)

| Slug | Title | Tier |
|------|-------|------|
| bls-signatures | BLS signatures | 2 |
| schnorr-taproot | Schnorr and Taproot | 3 |
| threshold-multisig-tss | Threshold signatures and TSS | 3 |
| vrf | Verifiable random function | 2 |
| vdf | Verifiable delay function | 3 |
| kzg-commitments | KZG commitments | 2 |
| fiat-shamir | Fiat–Shamir transform | 3 |
| nullifiers-stealth-addresses | Nullifiers and stealth addresses | 3 |
| mpc | Multi-party computation | 3 |

### Distributed systems (new)

| Slug | Title | Tier |
|------|-------|------|
| cap-theorem | CAP theorem | 3 |
| flp-impossibility | FLP impossibility | 3 |
| safety-vs-liveness | Safety vs liveness | 3 |
| synchrony-assumptions | Synchrony assumptions | 3 |
| nakamoto-consensus | Nakamoto consensus | 3 |
| pbft-tendermint | PBFT and Tendermint | 3 |
| eclipse-attack | Eclipse attack | 3 |
| weak-subjectivity | Weak subjectivity | 3 |
| peer-discovery-dht | Peer discovery and DHT | 3 |

### Blockchain core (new)

| Slug | Title | Tier |
|------|-------|------|
| coinbase-block-reward | Coinbase transaction and block reward | 3 |
| uncle-ommer-blocks | Uncle and ommer blocks | 3 |
| replace-by-fee | Replace-by-fee | 3 |
| confirmations | Confirmations | 3 |
| pruning-vs-archival | Pruning vs archival nodes | 3 |

### Consensus mechanisms (new)

| Slug | Title | Tier |
|------|-------|------|
| beacon-chain | Beacon Chain | 2 |
| the-merge | The Merge | 2 |
| randao | RANDAO | 2 |
| sync-committee | Sync committee | 2 |
| withdrawals-eip4895 | Staking withdrawals (EIP-4895) | 3 |
| long-range-attack | Long-range attack | 3 |
| inactivity-leak | Inactivity leak | 3 |
| restaking-eigenlayer | Restaking and EigenLayer | 3 |

### Ethereum and the EVM (new)

| Slug | Title | Tier |
|------|-------|------|
| ethereum-roadmap | Ethereum roadmap | 2 |
| verkle-trees-statelessness | Verkle trees and statelessness | 3 |
| transient-storage-eip1153 | Transient storage (EIP-1153) | 3 |
| access-lists-eip2930 | Access lists (EIP-2930) | 3 |
| eip-7702 | EIP-7702 | 3 |
| chain-id-eip155 | Chain ID (EIP-155) | 2 |
| the-dao-fork | The DAO fork | 3 |

### Smart contracts (new)

| Slug | Title | Tier |
|------|-------|------|
| create-vs-create2 | CREATE vs CREATE2 | 2 |
| storage-layout-slots | Storage layout and slots | 3 |
| checks-effects-interactions | Checks-effects-interactions | 2 |
| common-vulnerabilities | Common smart contract vulnerabilities | 2 |
| minimal-proxy-clones | Minimal proxy clones | 3 |
| diamond-eip2535 | Diamond standard (EIP-2535) | 3 |
| erc-4626-vaults | ERC-4626 tokenized vaults | 3 |
| erc-2612-permit | ERC-2612 permit | 3 |
| formal-verification | Formal verification | 3 |

### Scaling and L2 (new)

| Slug | Title | Tier |
|------|-------|------|
| modular-vs-monolithic | Modular vs monolithic blockchain | 2 |
| validium-volition | Validium and volition | 3 |
| data-availability-sampling | Data availability sampling | 3 |
| danksharding | Danksharding | 3 |
| plasma | Plasma | 3 |
| rollup-stacks-superchain | Rollup stacks and the Superchain | 3 |
| shared-sequencing | Shared sequencing | 3 |
| force-inclusion-escape-hatch | Forced inclusion and escape hatches | 3 |

### DeFi and applications (new)

| Slug | Title | Tier |
|------|-------|------|
| slippage | Slippage | 2 |
| concentrated-liquidity | Concentrated liquidity | 3 |
| perpetuals-derivatives | Perpetuals and derivatives | 3 |
| cdp | Collateralised debt positions | 3 |
| algorithmic-stablecoins | Algorithmic stablecoins | 3 |
| yield-farming | Yield farming | 3 |
| airdrops-vesting | Airdrops and vesting | 3 |
| ve-tokenomics | Vote-escrow tokenomics | 3 |
| rug-pull-wash-trading | Rug pulls and wash trading | 3 |

### Wallets, RPC, storage (new)

| Slug | Title | Tier |
|------|-------|------|
| hardware-wallets | Hardware wallets | 3 |
| smart-contract-wallet-multisig | Smart contract wallet and multisig | 2 |
| eip1193-eip6963-providers | EIP-1193 and EIP-6963 providers | 3 |
| walletconnect | WalletConnect | 3 |
| block-explorers | Block explorers | 3 |
| light-clients | Light clients | 2 |
| address-checksum-eip55 | Address checksum (EIP-55) | 3 |
| dev-tooling-foundry-hardhat | Foundry and Hardhat | 3 |

### Meta and critique (new)

| Slug | Title | Tier |
|------|-------|------|
| pseudonymity-privacy | Pseudonymity and privacy | 3 |
| exchange-custody-failures | Exchange custody failures | 3 |
| governance-capture-plutocracy | Governance capture and plutocracy | 3 |
| systemic-composability-risk | Systemic composability risk | 3 |
| speculation-vs-utility | Speculation vs utility | 3 |

## Entry points (suggested reading paths)

1. **From zero**: what-is-web3 → blockchain → hash-function → proof-of-work → ethereum → smart-contract
2. **Developer path**: key-to-address → transaction → evm → solidity → erc-20 → json-rpc
3. **DeFi path**: defi → automated-market-maker → liquidity-pool → impermanent-loss → lending

---

## Gap analysis and planned topics

Audit performed 2026-10-07. Three categories: (A) broken links in reading paths, (B) orphan/under-linked existing notes, (C) missing topics to write.

### A. Reading path fixes (add wikilinks in existing notes)

The three reading paths are not fully navigable via wikilinks within note bodies.

| In note | Add forward link to | Path affected |
|---------|-------------------|---------------|
| proof-of-work | ethereum | From zero |
| transaction | evm | Developer |
| evm | solidity | Developer |
| solidity | erc-20 | Developer |
| erc-20 | json-rpc | Developer |
| impermanent-loss | lending | DeFi |

### B. Orphan and under-linked notes to fix

**Zero inbound links (orphans)** — add at least one inbound wikilink from a parent note:

| Orphan note | Natural parent(s) to link from |
|-------------|-------------------------------|
| public-key-cryptography | digital-signature, key-to-address |
| energy-cost-argument | proof-of-work, what-is-web3 |
| the-dao-fork | ethereum, fork-and-reorg, immutability-tradeoffs |
| genesis-block | blockchain, block |
| dev-tooling-foundry-hardhat | solidity, contract-deployment, testnets-faucets |
| eip-erc-process | ethereum, erc-20, eip-1559 |
| exchange-custody-failures | custodial-vs-self-custody, trust-minimisation |
| coinbase-block-reward | mining, block |
| ledger | blockchain |
| plasma | layer-2, rollup |
| state-channel | layer-2 |
| uncle-ommer-blocks | block, proof-of-work |
| access-lists-eip2930 | transaction, gas |
| transient-storage-eip1153 | evm-memory-model, storage-layout-slots |
| address-checksum-eip55 | key-to-address, wallet |
| erc-2612-permit | erc-20, approve-transferfrom |
| fiat-shamir | zero-knowledge-proof, snark-vs-stark |
| mpc | threshold-multisig-tss, smart-contract-wallet-multisig |
| perpetuals-derivatives | defi, lending |
| restaking-eigenlayer | proof-of-stake, liquid-staking |
| schnorr-taproot | digital-signature, ecdsa-secp256k1 |
| vdf | vrf, randao |

**Critically under-linked (1 inbound link, tier 1–2):**

| Note | Should be linked from |
|------|----------------------|
| ethereum | what-is-web3, proof-of-stake, blockchain, evm |
| solidity | smart-contract, evm, erc-20, contract-deployment |
| contract-deployment | smart-contract, solidity, testnets-faucets |
| dao | defi, governance-token |
| ens | wallet, key-to-address |
| nonce-disambiguation | transaction, mempool |
| block-time-difficulty | block-header, proof-of-work, mining |

### C. Planned new topics

#### Sprint 1 — highest impact (fills core path gaps)

| Slug | Title | Cluster | Tier | Rationale |
|------|-------|---------|------|-----------|
| client-architecture | Ethereum client architecture | ethereum | 2 | Post-Merge two-client model (execution + consensus) is fundamental. Bridges the-merge, beacon-chain, json-rpc, node-types. |
| testing-smart-contracts | Testing smart contracts | contracts | 2 | Completely absent — essential developer skill. Links dev-tooling-foundry-hardhat, solidity, testnets-faucets. |
| solidity-patterns | Solidity patterns | contracts | 2 | Access control, factory, pausable, ownable. Developer path covers vulnerabilities but not positive patterns. |
| weth | Wrapped Ether (WETH) | apps | 2 | Fundamental to DEX usage, never explained. Bridges erc-20, automated-market-maker. |

#### Sprint 2 — fills cluster gaps

| Slug | Title | Cluster | Tier | Rationale |
|------|-------|---------|------|-----------|
| transaction-types | Ethereum transaction types | ethereum | 2 | Type 0/1/2/3 envelope system needed by developers. Bridges transaction, eip-1559, access-lists-eip2930, eip-4844-blobs. |
| dex-aggregators | DEX aggregators and routing | apps | 2 | How users actually trade. Links automated-market-maker, slippage, front-running. |
| yield-and-apy | Yield and APY in DeFi | apps | 2 | Where yield comes from, APR vs APY. DeFi path needs this after lending. |
| l2-landscape | L2 landscape comparison | scaling | 2 | Readers learn what rollups are but not which ones exist. Compares Arbitrum, Optimism, zkSync, StarkNet, Base. |
| client-diversity | Client diversity | consensus | 2 | Critical to Ethereum security, mentioned nowhere. Prysm/Lighthouse/Geth/Nethermind/Reth. |

#### Sprint 3 — depth and context

| Slug | Title | Cluster | Tier | Rationale |
|------|-------|---------|------|-----------|
| elliptic-curve-basics | Elliptic curve basics | crypto | 2 | Prerequisite for ecdsa-secp256k1. Groups, fields, discrete log. |
| state-transition-function | State transition function | chain | 2 | Referenced everywhere, never defined atomically. |
| validator-lifecycle | Validator lifecycle | consensus | 2 | Deposit → activation → duties → exit → withdrawal as a single flow. |
| terra-ust-collapse | Terra/UST collapse | apps/meta | 3 | Most important algorithmic stablecoin failure. Links algorithmic-stablecoins, stablecoins. |
| web3-ux-gap | Web3 UX gap | meta | 3 | Honest assessment of key management burden, gas costs, finality delays, error messages. |
| evm-compatibility | EVM compatibility vs equivalence | scaling | 3 | Important for L2 developers — what "EVM compatible" actually means. |
| contract-verification | Contract verification | infra | 3 | Etherscan/Blockscout source verification — practical developer need. |
| based-rollups | Based rollups | scaling | 3 | Growing alternative to centralized sequencers. Bridges sequencer-centralisation. |
| cross-l2-interop | Cross-L2 interoperability | scaling | 3 | Moving assets between L2s — bridges, canonical messaging, shared sequencing. |
| network-partitions | Network partitions | distributed | 3 | What happens when the internet splits. Bridges cap-theorem, safety-vs-liveness. |

### D. Content quality notes

**Notes that should be expanded (thin or incomplete):**
- `stablecoins` — needs Terra/UST collapse details (the single most important failure case)
- `state-channel` — reads as historical; needs honest status note that rollups have eclipsed channels
- `sidechain` — should mention Polygon's evolution from sidechain to zkEVM
- `bridges-wrapped-assets` — should mention major bridge hacks (Wormhole, Ronin, Nomad)
- `liquid-staking` — should cover LSD-as-DeFi-collateral risk loop and Rocket Pool
- `snark-vs-stark` — should mention Plonk, Halo2, and modern proof systems
- `oracle-problem` — should mention Pyth, Chainlink VRF, and other oracle patterns beyond price feeds
- `dao` — well-written but nearly unreachable; needs more inbound links
- `governance-capture-plutocracy` — seedling status, needs expansion
- `speculation-vs-utility` — seedling status, needs expansion

**Reading path extensions (suggested next-step notes):**
- Path 1 (From zero): after smart-contract → defi or wallet
- Path 2 (Developer): after json-rpc → viem-wagmi → testnets-faucets → dev-tooling-foundry-hardhat
- Path 3 (DeFi): after lending → stablecoins → flash-loans → mev
