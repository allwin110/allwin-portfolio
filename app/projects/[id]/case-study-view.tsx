'use client';

import { useEffect, useRef, useState, ViewTransition, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '../../data/projects';
import { PortfolioCursor } from '@/components/portfolio-cursor';

export function CaseStudyView({ project, nextProject }: { project: Project; nextProject: Project }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const images = project.images?.length ? project.images : [project.image];
  const imageNames = project.imageNames ?? [];
  const activeImage = images[activeImageIndex] ?? project.image;
  const activeName = imageNames[activeImageIndex] ?? project.title;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') setActiveImageIndex((index) => (index + 1) % images.length);
      if (event.key === 'ArrowLeft') setActiveImageIndex((index) => (index - 1 + images.length) % images.length);
      if (event.key === 'Tab') {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      trigger?.focus();
    };
  }, [lightboxOpen, images.length]);

  const moveGallery = (direction: number) => setActiveImageIndex((index) => (index + direction + images.length) % images.length);

  return (
    <div className="story-page">
      <PortfolioCursor />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="story-header page-width">
        <Link href="/" className="story-wordmark">Allwin Alex<span aria-hidden="true">.</span></Link>
        <Link href="/#work" className="story-back"><span aria-hidden="true">←</span> All projects</Link>
      </header>

      <main id="main-content" className="story-main page-width">
        <nav className="story-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/#work">Selected work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>

        <section className="story-opening" aria-labelledby="story-title">
          <div className="story-opening-copy story-enter">
            <p className="story-eyebrow"><span>{project.category}</span><i aria-hidden="true" />{project.subtitle}</p>
            <h1 id="story-title">{project.title}</h1>
            <p className="story-deck">{project.description}</p>
            {project.metric && <p className="story-metric"><strong>{project.metric.value}</strong><span>{project.metric.label}</span></p>}
            <a href="#the-brief" className="story-scroll">Read the case <span aria-hidden="true">↓</span></a>
          </div>
          <div className="story-gallery" aria-label="Project interface gallery">
            <ViewTransition name={`project-image-${project.id}`} share="project-morph">
              <div className="story-gallery-frame">
                <Image key={activeImage} src={activeImage} alt={activeName} fill priority sizes="(max-width: 800px) 100vw, 65vw" className="story-gallery-image" />
                <div className="story-gallery-caption"><span>{activeName}</span><span>{String(activeImageIndex + 1).padStart(2, '0')} <i aria-hidden="true">/</i> {String(images.length).padStart(2, '0')}</span></div>
                <button ref={triggerRef} className="story-zoom" type="button" aria-label={`View ${activeName} full size`} onClick={() => setLightboxOpen(true)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5m-10-14v7m-3.5-3.5h7"/></svg></button>
                {images.length > 1 && <div className="story-gallery-controls"><button type="button" onClick={() => moveGallery(-1)} aria-label="Previous project image">←</button><button type="button" onClick={() => moveGallery(1)} aria-label="Next project image">→</button></div>}
              </div>
            </ViewTransition>
            {images.length > 1 && <div className="story-thumbnails" role="group" aria-label="Choose project image">{images.map((image, index) => <button key={image} type="button" className={index === activeImageIndex ? 'is-current' : ''} aria-label={`Show ${imageNames[index] ?? `image ${index + 1}`}`} aria-pressed={index === activeImageIndex} onClick={() => setActiveImageIndex(index)}><Image src={image} alt="" fill sizes="110px" /></button>)}</div>}
          </div>
        </section>

        <dl className="story-facts" aria-label="Project facts" data-reveal>
          {project.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>

        <section className="story-brief" id="the-brief" aria-labelledby="brief-title">
          <div className="story-chapter-label"><span>01 / CONTEXT</span><i aria-hidden="true">↘</i></div>
          <div className="story-brief-body" data-reveal><p className="story-overline">The product and the people using it</p><h2 id="brief-title">{project.contextTitle}</h2><p>{project.context}</p><ul className="story-tags" aria-label="Project focus areas">{project.tags.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
        </section>

        <section className="story-friction" id="the-friction" aria-labelledby="friction-title">
          <div className="story-friction-heading"><p className="story-overline">02 / THE CHALLENGE</p><h2 id="friction-title">Where the work gets difficult</h2></div>
          <div className="story-friction-copy" data-reveal>
            <span className="story-pullquote-mark" aria-hidden="true">“</span>
            <p>{project.challenge}</p>
            {project.challengePoints && <ul className="story-pain-points">{project.challengePoints.map((point) => <li key={point}>{point}</li>)}</ul>}
            <span className="story-fineprint">The problem the design needed to address</span>
          </div>
        </section>

        <section className="story-decisions" id="design-decisions" aria-labelledby="decisions-title">
          <div className="story-decisions-intro"><p className="story-overline">03 / MY DESIGN WORK</p><h2 id="decisions-title">What I changed in the experience</h2><p>{project.solution}</p></div>
          <ol className="story-work-list">{project.designWork.map((item, index) => <li key={item} data-reveal><span aria-hidden="true">0{index + 1}</span><p>{item}</p></li>)}</ol>
        </section>

        {project.approach && (
          <section className="story-approach" aria-labelledby="approach-title">
            <div className="story-approach-heading" data-reveal>
              <p className="story-overline">04 / HOW AI SHAPED THE PROCESS</p>
              <h2 id="approach-title">From PRD to production, faster.</h2>
            </div>
            <ol className="story-approach-steps">
              {project.approach.map((step, index) => (
                <li key={step.title} data-reveal style={{ '--step-index': index } as CSSProperties}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="story-outcome" id="the-outcome" aria-labelledby="outcome-title">
          <p className="story-overline">{project.approach ? '05' : '04'} / THE OUTCOME</p>
          <h2 id="outcome-title">What changed</h2>
          <p className="story-outcome-statement">{project.results}</p>
          {project.outcomes && <ul className="story-outcome-list">{project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul>}
          {project.learnings && (
            <div className="story-learnings">
              <h3>What I took away</h3>
              <ul>{project.learnings.map((learning) => <li key={learning}>{learning}</li>)}</ul>
            </div>
          )}
          <div className="story-outcome-bottom">
            <span>Next case study</span>
            <Link href={`/projects/${nextProject.id}`} transitionTypes={['nav-forward']}>{nextProject.title} <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>

      <footer className="story-footer page-width"><Link href="/">Allwin Alex<span aria-hidden="true">.</span></Link><a href="#main-content">Back to top ↑</a></footer>

      {lightboxOpen && <div className="story-lightbox" role="dialog" aria-modal="true" aria-label={`${activeName} full-size image`} onClick={() => setLightboxOpen(false)}><button ref={closeRef} type="button" className="story-lightbox-close" aria-label="Close image preview" onClick={() => setLightboxOpen(false)}>×</button><div className="story-lightbox-image" onClick={(event) => event.stopPropagation()}><Image src={activeImage} alt={activeName} fill sizes="96vw" /></div><p>{activeName} <span>· Use arrow keys to browse</span></p></div>}
    </div>
  );
}
