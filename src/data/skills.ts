import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Code2,
  Database,
  Headset,
  PanelsTopLeft,
  Server,
  Wrench,
} from "lucide-react";

export type SkillGroup = {
  title: string;
  description: string;
  classification: string;
  icon: LucideIcon;
  skills: string[];
  learningSkills?: string[];
  related?: { label: string; href: string }[];
  featuredOnHome?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Production Engineering",
    description: "Enterprise application experience and structured production investigation.",
    classification: "Professional Experience",
    icon: Headset,
    skills: [
      "Application Support",
      "Production Support",
      "Incident Investigation",
      "Technical Troubleshooting",
      "Root Cause Investigation",
      "Technical Documentation",
      "Cross-functional Collaboration",
    ],
    related: [{ label: "Experience", href: "/about#experience-title" }],
    featuredOnHome: true,
  },
  {
    title: "API & Debugging",
    description: "Investigating API behaviour, application logs, and data issues.",
    classification: "Professional Experience",
    icon: Server,
    skills: [
      "REST APIs",
      "HTTP / HTTPS",
      "Postman",
      "Swagger",
      "Browser Developer Tools",
      "Application Logs",
      "API Troubleshooting",
      "Backend Data Validation",
    ],
    related: [{ label: "Experience", href: "/about#experience-title" }],
    featuredOnHome: true,
  },
  {
    title: "Programming Languages",
    description: "Languages applied in personal projects and application support.",
    classification: "Hands-on Project Experience · Professional Experience",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "SQL"],
    related: [
      { label: "Kanai", href: "/projects#kanai" },
      { label: "Selected projects", href: "/projects#selected-projects-title" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Frontend Development",
    description: "Building responsive interfaces with reusable components.",
    classification: "Hands-on Project Experience",
    icon: PanelsTopLeft,
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Responsive Web Development"],
    related: [
      { label: "EazyBuy", href: "/projects#eazybuy" },
      { label: "Music Academy", href: "/projects#music-academy" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Backend Development",
    description: "Application routes, APIs, and authentication flows in web projects.",
    classification: "Hands-on Project Experience",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST API Integration",
      "Authentication",
      "Session Management",
    ],
    related: [
      { label: "ShadowConnect", href: "/projects#shadowconnect" },
      { label: "VibeCheck", href: "/projects#vibecheck" },
    ],
  },
  {
    title: "Databases",
    description: "Working with production data and project persistence.",
    classification: "Professional Experience · Hands-on Project Experience",
    icon: Database,
    skills: ["SQL", "MongoDB", "SQLite", "Data Validation", "Database Investigation"],
    related: [
      { label: "Kanai", href: "/projects#kanai" },
      { label: "Experience", href: "/about#experience-title" },
    ],
  },
  {
    title: "Generative AI",
    description: "A local-first CLI companion with provider-specific model integrations.",
    classification: "Hands-on Project Experience",
    icon: BrainCircuit,
    skills: [
      "Python",
      "LLM Integration",
      "OpenAI API",
      "Google Gemini API",
      "Ollama",
      "Prompt Engineering",
      "Conversational AI",
      "Persistent Conversation History",
    ],
    learningSkills: ["LangChain", "RAG Fundamentals", "AI Application Architecture"],
    related: [{ label: "Kanai", href: "/projects#kanai" }],
    featuredOnHome: true,
  },
  {
    title: "Developer Tools",
    description: "Tools used across project development and support workflows.",
    classification: "Professional Experience · Hands-on Project Experience",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "npm", "Python Virtual Environments"],
    related: [
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/about#experience-title" },
    ],
  },
];
