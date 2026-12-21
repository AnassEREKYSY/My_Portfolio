/*
  The ledger's content. Own products are real and live, but not client work.
  Screenshots are taken from demo accounts, never from real data.
*/

export type Lang = 'fr' | 'en';
type Text = Record<Lang, string>;

export interface AppEntry {
  name: string;
  does: Text;
  stack: string;
  url?: string;
  repo?: string;
  /** Lead entries get a screenshot and a caption. */
  figure?: { src: string; width: number; height: number; maxWidth?: number; alt: Text; caption: Text };
}

export const LEAD_APPS: AppEntry[] = [
  {
    name: 'Plumb',
    does: {
      fr: 'Journal de trading. On planifie chaque trade, on le confronte à ses propres règles, puis on compare le plan à la réalité. Avec « Ask Plumb », le code calcule les chiffres et le modèle les explique.',
      en: 'A trading journal. You plan each trade, check it against your own rules, then compare the plan with what happened. In “Ask Plumb”, code computes the numbers and the model explains them.'
    },
    stack: 'Next.js · React 19 · Supabase (RLS) · Zod · Vercel',
    url: 'https://plumb-peach.vercel.app/',
    figure: {
      src: 'assets/shots/plumb.webp', width: 1260, height: 768,
      alt: { fr: 'Plumb, tableau de bord du compte de démo', en: 'Plumb, demo account dashboard' },
      caption: {
        fr: 'fig. 1 · Plumb · compte de démo : la courbe réelle, la courbe « propre », et ce que chaque règle enfreinte a coûté',
        en: 'fig. 1 · Plumb · demo account: the real curve, the “clean” curve, and what each broken rule cost'
      }
    }
  },
  {
    name: 'Nomos',
    does: {
      fr: 'Devis et factures. On choisit le pays et le type de société, un moteur de règles applique les mentions légales, la TVA et la numérotation. La France d’abord.',
      en: 'Quotes and invoices. You pick the country and company type, and a rules engine applies the legal mentions, VAT and numbering. France first.'
    },
    stack: 'Next.js · NestJS · PostgreSQL · Redis · Docker',
    url: 'https://nomos.anasserekysy.com',
    figure: {
      src: 'assets/shots/nomos.webp', width: 1149, height: 800,
      alt: { fr: 'Nomos, brouillon de facture et son aperçu', en: 'Nomos, draft invoice and its preview' },
      caption: {
        fr: 'fig. 2 · Nomos · compte de démo : pour une micro-entreprise, l’exonération de TVA et les mentions de retard s’ajoutent seules',
        en: 'fig. 2 · Nomos · demo account: for a micro-entreprise, the VAT exemption and late-payment mentions are added on their own'
      }
    }
  },
  {
    name: 'Cockpit',
    does: {
      fr: 'Le dashboard avec lequel je gère mon activité. J’ai repris une base React et Supabase existante. Son assistant ajoute un revenu ou marque une facture payée, mais rien ne bouge avant Confirmer, et tout s’annule.',
      en: 'The dashboard I run my business with. I took over an existing React and Supabase codebase. Its assistant can add revenue or mark an invoice paid, but nothing changes before Confirm, and everything can be undone.'
    },
    stack: 'React 19 · Supabase · OpenAI · Vercel',
    url: 'https://business-cockpit-five.vercel.app/',
    figure: {
      src: 'assets/shots/cockpit.webp', width: 689, height: 578, maxWidth: 689,
      alt: { fr: 'Cockpit, l’assistant attend Confirmer', en: 'Cockpit, the assistant waits for Confirm' },
      caption: {
        fr: 'fig. 3 · Cockpit · compte de démo : l’assistant prépare l’ajout et attend Confirmer',
        en: 'fig. 3 · Cockpit · demo account: the assistant prepares the change and waits for Confirm'
      }
    }
  },
  {
    name: 'MarketPulse',
    does: {
      fr: 'Le marché de l’emploi en chiffres, à partir de données publiques. « Ask the market » appelle des fonctions en .NET, sans SDK.',
      en: 'The job market in numbers, from public data. “Ask the market” calls functions from .NET, with no SDK.'
    },
    stack: '.NET 8 · CQRS · Angular 19 · Redis · Leaflet',
    url: 'https://marketpulse.anasserekysy.com/',
    figure: {
      src: 'assets/shots/marketpulse.webp', width: 1389, height: 868,
      alt: { fr: 'MarketPulse, offres développeur en France', en: 'MarketPulse, developer jobs in France' },
      caption: {
        fr: 'fig. 4 · MarketPulse · les offres « developer » en France, données Adzuna en direct',
        en: 'fig. 4 · MarketPulse · “developer” jobs in France, live Adzuna data'
      }
    }
  }
];

