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
  return styleOptions.find((option) => option.id === current)?.id ?? 'editorial';
}

function getServerSnapshot(): StyleId {
  return 'editorial';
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

/** The active art direction lives on <html data-style>, set before paint by the layout script. */
export function useSiteStyle() {
  const style = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setStyle = useCallback((next: StyleId) => {
    if (next === getSnapshot()) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      applyStyle(next);
      return;
    }
    const root = document.documentElement;
    root.classList.add('style-transition');
    const transition = document.startViewTransition(() => flushSync(() => applyStyle(next)));
    transition.finished.finally(() => root.classList.remove('style-transition'));
  }, []);

  return { style, setStyle };
}
