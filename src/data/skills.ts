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
    title: "Full Stack & Frontend Development",
    description: "Responsive interfaces and full-stack applications implemented through hands-on projects.",
    classification: "Hands-on Project Experience",
    icon: PanelsTopLeft,
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Web Design",
      "Component-Based Architecture",
    ],
    related: [
      { label: "Selected projects", href: "/projects#selected-projects-title" },
      { label: "Kanai", href: "/projects#kanai" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Backend Development",
    description: "Server-side routes, integrations, and authentication flows used in web projects.",
    classification: "Hands-on Project Experience",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "API Integration",
      "CRUD Operations",
      "Authentication",
      "Session Management",
      "HTTP / HTTPS",
      "JSON",
      "CORS",
    ],
    related: [
      { label: "ShadowConnect", href: "/projects#shadowconnect" },
      { label: "VibeCheck", href: "/projects#vibecheck" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Databases",
    description: "Database use in projects and structured data investigation in production.",
    classification: "Professional Experience · Hands-on Project Experience",
    icon: Database,
    skills: ["SQL", "MongoDB", "MySQL", "SQLite", "SQL Server", "Mongoose", "SQL Joins", "Database Design", "Data Validation", "Data Investigation"],
    related: [
      { label: "Kanai", href: "/projects#kanai" },
      { label: "Experience", href: "/about#experience-title" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Generative AI & LLM Development",
    description: "A Python CLI project with configurable providers and persistent conversation history.",
    classification: "Hands-on Project Experience",
    icon: BrainCircuit,
    skills: [
      "Python",
      "Large Language Models",
      "OpenAI API",
      "Google Gemini API",
      "Ollama",
      "Local LLM Integration",
      "Multi-provider LLM Architecture",
      "Prompt Engineering",
      "Conversation Memory",
      "Persistent Conversation Storage",
    ],
    learningSkills: ["LangChain", "RAG Fundamentals", "AI Application Architecture"],
    related: [{ label: "Kanai", href: "/projects#kanai" }],
    featuredOnHome: true,
  },
  {
    title: "Software Engineering & Developer Tools",
    description: "Modular project structure, practical debugging, and tools used in development workflows.",
    classification: "Hands-on Project Experience",
    icon: Wrench,
    skills: ["Object-Oriented Programming", "Data Structures", "Factory Pattern", "Modular Architecture", "Exception Handling", "Debugging", "Code Organization", "Git", "GitHub", "VS Code", "npm", "Python Virtual Environments"],
    related: [
      { label: "Projects", href: "/projects" },
    ],
    featuredOnHome: true,
  },
  {
    title: "Production Engineering & Application Reliability",
    description: "Professional enterprise application experience focused on debugging, data checks, and reliability.",
    classification: "Professional Experience",
    icon: Headset,
    skills: [
      "Application Behaviour Analysis",
      "API Troubleshooting",
      "Backend Data Validation",
      "Application Log Analysis",
      "Incident Investigation",
      "Root Cause Investigation",
      "Issue Reproduction",
      "Technical Documentation",
      "Cross-functional Collaboration",
      "Application Support",
    ],
    related: [{ label: "Experience", href: "/about#experience-title" }],
  },
  {
    title: "Additional Technical Skills",
    description: "Programming foundations and IT concepts supporting broader engineering work.",
    classification: "Technical Foundations",
    icon: Code2,
    skills: ["Java", "C", "TCP/IP", "OSI Model", "DNS", "DHCP", "IP Addressing", "Network Connectivity Troubleshooting", "Windows Troubleshooting", "Microsoft 365", "Microsoft Teams", "Google Workspace"],
  },
];
