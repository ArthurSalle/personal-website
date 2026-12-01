import type { Locale } from "@/i18n/ui";

export const profileName = "Arthur Sallé";
export const cvPaths = {
  fr: "/cv-arthur-salle.pdf",
  en: "/cv-arthur-salle-en.pdf",
};

export const professionalLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/arthursalle/" },
  { name: "Malt", url: "https://www.malt.fr/profile/arthursalle" },
  { name: "GitHub", url: "https://github.com/ArthurSalle" },
];

export function getSkills(locale: Locale): string[] {
  return [
    "TypeScript",
    "Node.js",
    "React",
    "React Native",
    "Expo",
    "tRPC",
    "PostgreSQL",
    "Drizzle",
    "Redis",
    "WebSocket",
    "Convex",
    "Cloudflare",
    "Railway",
    "CI/CD",
    locale === "fr" ? "Tests automatisés" : "Automated Testing",
    "Code Review",
    "LLM Integration",
    "Embeddings",
    "Vector Search",
    "RAG",
    "AI Memory",
    "Tool Calling",
    "Agentic Workflows",
    "Structured Outputs",
    "Claude Code",
    "Codex",
  ];
}
