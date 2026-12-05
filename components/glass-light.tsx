'use client';

import { useEffect } from 'react';

/**
 * Light on the glass: one listener for the whole page moves a soft sheen across
 * whichever glass pane is under a fine pointer. Touch and reduced motion get none.
 */
export function GlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let pane: HTMLElement | null = null;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!pane) return;
      const box = pane.getBoundingClientRect();
      pane.style.setProperty('--mx', `${x - box.left}px`);
      pane.style.setProperty('--my', `${y - box.top}px`);
      pane.style.setProperty('--lit', '1');
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('.glass') : null;
      if (pane && pane !== target) pane.style.setProperty('--lit', '0');
      pane = target;
      x = event.clientX;
      y = event.clientY;
      if (pane && !frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
