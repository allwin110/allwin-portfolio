'use client';

import { useEffect, useRef, useState, ViewTransition, type PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/app/data/projects';

type Item = Pick<Project, 'id' | 'title' | 'category' | 'summary' | 'cover' | 'metric' | 'tags'>;

/**
 * Selected-work list. In the Editorial style the cover follows the cursor over the
 * list; in Midnight the covers are shown inline as cards (pure CSS switch).
 */
export function WorkIndex({ items }: { items: Item[] }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<string | null>(null);

  // Scrolling with a still mouse can move the list out from under the pointer.
  useEffect(() => {
    if (!active) return;
    const onScroll = () => { if (!listRef.current?.matches(':hover')) setActive(null); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [active]);

  const onMove = (event: PointerEvent<HTMLOListElement>) => {
    if (event.pointerType !== 'mouse') return;
    const { clientX, clientY } = event;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      previewRef.current?.style.setProperty('--x', `${clientX}px`);
      previewRef.current?.style.setProperty('--y', `${clientY}px`);
    });
  };

  return (
    <div className="work-index" data-active={active ?? undefined}>
      <ol ref={listRef} onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {items.map((item, index) => (
          <li key={item.id} data-reveal onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(item.id)}>
            <Link href={`/projects/${item.id}`} className="work-row">
              <span className="work-num">{String(index + 2).padStart(2, '0')}</span>
              <ViewTransition name={`cover-${item.id}`} share="cover-morph">
                <span className="work-thumb">
                  <Image src={item.cover.src} alt="" fill sizes="(max-width: 800px) 92vw, 45vw" />
                </span>
              </ViewTransition>
              <span className="work-title">{item.title}</span>
              <span className="work-meta">{item.category}{item.metric ? ` · ${item.metric.value} ${item.metric.label}` : ''}</span>
              <span className="work-summary">{item.summary}</span>
              <span className="work-arrow" aria-hidden="true">↗</span>
            </Link>
          </li>
        ))}
      </ol>
      <div className="work-preview" ref={previewRef} aria-hidden="true">
        {items.map((item) => (
          <span key={item.id} className="work-preview-img" data-visible={active === item.id}>
            <Image src={item.cover.src} alt="" fill sizes="420px" />
          </span>
        ))}
      </div>
    </div>
  );
}
