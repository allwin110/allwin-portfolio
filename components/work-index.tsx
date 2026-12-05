import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/app/data/projects';

type Item = Pick<Project, 'id' | 'title' | 'category' | 'summary' | 'cover' | 'metric' | 'tags'>;

/**
 * Selected-work list. Each row shows its cover still beside the title; the
 * Editorial and Midnight styles change the composition, not the content.
 */
export function WorkIndex({ items }: { items: Item[] }) {
  return (
    <div className="work-index">
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <Link href={`/projects/${item.id}`} className="work-row">
              <ViewTransition name={`cover-${item.id}`} share="cover-morph">
                <span className="work-thumb">
                  <Image src={item.cover.src} alt="" fill sizes="(max-width: 900px) 92vw, 30vw" />
                </span>
              </ViewTransition>
              <span className="work-title">{item.title}</span>
              <span className="work-meta">
                <span>{item.category}</span>
                {item.metric && <span><strong>{item.metric.value}</strong> {item.metric.label}</span>}
              </span>
              <span className="work-summary">{item.summary}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
