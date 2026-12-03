import type { Metadata } from 'next';
import { ViewTransition } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { getNextProject, getProject, projectsData } from '../../data/projects';
import { siteConfig } from '../../data/site';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  const title = `${project.title} case study`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { type: 'article', title: `${title} · Allwin Alex`, description: project.summary, url: `/projects/${project.id}`, images: [{ url: project.cover.src, alt: project.cover.alt }] },
    twitter: { card: 'summary_large_image', title: `${title} · Allwin Alex`, description: project.summary, images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();
  const next = getNextProject(id);
  const projectNumber = projectsData.findIndex((item) => item.id === project.id) + 1;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" className="case">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#work">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.shortTitle}</span>
        </nav>

        <header className="case-hero">
          <p className="kicker" data-enter>Case study {String(projectNumber).padStart(2, '0')} · {project.category}</p>
          <h1 className="case-title" data-enter>{project.title}</h1>
          <p className="case-summary" data-enter>{project.summary}</p>
          {project.metric && <p className="case-metric" data-enter><strong>{project.metric.value}</strong> {project.metric.label}</p>}
        </header>

        <figure className="case-cover">
          <ViewTransition name={`cover-${project.id}`} share="cover-morph">
            <span className="case-cover-img">
              <Image src={project.cover.src} alt={project.cover.alt} fill priority sizes="100vw" />
            </span>
          </ViewTransition>
          <figcaption>{project.cover.caption}</figcaption>
        </figure>

        <dl className="case-facts" data-reveal>
          {project.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>

        {project.sections.map((section, index) => (
          <section className="case-section" key={section.label} aria-labelledby={`s-${index}`}>
            <div className="case-text" data-reveal>
              <p className="kicker">{String(index + 1).padStart(2, '0')} — {section.label}</p>
              <h2 id={`s-${index}`}>{section.title}</h2>
              {section.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.list && <ul className="case-list">{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
            {section.image && (
              <figure className="case-figure" data-reveal>
                <span className="case-figure-img">
                  <Image src={section.image.src} alt={section.image.alt} fill sizes="(max-width: 900px) 94vw, 80vw" />
                </span>
                <figcaption>{section.image.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}

        <section className="case-outcomes" aria-labelledby="outcomes-title">
          <p className="kicker" data-reveal>Outcomes</p>
          <h2 id="outcomes-title" data-reveal>What changed</h2>
          <ul>{project.outcomes.map((outcome) => <li key={outcome} data-reveal>{outcome}</li>)}</ul>
          {project.learnings && (
            <div className="case-learnings" data-reveal>
              <h3>What I learned</h3>
              <ul>{project.learnings.map((learning) => <li key={learning}>{learning}</li>)}</ul>
            </div>
          )}
        </section>

        <Link href={`/projects/${next.id}`} className="next-case" data-reveal>
          <span className="kicker">Next case study</span>
          <span className="next-title">{next.title} <span aria-hidden="true">→</span></span>
        </Link>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Allwin Alex</span>
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
