import Image from "next/image";
import Link from "next/link";

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  features: string[];
  technologies: string[];
  tone: string;
  screenshot?: string;
  screenshotAlt?: string;
  github?: string;
  demo?: string;
  featured?: boolean;
  decisions?: string[];
  considerations?: string[];
  roadmap?: string[];
};

export const projects: PortfolioProject[] = [
  {
    title: "Kanai",
    category: "Python · Generative AI · LLM application",
    description:
      "A Python CLI companion that connects to Gemini, OpenAI, or Ollama and stores conversations in SQLite.",
    overview:
      "Kanai is a command-line conversational AI application. A provider factory selects Gemini, OpenAI, or Ollama from environment settings, while conversation IDs, messages, and timestamps are stored in a local SQLite database. Its conversational style is inspired by the Madhav–Arjun philosophy of guidance and companionship. Kanai is an AI companion, not a representation of a divine being.",
    problem:
      "Keep one command-line conversation flow across different model providers and allow people to continue saved conversations later.",
    features: [
      "Start, list, resume, clear, and delete conversations from the CLI.",
      "Create UUID conversation IDs and persist messages and timestamps in SQLite.",
      "Select Gemini, OpenAI, or Ollama through a provider factory.",
      "Configure provider credentials, model names, and Ollama URL through environment settings.",
      "Send saved conversation history with a personalized system instruction.",
    ],
    decisions: [
      "Separate CLI orchestration, shared prompt and configuration, provider adapters, and conversation storage into distinct modules.",
      "Use a common LLMProvider interface and factory to select a provider from runtime configuration.",
      "Keep conversation data in local SQLite tables with conversation IDs, messages, timestamps, and a cascading foreign key.",
      "Load provider credentials and model settings from environment variables rather than hardcoding them in application code.",
    ],
    considerations: [
      "Provider SDKs use different request formats, so each adapter prepares the shared conversation and system instruction for its provider.",
      "Conversation history is retrieved from SQLite and passed to the selected provider for each reply, enabling saved sessions to resume.",
    ],
    roadmap: [
      "Web-based conversational interface",
      "Long-term intelligent memory",
      "Retrieval-Augmented Generation",
      "Document understanding",
      "Tool integration",
      "Advanced personalization",
    ],
    technologies: ["Python", "OpenAI API", "Google Gemini API", "Ollama", "SQLite", "python-dotenv"],
    tone: "sage",
    github: "https://github.com/arnabghoshdev/Kanai",
    featured: true,
  },
  {
    title: "EazyBuy",
    category: "Full-stack · E-commerce",
    description: "A storefront with product discovery, accounts, and checkout.",
    overview:
      "A full-stack shopping experience with a browsable catalog and the account and payment flows needed to complete a purchase.",
    problem:
      "Bring product discovery, account access, and checkout together in one straightforward shopping flow.",
    features: ["Product storefront and cart", "Account and payment flows", "Image uploads for product content"],
    technologies: ["Next.js", "React", "MongoDB", "Stripe", "JWT", "Cloudinary"],
    tone: "rose",
    screenshot: "/eazybuy.png",
    github: "https://github.com/arnabghoshdev/EazyBuy",
    demo: "https://eazybuy-ag.vercel.app/",
    featured: true,
  },
  {
    title: "VibeCheck",
    category: "Natural language processing",
    description: "A visual sentiment summary for YouTube comments.",
    overview:
      "VibeCheck classifies YouTube comments as positive, neutral, or negative and presents the sentiment distribution in a simple chart.",
    problem:
      "Reading a large comment thread one message at a time makes it hard to see the overall tone of a discussion.",
    features: ["Comment sentiment classification", "Positive, neutral, and negative categories", "Chart-based summary"],
    technologies: ["JavaScript", "Node.js", "VADER"],
    tone: "periwinkle",
    screenshot: "/vibecheck.png",
    github: "https://github.com/arnabghoshdev/VibeCheck",
    featured: true,
  },
  {
    title: "ShadowConnect",
    category: "Full-stack · Messaging",
    description: "A place to receive anonymous feedback.",
    overview:
      "A web application that lets a person receive anonymous messages through an account-based experience.",
    problem:
      "Give people a simple way to invite candid messages while keeping the sender’s identity private.",
    features: ["Account sign-in and registration", "Anonymous message inbox", "Message and session storage"],
    technologies: ["Next.js", "NextAuth.js", "MongoDB", "Mongoose", "bcryptjs"],
    tone: "sage",
    screenshot: "/shadowconnect.png",
    github: "https://github.com/arnabghoshdev/ShadowConnect",
    demo: "https://shadowconnect.vercel.app/",
    featured: true,
  },
  {
    title: "Music Academy",
    category: "Web interface",
    description: "A course discovery interface for a music school.",
    overview:
      "A Next.js interface that introduces a music academy and presents its featured courses.",
    problem:
      "Help prospective learners find a course and understand what a music program offers from its landing page.",
    features: ["Academy landing page", "Featured course cards", "Course and contact navigation"],
    technologies: ["Next.js", "TypeScript", "React", "CSS"],
    tone: "peach",
    screenshot: "/musicacademy.png",
    github: "https://github.com/arnabghoshdev/music-school",
    demo: "https://music-school-beige.vercel.app/",
    featured: true,
  },
  {
    title: "Game of Life",
    category: "Browser simulation",
    description: "An interactive Conway’s Game of Life grid.",
    overview:
      "A browser simulation with a cell grid and controls to start, clear, randomize, or load a named pattern.",
    problem:
      "Make a cellular automaton easier to explore through direct, visual interaction.",
    features: ["Editable cell grid", "Start, clear, and random controls", "Named pattern input"],
    technologies: ["JavaScript", "HTML", "CSS"],
    tone: "mint",
    screenshot: "/gameoflife.png",
    github: "https://github.com/arnabghoshdev/Game-of-Life",
    demo: "https://arnabghoshdev.github.io/Game-of-Life",
  },
  {
    title: "JavaScript Projects Collection",
    category: "Frontend Engineering · Technical Experiments",
    description:
      "Browser-based JavaScript experiments covering DOM manipulation, events, application logic, and interactive interfaces.",
    overview:
      "Twelve small browser projects explore JavaScript fundamentals, DOM manipulation, event-driven programming, interactive interfaces and application logic.",
    problem:
      "Build practical experience with core browser technologies through a varied set of focused experiments.",
    features: [
      "JavaScript fundamentals",
      "DOM manipulation",
      "Event-driven programming",
      "Interactive user interfaces",
      "Browser-based application logic",
    ],
    technologies: ["JavaScript", "HTML5", "CSS3", "DOM API"],
    tone: "sage",
    screenshot: "/javascript-projects.png",
    screenshotAlt: "Screenshot of the JavaScript Projects Collection website, showing its interactive project list.",
    github: "https://github.com/arnabghoshdev/javascript-projects",
    demo: "https://arnabghoshdev.github.io/javascript-projects/",
  },
];

