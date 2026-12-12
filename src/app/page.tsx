import Link from "next/link";
import ProjectGallery from "@/components/Portfolio/ProjectGallery";
import { skillGroups } from "@/data/skills";
import { formatEmploymentDuration, getCompletedEmploymentMonths, professionalIdentity } from "@/lib/profile";

export const dynamic = "force-dynamic";

export default function Home() {
  const productionExperienceDuration = formatEmploymentDuration(getCompletedEmploymentMonths());
  const homeExpertiseGroups = skillGroups.filter((group) => group.featuredOnHome);

  return (
    <main className="portfolio-main home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">{professionalIdentity}</p>
          <h1>
            Full Stack Developer. <em>Building reliable software.</em>
          </h1>
          <p className="lead">
            I&apos;m Arnab Ghosh. I build full-stack products and practical Generative AI projects, with professional experience across enterprise applications, APIs, and backend data.
          </p>
          <div className="button-row">
            <Link className="action-button action-button--green" href="/projects">
              See selected work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="action-button" href="/contact">
              Let&apos;s connect
            </Link>
          </div>
        </div>
        <div className="organic-art" aria-label="Abstract botanical AG illustration">
          <span className="organic-art__tag organic-art__tag--top">React · Next.js</span>
          <span className="organic-art__tag organic-art__tag--side">Python</span>
          <span className="organic-art__tag organic-art__tag--bottom">SQLite · LLMs</span>
          <div className="organic-art__ring" aria-hidden="true" />
          <strong aria-hidden="true">AG</strong>
          <div className="organic-art__caption">
            <span>Ideas into interfaces</span>
            <span>Portfolio / 2026</span>
          </div>
        </div>
      </section>

      <section className="fact-strip" aria-label="Profile facts">
        <div>
          <span>Education</span>
          <strong>B.Tech · Computer Science &amp; Engineering</strong>
        </div>
        <div>
          <span>Focus</span>
          <strong>Full-stack Development &amp; Generative AI</strong>
        </div>
        <div>
          <span>Location</span>
          <strong>Arambagh · West Bengal</strong>
        </div>
      </section>

      <section className="content-section home-featured-section" aria-labelledby="home-featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Featured project · 01</p>
            <h2 id="home-featured-title">Kanai — Personal AI Companion</h2>
          </div>
        </div>
        <ProjectGallery featuredOnly kanaiOnly />
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Work / 02</p>
            <h2>Selected Projects</h2>
          </div>
          <Link className="text-link" href="/projects">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ProjectGallery featuredOnly excludeKanai />
      </section>

      <section className="content-section home-expertise" aria-labelledby="home-expertise-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Technical expertise</p>
            <h2 id="home-expertise-title">Technical Expertise</h2>
            <p className="home-expertise__description">
              My technical experience spans full-stack projects, production enterprise systems, backend data investigation, and practical Generative AI work.
            </p>
          </div>
        </div>
        <div className="home-expertise__grid">
          {homeExpertiseGroups.map((group, index) => (
            <article className="home-expertise__item" key={group.title}>
              <span className="home-expertise__number">{String(index + 1).padStart(2, "0")}</span>
              <div className="home-expertise__content">
                <p className="home-expertise__classification">{group.classification}</p>
                <h3>{group.title}</h3>
                <p className="home-expertise__copy">{group.description}</p>
                <ul className="home-expertise__tags" aria-label={`${group.title} technologies`}>
                  {group.skills.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                {group.related?.[0] && <Link className="home-expertise__related" href={group.related[0].href}>Related: {group.related[0].label} <span aria-hidden="true">↗</span></Link>}
              </div>
            </article>
          ))}
        </div>
        <Link className="text-link home-expertise__link" href="/skills">
          Explore all technical skills <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="home-experience content-section" aria-labelledby="home-experience-title">
        <header className="section-heading home-experience__heading">
          <div>
            <p className="eyebrow">Engineering in production</p>
            <h2 id="home-experience-title">Enterprise experience, applied to engineering.</h2>
            <p className="home-experience__description">
              My Full Stack Developer role gives me practical context for debugging application behaviour, analysing APIs and data, and collaborating with development and QA teams across an enterprise system.
            </p>
          </div>
          <Link className="text-link" href="/about#experience-title">
            Explore my experience <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <p className="home-experience__tenure">{productionExperienceDuration} in a production enterprise environment</p>
      </section>

      <section className="home-bottom-callout">
        <div>
          <p className="eyebrow">A little more</p>
          <h2>Full-stack development with production insight.</h2>
          <p className="home-about-preview__copy">
            I build full-stack applications and explore Generative AI, informed by hands-on experience with enterprise systems, APIs, and real user needs.
          </p>
        </div>
        <Link className="action-button action-button--green" href="/about">
          Read my story <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="home-contact__copy">
          <p className="eyebrow">Let&apos;s connect</p>
          <h2 id="home-contact-title">Let&apos;s Connect</h2>
          <p>
            Contact me about Full Stack Developer opportunities, software projects, or Generative AI applications.
          </p>
        </div>
        <div className="home-contact__actions" aria-label="Contact and professional links">
          <a className="action-button action-button--green" href="mailto:arnabghoshdev0@gmail.com">Send an Email <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="https://www.linkedin.com/in/arnabghoshdev/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="https://github.com/arnabghoshdev" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="/Arnab%20Ghosh%20Resume.pdf" download="Arnab Ghosh Resume.pdf">View Résumé <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
  );
}
