import { ViewTransition, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { WorkIndex } from "@/components/work-index";
import { alsoWork, capabilities, differentiators, hero, metrics, narrative, quote, toolkit, workflow } from "./data/content";
import { projectsData } from "./data/projects";
import { siteConfig } from "./data/site";

export default function Home() {
  const [featured, ...rest] = projectsData;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        {/* 01 — Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <p className="hero-eyebrow" data-enter style={{ "--d": 0 } as CSSProperties}>{hero.eyebrow}</p>
          <h1 id="hero-title" className="hero-title">
            {hero.headline.map((line, index) => (
              <span className="line" key={line}>
                <span className="line-inner" style={{ "--d": index + 1 } as CSSProperties}>
                  {line.split(hero.emphasis).flatMap((part, partIndex, parts) =>
                    partIndex < parts.length - 1 ? [part, <em key={partIndex}>{hero.emphasis}</em>] : [part],
                  )}
                </span>
              </span>
            ))}
          </h1>
          <div className="hero-foot">
            <p className="hero-intro" data-enter style={{ "--d": 4 } as CSSProperties}>{hero.intro}</p>
            <div className="hero-actions" data-enter style={{ "--d": 5 } as CSSProperties}>
              <a className="btn btn-primary" href="#work">See the work <span aria-hidden="true">↓</span></a>
              <a className="btn btn-ghost" href={`mailto:${siteConfig.email}`}>Get in touch</a>
            </div>
            <p className="hero-status" data-enter style={{ "--d": 6 } as CSSProperties}><span className="dot" aria-hidden="true" />{hero.status}</p>
          </div>
          <figure className="hero-portrait" data-enter style={{ "--d": 2 } as CSSProperties}>
            <Image className="portrait portrait-editorial" src="/images/allwin-hero-dark-cutout.png" alt="Portrait of Allwin Alex" fill priority sizes="(max-width: 800px) 70vw, 30vw" />
            <Image className="portrait portrait-midnight" src="/images/allwin-hero-light-cutout.png" alt="Portrait of Allwin Alex" fill sizes="(max-width: 800px) 70vw, 30vw" />
          </figure>
        </section>

        {/* 02 — Capabilities marquee */}
        <div className="marquee" aria-label="Capabilities">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {capabilities.map((item) => <li key={item}>{item}<span aria-hidden="true">✦</span></li>)}
              </ul>
            ))}
          </div>
        </div>

        {/* 03 — Impact */}
        <section className="impact section" aria-label="Impact in numbers">
          <dl className="metrics">
            {metrics.map((metric) => (
              <div key={metric.label} data-reveal>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 04 — Work */}
        <section className="work section" id="work" aria-labelledby="work-title">
          <header className="section-head" data-reveal>
            <p className="kicker">(01) Selected work</p>
            <h2 id="work-title">Case studies</h2>
          </header>

          <Link href={`/projects/${featured.id}`} className="featured" data-reveal>
            <div className="featured-media">
              <ViewTransition name={`cover-${featured.id}`} share="cover-morph">
                <span className="featured-img">
                  <Image src={featured.cover.src} alt={featured.cover.alt} fill sizes="(max-width: 900px) 94vw, 62vw" />
                </span>
              </ViewTransition>
            </div>
            <div className="featured-copy">
              <span className="work-num">01 · Featured</span>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <ul className="tags">{featured.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <span className="link-arrow">Read the case study <span aria-hidden="true">↗</span></span>
            </div>
          </Link>

          <WorkIndex items={rest.map(({ id, title, category, summary, cover, metric, tags }) => ({ id, title, category, summary, cover, metric, tags }))} />

          <div className="also" data-reveal>
            <p className="kicker">Also</p>
            <ul>
              {alsoWork.map((item) => (
                <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05 — Process */}
        <section className="process section" id="process" aria-labelledby="process-title">
          <header className="section-head" data-reveal>
            <p className="kicker">(02) Process</p>
            <h2 id="process-title">{workflow.title}</h2>
            <p className="lede">{workflow.intro}</p>
          </header>

          <ol className="evolution">
            {workflow.stages.map((stage, index) => (
              <li key={stage.name} data-reveal data-current={index === workflow.stages.length - 1}>
                <span className="evo-name">{stage.name}</span>
                <p className="evo-flow">
                  {stage.flow.map((step, stepIndex) => (
                    <span key={step}>{step}{stepIndex < stage.flow.length - 1 && <i aria-hidden="true">→</i>}</span>
                  ))}
                </p>
                <p className="evo-note">{stage.note}</p>
              </li>
            ))}
          </ol>

          <ol className="practices">
            {workflow.practices.map((practice, index) => (
              <li key={practice.title} data-reveal>
                <span className="practice-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{practice.title}</h3>
                <p>{practice.body}</p>
              </li>
            ))}
          </ol>

          <div className="benefits" data-reveal>
            <div><h3>For UX</h3><ul>{workflow.benefits.ux.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>For engineering</h3><ul>{workflow.benefits.engineering.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>

        {/* 06 — About */}
        <section className="about section" id="about" aria-labelledby="about-title">
          <header className="section-head" data-reveal>
            <p className="kicker">(03) About</p>
            <h2 id="about-title">Designing for operational clarity.</h2>
          </header>

          <blockquote className="quote" data-reveal>
            <p>“{quote}”</p>
            <cite>Allwin Alex</cite>
          </blockquote>

          <ol className="narrative">
            {narrative.map((item) => (
              <li key={item.phase} data-reveal>
                <span className="phase">{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>

          <div className="about-grid">
            <div data-reveal>
              <h3 className="mini-head">What sets the work apart</h3>
              <ul className="pill-list">{differentiators.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div data-reveal>
              <h3 className="mini-head">Toolkit</h3>
              <dl className="toolkit">
                {toolkit.map((group) => (
                  <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(" · ")}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 07 — Contact */}
        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <p className="kicker" data-reveal>(04) Contact</p>
          <h2 id="contact-title" className="contact-title" data-reveal>
            <a href={`mailto:${siteConfig.email}`}>Let’s make it <em>clear.</em></a>
          </h2>
          <div className="contact-links" data-reveal>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            {siteConfig.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">{social.label} <span aria-hidden="true">↗</span></a>
            ))}
            <a href={siteConfig.resume} target="_blank" rel="noopener">Résumé (PDF) <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Allwin Alex</span>
        <span>{siteConfig.location}</span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
