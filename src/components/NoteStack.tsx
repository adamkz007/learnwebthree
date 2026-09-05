import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

const MOBILE_BREAKPOINT = 768;
const STACKED_PARAM = 'stackedNotes';

interface NoteStackProps {
  initialSlugs: string[];
  currentSlug: string;
  children: ReactNode;
}

function parseStackedFromUrl(): string[] {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get(STACKED_PARAM);
  if (!raw) return [];
  return raw.split(',').filter(Boolean);
}

function writeStackedToUrl(slugs: string[], mode: 'push' | 'replace' = 'push') {
  const url = new URL(window.location.href);
  if (slugs.length <= 1) {
    url.searchParams.delete(STACKED_PARAM);
  } else {
    url.searchParams.set(STACKED_PARAM, slugs.join(','));
  }
  const next = url.pathname + url.search + url.hash;
  const current = window.location.pathname + window.location.search + window.location.hash;
  if (next === current) return;
  if (mode === 'push') history.pushState({ stackedNotes: slugs }, '', next);
  else history.replaceState({ stackedNotes: slugs }, '', next);
}

export default function NoteStack({ initialSlugs, currentSlug, children }: NoteStackProps) {
  const [slugs, setSlugs] = useState(initialSlugs);
  const [enabled, setEnabled] = useState(true);
  const stackRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const check = () => setEnabled(window.innerWidth >= MOBILE_BREAKPOINT);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const updateCollapsed = useCallback(() => {
    const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
    if (!stack) return;
    const stackRect = stack.getBoundingClientRect();

    for (const child of Array.from(stack.children) as HTMLElement[]) {
      const rect = child.getBoundingClientRect();
      const isCollapsed = rect.right < stackRect.left + 60;
      child.toggleAttribute('data-collapsed', isCollapsed);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
    if (!stack) return;
    stack.addEventListener('scroll', updateCollapsed, { passive: true });
    updateCollapsed();
    return () => stack.removeEventListener('scroll', updateCollapsed);
  }, [enabled, slugs, updateCollapsed]);

  const fetchPartial = useCallback(async (slug: string): Promise<string> => {
    const res = await fetch(`/n/${slug}/partial/`);
    if (!res.ok) throw new Error(`Failed to load note: ${slug}`);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const article = doc.querySelector('[data-note-slug]');
    return article?.outerHTML ?? html;
  }, []);

  const hydratePane = useCallback(
    async (slug: string, container: HTMLElement) => {
      if (loadingRef.current.has(slug)) return;
      const placeholder = container.querySelector(`[data-pane-placeholder="${slug}"]`);
      if (!placeholder) return;
      loadingRef.current.add(slug);
      try {
        const html = await fetchPartial(slug);
        placeholder.outerHTML = html;
      } catch {
        placeholder.textContent = 'Failed to load note.';
      } finally {
        loadingRef.current.delete(slug);
      }
    },
    [fetchPartial],
  );

  const scrollToPane = useCallback((index: number) => {
    const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
    if (!stack) return;
    const pane = stack.children[index] as HTMLElement | undefined;
    pane?.scrollIntoView({ behavior: 'smooth', inline: 'end', block: 'nearest' });
    requestAnimationFrame(updateCollapsed);
  }, [updateCollapsed]);

  const openNote = useCallback(
    async (slug: string, fromIndex: number) => {
      setSlugs((prev) => {
        const truncated = prev.slice(0, fromIndex + 1);
        if (truncated[truncated.length - 1] === slug) return truncated;
        const next = [...truncated, slug];
        writeStackedToUrl(next);
        return next;
      });

      requestAnimationFrame(async () => {
        const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
        if (!stack) return;

        let pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
        if (!pane) {
          pane = document.createElement('div');
          pane.className = 'note-pane';
          pane.dataset.paneSlug = slug;
          pane.innerHTML = `<div data-pane-placeholder="${slug}" class="text-[var(--color-ink-muted)]">Loading…</div>`;
          stack.appendChild(pane);
        }

        await hydratePane(slug, stack);
        const idx = Array.from(stack.children).indexOf(pane);
        scrollToPane(idx);
      });
    },
    [hydratePane, scrollToPane],
  );

  useEffect(() => {
    if (!enabled) return;

    const handleClick = (e: MouseEvent) => {
      const collapsedPane = (e.target as HTMLElement).closest('[data-collapsed]') as HTMLElement | null;
      if (collapsedPane) {
        e.preventDefault();
        collapsedPane.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        return;
      }

      const target = (e.target as HTMLElement).closest('[data-note-link]') as HTMLElement | null;
      if (!target) return;

      e.preventDefault();
      const slug = target.dataset.noteLink;
      if (!slug) return;

      const pane = target.closest('[data-pane-slug]') as HTMLElement | null;
      const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
      if (!stack) return;

      const fromIndex = pane
        ? Array.from(stack.children).indexOf(pane)
        : stack.children.length - 1;

      openNote(slug, fromIndex);
    };

    const stack = stackRef.current;
    stack?.addEventListener('click', handleClick);
    return () => stack?.removeEventListener('click', handleClick);
  }, [enabled, openNote]);

  useEffect(() => {
    if (!enabled) return;

    const onPopState = () => {
      const fromUrl = parseStackedFromUrl();
      const primary = window.location.pathname.match(/\/n\/([^/]+)/)?.[1] ?? currentSlug;
      const next = fromUrl.length > 0 ? [primary, ...fromUrl.filter((s) => s !== primary)] : [primary];
      setSlugs(next);

      requestAnimationFrame(async () => {
        const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
        if (!stack) return;
        for (const slug of next) {
          if (slug === currentSlug) continue;
          const pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
          if (pane?.querySelector('[data-pane-placeholder]')) {
            await hydratePane(slug, stack);
          }
        }
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [enabled, currentSlug, hydratePane]);

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && slugs.length > 1) {
        const next = slugs.slice(0, -1);
        setSlugs(next);
        writeStackedToUrl(next);
        scrollToPane(next.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, slugs, scrollToPane]);

  useEffect(() => {
    const stack = stackRef.current?.querySelector('[data-note-stack]') as HTMLElement | null;
    if (!stack || !enabled) return;

    for (const slug of slugs) {
      if (slug === currentSlug) continue;
      const pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
      if (pane?.querySelector('[data-pane-placeholder]')) {
        hydratePane(slug, stack);
      }
    }
  }, [slugs, currentSlug, enabled, hydratePane]);

  if (!enabled) {
    return <div ref={stackRef}>{children}</div>;
  }

  return (
    <div ref={stackRef} className="note-stack-container">
      {children}
    </div>
  );
}
