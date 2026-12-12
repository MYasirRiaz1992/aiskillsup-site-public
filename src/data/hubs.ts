// Hub page definitions for every main menu destination.
// Counts, categories and cards are derived from published content at
// build time in HubPage.astro; this file only holds labels and copy.

import type { CollectionName } from './auto-fetch-core';

export type HubKey =
  | 'free-tools'
  | 'ai-tools'
  | 'courses'
  | 'prompts'
  | 'guides'
  | 'news'
  | 'roadmaps'
  | 'learn'
  | 'compare'
  | 'use-cases'
  | 'glossary'
  | 'cheat-sheets'
  | 'projects'
  | 'career-hub'
  | 'resources'
  | 'blog';

export interface HubDefinition {
  key: HubKey;
  title: string;
  eyebrow: string;
  lede: string;
  description: string;
  collections: CollectionName[];
  related: HubKey[];
  /** Distinct accent identity for this hub. */
  accent: string;
  accent2: string;
  icon: string;
  emptyText: string;
  /** Singular count noun for "N <noun>" labels, e.g. "tool", "AI tool", "news story". */
  countNoun: string;
}

export const HUBS: Record<HubKey, HubDefinition> = {
  'free-tools': {
    key: 'free-tools',
    title: 'Free Tools',
    eyebrow: 'Useful tools, free in your browser',
    lede: 'Fast, free tools that run right here. Pick a tool, do the job, and keep moving.',
    description: 'Free online tools from AISkillsUp Academy: calculators, converters, generators and more, free to use in your browser.',
    collections: ['tools'],
    related: ['ai-tools', 'prompts', 'guides', 'courses'],
    accent: '#0891b2', accent2: '#2563eb', icon: '⚡',
    emptyText: 'The first free tools are being prepared and checked. Explore AI tools, courses and guides while they arrive.',
    countNoun: 'tool',
  },
  'ai-tools': {
    key: 'ai-tools',
    title: 'AI Tools',
    eyebrow: 'Know your AI tools',
    lede: 'Clear pages on the AI tools people actually use: what each one does, who it helps, and how it compares, in plain words.',
    description: 'AI tool pages, best of lists and honest comparisons from AISkillsUp Academy, checked and written in simple words.',
    collections: ['ai-tools'],
    related: ['compare', 'free-tools', 'prompts', 'news'],
    accent: '#7c3aed', accent2: '#7c3aed', icon: '✦',
    emptyText: 'AI tool pages are being prepared. Read the latest news and courses while they arrive.',
    countNoun: 'AI tool',
  },
  courses: {
    key: 'courses',
    title: 'Courses',
    eyebrow: 'Learn step by step',
    lede: 'Structured courses with clear lessons and a path you can actually finish, from first idea to real skill.',
    description: 'Free step by step courses on AI, coding and digital skills from AISkillsUp Academy.',
    collections: ['courses'],
    related: ['roadmaps', 'learn', 'guides', 'projects'],
    accent: '#0066ff', accent2: '#06b6d4', icon: '🎓',
    emptyText: 'Courses are being prepared. Explore guides and AI tools while they arrive.',
    countNoun: 'course',
  },
  prompts: {
    key: 'prompts',
    title: 'Prompts',
    eyebrow: 'Prompt craft, ready to use',
    lede: 'Specific, tested prompts you can copy, adapt and reuse with your favourite AI assistant.',
    description: 'Ready to use AI prompts for writing, coding, study, business and more from AISkillsUp Academy.',
    collections: ['prompts'],
    related: ['ai-tools', 'guides', 'courses', 'free-tools'],
    accent: '#4f46e5', accent2: '#7c3aed', icon: '✎',
    emptyText: 'The prompt library is being prepared and tested. Explore AI tools and courses while it arrives.',
    countNoun: 'prompt',
  },
  guides: {
    key: 'guides',
    title: 'Guides',
    eyebrow: 'Practical how to guides',
    lede: 'Step by step guides that show you how to do the work, not just read about it.',
    description: 'Practical AI and IT guides from AISkillsUp Academy, written in clear simple steps.',
    collections: ['guides'],
    related: ['learn', 'courses', 'resources', 'ai-tools'],
    accent: '#059669', accent2: '#06b6d4', icon: '🧭',
    emptyText: 'Guides are being written. Start a course or explore AI tools while they arrive.',
    countNoun: 'guide',
  },
  news: {
    key: 'news',
    title: 'News',
    eyebrow: 'Latest in AI and IT',
    lede: 'Short, useful updates on AI and IT, written in simple words and linked to the source.',
    description: 'Latest AI and IT news from AISkillsUp Academy, short updates in simple words with source links.',
    collections: ['news'],
    related: ['ai-tools', 'guides', 'courses', 'compare'],
    accent: '#0f766e', accent2: '#0891b2', icon: '◉',
    emptyText: 'News updates are on the way. Explore AI tools and courses meanwhile.',
    countNoun: 'news story',
  },
  roadmaps: {
    key: 'roadmaps',
    title: 'Roadmaps',
    eyebrow: 'Your path, mapped',
    lede: 'Clear learning roadmaps that show what to learn first, next and later, without the confusion.',
    description: 'Learning roadmaps for AI, coding and digital skills from AISkillsUp Academy.',
    collections: ['roadmaps'],
    related: ['courses', 'learn', 'projects', 'career-hub'],
    accent: '#06b6d4', accent2: '#0066ff', icon: '🗺',
    emptyText: 'Roadmaps are being mapped. Start a course while they arrive.',
    countNoun: 'roadmap',
  },
  learn: {
    key: 'learn',
    title: 'Learn',
    eyebrow: 'Learn something new',
    lede: 'Friendly lessons and explainers that make AI and IT ideas easy to understand and use.',
    description: 'Learn AI and IT with friendly lessons and explainers from AISkillsUp Academy.',
    collections: ['learn'],
    related: ['courses', 'guides', 'glossary', 'roadmaps'],
    accent: '#2563eb', accent2: '#7c3aed', icon: '📚',
    emptyText: 'Learning posts are being written. Start a course while they arrive.',
    countNoun: 'article',
  },
  compare: {
    key: 'compare',
    title: 'Compare',
    eyebrow: 'Side by side, honestly',
    lede: 'Honest comparisons that help you pick the right AI tool for your work, budget and style.',
    description: 'AI tool comparisons from AISkillsUp Academy: features, pricing and who each tool is best for.',
    collections: ['compare'],
    related: ['ai-tools', 'guides', 'news', 'free-tools'],
    accent: '#7c3aed', accent2: '#06b6d4', icon: '⚖',
    emptyText: 'Comparisons are being prepared. Explore AI tool pages while they arrive.',
    countNoun: 'comparison',
  },
  'use-cases': {
    key: 'use-cases',
    title: 'Use Cases',
    eyebrow: 'AI at work in real life',
    lede: 'Real ways people use AI for study, work, business and creativity, with steps you can copy.',
    description: 'AI use cases with practical steps for study, work, business and creativity from AISkillsUp Academy.',
    collections: ['use-cases'],
    related: ['ai-tools', 'guides', 'prompts', 'courses'],
    accent: '#d97706', accent2: '#7c3aed', icon: '💡',
    emptyText: 'Use cases are being collected. Explore AI tools and guides while they arrive.',
    countNoun: 'use case',
  },
  glossary: {
    key: 'glossary',
    title: 'Glossary',
    eyebrow: 'Words made simple',
    lede: 'AI and IT terms explained in plain words, so every page on this site makes sense.',
    description: 'AI and IT glossary from AISkillsUp Academy: terms explained in simple clear words.',
    collections: ['glossary'],
    related: ['learn', 'guides', 'courses', 'resources'],
    accent: '#0891b2', accent2: '#059669', icon: 'Aa',
    emptyText: 'Glossary terms are being written. Explore Learn and Guides while they arrive.',
    countNoun: 'term',
  },
  'cheat-sheets': {
    key: 'cheat-sheets',
    title: 'Cheat Sheets',
    eyebrow: 'Quick reference, zero fluff',
    lede: 'Compact cheat sheets that put the key commands, shortcuts and ideas on one page.',
    description: 'Cheat sheets for AI, coding and digital skills from AISkillsUp Academy.',
    collections: ['cheat-sheets'],
    related: ['courses', 'guides', 'resources', 'projects'],
    accent: '#7c3aed', accent2: '#7c3aed', icon: '▦',
    emptyText: 'Cheat sheets are being prepared. Start a course while they arrive.',
    countNoun: 'cheat sheet',
  },
  projects: {
    key: 'projects',
    title: 'Projects',
    eyebrow: 'Build to learn',
    lede: 'Hands on projects that turn lessons into real skills and portfolio pieces.',
    description: 'Hands on AI and coding projects from AISkillsUp Academy, build to learn step by step.',
    collections: ['projects'],
    related: ['courses', 'roadmaps', 'career-hub', 'cheat-sheets'],
    accent: '#059669', accent2: '#0891b2', icon: '🛠',
    emptyText: 'Projects are being designed. Start a course while they arrive.',
    countNoun: 'project',
  },
  'career-hub': {
    key: 'career-hub',
    title: 'Career Hub',
    eyebrow: 'Skills that get hired',
    lede: 'Career guidance for AI and IT roles: skills to build, paths to follow and steps to take.',
    description: 'Career hub from AISkillsUp Academy: AI and IT career paths, skills and guidance.',
    collections: ['career-hub'],
    related: ['roadmaps', 'courses', 'projects', 'resources'],
    accent: '#0066ff', accent2: '#0891b2', icon: '🚀',
    emptyText: 'Career pages are being prepared. Explore roadmaps and courses while they arrive.',
    countNoun: 'career guide',
  },
  resources: {
    key: 'resources',
    title: 'Resources',
    eyebrow: 'Useful things, gathered',
    lede: 'Helpful resources gathered in one calm place for curious minds: references, templates and more.',
    description: 'Resources from AISkillsUp Academy: references, templates and useful links for learners.',
    collections: ['resources'],
    related: ['guides', 'glossary', 'cheat-sheets', 'learn'],
    accent: '#4f46e5', accent2: '#7c3aed', icon: '◆',
    emptyText: 'Resources are being gathered. Explore guides and glossary while they arrive.',
    countNoun: 'resource',
  },
  blog: {
    key: 'blog',
    title: 'Blog',
    eyebrow: 'Articles that solve real problems',
    lede: 'Practical articles on AI tools, coding, prompts, careers and free tools, written in clear words and linked to working tools and courses.',
    description: 'The AISkillsUp Academy blog: practical articles on AI tools, coding, prompts, careers and free online tools.',
    collections: ['blog'],
    related: ['guides', 'courses', 'ai-tools', 'news'],
    accent: '#2563eb', accent2: '#0891b2', icon: '✦',
    emptyText: 'The first blog articles are being written and checked. Explore guides and courses while they arrive.',
    countNoun: 'article',
  },
};

export const HUB_KEYS = Object.keys(HUBS) as HubKey[];

/** Plural of a count noun: "story" -> "stories", everything else + "s". */
export function pluralNoun(noun: string): string {
  return noun.endsWith('y') ? `${noun.slice(0, -1)}ies` : `${noun}s`;
}

/** "227 tools", "1 news story"; with published=true, "227 published tools". */
export function countText(count: number, noun: string, published = false): string {
  const word = count === 1 ? noun : pluralNoun(noun);
  return published ? `${count} published ${word}` : `${count} ${word}`;
}


