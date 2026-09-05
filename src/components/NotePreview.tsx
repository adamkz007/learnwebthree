import { useCallback, useEffect, useRef, useState } from 'react';

interface NoteMeta {
  slug: string;
  title: string;
  summary: string;
}

let metaCache: Record<string, NoteMeta> | null = null;

async function getNoteMeta(): Promise<Record<string, NoteMeta>> {
  if (metaCache) return metaCache;
  const res = await fetch('/notes-index.json');
  metaCache = await res.json();
  return metaCache!;
}

export default function NotePreviewProvider() {
  const popoverRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [content, setContent] = useState<{ title: string; summary: string } | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const timeoutRef = useRef<number>();

  const showPreview = useCallback(async (slug: string, x: number, y: number) => {
    const meta = await getNoteMeta();
    const note = meta[slug];
    if (!note) return;
    setContent({ title: note.title, summary: note.summary });
    setPos({ x, y });
    setVisible(true);
    fetch(`/n/${slug}/partial`).catch(() => {});
  }, []);

  const hidePreview = useCallback(() => {
    setVisible(false);
    setContent(null);
  }, []);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('[data-note-link]') as HTMLElement | null;
      if (!target) return;

      const slug = target.dataset.noteLink;
      if (!slug) return;

      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => {
        const rect = target.getBoundingClientRect();
        showPreview(slug, rect.left, rect.bottom + 8);
      }, 400);
    };

    const handleMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (related?.closest('[data-note-link]')) return;
      window.clearTimeout(timeoutRef.current);
      hidePreview();
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      window.clearTimeout(timeoutRef.current);
    };
  }, [showPreview, hidePreview]);

  if (!visible || !content) return null;

  return (
    <div
      ref={popoverRef}
      className="note-preview-popover"
      style={{ left: pos.x, top: pos.y }}
      role="tooltip"
    >
      <div className="font-sans text-sm font-semibold mb-1">{content.title}</div>
      <div className="font-sans text-xs text-[var(--color-ink-muted)] dark:text-[var(--color-ink-muted-dark)]">
        {content.summary}
      </div>
    </div>
  );
}
