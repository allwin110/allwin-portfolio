'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function getServerSnapshot(): Theme {
  return 'light';
}

function applyTheme(next: Theme) {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.classList.toggle('dark', next === 'dark');
  try {
    window.localStorage.setItem('theme', next);
  } catch {
    // Storage can be unavailable in private modes; the theme still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

/**
 * Theme state lives on <html data-theme>, set before first paint by the inline
 * script in the root layout, so there is no light-to-dark flash on load.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback((origin?: { x: number; y: number }) => {
    const next: Theme = getSnapshot() === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next);
      return;
    }

    if (origin) {
      root.style.setProperty('--theme-origin-x', `${origin.x}px`);
      root.style.setProperty('--theme-origin-y', `${origin.y}px`);
    }
    root.classList.add('theme-transition');
    const transition = document.startViewTransition(() => {
      flushSync(() => applyTheme(next));
    });
    transition.finished.finally(() => root.classList.remove('theme-transition'));
  }, []);

  return { theme, toggleTheme };
}
