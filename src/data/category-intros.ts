// Category intro texts for the Scout hubs (Guides, Resources,
// Career Hub). CategoryPage shows the intro for the matching
// section and category slug; sections without an entry keep the
// generic intro. Career Hub has no category routes in the
// Blueprint yet, so its intros are written and ready here for the
// day those routes exist.
//
// Writing rules: intermediate English, short sentences, teacher
// voice, only facts the site itself shows. No counts here; the
// live count is appended by CategoryPage.

export const CATEGORY_INTROS: Record<string, string> = {
  // Guides
  'guides/getting-started-with-aiskillsup-academy':
    'New here? Start with these guides. They show you how the academy is organised, where to find courses, tools and prompts, and how to build a simple learning routine that fits your day.',
  'guides/getting-started-with-ai':
    'These guides are for your first steps with AI. You will learn what AI can do, what it cannot do, and how to ask it for help in a clear way, with no technical background needed.',
  'guides/beginner-guides':
    'Beginner guides explain the basics in plain words. Each one takes a single idea, shows it with a simple example, and gives you a small task to try right away.',
  'guides/ai-chatbot-guide':
    'Chatbots are the easiest way to start with AI. These guides show you how to talk to a chatbot, how to fix a weak answer, and how to check facts before you trust them.',
  'guides/prompt-guide':
    'A good prompt gets a good answer. These guides teach you how to write clear prompts with a role, a task and the right detail, so your AI assistant gives you useful results the first time.',
  'guides/tool-guides':
    'Tool guides walk you through real tools step by step. You will see what each tool does, how to start with it, and the mistakes to avoid, so you can use it with confidence.',
  'guides/free-tools-guide':
    'You do not need to pay to get useful work done. These guides point you to free tools for study, writing, images and daily tasks, and show you how to use them well.',
  'guides/ai-student-guide':
    'Students can use AI to learn faster, not to skip learning. These guides show you how to study with AI, prepare for exams, and keep your own thinking strong.',
  'guides/study-skills':
    'Good study skills make every subject easier. These guides cover notes, revision, focus and memory, with simple methods you can use from today.',
  'guides/ai-work-guide':
    'AI can save real time at work when you use it well. These guides show practical ways to write, plan, summarise and organise with AI, while you stay in charge of the final result.',
  'guides/career-guides':
    'These guides help you turn skills into a career. You will find advice on choosing a path, building proof of your work, and preparing for interviews in AI and IT roles.',

  // Resources
  'resources/official-documentation':
    'Official documentation is the first place to check how a tool or language really works. These resources link you to the trusted docs for the tools and languages learners ask about most, with notes on where to start reading.',
  'resources/free-learning-platforms':
    'You can learn a lot without paying. These free platforms offer courses, lessons and practice in coding, AI and digital skills, and each resource explains who it suits best.',
  'resources/coding-practice':
    'Coding improves with practice, not just reading. These resources give you problems, challenges and exercises at every level, so you can build speed and confidence one task at a time.',
  'resources/developer-communities':
    'Learning is easier with other people around. These communities are places to ask questions, share your work, and see how experienced developers solve real problems.',
  'resources/design-resources':
    'Good design makes your work clear and trusted. These resources collect free fonts, icons, colours and design tools, with guidance on using them in your own projects.',
  'resources/open-datasets':
    'Real data makes practice projects real. These open datasets are free to download and use, and each resource explains what the data holds and what you can build with it.',

  // Career Hub (no category routes yet; ready for when they exist)
  'career-hub/ai-careers':
    'AI careers are growing in every industry. These career guides explain the main AI roles, the skills each role needs, and the first steps to take from where you are now.',
  'career-hub/it-careers':
    'IT careers offer many paths, from support to software development. These guides help you compare roles, plan the skills to build, and prepare for interviews with confidence.',
  'career-hub/freelancing':
    'Freelancing lets you sell your skills to clients anywhere. These guides cover finding work, pricing your services, and using AI tools to deliver better results in less time.',
};

/** Intro text for one category, or undefined when none is written. */
export function categoryIntro(
  section: string,
  categorySlug: string,
): string | undefined {
  return CATEGORY_INTROS[`${section}/${categorySlug}`];
}
