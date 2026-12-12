// Site navigation data (Blueprint sections 3 and 9, ).
// Labels and routes come from the Blueprint only. Counts, categories
// and featured pages are generated from published content in
// src/data/hub-index.ts; this file only fixes menu order.

export interface NavLink {
  label: string;
  href: string;
}

/** Primary mega menu items, in Blueprint order. */
export const primaryNav: NavLink[] = [
  { label: 'Free Tools', href: '/free-tools/' },
  { label: 'AI Tools', href: '/ai-tools/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Prompts', href: '/prompts/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'News', href: '/news/' },
  { label: 'Blog', href: '/blog/' },
];

/** Items under the "More" menu (Blueprint section 9; Community is later). */
export const moreNav: NavLink[] = [
  { label: 'Start Here', href: '/start-here/' },
  { label: 'Roadmaps', href: '/roadmaps/' },
  { label: 'Learn', href: '/learn/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'Use Cases', href: '/use-cases/' },
  { label: 'Glossary', href: '/glossary/' },
  { label: 'Cheat Sheets', href: '/cheat-sheets/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Career Hub', href: '/career-hub/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About Muhammad', href: '/author/muhammad-yasir-riaz/' },
  { label: 'About the Academy', href: '/about/' },
];

/** All hubs index: every section reachable in two clicks. */
export const hubsLink: NavLink = { label: 'All Hubs', href: '/hubs/' };

/** Trust and legal pages (Blueprint section 3). */
export const legalNav: NavLink[] = [
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms of Use', href: '/terms-of-use/' },
  { label: 'Cookie Policy', href: '/cookie-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'DMCA', href: '/dmca/' },
  { label: 'Editorial Policy', href: '/editorial-policy/' },
  { label: 'How We Review AI Tools', href: '/how-we-review-ai-tools/' },
  { label: 'Corrections Policy', href: '/corrections-policy/' },
  { label: 'Advertising Disclosure', href: '/advertising-disclosure/' },
];

export const authorLink: NavLink = {
  label: 'Muhammad Yasir Riaz',
  href: '/author/muhammad-yasir-riaz/',
};

