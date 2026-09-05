import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { extractWikilinks } from './wikilink';

export interface NoteMeta {
  slug: string;
  title: string;
  summary: string;
  cluster: string;
  status: string;
  widget?: string;
}

export interface GraphEntry {
  outbound: string[];
  inbound: string[];
}

export type LinkGraph = Record<string, GraphEntry>;

let cachedGraph: LinkGraph | null = null;
let cachedNotes: NoteMeta[] | null = null;

export async function getAllNotes(): Promise<NoteMeta[]> {
  if (cachedNotes) return cachedNotes;

  const entries = await getCollection('notes');
  cachedNotes = entries.map((entry) => ({
    slug: entry.id,
    title: entry.data.title,
    summary: entry.data.summary,
    cluster: entry.data.cluster,
    status: entry.data.status,
    widget: entry.data.widget,
  }));
  return cachedNotes;
}

export async function buildLinkGraph(): Promise<LinkGraph> {
  if (cachedGraph) return cachedGraph;

  const entries = await getCollection('notes');
  const slugs = new Set(entries.map((e) => e.id));
  const graph: LinkGraph = {};

  for (const slug of slugs) {
    graph[slug] = { outbound: [], inbound: [] };
  }

  for (const entry of entries) {
    const filePath = join(process.cwd(), 'src/content/notes', `${entry.id}.mdx`);
    let raw: string;
    try {
      raw = readFileSync(filePath, 'utf-8');
    } catch {
      continue;
    }

    const outbound = [...new Set(extractWikilinks(raw))];
    for (const target of outbound) {
      if (!slugs.has(target)) {
        throw new Error(
          `[graph] Note "${entry.id}" links to unknown slug "${target}"`,
        );
      }
      graph[entry.id].outbound.push(target);
      graph[target].inbound.push(entry.id);
    }
  }

  cachedGraph = graph;
  return graph;
}

export async function getNoteBySlug(slug: string): Promise<NoteMeta | undefined> {
  const notes = await getAllNotes();
  return notes.find((n) => n.slug === slug);
}

export const CLUSTERS = [
  'crypto',
  'distributed',
  'chain',
  'consensus',
  'ethereum',
  'contracts',
  'scaling',
  'apps',
  'infra',
  'meta',
] as const;

export const CLUSTER_LABELS: Record<string, string> = {
  crypto: 'Cryptographic primitives',
  distributed: 'Distributed systems',
  chain: 'Blockchain core',
  consensus: 'Consensus mechanisms',
  ethereum: 'Ethereum and the EVM',
  contracts: 'Smart contracts',
  scaling: 'Scaling and L2',
  apps: 'DeFi and applications',
  infra: 'Wallets, RPC, storage',
  meta: 'Meta and critique',
};
