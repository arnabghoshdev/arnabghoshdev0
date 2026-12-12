import type { Metadata } from "next";
import ProjectGallery from "@/components/Portfolio/ProjectGallery";

export const metadata: Metadata = {
  title: "Software Projects",
  description:
    "Explore Full Stack Developer Arnab Ghosh’s software projects: Kanai, full-stack web applications, and interactive browser experiments, with implementation notes and links.",
  openGraph: {
    title: "Software Projects | Arnab Ghosh",
    description:
      "Full-stack and Generative AI projects with their objectives, technologies, implemented features, repositories, and available live applications.",
  },
};

export default function ProjectsPage() {
  return (
    <main className="portfolio-main inner-page projects-page">
      <header className="page-heading">
        <p className="eyebrow">Work / 01</p>
        <h1>Projects, built to solve a real problem.</h1>
        <p className="lead">
          A closer look at the applications and small experiments I&apos;ve built. Each entry separates implemented work from the ideas I&apos;m still exploring.
        </p>
      </header>
      <ProjectGallery />
    </main>
  );
}
