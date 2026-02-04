import { createContext } from 'react';

export const languages = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.admin': 'Admin',
    'nav.language': 'Language',
    'nav.toggle': 'Dark mode',
    'nav.cta': 'Join now',
    'hero.badge': 'No commission freelance network',
    'hero.title': 'Build your network. Sell your skills. Keep 100% of earnings.',
    'hero.subtitle': 'IGWT PLATFORM connects network marketers and freelancers with buyers worldwide. Launch faster, stay organized, and thrive on a $3/month plan with a 7-day free trial.',
    'hero.primary': 'Start free trial',
    'hero.secondary': 'Explore marketplace',
    'features.title': 'Everything you need to win more projects',
    'features.subtitle': 'A modern platform designed for speed, clarity, and outcomes.',
    'features.items': [
      { title: 'Zero commission', description: 'Keep 100% of your earnings on every project.' },
      { title: 'Unified dashboard', description: 'Track projects, payouts, and clients in one clean workspace.' },
      { title: 'AI project matches', description: 'Get suggestions based on your skills and client history.' },
      { title: 'Secure payments', description: 'Stripe-powered billing with trial and recurring plans.' },
      { title: 'Lightning fast', description: 'Lightweight scripts and optimized performance.' },
      { title: 'Global ready', description: 'Multi-language support and mobile-first design.' }
    ],
    'search.title': 'Find your next opportunity',
    'search.subtitle': 'Search projects, filter by skill, and apply in minutes.',
    'search.cta': 'Post a project',
    'pricing.title': 'Simple pricing that scales with you',
    'pricing.subtitle': 'No commissions. Just one low monthly fee.',
    'testimonials.title': 'Loved by global freelancers',
    'testimonials.items': [
      { quote: 'I kept every dollar on my last campaign and got paid in 24 hours.', name: 'Tomiwa', role: 'Network Marketer' },
      { quote: 'IGWT is clean, fast, and the leads are high quality.', name: 'Sophie', role: 'Brand Strategist' },
      { quote: 'The AI suggestions are spot on for my profile.', name: 'Akash', role: 'Growth Consultant' }
    ],
    'reviews.title': 'Latest reviews',
    'reviews.items': [
      { name: 'Maya', rating: 5, feedback: 'Instant onboarding and transparent pricing.' },
      { name: 'Louis', rating: 4, feedback: 'The dashboard is simple and keeps me focused.' },
      { name: 'Fatima', rating: 5, feedback: 'Best place to find network marketing gigs.' }
    ],
    'cta.title': 'Ready to launch your next project?',
    'cta.subtitle': 'Start your 7-day free trial and build your freelance network.',
    'cta.primary': 'Get started',
    'cta.secondary': 'Talk to sales'
  },
  yo: {
    'nav.dashboard': 'Dasibodu',
    'nav.admin': 'Alákóso',
    'nav.language': 'Èdè',
    'nav.toggle': 'Ìpo òru',
    'nav.cta': 'Darapọ̀',
    'hero.badge': 'Ìbáṣepọ̀ aláṣẹ́-ọjà láìsí ìgbàwọ́',
    'hero.title': 'Kọ́ nẹ́tíwọ̀ọ̀kì rẹ. Ta ọgbọn rẹ. Gba 100% owó rẹ.',
    'hero.subtitle': 'IGWT PLATFORM so àwọn oníṣòwò nẹ́tíwọ̀ọ̀kì pọ̀ mọ́ àwọn oníbára káàkiri ayé pẹlu ìforúkọsílẹ̀ $3/osù àti ìdánwò ọfẹ ọjọ́ méje.',
    'hero.primary': 'Bẹrẹ ìdánwò ọfẹ',
    'hero.secondary': 'Wo ọjà iṣẹ́',
    'features.title': 'Gbogbo ohun tí o nílò',
    'features.subtitle': 'Àkọ́ọ̀kan iṣẹ́ tí ó yara, kedere, tó sì wulo.',
    'features.items': [
      { title: 'Ko sí ìgbàwọ́', description: 'Gba gbogbo owó tí o ṣiṣẹ́ fun.' },
      { title: 'Dasibodu kan ṣoṣo', description: 'Tẹ̀lé iṣẹ́, owó, àti oníbára ní ibi kan.' },
      { title: 'Àbá iṣẹ́ AI', description: 'Àwọn àbá tó dá lórí ìrírí rẹ.' },
      { title: 'Ìsanwó tó dájú', description: 'Stripe fún ìsanwó tó ní ìdánwò.' },
      { title: 'Yára gan-an', description: 'Ìmúlò tó rọrùn fún ìtẹ́lọ́run.' },
      { title: 'Ṣetan fún ayé', description: 'Èdè púpọ̀ àti fónú alágbèéká.' }
    ],
    'search.title': 'Wá iṣẹ́ tuntun',
    'search.subtitle': 'Ṣàwárí iṣẹ́, yàn ọgbọn, kí o sì bẹ̀rẹ̀ lẹ́sẹ̀kẹsẹ̀.',
    'search.cta': 'Fọwọ́ sí iṣẹ́',
    'pricing.title': 'Ìdíyelé tó rọrùn',
    'pricing.subtitle': 'Ko sí ìgbàwọ́. Ìsanwó osù kan.',
    'testimonials.title': 'Àwọn oníṣẹ́ tó ní ìdùnnú',
    'testimonials.items': [
      { quote: 'Mo gba gbogbo owó mi lẹ́sẹ̀kẹsẹ̀.', name: 'Tomiwa', role: 'Oníṣòwò nẹ́tíwọ̀ọ̀kì' },
      { quote: 'IGWT rọrùn, yára, a sì rí ìbáṣepọ̀ dájú.', name: 'Sophie', role: 'Onímọ̀ ìdánilẹ́kọ̀ọ́' },
      { quote: 'Àbá AI dá lórí iṣẹ́ mi dára gan-an.', name: 'Akash', role: 'Onímọ̀ ìdàgbàsókè' }
    ],
    'reviews.title': 'Àwọn ìdáhùn tuntun',
    'reviews.items': [
      { name: 'Maya', rating: 5, feedback: 'Ìforúkọsílẹ̀ rọrùn, iye náà kedere.' },
      { name: 'Louis', rating: 4, feedback: 'Dasibodu rọrùn, ó jẹ́ kó wulo.' },
      { name: 'Fatima', rating: 5, feedback: 'Pẹpẹ tó dára jùlọ fún iṣẹ́ nẹ́tíwọ̀ọ̀kì.' }
    ],
    'cta.title': 'Ṣetan láti bẹ̀rẹ̀?',
    'cta.subtitle': 'Bẹrẹ ìdánwò ọfẹ ọjọ́ méje, kí o sì kọ́ nẹ́tíwọ̀ọ̀kì rẹ.',
    'cta.primary': 'Bẹrẹ',
    'cta.secondary': 'Bá wa sọ̀rọ̀'
  },
  fr: {
    'nav.dashboard': 'Tableau de bord',
    'nav.admin': 'Admin',
    'nav.language': 'Langue',
    'nav.toggle': 'Mode sombre',
    'nav.cta': 'Rejoindre',
    'hero.badge': 'Marketplace freelance sans commission',
    'hero.title': 'Développez votre réseau. Vendez vos compétences. Gardez 100% de vos revenus.',
    'hero.subtitle': 'IGWT PLATFORM connecte les freelances et marketeurs avec des clients partout dans le monde. 3 $/mois avec 7 jours d’essai.',
    'hero.primary': 'Démarrer l’essai',
    'hero.secondary': 'Explorer le marché',
    'features.title': 'Tout ce qu’il faut pour réussir',
    'features.subtitle': 'Une plateforme moderne, rapide et claire.',
    'features.items': [
      { title: 'Zéro commission', description: 'Gardez 100% de vos revenus.' },
      { title: 'Tableau unifié', description: 'Suivez projets, paiements et clients.' },
      { title: 'Suggestions IA', description: 'Des recommandations selon vos compétences.' },
      { title: 'Paiements sécurisés', description: 'Facturation Stripe avec essai gratuit.' },
      { title: 'Ultra rapide', description: 'Scripts légers et performance optimisée.' },
      { title: 'International', description: 'Support multi-langues et mobile.' }
    ],
    'search.title': 'Trouvez votre prochaine mission',
    'search.subtitle': 'Recherchez des projets et postulez rapidement.',
    'search.cta': 'Publier un projet',
    'pricing.title': 'Un tarif simple et transparent',
    'pricing.subtitle': 'Aucune commission. Un petit abonnement.',
    'testimonials.title': 'Apprécié par les freelances',
    'testimonials.items': [
      { quote: 'J’ai gardé chaque dollar sur ma dernière mission.', name: 'Tomiwa', role: 'Marketeur réseau' },
      { quote: 'IGWT est clair, rapide et efficace.', name: 'Sophie', role: 'Stratège de marque' },
      { quote: 'Les suggestions IA sont excellentes.', name: 'Akash', role: 'Consultant croissance' }
    ],
    'reviews.title': 'Derniers avis',
    'reviews.items': [
      { name: 'Maya', rating: 5, feedback: 'Onboarding rapide et prix transparent.' },
      { name: 'Louis', rating: 4, feedback: 'Le tableau est simple et efficace.' },
      { name: 'Fatima', rating: 5, feedback: 'La meilleure plateforme pour le marketing réseau.' }
    ],
    'cta.title': 'Prêt à lancer votre prochain projet ?',
    'cta.subtitle': 'Démarrez votre essai gratuit de 7 jours.',
    'cta.primary': 'Commencer',
    'cta.secondary': 'Parler au support'
  }
};

export const LanguageContext = createContext({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key
});
