import { Translations } from './services/translation.service';

/*
  Every string on the site, in French and English.
  Facts only: no client is invented, own products are never called client work.
*/
export const translations: Record<'en' | 'fr', Translations> = {
  fr: {
    nav: {
      main: 'Navigation principale',
      skip: 'Aller au contenu',
      apps: 'Applis',
      work: 'Parcours',
      offers: 'Offres',
      method: 'Méthode',
      write: 'Écrire',
      langEn: 'Passer en anglais',
      langFr: 'Passer en français',
      themeDark: 'Thème sombre',
      themeLight: 'Thème clair'
    },
    hero: {
      meta: 'Paris · développeur full-stack · FR / AR / EN',
      titleA: 'Je reprends les applis web déjà commencées, et je les ',
      titleMark: 'termine',
      sub: "Plus de 4 ans en .NET et Angular en entreprise. React, Next.js et Supabase sur mes propres applis, en ligne aujourd'hui. Envoyez-moi ce qui casse ou ce qui manque.",
      cta: 'Envoyer ce qui coince',
      promise: 'Je réponds avec un premier jalon et un prix fixe.',
      proofWork: 'En entreprise :',
      proofLive: 'En ligne :',
      photoAlt: 'Anass Erekysy',
      caption: 'Anass Erekysy, Paris, 2026.'
    },
    colophon: {
      lastDeploy: 'Dernière mise en prod :',
      hosted: 'Hébergé sur mon VPS · Docker · Nginx'
    },
    apps: {
      title: 'Les applis que je construis et fais tourner',
      intro: "Mes propres produits. Ils tournent en production et la plupart s'ouvrent d'un clic.",
      colNum: 'N°',
      colApp: 'Appli',
      colDoes: "Ce qu'elle fait",
      colStack: 'Stack',
      colStatus: 'Statut',
      live: 'EN LIGNE',
      liveShort: 'en ligne',
      others: 'Et aussi'
    },
    work: {
      title: "Là où j'ai travaillé",
      before: 'Avant : Préfecture de Meknès (appli Flutter hors ligne, 2022) · Tribunal de Sidi Kacem (appli PHP, 2021)'
    },
    offers: {
      title: 'Comment je commencerais chez vous',
      fixTitle: 'Réparer et finir',
      fixText: "Une appli à moitié faite, cassée, laissée par un autre développeur ou sortie d'un outil comme Lovable. Je lis le code, puis je corrige le premier bug bloquant ou je livre l'écran qui manque.",
      fixMeta: 'React · Next.js · Node · Laravel · Supabase · Premier jalon à prix fixe, convenu avant de commencer',
      upTitle: 'Mettre à jour un legacy',
      upText: 'Des versions Angular ou .NET en retard, des modules anciens, des données SQL Server à manier avec soin. Une étape à la fois, et les livraisons continuent.',
      upMeta: '.NET · Angular · SQL Server · Premier jalon : un module ou une version',
      notFor: 'Pas pour moi : un site vitrine à partir de zéro, WordPress ou Shopify, une appli mobile, un temps plein sur site.'
    },
    rules: {
      title: 'Règles de la maison',
      list: [
        'Je lis le code existant avant de proposer quoi que ce soit.',
        'La solution la plus simple qui tient dans votre code.',
        'De petits changements, faciles à relire.',
        'Des tests là où une erreur coûte cher.',
        'Staging avant la prod. Toujours un script de rollback.',
        "Avec l'IA, le code calcule les chiffres et l'utilisateur confirme chaque action."
      ]
    },
    contact: {
      title: 'Une appli bloquée ?',
      lead: 'Envoyez le dépôt ou une capture de ce qui ne va pas. Je reviens avec un premier jalon et un prix fixe.',
      platforms: 'Vous préférez une plateforme ?',
      malt: '5 recommandations sur Malt',
      buildInPublic: 'Nomos construit en public sur LinkedIn',
      link: "Lien de l'appli ou du dépôt (facultatif)",
      problem: 'Ce qui casse ou ce qui manque',
      deadline: 'Pour quand ?',
      email: 'Votre email',
      send: 'Envoyer ce qui coince',
      sending: 'Envoi…',
      success: 'Bien reçu. Je vous réponds avec une première étape et un prix.',
      error: "L'envoi n'a pas marché. Écrivez-moi directement : ereanass@gmail.com",
      errEmail: 'Un email valide, pour pouvoir vous répondre.',
      errProblem: 'Quelques mots de plus (20 caractères minimum).',
      unavailable: 'Le formulaire est indisponible. Écrivez-moi : ereanass@gmail.com'
    },
    footer: {
      uses: "Ce que j'utilise",
      usesText: 'C#, .NET 4.8 à 8, Angular, SQL Server. React, Next.js, Node, NestJS, Laravel, Supabase, PostgreSQL. Docker, GitHub Actions, Azure DevOps.',
      school: 'Formation',
      schoolText: 'Master Développement des SI, H3 Hitema, 2025. Licence informatique, Aix-Marseille. DUT génie logiciel, EST Meknès.',
      elsewhere: 'Ailleurs',
      languages: 'Français, arabe, anglais.',
      built: 'Codé et hébergé par moi. Paris.'
    }
  },

  en: {
    nav: {
      main: 'Main navigation',
      skip: 'Skip to content',
      apps: 'Apps',
      work: 'Work',
      offers: 'Offers',
      method: 'Method',
      write: 'Write',
      langEn: 'Switch to English',
      langFr: 'Switch to French',
      themeDark: 'Dark theme',
      themeLight: 'Light theme'
    },
    hero: {
      meta: 'Paris · full-stack developer · FR / AR / EN',
      titleA: 'I take over web apps someone already started, and I ',
      titleMark: 'finish',
      sub: '4+ years of .NET and Angular at work. React, Next.js and Supabase on apps of my own that are live right now. Send me what breaks or what’s missing.',
      cta: 'Send me what’s broken',
      promise: 'I reply with a first milestone and a fixed price.',
      proofWork: 'At work:',
      proofLive: 'Live:',
      photoAlt: 'Anass Erekysy',
      caption: 'Anass Erekysy, Paris, 2026.'
    },
    colophon: {
      lastDeploy: 'Last release:',
      hosted: 'Hosted on my own VPS · Docker · Nginx'
    },
    apps: {
      title: 'Apps I build and run',
      intro: 'My own products. They run in production and most of them open in one click.',
      colNum: 'No.',
      colApp: 'App',
      colDoes: 'What it does',
      colStack: 'Stack',
      colStatus: 'Status',
      live: 'LIVE',
      liveShort: 'live',
      others: 'Also'
    },
    work: {
      title: 'Where I’ve worked',
      before: 'Before: Préfecture de Meknès (offline Flutter app, 2022) · Tribunal de Sidi Kacem (PHP app, 2021)'
    },
    offers: {
      title: 'How I’d start on yours',
      fixTitle: 'Fix and finish',
      fixText: 'An app that’s half done, broken, left by another developer or generated by a tool like Lovable. I read the code, then fix the first blocking bug or ship the missing screen.',
      fixMeta: 'React · Next.js · Node · Laravel · Supabase · First milestone at a fixed price, agreed before I start',
      upTitle: 'Upgrade a legacy app',
      upText: 'Angular or .NET versions behind, old modules, SQL Server data that needs care. One step at a time, and releases keep going.',
      upMeta: '.NET · Angular · SQL Server · First milestone: one module or one version',
      notFor: 'Not for me: a brochure site from scratch, WordPress or Shopify, a mobile app, a full-time on-site role.'
    },
    rules: {
      title: 'House rules',
      list: [
        'I read the existing code before I suggest anything.',
        'The simplest fix that fits your code.',
        'Small changes, easy to review.',
        'Tests where a mistake costs money.',
        'Staging before production. Always a rollback script.',
        'With AI, code computes the numbers and the user confirms every action.'
      ]
    },
    contact: {
      title: 'Got an app that’s stuck?',
      lead: 'Send the repo or a screenshot of what’s wrong. I’ll come back with a first milestone and a fixed price.',
      platforms: 'Prefer a platform?',
      malt: '5 recommendations on Malt',
      buildInPublic: 'Building Nomos in public on LinkedIn',
      link: 'Link to the app or repo (optional)',
      problem: 'What breaks or what’s missing',
      deadline: 'By when?',
      email: 'Your email',
      send: 'Send me what’s broken',
      sending: 'Sending…',
      success: 'Got it. I’ll reply with a first step and a price.',
      error: 'That didn’t go through. Write to me directly: ereanass@gmail.com',
      errEmail: 'A valid email, so I can reply.',
      errProblem: 'A few more words (20 characters minimum).',
      unavailable: 'The form is unavailable. Write to me: ereanass@gmail.com'
    },
    footer: {
      uses: 'What I use',
      usesText: 'C#, .NET 4.8 to 8, Angular, SQL Server. React, Next.js, Node, NestJS, Laravel, Supabase, PostgreSQL. Docker, GitHub Actions, Azure DevOps.',
      school: 'School',
      schoolText: 'Master’s in Information Systems Development, H3 Hitema, 2025. BSc Computer Science, Aix-Marseille. DUT Software Engineering, EST Meknès.',
      elsewhere: 'Elsewhere',
      languages: 'French, Arabic, English.',
      built: 'Built and hosted by me. Paris.'
    }
  }
};