export const MORE_APPS: AppEntry[] = [
  {
    name: 'KickBack',
    does: { fr: 'Marketing d’influence : campagnes, liens trackés, commissions, rôles.', en: 'Influencer marketing: campaigns, tracked links, commissions, roles.' },
    stack: 'Laravel · React · PostgreSQL',
    url: 'https://kickback-xi.vercel.app/'
  },
  {
    name: 'Skinet',
    does: { fr: 'Boutique en ligne avec paiement Stripe et suivi du statut.', en: 'Online shop with Stripe payments and payment status.' },
    stack: '.NET 8 · Angular · Stripe',
    url: 'https://skinet.anasserekysy.com/'
  },
  {
    name: 'RaiseUp',
    does: { fr: 'Mise en relation startups et investisseurs, messagerie en temps réel.', en: 'Startups meet investors, with real-time messaging.' },
    stack: 'Node · Prisma · Socket.IO · Angular',
    url: 'https://raiseup.anasserekysy.com/'
  }
];

export const OTHER_APPS = 'PayChase, Melodify, ShowTracker, CoinHawk, YallaPay.';
export const OTHER_STACK = '.NET · Node · Angular · MongoDB';

export interface Job {
  company: string;
  meta: Text;
  headline: Text;
  text: Text;
}

export const JOBS: Job[] = [
  {
    company: 'Auxia',
    meta: { fr: '2023 → 2025 · assurance', en: '2023 → 2025 · insurance' },
    headline: { fr: 'Angular 11 → 18\n.NET 4.8 → 6', en: 'Angular 11 → 18\n.NET 4.8 → 6' },
    text: {
      fr: 'Un portail de souscription réglementé, migré version par version sans arrêter les mises en production. Plus de tests, des livraisons plus sûres.',
      en: 'A regulated subscription portal, upgraded one version at a time while releases kept going out. More tests, safer releases.'
    }
  },
  {
    company: 'RS2i',
    meta: { fr: "2026 → aujourd'hui · ERP", en: '2026 → today · ERP' },
    headline: {
      fr: 'Règles métier, SQL Server, scripts de correction avec rollback',
      en: 'Business rules, SQL Server, fix scripts with rollback'
    },
    text: {
      fr: 'Un ERP critique pour la formation professionnelle : contrats, adhérents, autorisations. Débogage de MVC jusqu’aux procédures stockées, puis recette et mise en prod.',
      en: 'A business-critical ERP for professional training: contracts, members, authorizations. Debugging from MVC down to stored procedures, then staging and release.'
    }
  },
  {
    company: 'DIMO Software',
    meta: { fr: '2023 · GMAO', en: '2023 · CMMS' },
    headline: { fr: 'Modules legacy → Angular / .NET', en: 'Legacy modules → Angular / .NET' },
    text: {
      fr: 'Reprise de modules anciens, refactoring, un module à la fois.',
      en: 'Old modules taken over and refactored, one module at a time.'
    }
  }
];

export const LINKS = {
  github: 'https://github.com/AnassEREKYSY',
  linkedin: 'https://www.linkedin.com/in/anass-erekysy/',
  malt: 'https://www.malt.fr/profile/anasserekysy',
  upwork: 'https://www.upwork.com/freelancers/~019f535ba57e87cbb4',
  email: 'ereanass@gmail.com'
};
