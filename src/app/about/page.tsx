import type { Metadata } from "next";
import certificates from "@/Certificates.json";
import { currentEmployment } from "@/lib/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Arnab Ghosh, a Full Stack Developer with enterprise application experience and hands-on software and Generative AI projects.",
  openGraph: {
    title: "About Arnab Ghosh | Full Stack Developer",
    description:
      "A Full Stack Developer combining software projects, enterprise application experience, and Generative AI exploration.",
  },
};

const experience = [
  {
    company: currentEmployment.company,
    role: currentEmployment.role,
    period: "11 February 2026 – Present",
    employment: `${currentEmployment.employmentType} · ${currentEmployment.location}`,
    category: currentEmployment.category,
    summary:
      "Work within a production school ERP ecosystem, investigating application behaviour across frontend interfaces, backend data, REST APIs, and connected modules. Collaborate with development and QA teams to reproduce issues, document findings, and validate fixes that support application reliability and user experience.",
    points: [
      "Investigate and troubleshoot application and website issues across multiple enterprise modules.",
      "Analyse behaviour across frontend interfaces, REST APIs, backend systems, and databases.",
      "Validate backend data and investigate inconsistencies using SQL and MongoDB.",
      "Test REST API requests and responses with Postman, Swagger, and browser Developer Tools; review application logs to support root-cause investigations.",
      "Execute existing JavaScript-based operational scripts for student-data migration between school branches.",
      "Investigate camera integration, image capture, QR scanning, authentication, and account-access issues.",
      "Collaborate with development and QA teams to reproduce defects, share findings, and validate application fixes.",
      "Prepare technical investigation reports and share cross-module application knowledge.",
      "Handle approximately 25 technical investigations and resolutions on a typical day.",
    ],
    tools: ["JavaScript", "SQL", "MongoDB", "REST APIs", "Postman", "Swagger", "Browser Developer Tools", "Vector", "Strapi CMS", "VS Code"],
  },
  {
    company: "Realme (LTM Mobile)",
    role: "Customer Advisor",
    period: "January 2025 – May 2025",
    summary:
      "A customer-facing role that strengthened my understanding of user needs, communication, practical problem-solving, and customer experience.",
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
        <h1>Building software with real-world production insight.</h1>
        <p className="lead">
          I&apos;m a Full Stack Developer combining modern software development, hands-on production application experience, and Generative AI to build reliable, scalable, and meaningful digital solutions.
        </p>
      </header>

      <section className="about-intro content-section" aria-labelledby="about-story-title">
        <div>
          <p className="eyebrow">About me</p>
          <h2 id="about-story-title">About me</h2>
        </div>
        <div className="about-intro__copy">
          <p>
            I&apos;m a Computer Science and Engineering graduate and Full Stack Developer at Runtime Solutions (P) Ltd., with hands-on experience working across enterprise application ecosystems, backend data operations, API troubleshooting, and production environments.
          </p>
          <p>
            My professional experience gives me practical insight into how software behaves beyond development environments — from API interactions and database integrity to application reliability, debugging, and real-world user requirements.
          </p>
          <p>
            I build full-stack applications using modern web technologies and explore Generative AI through hands-on projects. My approach combines structured problem-solving, maintainable software architecture, and user-focused implementation.
          </p>
          <p>
            I&apos;m particularly interested in building intelligent, reliable applications that solve meaningful real-world problems.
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
                <span className="experience-entry__period">
                  {item.period}
                  {item.employment && <small>{item.employment}</small>}
                </span>
                </div>
              {item.category && <p className="experience-entry__category">{item.category}</p>}
                <p className="experience-entry__summary">{item.summary}</p>
                {index === 0 && (
                  <div className="experience-metrics" aria-label="Professional experience highlights">
                    <div><strong>67</strong><span>technical issues resolved in a single day</span></div>
                    <div><strong>~25</strong><span>daily technical investigations and resolutions</span></div>
                    <div><strong>Cross-module</strong><span>enterprise application experience</span></div>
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
