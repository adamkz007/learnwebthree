// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import rehypeMermaid from 'rehype-mermaid';
import wikilink from './src/lib/wikilink.ts';

export default defineConfig({
  site: process.env.URL ?? process.env.DEPLOY_PRIME_URL ?? 'https://learnwebthree.dev',
  output: 'static',
  integrations: [
    mdx({
      remarkPlugins: [wikilink],
      syntaxHighlight: {
        type: 'shiki',
        excludeLangs: ['mermaid'],
      },
      rehypePlugins: [
        [
          rehypeMermaid,
          {
            strategy: 'inline-svg',
            dark: true,
          },
        ],
      ],
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
