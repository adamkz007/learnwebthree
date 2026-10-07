import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

const MOBILE_BREAKPOINT = 768;
const MAX_MOBILE_PANES = 3;
const STACKED_PARAM = 'stackedNotes';

type NoteIndex = Record<string, { title: string }>;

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

function limitSlugsForViewport(slugs: string[]): string[] {
  const uniqueSlugs = slugs.filter((slug, index) => slug && slugs.indexOf(slug) === index);
  if (typeof window === 'undefined' || window.innerWidth >= MOBILE_BREAKPOINT) return uniqueSlugs;
  if (uniqueSlugs.length <= MAX_MOBILE_PANES) return uniqueSlugs;

  return [uniqueSlugs[0], ...uniqueSlugs.slice(-(MAX_MOBILE_PANES - 1))];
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

function getStackEl(container: HTMLDivElement | null): HTMLElement | null {
  return container?.querySelector('[data-note-stack]') as HTMLElement | null;
}

export default function NoteStack({ initialSlugs, currentSlug, children }: NoteStackProps) {
  const [slugs, setSlugs] = useState(() => limitSlugsForViewport(initialSlugs));
  const stackRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<Set<string>>(new Set());
  const titlesRef = useRef<Record<string, string>>({});

  useEffect(() => {
    fetch('/notes-index.json')
      .then((res) => res.json())
      .then((data: NoteIndex) => {
        titlesRef.current = Object.fromEntries(
          Object.entries(data).map(([slug, info]) => [slug, info.title]),
        );
        const stack = getStackEl(stackRef.current);
        if (!stack) return;
        for (const pane of Array.from(stack.children) as HTMLElement[]) {
          const slug = pane.dataset.paneSlug;
          if (slug && titlesRef.current[slug]) {
            pane.dataset.paneTitle = titlesRef.current[slug];
          }
        }
      })
      .catch(() => {});
  }, []);

  const updateCollapsed = useCallback(() => {
    const stack = getStackEl(stackRef.current);
    if (!stack) return;
    const panes = Array.from(stack.children) as HTMLElement[];
    const activeIndex = panes.length - 1;
    let collapsedOffset = 0;

    for (let i = 0; i < panes.length; i++) {
      const pane = panes[i];
      const isCollapsed = i < activeIndex;
      pane.toggleAttribute('data-collapsed', isCollapsed);
      if (isCollapsed) {
        pane.style.setProperty('--collapsed-offset', String(collapsedOffset));
        collapsedOffset += 1;
      } else {
        pane.style.removeProperty('--collapsed-offset');
      }
    }
  }, []);

  const scheduleCollapsedUpdate = useCallback(() => {
    updateCollapsed();
    requestAnimationFrame(updateCollapsed);
    window.setTimeout(updateCollapsed, 150);
    window.setTimeout(updateCollapsed, 400);
  }, [updateCollapsed]);

  useEffect(() => {
    updateCollapsed();
  }, [slugs, updateCollapsed]);

  const fetchPartial = useCallback(async (slug: string): Promise<string> => {
    const res = await fetch(`/n/${slug}/partial/`);
    if (!res.ok) throw new Error(`Failed to load note: ${slug}`);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const article = doc.querySelector('[data-note-slug]');
    return article?.outerHTML ?? html;
  }, []);

  const setPaneTitle = useCallback((pane: HTMLElement, slug: string) => {
    const h1 = pane.querySelector('h1');
    pane.dataset.paneTitle = h1?.textContent?.trim() || titlesRef.current[slug] || slug;
  }, []);

  const hydratePane = useCallback(
    async (slug: string, container: HTMLElement) => {
      if (loadingRef.current.has(slug)) return;
      const pane = container.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
      const placeholder = pane?.querySelector(`[data-pane-placeholder="${slug}"]`);
      if (!pane || !placeholder) return;
      loadingRef.current.add(slug);
      try {
        const html = await fetchPartial(slug);
        placeholder.outerHTML = html;
        setPaneTitle(pane, slug);
      } catch {
        placeholder.textContent = 'Failed to load note.';
      } finally {
        loadingRef.current.delete(slug);
      }
    },
    [fetchPartial, setPaneTitle],
  );

  const syncDomWithSlugs = useCallback((nextSlugs: string[]) => {
    const stack = getStackEl(stackRef.current);
    if (!stack) return;

    for (const child of Array.from(stack.children) as HTMLElement[]) {
      const paneSlug = child.dataset.paneSlug;
      if (paneSlug && !nextSlugs.includes(paneSlug)) {
        child.remove();
      }
    }

    for (let i = 0; i < nextSlugs.length; i++) {
      const slug = nextSlugs[i];
      let pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
      if (!pane) {
        pane = document.createElement('div');
        pane.className = 'note-pane';
        pane.dataset.paneSlug = slug;
        pane.dataset.paneTitle = titlesRef.current[slug] ?? slug;
        pane.dataset.paneIndex = String(i);
        pane.dataset.entering = '';
        pane.innerHTML = `<div data-pane-placeholder="${slug}" class="text-[var(--color-ink-muted)]">Loading…</div>`;
        pane.addEventListener('animationend', () => {
          delete pane!.dataset.entering;
        }, { once: true });
        stack.appendChild(pane);
      } else if (stack.children[i] !== pane) {
        stack.insertBefore(pane, stack.children[i] ?? null);
      }
      pane.dataset.paneIndex = String(i);
    }
  }, []);

  useEffect(() => {
    syncDomWithSlugs(slugs);
  }, [slugs, syncDomWithSlugs]);

  useEffect(() => {
    const capMobilePanes = () => {
      setSlugs((prev) => {
        const next = limitSlugsForViewport(prev);
        if (next.length === prev.length && next.every((slug, index) => slug === prev[index])) {
          return prev;
        }
        writeStackedToUrl(next, 'replace');
        return next;
      });
    };

    window.addEventListener('resize', capMobilePanes);
    return () => window.removeEventListener('resize', capMobilePanes);
  }, []);

  const scrollToPane = useCallback(
    (index: number) => {
      const stack = getStackEl(stackRef.current);
      if (!stack) return;
      updateCollapsed();
      const pane = stack.children[index] as HTMLElement | undefined;
      pane?.scrollIntoView({ behavior: 'smooth', inline: 'end', block: 'nearest' });
      scheduleCollapsedUpdate();
    },
    [scheduleCollapsedUpdate, updateCollapsed],
  );

  const openNote = useCallback(
    async (slug: string, fromIndex: number) => {
      let nextSlugs: string[] = [];
      setSlugs((prev) => {
        const truncated = prev.slice(0, fromIndex + 1);
        if (truncated[truncated.length - 1] === slug) {
          nextSlugs = truncated;
          return truncated;
        }
        nextSlugs = limitSlugsForViewport([...truncated, slug]);
        writeStackedToUrl(nextSlugs);
        return nextSlugs;
      });

      requestAnimationFrame(async () => {
        syncDomWithSlugs(nextSlugs);
        const stack = getStackEl(stackRef.current);
        if (!stack) return;

        await hydratePane(slug, stack);
        const pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
        if (!pane) return;
        const idx = Array.from(stack.children).indexOf(pane);
        scrollToPane(idx);
      });
    },
    [hydratePane, scrollToPane, syncDomWithSlugs],
  );

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const collapsedPane = (e.target as HTMLElement).closest('[data-collapsed]') as HTMLElement | null;
      if (collapsedPane) {
        e.preventDefault();
        const stack = getStackEl(stackRef.current);
        if (!stack) return;
        const index = Array.from(stack.children).indexOf(collapsedPane);
        if (index < 0) return;
        const nextSlugs = slugs.slice(0, index + 1);
        setSlugs(nextSlugs);
        writeStackedToUrl(nextSlugs);
        syncDomWithSlugs(nextSlugs);
        scrollToPane(index);
        return;
      }

      const target = (e.target as HTMLElement).closest('[data-note-link]') as HTMLElement | null;
      if (!target) return;

      e.preventDefault();
      const slug = target.dataset.noteLink;
      if (!slug) return;

      const pane = target.closest('[data-pane-slug]') as HTMLElement | null;
      const stack = getStackEl(stackRef.current);
      if (!stack) return;

      const fromIndex = pane ? Array.from(stack.children).indexOf(pane) : stack.children.length - 1;
      openNote(slug, fromIndex);
    };

    const stack = stackRef.current;
    stack?.addEventListener('click', handleClick);
    return () => stack?.removeEventListener('click', handleClick);
  }, [openNote, slugs, syncDomWithSlugs, scrollToPane]);

  useEffect(() => {
    const onPopState = () => {
      const fromUrl = parseStackedFromUrl();
      const primary = window.location.pathname.match(/\/n\/([^/]+)/)?.[1] ?? currentSlug;
      const next = limitSlugsForViewport(
        fromUrl.length > 0 ? [primary, ...fromUrl.filter((s) => s !== primary)] : [primary],
      );
      setSlugs(next);
      syncDomWithSlugs(next);

      requestAnimationFrame(async () => {
        const stack = getStackEl(stackRef.current);
        if (!stack) return;
        for (const slug of next) {
          if (slug === currentSlug) continue;
          const pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
          if (pane?.querySelector('[data-pane-placeholder]')) {
            await hydratePane(slug, stack);
          }
        }
        scrollToPane(next.length - 1);
      });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [currentSlug, hydratePane, scrollToPane, syncDomWithSlugs]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && slugs.length > 1) {
        const next = slugs.slice(0, -1);
        setSlugs(next);
        writeStackedToUrl(next);
        syncDomWithSlugs(next);
        scrollToPane(next.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slugs, scrollToPane, syncDomWithSlugs]);

  useEffect(() => {
    const stack = getStackEl(stackRef.current);
    if (!stack) return;

    for (const slug of slugs) {
      if (slug === currentSlug) continue;
      const pane = stack.querySelector(`[data-pane-slug="${slug}"]`) as HTMLElement | null;
      if (pane?.querySelector('[data-pane-placeholder]')) {
        hydratePane(slug, stack);
      }
    }
  }, [slugs, currentSlug, hydratePane]);

  return (
    <div ref={stackRef} className="note-stack-container">
      {children}
    </div>
  );
}
