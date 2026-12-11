import type { Metadata } from "next";
import certificates from "@/Certificates.json";

export const metadata: Metadata = {
  title: "About",
  description:
    "Arnab Ghosh’s career story: production application support, customer-facing problem-solving, software projects, education and ongoing Generative AI learning.",
  openGraph: {
    title: "About Arnab Ghosh | Software Engineering & Application Support",
    description:
      "A Computer Science graduate building on production support experience through practical software engineering and Generative AI projects.",
  },
};

const experience = [
  {
    company: "Production application support",
    role: "L1 Engineer",
    period: "February 2026 – Present",
    summary:
      "Production and application support across multiple modules of a school ERP ecosystem, working with users, development, and QA teams to investigate issues and validate fixes.",
    points: [
      "Investigate, reproduce, troubleshoot, and resolve application and website issues across modules.",
      "Resolve around 25 support tickets on a typical day; personal best: 67 in one day.",
      "Investigate backend data discrepancies with SQL and MongoDB; test REST APIs with Postman, Swagger, and browser Developer Tools.",
      "Review application logs to support incident investigation and root-cause analysis.",
      "Execute existing JavaScript operational scripts for student-data migration between school branches.",
      "Troubleshoot camera, image-capture, QR-scanning, account-access, and Microsoft Teams credential issues.",
      "Prepare investigation reports and collaborate with development and QA to escalate defects and validate resolutions.",
      "Use Vector, Strapi CMS, and VS Code in operational workflows; share cross-module knowledge with teammates.",
    ],
    tools: ["SQL", "MongoDB", "Postman", "Swagger", "Developer Tools", "Vector", "Strapi", "VS Code"],
  },
  {
    company: "Realme (LTM Mobile)",
    role: "Customer Advisor",
    period: "January 2025 – May 2025",
    summary:
      "A customer-facing role that built the communication and practical troubleshooting habits I now use in technical support.",
    points: [
      "Assisted more than 20 customers daily with product questions and technical concerns.",
      "Provided product guidance, recommendations, and after-sales support.",
      "Helped customers understand smartphone features and resolve common technical issues.",
      "Coordinated with backend and service teams to address customer concerns.",
      "Maintained operational, customer-service, and inventory records.",
    ],
    tools: ["Customer communication", "Technical troubleshooting", "Service coordination"],
  },
];

const learning = [
  { title: "Python for Generative AI", status: "Completed" },
  { title: "Fundamentals of Generative AI", status: "Completed" },
  { title: "LangChain Developer Course", status: "In progress" },
];

const learningTopics = [
  "LLM application development",
  "Retrieval-Augmented Generation fundamentals",
  "AI application architecture",
  "Practical AI application work through Project Kanai",
];

const principles = [
  "Understand the problem before implementing a solution.",
  "Build software that is reliable and maintainable.",
  "Keep the user experience meaningful and clear.",
  "Learn continuously through practical implementation.",
  "Investigate issues with curiosity and a structured approach.",
];

export default function AboutPage() {
  return (
    <main className="portfolio-main inner-page">
      <header className="page-heading">
        <p className="eyebrow">About / 03</p>
        <h1>Software engineering informed by production support.</h1>
        <p className="lead">
          I support production applications and build software projects with a focus on clear problem-solving and reliable implementation.
        </p>
      </header>

      <section className="about-intro content-section" aria-labelledby="about-story-title">
        <div>
          <p className="eyebrow">About me</p>
          <h2 id="about-story-title">About me</h2>
        </div>
        <div className="about-intro__copy">
          <p>
            I&apos;m a Computer Science and Engineering graduate with professional experience in application support, technical troubleshooting, and customer-facing problem-solving, alongside a strong interest in software engineering and artificial intelligence.
          </p>
          <p>
            Supporting production applications has shown me how software behaves in real environments: API failures, database inconsistencies, and issues that reach users. I work through those problems by gathering context, reproducing what happened, and communicating clear findings.
          </p>
          <p>
            Alongside my professional responsibilities, I build full-stack applications and explore Generative AI. I focus on software that is reliable, maintainable, and useful to the people who depend on it.
          </p>
        </div>
      </section>

      <section className="content-section experience-section" aria-labelledby="experience-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Career history</p>
            <h2 id="experience-title">Professional Experience</h2>
          </div>
          <span className="experience-section__count">02 roles</span>
        </div>
        <div className="experience-timeline">
          {experience.map((item, index) => (
            <article className="experience-entry" key={item.company}>
              <div className="experience-entry__marker" aria-hidden="true">0{index + 1}</div>
              <div className="experience-entry__main">
                <div className="experience-entry__heading">
                  <div>
                    <p className="eyebrow">{item.company}</p>
                    <h3>{item.role}</h3>
                  </div>
                  <span className="experience-entry__period">{item.period}</span>
                </div>
                <p className="experience-entry__summary">{item.summary}</p>
                {index === 0 && (
                  <div className="experience-metrics" aria-label="Support work summary">
                    <div><strong>~25</strong><span>tickets on a typical day</span></div>
                    <div><strong>67</strong><span>tickets resolved in one day</span></div>
                    <div><strong>Cross-module</strong><span>production support</span></div>
                  </div>
                )}
                <ul className="experience-entry__points">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="experience-entry__tools" aria-label="Tools and skills used">
                  {item.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-lower-grid content-section">
        <div className="about-panel">
          <p className="eyebrow">Education</p>
          <h2 className="subsection-heading">Computer Science &amp; Engineering</h2>
          <div className="education-item">
            <h3>Bachelor of Technology</h3>
            <p>JIS University · Kolkata, India</p>
            <p>September 2020 – June 2024 · CGPA 8.3 / 10</p>
          </div>
          <div className="education-item">
            <h3>Higher Secondary · Science</h3>
            <p>Dhamsa P. C. Sen Institution · August 2018 – February 2020</p>
            <p>80%</p>
          </div>
          <a className="text-link about-panel__link" href="/Arnab%20Ghosh%20Resume.pdf" download="Arnab Ghosh Resume.pdf">
            Download résumé <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="about-panel learning-panel">
          <p className="eyebrow">Current learning journey</p>
          <h2 className="subsection-heading">Current Learning</h2>
          <div className="learning-courses">
            {learning.map((item) => (
              <div className="learning-course" key={item.title}>
                <span>{item.title}</span>
                <span className={`learning-status${item.status === "Completed" ? " learning-status--complete" : ""}`}>{item.status}</span>
              </div>
            ))}
          </div>
          <p className="learning-panel__label">Exploring through hands-on work</p>
          <ul className="learning-topic-list">
            {learningTopics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </div>
      </section>

      <section className="content-section principles-section" aria-labelledby="principles-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Engineering philosophy</p>
            <h2 id="principles-title">Engineering Principles</h2>
          </div>
        </div>
        <ul className="principles-list">
          {principles.map((principle, index) => (
            <li key={principle}><span>0{index + 1}</span>{principle}</li>
          ))}
        </ul>
      </section>

      <section className="content-section certificates-section" aria-labelledby="certificates-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Additional study</p>
            <h2 id="certificates-title">Courses and certificates.</h2>
          </div>
        </div>
        <ul className="certificate-list">
          {certificates.map((certificate) => <li key={certificate.name}>{certificate.name}</li>)}
        </ul>
      </section>
    </main>
  );
}
