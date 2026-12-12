// Shared validation for published content detail routes.
//
// Frontmatter slugs become URL path segments, so every segment must be a
// plain lowercase slug. This rejects path traversal, separators, spaces and
// reserved segments before Astro builds a route from them.

const DETAIL_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function assertDetailSlug(
  value: string,
  label: string,
  reserved: readonly string[] = [],
): string {
  if (!DETAIL_SLUG_PATTERN.test(value)) {
    throw new Error(`${label}: invalid published slug "${value}".`);
  }
  if (reserved.includes(value)) {
    throw new Error(`${label}: slug "${value}" is reserved.`);
  }
  return value;
}

export function assertUniqueDetailRoute(
  seen: Set<string>,
  route: string,
  label: string,
): void {
  if (seen.has(route)) {
    throw new Error(`${label}: duplicate published route "${route}".`);
  }
  seen.add(route);
}

/**
 * Whole slug tokens whose correct label is not plain title case:
 * acronyms stay uppercase (SEO, not Seo; AI, not Ai) and brands
 * keep their own spelling (WordPress, ChatGPT). Matching is by
 * whole token only, so "ai" inside another word is never touched,
 * and plain words like "git" stay "Git".
 */
const LABEL_WORDS: Record<string, string> = {
  ai: 'AI',
  api: 'API',
  apis: 'APIs',
  ar: 'AR',
  aws: 'AWS',
  cd: 'CD',
  chatgpt: 'ChatGPT',
  ci: 'CI',
  cli: 'CLI',
  cms: 'CMS',
  cpu: 'CPU',
  crm: 'CRM',
  css: 'CSS',
  css3: 'CSS3',
  csv: 'CSV',
  devops: 'DevOps',
  dns: 'DNS',
  faq: 'FAQ',
  faqs: 'FAQs',
  gcp: 'GCP',
  git: 'Git',
  github: 'GitHub',
  gpt: 'GPT',
  gpu: 'GPU',
  html: 'HTML',
  html5: 'HTML5',
  http: 'HTTP',
  https: 'HTTPS',
  ide: 'IDE',
  iot: 'IoT',
  ip: 'IP',
  it: 'IT',
  javascript: 'JavaScript',
  jquery: 'jQuery',
  js: 'JS',
  json: 'JSON',
  jwt: 'JWT',
  llm: 'LLM',
  llms: 'LLMs',
  mdx: 'MDX',
  ml: 'ML',
  mongodb: 'MongoDB',
  mysql: 'MySQL',
  nextjs: 'Next.js',
  nlp: 'NLP',
  nodejs: 'Node.js',
  npm: 'NPM',
  oauth: 'OAuth',
  openai: 'OpenAI',
  os: 'OS',
  pdf: 'PDF',
  php: 'PHP',
  postgresql: 'PostgreSQL',
  ram: 'RAM',
  rss: 'RSS',
  saas: 'SaaS',
  sdk: 'SDK',
  seo: 'SEO',
  sql: 'SQL',
  ssd: 'SSD',
  ssl: 'SSL',
  ts: 'TS',
  typescript: 'TypeScript',
  ui: 'UI',
  url: 'URL',
  urls: 'URLs',
  ux: 'UX',
  vpn: 'VPN',
  vr: 'VR',
  vscode: 'VS Code',
  vuejs: 'Vue.js',
  wordpress: 'WordPress',
  xml: 'XML',
  youtube: 'YouTube',
};

export function categoryLabel(category: string): string {
  return category
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === 'and') return 'and';
      return (
        LABEL_WORDS[lower] ?? word.charAt(0).toUpperCase() + word.slice(1)
      );
    })
    .join(' ');
}

/** URL segment for a category value, for example "AI Writing" to "ai-writing". */
export function categorySlug(category: string): string {
  return category
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
