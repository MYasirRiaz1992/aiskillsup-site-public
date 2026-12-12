// Content collection schemas for AISkillsUp Academy.
// Frontmatter model from the Site Blueprint, section 6.
// The build fails on missing or wrong fields, so writers must match this file.
// The 11 collections named in section 6 carry their extra fields below.
// compare, use-cases, cheat-sheets, projects and career-hub use the common
// frontmatter only, because section 6 gives no extra fields for them.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const common = {
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  category: z.string(),
  subcategory: z.string().optional(),
  topics: z.array(z.string()).default([]),
  entities: z.array(z.string()).default([]),
  priority: z.enum(['P1', 'P2', 'P3']),
  status: z.enum(['draft', 'published']),
  datePublished: z.coerce.date(),
  dateModified: z.coerce.date(),
  author: z.string(),
  faq: z
    .array(z.object({ q: z.string(), a: z.string() }))
    .optional(),
  oldUrl: z.string().url().optional(),
};

const tools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tools' }),
  schema: z.object({
    ...common,
    toolType: z.enum(['browser', 'ai', 'api']),
    toolFolder: z.string(),
  }),
});

const aiTools = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ai-tools' }),
  schema: z.object({
    ...common,
    vendor: z.string(),
    officialUrl: z.string().url().optional(),
    pricing: z.object({
      free: z.boolean(),
      from: z.union([z.string(), z.number()]).optional(),
      currency: z.string().optional(),
    }),
    platforms: z.array(z.string()),
    factsCheckedOn: z.coerce.date(),
    alternatives: z.array(z.string()).default([]),
    kind: z.enum(['tool', 'list', 'comparison']),
  }),
});

const courses = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/courses' }),
  schema: z.object({
    ...common,
    level: z.string(),
    wave: z.number().int(),
    hours: z.number(),
    prerequisites: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
  }),
});

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lessons' }),
  schema: z.object({
    ...common,
    course: z.string(),
    order: z.number().int(),
    previous: z.string().optional(),
    next: z.string().optional(),
  }),
});

const roadmaps = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/roadmaps' }),
  schema: z.object({
    ...common,
    steps: z.array(z.string()),
  }),
});

const prompts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/prompts' }),
  schema: z.object({
    ...common,
    promptText: z.string(),
    worksWith: z.array(z.string()),
    variables: z.array(z.string()).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    ...common,
    level: z.string(),
    readingMinutes: z.number().int(),
  }),
});

const learn = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learn' }),
  schema: z.object({
    ...common,
    level: z.string(),
    readingMinutes: z.number().int(),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/news' }),
  schema: z.object({
    ...common,
    sourceName: z.string(),
    sourceUrl: z.string().url(),
    newsCategory: z.string(),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/glossary' }),
  schema: z.object({
    ...common,
    term: z.string(),
    shortDefinition: z.string(),
    related: z.array(z.string()).default([]),
  }),
});

const cheatSheets = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/cheat-sheets' }),
  schema: z.object({ ...common }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({ ...common }),
});

const careerHub = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/career-hub' }),
  schema: z.object({ ...common }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: z.object({
    ...common,
    externalUrl: z.string().url(),
    verifiedOn: z.coerce.date(),
  }),
});

const compare = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/compare' }),
  schema: z.object({ ...common }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    ...common,
    // Blog articles always sit in one taxonomy category and one
    // sub-category (src/data/blog-taxonomy.ts), so subcategory is
    // required here even though common makes it optional.
    subcategory: z.string(),
    articleType: z.string(),
    mainPhrase: z.string().optional(),
    level: z.string().optional(),
    readingMinutes: z.number().int().optional(),
    // Scheduled indexing (brief B4): before this date the article
    // is noindex and stays out of the sitemap.
    indexFrom: z.coerce.date().optional(),
    checkedOn: z.coerce.date().optional(),
  }),
});

const useCases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/use-cases' }),
  schema: z.object({ ...common }),
});

export const collections = {
  tools,
  'ai-tools': aiTools,
  courses,
  lessons,
  roadmaps,
  prompts,
  guides,
  learn,
  news,
  glossary,
  'cheat-sheets': cheatSheets,
  projects,
  'career-hub': careerHub,
  resources,
  compare,
  'use-cases': useCases,
  blog,
};

