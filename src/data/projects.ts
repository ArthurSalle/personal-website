import DropshotPreview from "@/assets/c-dropshot-prev.webp";
import P2Preview from "@/assets/c-p2p.webp";
import PepperPreview from "@/assets/c-pepper.png";
import TeamzPreview from "@/assets/c-teamz.webp";
import VigieIcon from "@/assets/c-vigie-icon.png";
import VigiePreview from "@/assets/c-vigie.png";
import WetennixPreview from "@/assets/c-wetennix.png";
import VoilaPreview from "@/assets/c-voila.webp";
import type { ImageMetadata } from "astro";

import type { LocalizedText } from "@/i18n/ui";

export type CaseStudy = {
  slug: string;
  title: string;
  url?: string;
  stores?: {
    appStore: string;
    googlePlay: string;
  };
  image?: ImageMetadata;
  /** Rendu de l'image : capture encadrée (défaut) ou visuel posé en tuile */
  preview?: "screenshot" | "art";
  /** Image de la carte, si elle diffère de celle de l'étude de cas */
  cardImage?: ImageMetadata;
  cardPreview?: "screenshot" | "art";
  accent: string;
  /** Pastille affichée sur la carte et l'étude de cas (ex. « Projet perso ») */
  label?: LocalizedText;
  tagline: LocalizedText;
  context?: LocalizedText;
  role: LocalizedText;
  metrics?: {
    title?: LocalizedText;
    items: { value: LocalizedText; label: LocalizedText }[];
  };
  achievements: { title: LocalizedText; description: LocalizedText }[];
  aiStack?: string[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "wetennix",
    title: "WeTennix",
    url: "https://wetennix.com/",
    stores: {
      appStore:
        "https://apps.apple.com/fr/app/wetennix-manager-tennis-atp/id6466630527",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.wetennix.fantasygame",
    },
    image: WetennixPreview,
    accent: "#2563eb",
    label: {
      en: "iOS & Android",
      fr: "iOS & Android",
    },
    tagline: {
      en: "Fantasy tennis app, live on the App Store and Google Play",
      fr: "Fantasy tennis, disponible sur l’App Store et Google Play",
    },
    context: {
      fr: "Refonte d'une application de fantasy tennis dans laquelle les utilisateurs composent leurs équipes et s'affrontent en ligue à partir des résultats réels des circuits ATP et WTA.",
      en: "A rebuild of a fantasy tennis app where users build teams and compete in leagues based on real ATP and WTA results.",
    },
    role: {
      fr: "J'ai pris en charge la refonte complète de la plateforme, du cadrage produit à la conception technique, en passant par le développement fullstack et la mise en production sur iOS et Android.",
      en: "I took ownership of the platform rebuild, from product scoping and technical design to full-stack development and release on iOS and Android.",
    },
    metrics: {
      title: { fr: "WeTennix en chiffres", en: "WeTennix in numbers" },
      items: [
        {
          value: { fr: "8 900+", en: "8,900+" },
          label: { fr: "Comptes enregistrés", en: "Registered accounts" },
        },
        {
          value: { fr: "2 000+", en: "2,000+" },
          label: {
            fr: "Nouveaux inscrits en 30 jours",
            en: "New sign-ups in 30 days",
          },
        },
        {
          value: { fr: "7 700+", en: "7,700+" },
          label: {
            fr: "Équipes validées en 30 jours",
            en: "Teams confirmed in 30 days",
          },
        },
        {
          value: { fr: "200+", en: "200+" },
          label: { fr: "Ligues ouvertes", en: "Open leagues" },
        },
        {
          value: { fr: "420+", en: "420+" },
          label: {
            fr: "Éditions de tournois couvertes",
            en: "Tournament editions covered",
          },
        },
        {
          value: { fr: "16 000+", en: "16,000+" },
          label: { fr: "Matchs traités", en: "Matches processed" },
        },
      ],
    },
    achievements: [
      {
        title: {
          fr: "Migration des comptes",
          en: "Account migration",
        },
        description: {
          fr: "Migration de 6 359 comptes de Firebase vers PostgreSQL et Better Auth, sans réinitialisation générale des mots de passe.",
          en: "Migration of 6,359 accounts from Firebase to PostgreSQL and Better Auth without a platform-wide password reset.",
        },
      },
      {
        title: {
          fr: "Moteur de jeu et données sportives",
          en: "Game engine and sports data",
        },
        description: {
          fr: "Refonte du moteur de scoring et automatisation de la collecte des résultats ATP et WTA.",
          en: "Rebuilt the scoring engine and automated the collection of ATP and WTA results.",
        },
      },
      {
        title: {
          fr: "Messagerie temps réel",
          en: "Real-time messaging",
        },
        description: {
          fr: "Conception et développement d'une messagerie de ligue avec WebSocket et Redis.",
          en: "Designed and built league chat using WebSocket and Redis.",
        },
      },
      {
        title: {
          fr: "Monétisation",
          en: "Monetization",
        },
        description: {
          fr: "Intégration de Stripe et RevenueCat pour la gestion des paiements, des abonnements et des achats intégrés.",
          en: "Integrated Stripe and RevenueCat to manage payments, subscriptions and in-app purchases.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "React Native",
      "Expo",
      "Astro",
      "Hono",
      "tRPC",
      "PostgreSQL",
      "Drizzle",
      "Redis",
      "WebSocket",
      "Python",
      "Better Auth",
      "Stripe",
      "RevenueCat",
      "Railway",
      "GitHub Actions",
      "Expo EAS",
    ],
  },
  {
    slug: "dropshot-coaching",
    title: "Dropshot Coaching",
    url: "https://dropshot-coaching.com/",
    image: DropshotPreview,
    accent: "#a3e635",
    tagline: {
      fr: "Coaching tennis personnalisé à partir d'analyses vidéo.",
      en: "Personalized tennis coaching based on video analysis.",
    },
    context: {
      fr: "Application de coaching permettant aux joueurs de tennis d'analyser leurs gestes techniques, de recevoir des conseils personnalisés et de suivre leur progression.",
      en: "A coaching app that helps tennis players analyze their strokes, get personalized feedback and track their progress.",
    },
    role: {
      fr: "Conception et développement de l'application mobile et du back-office, intégration du moteur d'analyse vidéo et orchestration du pipeline IA, de la réception du diagnostic à la restitution du coaching personnalisé.",
      en: "I designed and built the mobile app and admin dashboard, integrated the video analysis engine and orchestrated the AI pipeline from receiving the assessment to delivering personalized coaching.",
    },
    achievements: [
      {
        title: {
          fr: "Analyse vidéo asynchrone",
          en: "Asynchronous video analysis",
        },
        description: {
          fr: "Intégration d'un moteur externe d'analyse biomécanique, orchestration des traitements et récupération des diagnostics via webhooks sécurisés.",
          en: "Integrated a third-party biomechanics engine, coordinated processing and received assessments through secure webhooks.",
        },
      },
      {
        title: {
          fr: "Génération structurée du coaching",
          en: "Structured coaching generation",
        },
        description: {
          fr: "Transformation des diagnostics techniques en conseils personnalisés avec Claude, en conservant les données biomécaniques d'origine.",
          en: "Used Claude to turn technical assessments into personalized advice while preserving the original biomechanical data.",
        },
      },
      {
        title: { fr: "Recherche vectorielle", en: "Vector search" },
        description: {
          fr: "Indexation du catalogue pédagogique avec des embeddings OpenAI et recherche sémantique dans Convex pour recommander les leçons pertinentes.",
          en: "Indexed the lesson catalog with OpenAI embeddings and used semantic search in Convex to recommend relevant lessons.",
        },
      },
      {
        title: {
          fr: "Personnalisation et historique",
          en: "Personalization and player history",
        },
        description: {
          fr: "Exploitation du profil et des analyses précédentes du joueur pour contextualiser les conseils et accompagner sa progression.",
          en: "Used each player's profile and previous assessments to tailor advice and support their progress.",
        },
      },
      {
        title: { fr: "Restitution visuelle", en: "Visual feedback" },
        description: {
          fr: "Extraction automatique des images du geste avec FFmpeg pour illustrer les recommandations techniques.",
          en: "Automatically extracted frames of the stroke with FFmpeg to illustrate technical recommendations.",
        },
      },
      {
        title: { fr: "Back-office éditorial", en: "Editorial dashboard" },
        description: {
          fr: "Gestion du catalogue pédagogique, rédaction et traduction assistées par IA, suivi des analyses et de l'indexation vectorielle.",
          en: "Built tools to manage the lesson catalog, draft and translate content with AI, and monitor video analyses and vector indexing.",
        },
      },
    ],
    aiStack: [
      "Anthropic",
      "OpenAI",
      "Embeddings",
      "Vector Search",
      "Tool Calling",
      "Structured Outputs",
      "Context Management",
    ],
    stack: [
      "TypeScript",
      "React",
      "React Native",
      "Expo",
      "Convex",
      "Hono",
      "FFmpeg",
      "Zod",
      "Cloudflare R2",
      "Cloudflare Stream",
      "Clerk",
      "RevenueCat",
      "Railway",
      "Sentry",
    ],
  },
  {
    slug: "teamz-tennis",
    title: "Teamz Tennis",
    url: "https://www.teamz-tennis.com/",
    image: TeamzPreview,
    accent: "#FE5000",
    tagline: {
      en: "The marketplace connecting the tennis world",
      fr: "La marketplace qui connecte le monde du tennis",
    },
    context: {
      fr: "Teamz aide les clubs et autres structures de tennis et de padel à recruter des joueurs et des coachs.",
      en: "Teamz helps tennis and padel clubs and other organizations recruit players and coaches.",
    },
    role: {
      fr: "J’ai travaillé en fullstack de la V1 à la V2 et mené la migration de l’API vers tRPC.",
      en: "I worked across the stack from V1 to V2 and led the API migration to tRPC.",
    },
    achievements: [
      {
        title: {
          fr: "Recrutement et modération",
          en: "Recruitment and moderation",
        },
        description: {
          fr: "J’ai créé les profils des coachs et l’interface qui permet à Teamz de suivre les recrutements et de traiter les signalements.",
          en: "I built coach profiles and the dashboard Teamz uses to track recruitment and review reports.",
        },
      },
      {
        title: {
          fr: "Offres freemium et messagerie",
          en: "Freemium plans and messaging",
        },
        description: {
          fr: "J’ai intégré les abonnements Stripe et la messagerie temps réel avec Stream Chat.",
          en: "I integrated Stripe subscriptions and real-time messaging with Stream Chat.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "tRPC",
      "Hono",
      "Drizzle",
      "Neon",
      "Stripe",
      "Stream Chat",
    ],
  },
  {
    slug: "voila-esim",
    title: "voilà eSIM",
    url: "https://voilacreators.com/",
    image: VoilaPreview,
    accent: "#fc3838",
    tagline: {
      en: "Visual overhaul of the creator dashboard",
      fr: "Refonte visuelle du dashboard créateurs",
    },
    context: {
      fr: "Avant le recentrage de voilà sur les eSIM, les créateurs utilisaient son interface pour publier des guides de voyage.",
      en: "Before voilà focused on eSIMs, creators used its dashboard to publish travel guides.",
    },
    role: {
      fr: "J’ai pris en charge la refonte front-end au sein de l’équipe existante.",
      en: "I handled the front-end redesign as part of the existing team.",
    },
    achievements: [
      {
        title: {
          fr: "Création de guides",
          en: "Guide creation",
        },
        description: {
          fr: "J’ai refait les écrans de rédaction, de traduction et d’ajout de recommandations en conservant l’API tRPC existante.",
          en: "I redesigned the writing, translation and recommendation screens using the existing tRPC API.",
        },
      },
    ],
    stack: ["TypeScript", "React", "tRPC", "shadcn/ui", "Tailwind CSS"],
  },
  {
    slug: "peer2park",
    title: "Peer2Park",
    image: P2Preview,
    accent: "#8aa5f6",
    tagline: {
      en: "P2P parking marketplace in Dubai",
      fr: "Marketplace P2P de parking à Dubaï",
    },
    role: {
      fr: "J’ai développé la plateforme de location de bout en bout, avec une recherche de places sur carte.",
      en: "I built the parking rental platform end to end, including map-based search.",
    },
    achievements: [
      {
        title: {
          fr: "Annonces et paiements",
          en: "Listings and payments",
        },
        description: {
          fr: "Les annonces sont vérifiées avant publication, et Stripe gère les paiements liés aux annonces et à leur mise en avant.",
          en: "Listings are reviewed before publication. Stripe handles payments for paid listings and boosts.",
        },
      },
      {
        title: {
          fr: "Version bilingue",
          en: "Bilingual experience",
        },
        description: {
          fr: "J’ai livré une interface en anglais et en arabe, avec une mise en page de droite à gauche.",
          en: "I shipped the interface in English and Arabic, with right-to-left support.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "React Router 7",
      "tRPC",
      "PostgreSQL",
      "Stripe",
      "Google Maps",
      "i18next",
    ],
  },
  {
    slug: "vigie",
    title: "Vigie",
    url: "https://github.com/ArthurSalle/vigie",
    image: VigiePreview,
    cardImage: VigieIcon,
    cardPreview: "art",
    accent: "#a78bfa",
    label: {
      en: "Side project",
      fr: "Projet perso",
    },
    tagline: {
      en: "Native macOS menu-bar app for dev ports",
      fr: "App macOS native de surveillance des ports",
    },
    context: {
      fr: "Vigie affiche dans la barre de menus macOS les serveurs de développement laissés en écoute.",
      en: "Vigie lists development servers that are still listening, right in the macOS menu bar.",
    },
    role: {
      fr: "J’ai conçu l’application open source et validé le code Swift produit avec des agents IA.",
      en: "I designed the open-source app and reviewed the Swift implementation produced with coding agents.",
    },
    achievements: [
      {
        title: {
          fr: "Identification et arrêt des serveurs",
          en: "Identifying and stopping servers",
        },
        description: {
          fr: "Vigie identifie le terminal ou l’agent à l’origine d’un serveur et permet de l’arrêter depuis une notification.",
          en: "Vigie identifies the terminal or agent that started a server and lets you stop it from a notification.",
        },
      },
    ],
    stack: ["Swift 6", "SwiftUI", "SwiftPM", "macOS"],
  },
  {
    slug: "pepper",
    title: "Pepper",
    image: PepperPreview,
    preview: "art",
    accent: "#34d399",
    label: {
      en: "Side project",
      fr: "Projet perso",
    },
    tagline: {
      en: "Telegram assistant for a shared Obsidian vault",
      fr: "Assistant Telegram pour un vault Obsidian partagé",
    },
    role: {
      fr: "J’ai conçu, développé et mis en ligne l’assistant en solo.",
      en: "I designed, built and deployed the assistant on my own.",
    },
    achievements: [
      {
        title: {
          fr: "Notes partagées",
          en: "Shared notes",
        },
        description: {
          fr: "Depuis Telegram, Pepper permet de consulter et de modifier les notes Markdown d’Obsidian.",
          en: "Pepper lets users read and edit their Obsidian Markdown notes from Telegram.",
        },
      },
      {
        title: {
          fr: "Attribution de tâches",
          en: "Task assignment",
        },
        description: {
          fr: "Dans l’espace partagé, Pepper crée des tâches, les attribue et prévient la personne concernée.",
          en: "The assistant can create a task in the shared space, assign it and notify the assignee.",
        },
      },
    ],
    stack: [
      "TypeScript",
      "Node.js 24",
      "grammY",
      "OpenRouter",
      "Gemini Flash",
      "pm2",
    ],
  },
];
