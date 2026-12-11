import type { Metadata } from "next";
import ProjectGallery from "@/components/Portfolio/ProjectGallery";

export const metadata: Metadata = {
  title: "Selected Projects",
  description:
    "Explore Arnab Ghosh’s software projects, including Kanai, a Python command-line AI companion, full-stack web applications, and browser tools.",
  openGraph: {
    title: "Selected Projects | Arnab Ghosh",
    description:
      "Project notes, technologies, implemented features, repositories, and available live applications.",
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