type ProjectGalleryProps = { featuredOnly?: boolean; kanaiOnly?: boolean; excludeKanai?: boolean };

const kanaiHighlights = [
  "Gemini, OpenAI, and Ollama integrations",
  "SQLite history with UUIDs and timestamps",
  "Create, list, resume, clear, and delete CLI conversations",
  "Provider and model settings loaded from the environment",
];

function KanaiArchitecture({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`kanai-architecture${compact ? " kanai-architecture--compact" : ""}`}
      role="img"
      aria-label="Implemented Kanai architecture: Python CLI, application core with conversation orchestration and system instructions, provider factory, Gemini, OpenAI and Ollama adapters, and a conversation memory layer backed by SQLite"
    >
      <div className="kanai-architecture__flow">
        <div className="kanai-architecture__node">
          <span>01 · Interface</span>
          <strong>Python CLI</strong>
          <small>app/main.py</small>
        </div>
        <span className="kanai-architecture__arrow" aria-hidden="true">→</span>
        <div className="kanai-architecture__node">
          <span>02 · Application core</span>
          <strong>Conversation orchestration</strong>
          <small>System instruction · history · app/main.py</small>
        </div>
        <span className="kanai-architecture__arrow" aria-hidden="true">→</span>
        <div className="kanai-architecture__node">
          <span>03 · Provider factory</span>
          <strong>Model selection</strong>
          <small>Environment configuration</small>
        </div>
        <span className="kanai-architecture__arrow" aria-hidden="true">→</span>
        <div className="kanai-architecture__providers">
          <span>04 · Provider adapters</span>
          <div><strong>Gemini</strong><strong>OpenAI</strong><strong>Ollama</strong></div>
        </div>
      </div>
      <div className="kanai-architecture__memory-lane">
        <span className="kanai-architecture__memory-connection">Conversation continuity ↕ Application core</span>
        <div className="kanai-architecture__memory-node">
          <span>05 · Memory</span>
          <strong>ConversationMemory</strong>
          <small>Create · resume · retrieve · clear · delete</small>
        </div>
        <span className="kanai-architecture__arrow" aria-hidden="true">→</span>
        <div className="kanai-architecture__memory-node">
          <span>06 · Persistence</span>
          <strong>SQLite</strong>
          <small>Conversation IDs · messages · timestamps</small>
        </div>
      </div>
    </div>
  );
}

