'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { styleOptions, type StyleId } from '@/app/data/site';

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): StyleId {
  const current = document.documentElement.dataset.style;
  return styleOptions.find((option) => option.id === current)?.id ?? 'dusk';
}

function getServerSnapshot(): StyleId {
  return 'dusk';
}

function applyStyle(next: StyleId) {
  document.documentElement.dataset.style = next;
  try {
    window.localStorage.setItem('site-style', next);
  } catch {
    // Storage may be blocked; the choice still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

/**
 * The active mode lives on <html data-style>, set before paint by the layout script.
 * Switching pours the new mode in as a circle that grows from the point that was pressed.
 */
export function useSiteStyle() {
  const style = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setStyle = useCallback((next: StyleId, origin?: { x: number; y: number }) => {
    if (next === getSnapshot()) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      applyStyle(next);
      return;
    }
    const root = document.documentElement;
    root.style.setProperty('--vx', `${origin?.x ?? window.innerWidth / 2}px`);
    root.style.setProperty('--vy', `${origin?.y ?? 0}px`);
    root.classList.add('style-transition');
    const transition = document.startViewTransition(() => flushSync(() => applyStyle(next)));
    transition.finished.finally(() => root.classList.remove('style-transition'));
  }, []);

  return { style, setStyle };
}
