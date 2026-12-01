import { type Locale, type LocalizedText, ui } from "@/i18n/ui";

export type Experience = {
  id: string;
  role: LocalizedText;
  company: string;
  url?: string;
  startDate: string;
  endDate?: string;
  description?: LocalizedText;
};

export function formatExperienceDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}-01T00:00:00Z`));
}

export const experiences: Experience[] = [
  {
    id: "freelance",
    role: {
      en: ui.en["header.title"],
      fr: ui.fr["header.title"],
    },
    company: "Freelance",
    startDate: "2024-09",
    description: {
      en: "I design and build web and mobile applications with founders, product designers, developers and AI specialists. I contribute to product scoping, technical decisions and production releases.",
      fr: "Je conçois et développe des applications web et mobiles avec des fondateurs, des Product Designers, des développeurs et des spécialistes IA. J’interviens du cadrage produit à la mise en production, en passant par les choix techniques.",
    },
  },
  {
    id: "searocco-studio",
    role: { en: "Fullstack Developer", fr: "Développeur Fullstack" },
    company: "Searocco Studio",
    startDate: "2022-01",
    endDate: "2023-11",
    description: {
      en: "I worked with a team of developers on internal applications for Onepoint’s IT department to manage staff, equipment and workspaces.",
      fr: "J’ai développé en équipe des applications internes pour la DSI de Onepoint, dédiées à la gestion des collaborateurs, du matériel et des espaces de travail.",
    },
  },
  {
    id: "applyfuture",
    role: {
      en: "Web Developer (Internship)",
      fr: "Développeur Web (stage)",
    },
    company: "ApplyFuture",
    startDate: "2021-08",
    endDate: "2021-11",
  },
];
