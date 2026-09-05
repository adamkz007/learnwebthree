import type { Plugin } from 'unified';
import type { Root, Text, Link, PhrasingContent } from 'mdast';
import { visit } from 'unist-util-visit';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const WIKILINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

function loadValidSlugs(): Set<string> {
  const dir = join(process.cwd(), 'src/content/notes');
  try {
    return new Set(
      readdirSync(dir)
        .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
        .map((f) => f.replace(/\.(mdx|md)$/, '')),
    );
  } catch {
    return new Set();
  }
}

export interface WikilinkOptions {
  validSlugs?: Set<string>;
}

function textToWikilinks(text: string, validSlugs: Set<string>): PhrasingContent[] {
  const nodes: PhrasingContent[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  WIKILINK_RE.lastIndex = 0;
  while ((match = WIKILINK_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }

    const slug = match[1].trim();
    const label = (match[2] ?? slug).trim();

    if (validSlugs.size > 0 && !validSlugs.has(slug)) {
      throw new Error(
        `[wikilink] Unresolved link [[${slug}]] — no note with that slug exists.`,
      );
    }

    const link: Link = {
      type: 'link',
      url: `/n/${slug}`,
      data: {
        hProperties: {
          'data-note-link': slug,
          className: ['note-link'],
        },
      },
      children: [{ type: 'text', value: label }],
    };
    nodes.push(link);
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return nodes.length > 0 ? nodes : [{ type: 'text', value: text }];
}

const wikilinkPlugin: Plugin<[WikilinkOptions?], Root> = (options = {}) => {
  const validSlugs = options.validSlugs ?? loadValidSlugs();

  return (tree) => {
    visit(tree, 'text', (node: Text, index, parent) => {
      if (!parent || index === undefined) return;
      if (parent.type === 'link' || parent.type === 'linkReference') return;
      if (!WIKILINK_RE.test(node.value)) return;

      WIKILINK_RE.lastIndex = 0;
      const replacement = textToWikilinks(node.value, validSlugs);
      if (replacement.length === 1 && replacement[0].type === 'text') return;
      parent.children.splice(index, 1, ...replacement);
    });
  };
};

export default wikilinkPlugin;

/** Extract wikilink slugs from raw MDX/Markdown text (for graph building) */
export function extractWikilinks(content: string): string[] {
  const slugs: string[] = [];
  let match: RegExpExecArray | null;
  WIKILINK_RE.lastIndex = 0;
  while ((match = WIKILINK_RE.exec(content)) !== null) {
    slugs.push(match[1].trim());
  }
  return slugs;
}
