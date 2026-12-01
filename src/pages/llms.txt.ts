import type { APIRoute } from "astro";

import { experiences } from "@/data/experiences";
import {
  cvPaths,
  professionalLinks,
  profileName,
  skills,
} from "@/data/profile";
import { caseStudies } from "@/data/projects";
import { useTranslations } from "@/i18n/ui";

export const GET: APIRoute = ({ site }) => {
  if (!site)
    throw new Error("Configure Astro's site URL to generate llms.txt.");

  const t = useTranslations("en");
  const englishHome = new URL("/en/", site);
  const experienceLinks = experiences.map(
    ({ id, role, company, startYear, endYear, description }) => {
      const url = new URL(`#${id}`, englishHome);
      const period = `${startYear} - ${endYear ?? t("xp.present")}`;
      return `- [${company}, ${role.en} (${period})](${url}): ${description.en}`;
    },
  );
  const projectLinks = caseStudies.map(({ slug, title, tagline, role }) => {
    const url = new URL(`/en/projects/${slug}/`, site);
    const separator = /[.!?]$/.test(tagline.en) ? " " : ". ";
    return `- [${title}](${url}): ${tagline.en}${separator}${role.en}`;
  });

  const content = [
    `# ${profileName} | ${t("header.title")}`,
    "",
    `> ${t("header.bio1")} ${t("header.bio5")}`,
    "",
    t("header.bio3"),
    "",
    `Key skills include ${skills.join(", ")}.`,
    "",
    "## Professional experience",
    "",
    ...experienceLinks,
    "",
    "## Case studies",
    "",
    ...projectLinks,
    "",
    "## Portfolio and professional links",
    "",
    `- [English portfolio](${englishHome})`,
    `- [French portfolio](${new URL("/", site)})`,
    `- [CV in English (PDF)](${new URL(cvPaths.en, site)})`,
    `- [CV in French (PDF)](${new URL(cvPaths.fr, site)})`,
    ...professionalLinks.map(({ name, url }) => `- [${name}](${url})`),
    "",
  ];

  return new Response(content.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
