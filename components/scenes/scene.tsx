'use client';

import { useEffect, useRef, useState } from 'react';
import { SceneContext, useReducedMotion } from './clock';
import { sceneRegistry, type SceneId } from './scenes';

/**
 * A recreated product moment. It plays only while it is on screen (and, in the
 * work tour, only while it is the case in the pane); under reduced motion it
 * holds still on its most telling frame. To assistive tech it is one image,
 * described by its label.
 */
export function Scene({ id, label, active = true }: { id: SceneId; label: string; active?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  const Body = sceneRegistry[id];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const run = visible && active && !reduced;

  return (
    <SceneContext value={{ run, reduced }}>
      <div ref={ref} className="scene" data-scene={id} data-run={run || undefined} role="img" aria-label={label}>
        <Body />
      </div>
    </SceneContext>
  );
}