function ProjectPreview({ project, showArchitecture, priority = false }: { project: PortfolioProject; showArchitecture: boolean; priority?: boolean }) {
  if (project.screenshot) {
    return (
      <div className={`project-card__preview project-card__preview--${project.tone}`}>
        <div className="project-card__browser">
          <div className="project-card__browser-bar" aria-hidden="true">
            <span className="project-card__browser-controls"><i /><i /><i /></span>
            <span className="project-card__browser-address">PROJECT PREVIEW</span>
            <span className="project-card__browser-mark">AG</span>
          </div>
          <div className="project-card__browser-window">
            <Image
              src={project.screenshot}
              alt={project.screenshotAlt ?? `${project.title} project preview`}
              fill
              priority={priority}
              sizes="(max-width: 620px) 88vw, (max-width: 900px) 52vw, 48vw"
              className="project-card__screenshot"
            />
          </div>
        </div>
      </div>
    );
  }

  if (showArchitecture) return <KanaiTerminalPreview />;
  return (
    <div className="kanai-project-art" role="img" aria-label="Kanai personal AI companion project illustration">
      <span className="kanai-project-art__orb kanai-project-art__orb--one" aria-hidden="true" />
      <span className="kanai-project-art__orb kanai-project-art__orb--two" aria-hidden="true" />
      <p>PERSONAL AI COMPANION</p>
      <strong>Kanai</strong>
      <span>Python · LLM APIs · SQLite</span>
    </div>
  );
}

function KanaiTerminalPreview() {
  return (
    <div className="kanai-terminal" role="img" aria-label="Documented Kanai command-line flow: launch the app, start a conversation, then save conversation history in SQLite">
      <div className="kanai-terminal__bar">
        <span className="kanai-terminal__controls" aria-hidden="true"><i /><i /><i /></span>
        <span className="kanai-terminal__title">python -m app.main</span>
        <span className="kanai-terminal__status"><i aria-hidden="true" /> Active Development</span>
      </div>
      <div className="kanai-terminal__screen" aria-hidden="true">
        <p className="kanai-terminal__command"><span>$</span> python -m app.main</p>
        <p className="kanai-terminal__output">Kanai is awake!<br />Your personal AI companion is ready.</p>
        <p className="kanai-terminal__label">Choose an option:</p>
        <div className="kanai-terminal__menu">
          <span><b>1</b> Resume a conversation</span>
          <span><b>2</b> Start a new conversation</span>
          <span><b>3</b> Exit</span>
        </div>
        <p className="kanai-terminal__choice"><span>Your choice:</span> 2</p>
        <p className="kanai-terminal__success">Started a new conversation.</p>
      </div>
      <div className="kanai-terminal__memory">
        <span>Conversation history is stored locally</span>
        <strong>SQLite <i aria-hidden="true">·</i> data/kanai.db</strong>
      </div>
      <span className="kanai-terminal__caption">DOCUMENTED CLI FLOW · README</span>
    </div>
  );
}

