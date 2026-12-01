export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export const ui = {
  en: {
    "meta.title": "Arthur Sallé | Product Engineer · Fullstack TypeScript",
    "meta.description":
      "Arthur Sallé, product engineer based in Angers, France. I design and ship products end-to-end, from the first workshop to production.",
    "header.role": "Product Engineer · Fullstack TypeScript",
    "header.available": "Available",
    "header.greeting": "Hello 👋",
    "header.bio1":
      "I'm a full-stack TypeScript developer with five years of experience and a product-focused approach.",
    "header.bio2":
      "I design and build web and mobile applications end to end, covering architecture, user interfaces, APIs, databases, third-party integrations, CI/CD and production deployment.",
    "header.bio3":
      "I've also built AI-powered features using LLMs, embeddings, vector search and context-aware generation.",
    "header.bio4":
      "My freelance work has given me experience across the full development lifecycle, from defining features to deploying and maintaining applications. I can work independently or as part of a product team.",
    "header.bio5":
      "I'm based in Angers and open to permanent roles and freelance projects.",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",
    "stack.title": "Stack & Skills",
    "projects.title": "Projects",
    "how.title": "How I work",
    "xp.title": "Experiences",
    "xp.present": "Present",
    "case.context": "Context",
    "case.role": "My role",
    "case.metric": "Key figure",
    "case.metrics": "Key figures",
    "case.achievements": "Key achievements",
    "case.stack": "Stack",
    "case.aiStack": "Artificial Intelligence",
    "case.appStack": "Tech Stack",
    "case.back": "Back",
    "case.visit": "Visit the project",
    "case.appStore": "Download on the App Store",
    "case.googlePlay": "Get it on Google Play",
    "contact.title": "Get in touch",
    "contact.text": "A project, an opportunity, or just want to talk?",
    "contact.email": "Send me an email",
  },
  fr: {
    "meta.title": "Arthur Sallé | Product Engineer · Fullstack TypeScript",
    "meta.description":
      "Arthur Sallé, product engineer basé à Angers. Je conçois et livre des produits de bout en bout, du premier workshop jusqu'à la production.",
    "header.role": "Product Engineer · Fullstack TypeScript",
    "header.available": "Disponible",
    "header.greeting": "Hello 👋",
    "header.bio1":
      "Je suis développeur Fullstack TypeScript avec cinq ans d'expérience et une approche orientée produit.",
    "header.bio2":
      "Je conçois et développe des applications web et mobiles de bout en bout : architecture, interfaces, API, bases de données, intégrations de services tiers, CI/CD et mise en production.",
    "header.bio3":
      "J'ai également développé des fonctionnalités basées sur l'intelligence artificielle, notamment autour des LLM, des embeddings, de la recherche vectorielle et de la génération contextualisée.",
    "header.bio4":
      "Mes expériences en freelance m'ont amené à intervenir sur l'ensemble du cycle de développement, du cadrage des fonctionnalités jusqu'au déploiement et à la maintenance des applications. Cette polyvalence me permet de travailler aussi bien en autonomie qu'au sein d'une équipe produit.",
    "header.bio5":
      "Basé à Angers, je suis ouvert aux opportunités en CDI et aux collaborations freelance.",
    "theme.toLight": "Activer le thème clair",
    "theme.toDark": "Activer le thème sombre",
    "stack.title": "Stack & compétences",
    "projects.title": "Projets",
    "how.title": "Comment je travaille",
    "xp.title": "Expériences",
    "xp.present": "Aujourd'hui",
    "case.context": "Contexte",
    "case.role": "Mon rôle",
    "case.metric": "Chiffre clé",
    "case.metrics": "Chiffres clés",
    "case.achievements": "Principales réalisations",
    "case.stack": "Stack",
    "case.aiStack": "Intelligence artificielle",
    "case.appStack": "Stack technique",
    "case.back": "Retour",
    "case.visit": "Voir le projet",
    "case.appStore": "Télécharger dans l’App Store",
    "case.googlePlay": "Disponible sur Google Play",
    "contact.title": "Contact",
    "contact.text": "Un projet, une opportunité, ou juste envie d'échanger ?",
    "contact.email": "Écrivez-moi",
  },
} as const;

export type UIKey = keyof (typeof ui)["en"];

export function getLocale(currentLocale: string | undefined): Locale {
  return currentLocale === "en" ? "en" : "fr";
}

export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    return ui[locale][key];
  };
}
