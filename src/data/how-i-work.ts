import type { LocalizedText } from "@/i18n/ui";

export type HowIWorkStep = {
  title: LocalizedText;
  description: LocalizedText;
};

export const howIWorkIntro: LocalizedText = {
  en: "I like to understand what I'm building and why. I value team collaboration, simple solutions and short iterations.",
  fr: "J'aime comprendre ce que je développe et pourquoi. Je privilégie les échanges avec l'équipe, les solutions simples et les itérations courtes.",
};

export const howIWorkSteps: HowIWorkStep[] = [
  {
    title: { en: "Understand", fr: "Comprendre" },
    description: {
      en: "With the team, I clarify the user problem, business constraints and priorities.",
      fr: "Avec l’équipe, je clarifie le besoin utilisateur, les contraintes métier et les priorités.",
    },
  },
  {
    title: { en: "Design", fr: "Concevoir" },
    description: {
      en: "I discuss user flows with designers and technical options with developers. Together, we agree on what to ship first.",
      fr: "Je discute des parcours avec le design et des choix techniques avec les développeurs. On s’accorde sur une première version à livrer.",
    },
  },
  {
    title: { en: "Build and ship", fr: "Développer et livrer" },
    description: {
      en: "I work in small increments, with automated tests and code reviews. CI/CD helps us release regularly.",
      fr: "Je développe par petits incréments, avec des tests automatisés et des revues de code. Le CI/CD facilite les mises en production régulières.",
    },
  },
  {
    title: { en: "Iterate", fr: "Itérer" },
    description: {
      en: "After release, I use feedback and usage data to help the team decide what to improve next.",
      fr: "Après la mise en production, je m’appuie sur les retours utilisateurs et les données d’usage pour ajuster les priorités avec l’équipe.",
    },
  },
];
