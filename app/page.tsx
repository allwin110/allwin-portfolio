import type { CSSProperties } from "react";
import Image from "next/image";
import { SiteHeader } from "@/components/site-header";
import { WorkTour } from "@/components/work-tour";
import { CapabilityMap } from "@/components/capability-map";
import { alsoWork, differentiators, hero, metrics, narrative, quote, toolkit, workflow } from "./data/content";
import { projectsData } from "./data/projects";
import { siteConfig } from "./data/site";

const tones = ["past", "past", "now", "next"] as const;

export default function Home() {
  const [years, ...figures] = metrics;
  const next = narrative[narrative.length - 1];
  // Sentence case inside the line, but acronyms such as "AI" keep their capitals.
  const categories = projectsData.map(({ category }) => (/^[A-Z]{2}/.test(category) ? category : category[0].toLowerCase() + category.slice(1)));
  const categoryLine = `${categories.slice(0, -1).join(", ")} and ${categories.at(-1)}`;

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        {/* Hero: the head on slate; beside it the portrait, with the record in glass laid over it */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title" className="hero-title">
              {hero.headline.map((line, index) => (
                <span className="line" key={line} data-enter style={{ "--d": index } as CSSProperties}>{line}</span>
              ))}
            </h1>
            <p className="hero-intro" data-enter style={{ "--d": 3 } as CSSProperties}>{hero.intro}</p>
            <div className="hero-actions" data-enter style={{ "--d": 4 } as CSSProperties}>
              <a className="btn" href="#work">See the work</a>
              <a className="btn btn-ghost" href="#contact">Get in touch</a>
            </div>
          </div>

          <div className="hero-stage">
            <figure className="hero-portrait glass" data-enter style={{ "--d": 2 } as CSSProperties}>
              <span className="portrait-frame">
                <Image src="/images/allwin-hero-studio.jpg" alt="Smiling portrait of Allwin Alex in a navy blazer and light blue shirt, against a soft white studio backdrop" fill priority sizes="(max-width: 900px) 92vw, 44vw" />
              </span>
            </figure>

            <aside className="hero-pane glass" aria-label="At a glance" data-enter style={{ "--d": 5 } as CSSProperties}>
              <header className="pane-head">
                <div>
                  <p className="pane-title">{hero.role}</p>
                  <p className="pane-sub">{siteConfig.location}</p>
                </div>
                <span className="chip">{years.value} years</span>
              </header>
              <ul className="pane-rows">
                {figures.map((metric, index) => (
                  <li key={metric.label} data-enter style={{ "--d": index + 6 } as CSSProperties}>
                    <span className="row-label">{metric.label}</span>
                    <span className="row-figure">{metric.value}</span>
                  </li>
                ))}
              </ul>
              <a className="pane-strip" href="#about">
                <span className="dot dot-open" aria-hidden="true" />
                <span>Next: {next.title}</span>
                <span className="strip-go">Read on</span>
              </a>
            </aside>
          </div>
        </section>

        {/* Capabilities, as quiet chips that each open a drawn infographic */}
        <section className="capabilities" aria-label="Capabilities" data-reveal>
          <CapabilityMap />
        </section>

        {/* Work: a ruled list beside one glass pane */}
        <section className="work section" id="work" aria-labelledby="work-title">
          <header className="section-head" data-reveal>
            <h2 id="work-title" className="section-title">Selected work.</h2>
            <p className="lede">Four case studies in {categoryLine}.</p>
          </header>

          <WorkTour items={projectsData.map(({ id, title, category, hook, summary, coverScene, metric }) => ({ id, title, category, hook, summary, coverScene, metric }))} />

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
            <h2 id="process-title" className="section-title">From PRD to production.</h2>
            <p className="lede">{workflow.intro}</p>
          </header>

          <ol className="stages" data-reveal>
            {workflow.stages.map((stage, index) => (
              <li key={stage.name} data-current={index === workflow.stages.length - 1 || undefined}>
                {index === workflow.stages.length - 1 && <span className="dot" aria-hidden="true" />}
                <strong className="stage-name">{stage.name}</strong>
                <p className="stage-flow">{stage.flow.join(", then ")}</p>
                <p className="stage-note">{stage.note}</p>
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
            <div className="card"><h3>For UX</h3><ul>{workflow.benefits.ux.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className="card"><h3>For engineering</h3><ul>{workflow.benefits.engineering.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </section>

        {/* About */}
        <section className="about section" id="about" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title" data-reveal>Designing for operational clarity.</h2>

          <blockquote className="quote" data-reveal>
            <p>“{quote}”</p>
            <footer>Allwin Alex, {hero.role}</footer>
          </blockquote>

          <ol className="timeline" data-reveal>
            {narrative.map((item, index) => (
              <li key={item.phase} data-tone={tones[index]}>
                <h3>{item.phase}</h3>
                <p className="timeline-title">{item.title}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>

          <div className="about-grid" data-reveal>
            <div>
              <h3 className="mini-head">What sets the work apart</h3>
              <ul className="ruled">{differentiators.map((item) => <li key={item}>{item}</li>)}</ul>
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

        {/* Contact: the address and its button share one pill of glass */}
        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact-title" data-reveal>Let’s make it clear.</h2>
          <a className="mail-pill glass" href={`mailto:${siteConfig.email}`} data-reveal>
            <span className="mail-address">{siteConfig.email}</span>
            <span className="btn">Write to me</span>
          </a>
          <ul className="contact-links" data-reveal>
            {siteConfig.socials.map((social) => (
              <li key={social.label}><a className="text-link" href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a></li>
            ))}
            <li><a className="text-link" href={siteConfig.resume} target="_blank" rel="noopener">Résumé (PDF)</a></li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Allwin Alex</span>
        <span>{hero.role}, {siteConfig.location}</span>
        <a className="text-link" href="#main">Back to top</a>
      </footer>
    </>
  );
}
