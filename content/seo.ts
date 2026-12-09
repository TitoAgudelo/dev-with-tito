import { profile, yearsExperience } from "./profile";

export const seo = {
  title: `Tito Agudelo — ${profile.role} | React Native, AI & Solutions Architecture`,
  description:
    "Tito Agudelo is an independent senior software engineer building React Native and AI products, with past work at Gametime, Fanatics, and TaskRabbit. Remote.",
  keywords: [
    "Tito Agudelo",
    "Software Engineer",
    "AI Engineer",
    "Solutions Architect",
    "React Native Engineer",
    "Mobile Architect",
    "Full-Stack Engineer",
    "TypeScript",
    "Node.js",
    "Bogotá",
    "Colombia",
    "Remote",
  ],
  personDescription:
    `Senior software engineer with ${yearsExperience} years building mobile products and AI applications with React Native, TypeScript, and Node.js.`,
  serviceDescription:
    "Remote consulting for teams building mobile and AI products, from Bogotá, Colombia, working worldwide.",
  services: [
    "React Native consulting",
    "Mobile architecture",
    "AI product development",
    "Full-stack engineering",
    "Architecture reviews",
    "Fractional technical leadership",
  ],
  knowsAbout: [
    "React Native",
    "TypeScript",
    "Node.js",
    "AI engineering",
    "LLM applications",
    "RAG",
    "Solutions Architecture",
    "Mobile Architecture",
  ],
} as const;
