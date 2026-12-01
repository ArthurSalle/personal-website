import type { APIRoute } from "astro";

import { experiences, formatExperienceDate } from "@/data/experiences";
import {
  cvPaths,
  getSkills,
  professionalLinks,
  profileName,
} from "@/data/profile";
import { caseStudies } from "@/data/projects";
import { useTranslations } from "@/i18n/ui";

export const GET: APIRoute = ({ site }) => {
  if (!site)
    throw new Error("Configure Astro's site URL to generate llms.txt.");

  const t = useTranslations("en");
  const englishHome = new URL("/en/", site);
  const experienceLinks = experiences.map(
    ({ id, role, company, startDate, endDate, description }) => {
      const url = new URL(`#${id}`, englishHome);
      const start = formatExperienceDate(startDate, "en");
      const end = endDate
        ? formatExperienceDate(endDate, "en")
        : t("xp.present");
      const note = description ? `: ${description.en}` : "";
      return `- [${role.en}, ${company} (${start} - ${end})](${url})${note}`;
    },
  );
  const projectLinks = caseStudies.map(({ slug, title, tagline, role }) => {
    const url = new URL(`/en/projects/${slug}/`, site);
    const summary = tagline.en.replaceAll("\n", " ");
    const separator = /[.!?]$/.test(summary) ? " " : ". ";
    return `- [${title}](${url}): ${summary}${separator}${role.en}`;
  });

  const content = [
    `# ${profileName} | ${t("header.title")}`,
    "",
    `> ${t("header.bio1")} ${t("header.bio5")}`,
    "",
    t("header.bio3"),
    "",
    `Key skills include ${getSkills("en").join(", ")}.`,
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
