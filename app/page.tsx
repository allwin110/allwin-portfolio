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
        {/* Hero: the headline, one sentence and the actions, beside the portrait */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              {hero.headline.map((line, index) => (
                <span className="line" key={line} data-enter style={{ "--d": index } as CSSProperties}>{line}</span>
              ))}
            </h1>
            <p className="hero-intro" data-enter style={{ "--d": 3 } as CSSProperties}>{hero.intro}</p>
            <div className="hero-actions" data-enter style={{ "--d": 4 } as CSSProperties}>
              <a className="btn btn-primary" href="#work">See the work</a>
              <a className="text-link btn-secondary" href={`mailto:${siteConfig.email}`}>Get in touch</a>
            </div>
          </div>
          <figure className="hero-portrait">
            <Image className="portrait portrait-editorial" src="/images/allwin-hero-dark-cutout.png" alt="Portrait of Allwin Alex" fill priority sizes="(max-width: 900px) 70vw, 30vw" />
            <Image className="portrait portrait-midnight" src="/images/allwin-hero-light-cutout.png" alt="Portrait of Allwin Alex" fill sizes="(max-width: 900px) 70vw, 30vw" />
          </figure>
        </section>

        {/* Capabilities, set as a still line rather than a loop */}
        <section className="capabilities" aria-label="Capabilities">
          <ul>{capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        {/* Impact */}
        <section className="impact section" aria-label="Impact in numbers">
          <dl className="metrics">
            {metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Work */}
        <section className="work section" id="work" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title" data-reveal>Selected work</h2>

          <Link href={`/projects/${featured.id}`} className="featured" data-reveal>
            <div className="featured-media">
              <ViewTransition name={`cover-${featured.id}`} share="cover-morph">
                <span className="featured-img">
                  <Image src={featured.cover.src} alt={featured.cover.alt} fill sizes="(max-width: 900px) 94vw, 62vw" />
                </span>
              </ViewTransition>
            </div>
            <div className="featured-copy">
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <ul className="tags">{featured.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <span className="text-link">Read the case study</span>
            </div>
          </Link>

          <WorkIndex items={rest.map(({ id, title, category, summary, cover, metric, tags }) => ({ id, title, category, summary, cover, metric, tags }))} />

          <div className="also" data-reveal>
            <h3>Also</h3>
            <ul>
              {alsoWork.map((item) => (
                <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="process section" id="process" aria-labelledby="process-title">
          <header className="section-head" data-reveal>
            <h2 id="process-title" className="section-title">From PRD to production</h2>
            <p className="lede">{workflow.intro}</p>
          </header>

          <ol className="evolution" data-reveal>
            {workflow.stages.map((stage, index) => (
              <li key={stage.name} data-current={index === workflow.stages.length - 1}>
                <strong className="evo-name">{stage.name}</strong>
                <p className="evo-flow">{stage.flow.join(", then ")}</p>
                <p className="evo-note">{stage.note}</p>
              </li>
            ))}
          </ol>

          <ol className="practices" data-reveal>
            {workflow.practices.map((practice) => (
              <li key={practice.title}>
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

        {/* About */}
        <section className="about section" id="about" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title" data-reveal>Designing for operational clarity</h2>

          <blockquote className="quote" data-reveal>
            <p>“{quote}”</p>
            <footer>Allwin Alex, {hero.role}</footer>
          </blockquote>

          <ol className="narrative" data-reveal>
            {narrative.map((item) => (
              <li key={item.phase}>
                <h3>{item.phase}</h3>
                <p className="narrative-title">{item.title}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>

          <div className="about-grid" data-reveal>
            <div>
              <h3 className="mini-head">What sets the work apart</h3>
              <ul className="pill-list">{differentiators.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h3 className="mini-head">Toolkit</h3>
              <dl className="toolkit">
                {toolkit.map((group) => (
                  <div key={group.group}><dt>{group.group}</dt><dd>{group.items.join(", ")}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact-title">
            <a href={`mailto:${siteConfig.email}`}>Let’s make it clear</a>
          </h2>
          <ul className="contact-links">
            <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            {siteConfig.socials.map((social) => (
              <li key={social.label}><a href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a></li>
            ))}
            <li><a href={siteConfig.resume} target="_blank" rel="noopener">Résumé (PDF)</a></li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Allwin Alex</span>
        <span>{hero.role}, {siteConfig.location}</span>
        <a href="#main">Back to top</a>
      </footer>
    </>
  );
}