function ProjectLinks({ project, includeExplore = false }: { project: PortfolioProject; includeExplore?: boolean }) {
  return (
    <div className="project-card__links" aria-label={`${project.title} links`}>
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer">
          Source Code <span aria-hidden="true">↗</span>
        </a>
      )}
      {includeExplore && (
        <Link href={`/projects#${projectSlug(project.title)}`}>
          Explore project <span aria-hidden="true">↗</span>
        </Link>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer">
          Live Demo <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function projectSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function ProjectGallery({ featuredOnly = false, kanaiOnly = false, excludeKanai = false }: ProjectGalleryProps) {
  const visibleProjects = kanaiOnly
    ? projects.filter((project) => project.title === "Kanai")
    : featuredOnly
      ? projects.filter((project) => project.featured && (!excludeKanai || project.title !== "Kanai")).slice(0, 5)
      : projects;

  if (!featuredOnly && !kanaiOnly) {
    const kanai = visibleProjects.find((project) => project.title === "Kanai");
    const cardTitles = ["EazyBuy", "VibeCheck", "ShadowConnect", "Music Academy"];
    const featuredCards = visibleProjects.filter((project) => cardTitles.includes(project.title));
    const collection = visibleProjects.find((project) => project.title === "JavaScript Projects Collection");
    const moreProjects = visibleProjects.filter((project) => ["Currency Converter", "Game of Life"].includes(project.title));

    return (
      <div className="work-projects">
        {kanai && (
          <section className="work-projects__flagship" aria-labelledby="flagship-project-title">
            <header className="work-projects__section-heading"><p className="eyebrow" id="flagship-project-title">Flagship Project</p></header>
            <ProjectCard project={kanai} index={0} featuredOnly={false} excludeKanai={false} detailedCaseStudy />
          </section>
        )}
        <section className="work-projects__selected" aria-labelledby="selected-projects-title">
          <header className="work-projects__section-heading"><p className="eyebrow" id="selected-projects-title">Selected Projects</p></header>
          <div className="project-grid project-grid--featured work-projects__featured">
            {featuredCards.map((project, index) => <ProjectCard key={project.title} project={project} index={index} featuredOnly excludeKanai workPage />)}
          </div>
        </section>
        <section className="work-projects__more" aria-labelledby="engineering-playground-title">
          <header className="work-projects__more-heading">
            <p className="eyebrow">Engineering Playground</p>
            <h2 id="engineering-playground-title">Independent browser projects.</h2>
          </header>
          {collection && (
            <div className="project-grid project-grid--featured work-projects__collection">
              <ProjectCard project={collection} index={0} featuredOnly excludeKanai workPage fullWidth showTechnicalFocus />
            </div>
          )}
          <ol className="work-project-list" start={7}>
            {moreProjects.map((project) => <WorkProjectRow key={project.title} project={project} />)}
          </ol>
        </section>
      </div>
    );
  }

  return (
    <div className={`project-grid project-grid--featured${kanaiOnly ? " project-grid--kanai-feature" : ""}`}>
      {visibleProjects.map((project, index) => (
        <ProjectCard
          key={project.title}
          project={project}
          index={index}
          featuredOnly={featuredOnly}
          excludeKanai={excludeKanai}
        />
      ))}
    </div>
  );
}

function ProjectCard({ project, index, featuredOnly, excludeKanai, workPage = false, fullWidth = false, showTechnicalFocus = false, detailedCaseStudy = false }: {
  project: PortfolioProject;
  index: number;
  featuredOnly: boolean;
  excludeKanai: boolean;
  workPage?: boolean;
  fullWidth?: boolean;
  showTechnicalFocus?: boolean;
  detailedCaseStudy?: boolean;
}) {
  const widthClass = fullWidth
    ? " project-card--full"
    : featuredOnly && excludeKanai
      ? ["EazyBuy", "Music Academy"].includes(project.title) ? " project-card--wide" : " project-card--narrow"
      : index % 2 === 1 ? " project-card--wide" : " project-card--narrow";

  return (
    <article
      id={projectSlug(project.title)}
      className={`project-card project-card--${project.tone}${index === 0 && project.title === "Kanai" ? " project-card--kanai" : ""}${widthClass}${workPage ? " project-card--work" : ""}`}
    >
      <ProjectPreview
        project={project}
        showArchitecture={featuredOnly || project.title === "Kanai"}
        priority={featuredOnly && excludeKanai && index === 0}
      />
      <div className="project-card__body">
        <div>
          <p className="project-card__category">{project.category}</p>
          {project.title === "Kanai" && !featuredOnly && <span className="project-card__status">Active development · Python CLI implemented</span>}
          <h3>{project.title === "Kanai" ? "Kanai — Personal AI Companion" : project.title}</h3>
          <p>{project.description}</p>
        </div>
      </div>
      <div className="project-card__content">
        {featuredOnly ? (
          <>
            {project.title === "Kanai" && (
              <>
                <p className="project-card__note">Inspired by the Madhav–Arjun philosophy of guidance and companionship. Kanai is an AI companion, not a representation of a divine being.</p>
                <ul className="project-card__highlights" aria-label="Implemented Kanai capabilities">
                  {kanaiHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </>
            )}
            {showTechnicalFocus && (
              <ul className="project-card__focus" aria-label="Technical focus">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            )}
            <div className="project-card__technologies" aria-label="Technologies">
              {project.technologies.slice(0, project.title === "Kanai" ? 6 : project.technologies.length).map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <ProjectLinks project={project} includeExplore />
            {workPage && project.title !== "Kanai" && <ProjectDetails project={project} />}
          </>
        ) : (
          <>
            {detailedCaseStudy && project.title === "Kanai" ? (
              <KanaiCaseStudy project={project} />
            ) : (
              <>
                <p className="project-card__overview">{project.overview}</p>
                <div className="project-card__detail-grid">
                  <div><h4>Problem Statement</h4><p>{project.problem}</p></div>
                  <div><h4>Implemented Features</h4><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
                </div>
                <div className="project-card__technologies" aria-label="Technology stack">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <ProjectLinks project={project} includeExplore={workPage} />
              </>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function KanaiCaseStudy({ project }: { project: PortfolioProject }) {
  return (
    <div className="project-card__case-study">
      <section className="project-card__case-section">
        <h4>Project Overview</h4>
        <p>{project.overview}</p>
      </section>
      <section className="project-card__case-section">
        <h4>Problem Statement</h4>
        <p>{project.problem}</p>
      </section>
      <section className="project-card__case-section">
        <h4>Implemented Features</h4>
        <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      </section>
      <section className="project-card__architecture-section" aria-labelledby="kanai-architecture-title">
        <div className="project-card__subheading">
          <div><p className="eyebrow">Implemented</p><h4 id="kanai-architecture-title">System Architecture</h4></div>
          <span>Current system</span>
        </div>
        <KanaiArchitecture />
      </section>
      <section className="project-card__case-section">
        <h4>Engineering Decisions</h4>
        <ul>{(project.decisions ?? []).map((decision) => <li key={decision}>{decision}</li>)}</ul>
      </section>
      <section className="project-card__case-section">
        <h4>Technical Challenges</h4>
        <ul>{(project.considerations ?? []).map((consideration) => <li key={consideration}>{consideration}</li>)}</ul>
      </section>
      <section className="project-card__case-section project-card__case-section--stack">
        <h4>Technology Stack</h4>
        <div className="project-card__technologies" aria-label="Technology stack">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
      </section>
      <section className="project-roadmap" aria-labelledby="kanai-roadmap-title">
        <div className="project-card__subheading">
          <div><p className="eyebrow">Planned, not implemented</p><h4 id="kanai-roadmap-title">Future Roadmap</h4></div>
          <span>Roadmap</span>
        </div>
        <div className="project-card__technologies">
          {(project.roadmap ?? []).map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>
      <section className="project-card__case-section project-card__case-section--repository">
        <h4>GitHub Repository</h4>
        <ProjectLinks project={project} includeExplore />
      </section>
    </div>
  );
}

function WorkProjectRow({ project }: { project: PortfolioProject }) {
  return (
    <li id={projectSlug(project.title)} className="work-project-row">
      <span className="work-project-row__number" aria-hidden="true" />
      <div className="work-project-row__main">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <span className="work-project-row__category">{project.category}</span>
      <div className="work-project-row__links">
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo<span aria-hidden="true">↗</span></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer">Code<span aria-hidden="true">↗</span></a>}
      </div>
      <ProjectDetails project={project} />
    </li>
  );
}

function ProjectDetails({ project }: { project: PortfolioProject }) {
  return (
    <details className="work-project-details">
      <summary>Details <span aria-hidden="true">＋</span></summary>
      <div className="work-project-details__body">
        <p>{project.overview}</p>
        <h4>Problem</h4><p>{project.problem}</p>
        <h4>Implemented</h4><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <div className="project-card__technologies" aria-label="Technologies">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
      </div>
    </details>
  );
}
