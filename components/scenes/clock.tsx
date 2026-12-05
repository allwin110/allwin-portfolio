'use client';

import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';

/** Whether the scene around a component is on screen, allowed to move, and wanted live. */
export const SceneContext = createContext({ run: false, reduced: false });

const query = '(prefers-reduced-motion: reduce)';

export function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * A scene's timeline: counts 0 … steps-1 on a loop while the scene is visible.
 * Under reduced motion it holds on `still`, the step that tells the story best.
 */
export function useClock(steps: number, interval: number, still = steps - 1) {
  const { run, reduced } = useContext(SceneContext);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!run) return;
    const id = window.setInterval(() => setStep((current) => (current + 1) % steps), interval);
    return () => window.clearInterval(id);
  }, [run, steps, interval]);

  return reduced ? still : step;
}

/** For scenes that move by CSS alone: true while they should be moving. */
export function useRun() {
  return useContext(SceneContext).run;
}
