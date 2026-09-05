# learnwebthree

Interactive, densely-linked notes for learning web3 — in the style of [Andy Matuschak's evergreen notes](https://notes.andymatuschak.org/).

Each note covers one atomic concept. Links open in horizontally stacked panes. Diagrams (Mermaid) and interactive widgets illustrate concepts in motion.

## Quick start

From the monorepo root:

```bash
pnpm install
pnpm -C learnwebthree dev
```

Or from this directory:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321).

## Production build

```bash
pnpm build
pnpm preview
```

The build runs [Pagefind](https://pagefind.app/) for static search. Search works after `pnpm build`, not during dev (unless you've built once).

## Deploy on Netlify

This repo ships with [`netlify.toml`](netlify.toml) for static hosting.

1. Push the repo to GitHub.
2. In [Netlify](https://app.netlify.com/), choose **Add new site → Import an existing project**.
3. Select the repo. Netlify reads build settings from `netlify.toml`:
   - **Build command:** `npm run build:netlify`
   - **Publish directory:** `dist`
4. Deploy. The build installs Chromium for Mermaid diagram rendering, then runs Astro + Pagefind.

Netlify sets `URL` / `DEPLOY_PRIME_URL` at build time; Astro uses that for canonical URLs. To use a custom domain such as `learnwebthree.dev`, add it under **Domain management** in the Netlify site settings.

## Project structure

```
src/
  content/notes/     # One MDX file per concept
  components/        # NoteStack, widgets, previews
  lib/               # wikilink plugin, link graph
  pages/n/[slug]/    # Full note + partial HTML for panes
MAP.md               # Full note inventory and link graph
```

## Authoring a note

Create `src/content/notes/my-slug.mdx`:

```mdx
---
title: "My concept"
summary: "One-line description for hover previews."
cluster: crypto
status: seedling
widget: HashPlayground   # optional
---

\`\`\`mermaid
flowchart LR
  A --> B
\`\`\`

A **my concept** links to [[other-note]] and [[another-note|custom label]].
```

### Wikilinks

- `[[slug]]` — link using slug as label
- `[[slug|Label]]` — custom label
- Unresolved slugs **fail the build**

### Clusters

`crypto`, `distributed`, `chain`, `consensus`, `ethereum`, `contracts`, `scaling`, `apps`, `infra`, `meta`

### Status

`seedling` → `budding` → `evergreen`

### Widgets

| Widget | Use in note slug |
|--------|------------------|
| HashPlayground | hash-function |
| ChainTamper | blockchain |
| MerkleTreeExplorer | merkle-tree |
| SignatureDemo | digital-signature |
| UtxoVsAccount | utxo-model |
| FeeMarket | eip-1559 |
| AmmCurve | constant-product-formula |
| RollupBatch | rollup |
| SlippageCalculator | slippage |
| KzgVisualizer | kzg-commitments |
| ModularStackDiagram | ethereum-roadmap |

Add a widget: create `src/components/widgets/MyWidget.tsx`, register in `WidgetRenderer.tsx`.

## Regenerate notes from script

```bash
node scripts/generate-notes.mjs
```

Edits to `scripts/generate-notes.mjs` regenerate the corpus. Prefer editing MDX directly once written.

## Stack

- Astro 5 + MDX (static)
- React 18.3 islands (stacked panes, widgets)
- Tailwind CSS v4
- rehype-mermaid (inline SVG at build time)
- Pagefind search
- @noble/hashes, @noble/curves for crypto widgets

## Keyboard shortcuts

- **Escape** — close the top stacked pane (desktop)
