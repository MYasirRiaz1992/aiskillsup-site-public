// Blog taxonomy (Blog Mass Production brief, Scout task B1).
//
// The 17 starter categories and their sub-categories. This file is
// the single source: hub, category routes, breadcrumbs and the
// registry checks (B3) all read it, so a taxonomy change is one
// edit here. A new category needs the Planner's OK and a Hub Pages
// row in the Master Tracker.
//
// Frontmatter stores labels, for example category: "AI Tools and
// Chatbots" and subcategory: "ChatGPT". Routes use slugs derived
// with categorySlug(), the same rule as every other section.

import { categorySlug } from './detail-routes';

export interface BlogSubcategory {
  label: string;
  slug: string;
}

export interface BlogCategory {
  label: string;
  slug: string;
  /** Unique category intro, 80 to 150 words. */
  intro: string;
  subcategories: BlogSubcategory[];
}

function category(
  label: string,
  intro: string,
  subcategories: string[],
): BlogCategory {
  return {
    label,
    slug: categorySlug(label),
    intro,
    subcategories: subcategories.map((sub) => ({
      label: sub,
      slug: categorySlug(sub),
    })),
  };
}

export const BLOG_TAXONOMY: BlogCategory[] = [
  category(
    'AI Tools and Chatbots',
    'Chatbots and AI tools change fast, and their help pages rarely explain the simple things first. Articles here show how tools like ChatGPT, Claude and Gemini actually work in daily use: what the free plan gives you, where the limits sit, and which tool fits which job. You will find honest comparisons, step by step how to guides, and fixes for common problems. Every price and limit is checked on the official site, with the check date shown. Start with the tool you already use, then read the comparison before you pay for anything.',
    [
      'ChatGPT', 'Claude', 'Gemini', 'Copilot', 'Perplexity', 'DeepSeek',
      'Image AI', 'Video AI', 'Audio and Music AI', 'Writing AI',
      'Coding AI', 'Research and Study AI', 'AI Agents', 'Open Source AI',
      'AI for Business',
    ],
  ),
  category(
    'Prompt Engineering',
    'A good prompt is a clear instruction, not a magic spell. This category teaches prompt engineering from the first simple request to system prompts and reusable templates. You will see the actual prompt, the output it produced, and why one version worked better than another. Topics cover writing, coding, marketing, study and business prompts, plus the mistakes that make AI answers vague or wrong. Each article gives you prompts you can copy and adapt today. If your AI answers feel weak, start with the basics here before you change tools.',
    [
      'Basics', 'Techniques', 'System Prompts', 'Writing Prompts',
      'Coding Prompts', 'Marketing Prompts', 'Study Prompts',
      'Business Prompts', 'Image Prompts', 'Prompt Mistakes',
    ],
  ),
  category(
    'AI Concepts',
    'AI words are everywhere, but clear meanings are rare. Articles here explain the ideas behind modern AI in plain words: machine learning, deep learning, large language models, tokens, embeddings and retrieval. You will learn what a model can do, what it cannot do, and why it sometimes sounds confident while being wrong. Safety and ethics topics stay practical and honest. No maths degree is needed. Each explainer builds on simple examples first, then adds the technical term once the idea is clear, so you can read AI news with confidence.',
    [
      'Machine Learning', 'Deep Learning', 'LLMs and Tokens',
      'Embeddings and RAG', 'Fine-tuning', 'AI Agents Explained',
      'AI Safety and Ethics', 'AI Terms Explained',
    ],
  ),
  category(
    'Programming and Coding',
    'Learning to code is easier when each lesson solves one real problem. This category covers Python, JavaScript, TypeScript, HTML and CSS, SQL, Git and more, from first steps to advanced topics. Every code sample is run and tested before it is published, and many articles link to our Playground so you can try the code yourself. You will also find debugging guides, common error fixes, algorithms explained with drawings in words, and honest advice on what to learn next. Pick your language, start at your level, and build something small today.',
    [
      'Python', 'JavaScript', 'TypeScript', 'HTML and CSS', 'SQL',
      'Git and GitHub', 'Java', 'C and C++', 'Go', 'Rust', 'PHP', 'Bash',
      'Algorithms', 'Debugging', 'APIs', 'Regex',
    ],
  ),
  category(
    'Web Development',
    'Web development joins many skills: pages, styles, scripts, data and hosting. Articles here connect those pieces in a calm order. Frontend topics cover layout, components and speed. Backend topics cover servers, APIs and databases. You will also find React and Next.js guidance, Astro site building, performance checks, SEO for developers, and deployment with Cloudflare. Each article explains why a step matters, not only which button to press. Whether you build your first site or improve a live one, start with the topic closest to your current problem.',
    [
      'Frontend', 'Backend', 'React and Next.js', 'Astro', 'Databases',
      'Performance', 'SEO for Developers', 'Deployment and Cloudflare',
    ],
  ),
  category(
    'Data and Analytics',
    'Data skills turn raw numbers into clear decisions. This category teaches Python for data work, SQL analytics, statistics in plain words, and charts that tell the truth. You will learn how to clean messy tables, ask better questions of a dataset, and present results so other people understand them. Excel and Google Sheets topics help when a full program is more than you need. Machine learning project articles show the full path from data to a working model. Start with the tool you have, then grow into code when the questions get bigger.',
    [
      'Python for Data', 'SQL Analytics', 'Statistics',
      'Data Visualization', 'Excel and Sheets for Data', 'ML Projects',
    ],
  ),
  category(
    'Cybersecurity and Privacy',
    'Staying safe online is mostly a set of calm habits. Articles here explain passwords, two factor authentication, encryption, phishing and scams in simple words, with steps you can finish today. Secure coding topics help builders protect their users. Privacy basics show what data you share and how to share less. Everything here is defensive and informational: we teach protection, never attacks. If a message pressures you to act fast, slow down and read the matching guide here first. Small checks, done regularly, prevent most common problems.',
    [
      'Passwords and Authentication', 'Encryption', 'Phishing and Scams',
      'Safe Browsing', 'Secure Coding', 'Privacy Basics',
    ],
  ),
  category(
    'Cloud, DevOps and IT',
    'Modern sites and apps run on servers, containers and pipelines that many learners find confusing. This category explains Linux, Docker, CI/CD, networking and cloud basics one piece at a time. You will learn what each tool does, when you need it, and when a simpler choice is better. Monitoring articles show how to know your site is healthy before users complain. Examples stay small and practical, with commands you can test safely. Start with Linux basics if servers are new to you, then follow the path toward deployment.',
    [
      'Linux', 'Docker', 'CI/CD', 'Networking', 'Servers', 'Cloud Basics',
      'Monitoring',
    ],
  ),
  category(
    'Free Online Tools',
    'Small jobs should not need big software. This category explains the free tools on this site and the methods behind them: calculators, converters, text tools, developer tools, SEO tools and maths tools. Each article shows how to use the tool, the formula or rule it follows, and the mistakes to avoid. Student tools and image or file tools get the same clear treatment. Every tool linked here runs in your browser and is free to use. Find your task, read the short guide, then open the tool and finish the job.',
    [
      'Calculators', 'Converters', 'Text Tools', 'Developer Tools',
      'SEO Tools', 'Math Tools', 'Student Tools', 'Image and File Tools',
    ],
  ),
  category(
    'Productivity and Office',
    'Office work gets faster when the software does the repetitive parts. Articles here cover Excel, Google Sheets, documents and notes, with formulas and features explained through real tasks. Automation and no-code topics show how to connect apps and save hours each week, without writing a full program. Workflow articles help you organise tasks, files and follow ups in a system you will actually keep. Each guide starts from a common problem, like a messy spreadsheet or a lost document, and ends with a clean, repeatable method.',
    [
      'Excel', 'Google Sheets', 'Documents', 'Notes', 'Automation',
      'No-code', 'Workflows',
    ],
  ),
  category(
    'Careers and Skills',
    'Skills matter, but employers and clients also need to see them clearly. This category covers IT careers, resumes, interviews, freelancing and virtual assistant work, with honest steps and realistic expectations. You will learn which skills to build first, how to show your work, and how to prepare for common interview questions. Learning plan articles help you choose a direction and stay on it. Nothing here promises quick money. Instead, each article gives you a next step you can finish this week, whether you want a job, clients, or a career change.',
    [
      'IT Careers', 'Resumes and Interviews', 'Freelancing',
      'Virtual Assistant', 'Learning Plans',
    ],
  ),
  category(
    'Courses and Study Guides',
    'There are more courses online than anyone can finish, so choosing well matters. Articles here compare the best courses by topic, explain study plans that fit real schedules, and map learning paths from beginner to advanced. You will find advice on how to learn a skill in 30 days, how to take notes that help later, and how to know when to move from watching to building. Our own free courses are linked where they fit. Start with a path, follow it in order, and measure progress by what you can do.',
    [
      'Best Courses', 'Study Plans', 'Learning Paths',
      'Beginner to Advanced',
    ],
  ),
  category(
    'Tech News Explainers',
    'AI and tech news moves quickly, and headlines often hide the useful part. Explainers here answer three questions: what changed, who it affects, and what you should do next. Model releases, product updates and wider trends are checked against official announcements, with dates shown. We add context from our tool pages, guides and courses so a release becomes a decision, not just a headline. Read these articles when a tool you use changes its price, limits or features, and you want the calm version of the story.',
    ['Model Releases', 'Product Updates', 'Trends', 'What Changed'],
  ),
  category(
    'Online Business with Tech',
    'Small businesses and freelancers can now do work that once needed a full team. Articles here cover freelancing tools, digital marketing tools, content creation and AI for small business, with costs and limits checked on official sites. E-commerce topics explain store tools, product pages and simple analytics in plain words. Each article focuses on a real task: finding clients, writing product text, planning content, or answering customers faster. No income promises, only clear methods and honest tool choices. Start with the task that takes most of your week.',
    [
      'Freelancing Tools', 'Digital Marketing Tools', 'Content Creation',
      'AI for Small Business', 'E-commerce Tools',
    ],
  ),
  category(
    'Comparisons and Best-of',
    'Choosing between tools is hard when every site claims to be the best. Comparisons here state the selection rules first, then show a clear table of features, free plans and limits, checked on official pages with dates. X vs Y articles end with a direct answer: which one fits which person, and why. Alternatives lists include free and paid options, so a price rise does not trap you. Best-of lists explain how each pick earned its place. Read the table first for the short answer, then the details for your case.',
    ['X vs Y', 'Alternatives', 'Best-of Lists'],
  ),
  category(
    'Troubleshooting and Fixes',
    'Error messages look unfriendly, but most have a known cause and a short fix. This category collects real errors from Git, Python, JavaScript and common tools, with the exact message, the reason behind it, and steps that solve it. Common mistake articles help you avoid the problem next time. Each fix is tested before it is published, and we say clearly when a step can delete work, so you can back up first. Search for your exact error text, follow the steps in order, and check the result after each one.',
    [
      'Git Errors', 'Python Errors', 'JavaScript Errors', 'Tool Problems',
      'Common Mistakes',
    ],
  ),
  category(
    'Maths and Science for Tech',
    'Tech work uses more maths than it first appears, but you only need the right pieces. Articles here explain the maths behind machine learning, statistics for data work, and formulas used in calculators and code. Unit and number topics cover conversions, percentages and the number systems computers use. Each idea starts with a simple example you can check by hand, then shows the formula and where it appears in real tools. If a course or article assumes maths you never learned, start here and fill the gap calmly.',
    [
      'Maths for ML', 'Statistics', 'Formulas Explained',
      'Unit and Number Topics',
    ],
  ),
];

export function blogCategoryBySlug(slug: string): BlogCategory | undefined {
  return BLOG_TAXONOMY.find((entry) => entry.slug === slug);
}

export function blogCategoryByLabel(label: string): BlogCategory | undefined {
  const slug = categorySlug(label);
  return blogCategoryBySlug(slug);
}

export function blogSubcategoryBySlug(
  categoryEntry: BlogCategory,
  slug: string,
): BlogSubcategory | undefined {
  return categoryEntry.subcategories.find((entry) => entry.slug === slug);
}

export function blogCategoryHref(categoryEntry: BlogCategory): string {
  return `/blog/category/${categoryEntry.slug}/`;
}

export function blogSubcategoryHref(
  categoryEntry: BlogCategory,
  subcategory: BlogSubcategory,
): string {
  return `/blog/category/${categoryEntry.slug}/${subcategory.slug}/`;
}
