'use client';

import { ViewTransition, useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/app/data/projects';
import { Scene } from './scenes/scene';

type Item = Pick<Project, 'id' | 'title' | 'category' | 'hook' | 'summary' | 'coverScene' | 'metric'>;

/**
 * The work as a tour: a ruled list beside one glass pane. Pointing at or focusing
 * a case opens it to its story in a line and pours its scene into the pane, where
 * it plays; the scene then flows into the case study on click. On small screens
 * every case stays open with its own scene.
 */
export function WorkTour({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className="tour">
      <ol className="tour-list">
        {items.map((item, index) => (
          <li key={item.id} data-active={index === active || undefined}>
            <Link
              href={`/projects/${item.id}`}
              className="tour-row"
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span className="tour-dot" aria-hidden="true" />
              <span className="tour-title">{item.title}</span>
              <span className="tour-cat">{item.category}</span>
              <span className="tour-more">
                <span className="tour-more-inner">
                  <span className="tour-thumb" aria-hidden="true">
                    <Scene id={item.coverScene.id} label={item.coverScene.caption} />
                  </span>
                  <span className="tour-hook">{item.hook}</span>
                  <span className="tour-summary">{item.summary}</span>
                  {item.metric && (
                    <span className="tour-metric"><strong>{item.metric.value}</strong> {item.metric.label}</span>
                  )}
                  <span className="tour-cta">Read the case study</span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div className="tour-pane glass" aria-hidden="true">
        <div className="tour-frame">
          {items.map((item, index) => (
            <ViewTransition key={item.id} name={`cover-${item.id}`} share="cover-morph">
              <span className="tour-cover" data-active={index === active || undefined}>
                <Scene id={item.coverScene.id} label={item.coverScene.caption} active={index === active} />
              </span>
            </ViewTransition>
          ))}
        </div>
        <p className="tour-caption">{current.coverScene.caption} Recreated in code; the product is under NDA.</p>
      </div>
    </div>
  );
}
