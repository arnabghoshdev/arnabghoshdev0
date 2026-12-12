import Link from "next/link";
import type { Metadata } from "next";
import { Laptop } from "lucide-react";
import { skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Engineering & Technical Skills",
  description:
    "Full Stack Developer skills across frontend and backend engineering, databases, Generative AI, software tools, and enterprise application reliability.",
  openGraph: {
    title: "Technical Skills | Arnab Ghosh",
    description:
      "A categorized view of Arnab Ghosh’s full-stack development, software engineering, Generative AI projects, and professional enterprise experience.",
  },
};

const classifications = [
  { label: "Professional Experience", description: "Applied in production enterprise applications." },
  { label: "Hands-on Project Experience", description: "Implemented in personal software projects." },
  { label: "Currently Learning", description: "Being developed through study and practice." },
];

export default function SkillsPage() {
  return (
    <main className="portfolio-main inner-page skills-page">
      <header className="page-heading">
        <p className="eyebrow">Engineering / 02</p>
        <h1>Technical Skills</h1>
        <p className="lead">
          Tools and concepts grouped by where I have applied them. LangChain and RAG are part of my current learning; Kanai uses direct provider SDK integrations.
        </p>
      </header>

      <section className="skill-classification" aria-label="Experience classifications">
        {classifications.map((item, index) => (
          <div key={item.label}>
            <span>0{index + 1}</span>
            <strong>{item.label}</strong>
            <p>{item.description}</p>
          </div>
        ))}
      </section>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <section className={`skill-group${group.learningSkills ? " skill-group--learning" : ""}`} key={group.title}>
              <div className="skill-group__head">
                <span className="skill-group__icon"><Icon size={17} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="skill-group__number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="skill-group__classification">{group.classification}</p>
              <h2>{group.title}</h2>
              <p className="skill-group__description">{group.description}</p>
              <div className="skill-tags" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
              {group.learningSkills && (
                <div className="skill-group__learning">
                  <p>Currently Learning</p>
                  <div className="skill-tags" aria-label="Currently learning">
                    {group.learningSkills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              )}
              {group.related && (
                <div className="skill-group__related" aria-label="Related work">
                  {group.related.map((item) => <Link href={item.href} key={item.href + item.label}>{item.label}<span aria-hidden="true">↗</span></Link>)}
                </div>
              )}
            </section>
          );
        })}
      </div>
      <p className="skills-note"><Laptop size={15} strokeWidth={1.7} aria-hidden="true" /> Skill categories describe context, not a proficiency score.</p>
    </main>
  );
}
