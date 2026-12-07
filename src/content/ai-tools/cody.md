---
id: AIT-0436
title: "Cody"
slug: cody
description: "Cody is Sourcegraph's enterprise AI coding assistant. It answers and edits code using context from your whole codebase, but it is enterprise only now."
category: ai-coding-tools
subcategory: "Code Assistants"
kind: tool
vendor: Sourcegraph
officialUrl: https://sourcegraph.com/cody
pricing:
  free: false
  currency: USD
platforms: [vscode, jetbrains, web]
alternatives: [github-copilot, claude-code, cursor]
factsCheckedOn: 2026-12-06
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Cody free?"
    a: "No. Sourcegraph closed Cody Free and Pro signups on 25 June 2025 and ended both plans on 23 July 2025. Cody now exists only inside Sourcegraph Enterprise."
  - q: "How much does Cody cost?"
    a: "Sourcegraph does not publish a price for Cody. It is sold only as part of Sourcegraph Enterprise, which is custom priced. Independent reviews report Enterprise starts at $16,000 a year."
  - q: "Can I still use Cody as an individual developer?"
    a: "No. There is no self-serve tier, no trial you can start yourself and no per-seat price. Sourcegraph pointed individual users at Amp, which is now a separate company."
  - q: "What is Cody?"
    a: "Cody is an AI coding assistant from Sourcegraph. It uses the latest large language models and your development context to help you understand, write and fix code faster, drawing on Sourcegraph code search across local and remote codebases."
  - q: "What editors does Cody work in?"
    a: "Cody is available on VS Code, JetBrains, Visual Studio and the Sourcegraph web app, plus a command line version. It connects to GitHub and GitLab code hosts."
  - q: "What makes Cody different from other coding assistants?"
    a: "Cody pulls context from your entire codebase through Sourcegraph search, including remote repositories, APIs, symbols and usage patterns, instead of only the files you have open."
  - q: "Does Cody use my code to train models?"
    a: "No. Sourcegraph collects prompts and responses to provide the service, and for individuals using Cody through Sourcegraph.com it may use them to improve the experience, but it does not use your data to train models."
  - q: "What are Context Filters in Cody?"
    a: "Context Filters let Cody ignore selected repositories in chat and autocomplete results, so you control which parts of your codebase the assistant can use."
  - q: "Is Cody still being developed?"
    a: "Yes. Cody Enterprise is fully supported and actively developed, and its documentation lists current models. Sourcegraph's focus for individual developers has moved to Amp."
  - q: "What should I use instead of Cody?"
    a: "If you are an individual developer, use GitHub Copilot, Claude Code or Cursor, which all have self-serve plans. If your company already runs Sourcegraph Enterprise, Cody is available to you through that contract."
---

## Summary

Cody is Sourcegraph's AI coding assistant. It answers questions about your code, writes and edits code, and fixes bugs, using context pulled from your entire codebase through Sourcegraph code search. It is a strong tool, but read this first: Cody is enterprise only now. The free and Pro plans ended in July 2025, and there is no published price.

## Key facts

| | |
|---|---|
| What it does | AI coding assistant with whole-codebase context from Sourcegraph code search |
| Vendor | Sourcegraph |
| Free plan | No, Free and Pro ended 23 July 2025 |
| Paid plans from | No published price, Enterprise only, custom priced |
| Platforms | VS Code, JetBrains, Visual Studio, web app, command line |
| Official site | https://sourcegraph.com/cody |
| Facts checked on | 6 December 2026 |

## What is Cody?

Cody is an AI coding assistant built by Sourcegraph, the company behind code search for large engineering organisations. It uses the latest large language models together with your development context to help you understand, write and fix code faster.

What sets Cody apart is context. Most coding assistants only see the file you have open. Cody uses Sourcegraph's search API to pull context from local and remote codebases: APIs, symbols and usage patterns from across your entire codebase. When you ask a question, it can draw on how a function is actually used in other repositories, not just how it is defined in front of you.

Cody connects to code hosts such as GitHub and GitLab, and to IDEs including VS Code, JetBrains and Visual Studio. Once connected, it acts as a coding assistant with chat, code completions, code edits and customisable prompts. It can debug code, generate tests and documentation, and explain unfamiliar code in plain words.

Cody is not a standalone product you can buy any more. Its story changed in 2025, and that change matters more than any feature list. If you are an individual developer, you cannot start using Cody today at any price. If your company already runs Sourcegraph Enterprise, Cody is available to you through that contract.

> **Tip:** If you land on an old article that calls Cody free, check the date. Anything written before July 2025 describes a product that no longer exists for individuals. The current Cody is an enterprise capability, not a download.

## Features

1. **Chat with codebase context.** Ask questions about your code and get answers grounded in your repositories. Use @ to add context from specific files, symbols, remote repositories or other artifacts.
2. **Auto-edit.** Cody suggests code changes by analysing your cursor movements and typing. After your first character edit in a codebase, it starts proposing contextual modifications based on where your cursor is and what you changed recently.
3. **Code completions.** Inline suggestions as you type, informed by the surrounding code and by usage patterns from across your codebase.
4. **Custom prompts.** Automate recurring tasks with premade and customisable prompts. Any common query can be saved as a prompt and shared with your team.
5. **Context Filters.** Tell Cody to ignore selected repositories in chat and autocomplete results, so you control which parts of your codebase the assistant can use.
6. **Debugging.** Cody is built to identify and fix errors in your code, and its debugging capability and autocomplete suggestions speed up the process of finding why something broke.

## Use cases

1. **Understanding a large codebase.** A new engineer asks Cody how authentication works across twelve services, and gets an answer drawn from the real code instead of stale wiki pages.
2. **Finding how an API is used.** A developer asks where a function is called across all repositories, and Cody shows the usage patterns, not just the definition.
3. **Fixing a bug.** A developer pastes an error and Cody traces it through the codebase, suggests a fix, and explains why the code broke.
4. **Writing tests.** A team asks Cody to generate unit tests for a module, using the existing test style from elsewhere in the repo as the pattern.
5. **Refactoring across services.** An engineer asks Cody to update a deprecated API call everywhere it appears, with changes proposed as edits to review.
6. **Onboarding.** A new hire uses Cody chat to learn the codebase by asking questions, instead of reading thousands of files in order.
7. **Documenting code.** A team generates documentation for a module from the code itself, then edits the draft into shape.
8. **Reviewing a change.** A reviewer asks Cody what a pull request actually changes and whether it touches shared code, before reading the diff line by line.

## Best for

1. **Large engineering organisations.** Teams with many repositories, where no single person knows the whole codebase and search across repos is the daily problem.
2. **Companies already on Sourcegraph Enterprise.** If you have the contract, Cody is included and the context it draws on is already indexed.
3. **Developers working in unfamiliar code.** Anyone who spends more time reading code than writing it, and needs answers grounded in the real codebase.
4. **Regulated teams.** Organisations that need self-hosting, audit logs and control over which repositories the AI can see, through Context Filters and enterprise controls.

## How to use Cody

1. **Check your access.** Cody is available only through Sourcegraph Enterprise. If your company has a contract, ask your admin for access. There is no individual signup.
2. **Install the extension.** Install Cody for VS Code, JetBrains or Visual Studio, or use Cody in the Sourcegraph web app. A command line version is also available.
3. **Connect your code host.** Connect GitHub or GitLab so Cody can pull context from your repositories through Sourcegraph search.
4. **Ask in chat.** Open chat and ask about your code. Use @ to add specific files, symbols or repositories as context for the question.
5. **Review every edit.** Cody proposes changes; you review them. Check the code, run the tests, and only then accept.

## How to get the best results

1. **Point Cody at the right repositories.** Use @ to add the repositories that matter for the question. Broad questions with no context get vague answers.
2. **Use Context Filters deliberately.** Exclude repositories that are irrelevant or sensitive, so the context Cody uses is clean and safe.
3. **Ask about usage, not just definitions.** Cody is strongest when you ask how something is used across the codebase, which is the question other assistants cannot answer.
4. **Break large changes into steps.** Ask for one change at a time, review it, then move on. Large multi-file edits are harder to verify.
5. **Keep the human in the loop.** Cody can be confidently wrong about your code. Run the tests and read the diff before you ship anything it wrote.

## Prompts to try

These four prompts are ready to paste into Cody chat. Replace the bracketed parts with your own details.

1. **Explain this code.** "Explain what [function or module] does, who calls it, and what breaks if I change its behaviour." Good for learning an unfamiliar part of the codebase.
2. **Find the usage.** "Show me every place [function or API] is used across our repositories, and summarise the patterns." Good for refactoring and impact checks.
3. **Fix the bug.** "This code throws [error message]. Find the cause in the codebase, explain it, and propose a fix." Good for debugging with real context.
4. **Write the tests.** "Write unit tests for [module] in the same style as the tests in [test file], covering the edge cases." Good for test coverage that matches your codebase.

## Pros and cons

**Pros:** the deepest codebase context of any coding assistant, because it draws on Sourcegraph search across all repositories; strong for understanding large codebases; Context Filters give real control; self-hosting and enterprise controls for regulated teams; model choice instead of a single model.

**Cons:** you cannot buy it as an individual, and there is no free plan, trial or published price; the free and Pro plans are gone, so most old reviews are out of date; Sourcegraph's own pricing page does not even name Cody; the product's future for individuals is closed, with Sourcegraph's energy moved to Amp; evaluation runs through sales, not a download.

## Pricing

Cody has no published price and no self-serve plan. Prices checked 6 December 2026.

- **Cody Free: discontinued.** Signups stopped 25 June 2025, and access for existing free users ended 23 July 2025.
- **Cody Pro: discontinued.** Signups stopped 25 June 2025, and access for existing Pro users ended 23 July 2025. Pro users were not charged for the final period.
- **Cody Enterprise: custom price, inside Sourcegraph Enterprise.** Cody is supported on Sourcegraph Enterprise, which is sold as a single custom-priced plan with single-tenant cloud or self-hosted deployment, enterprise admin and security, and included credits per user. Sourcegraph's pricing page does not name Cody in the plan's feature list and publishes no per-seat figure.

Independent reviews report that Sourcegraph Enterprise starts at $16,000 a year on a minimum annual contract. That figure is not published on Sourcegraph's own pricing page, so treat it as reported, not verified, until sales quotes you. Older reviews quote $19 a user a month for Cody Pro. That plan no longer exists.

Sourcegraph pointed departing individual users at Amp, with transition credits of $10 for Free users and $40 for Pro and Enterprise Starter users. Amp is now a separate company, Amp Frontier Corp, and is a different product.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Cody pricing summary: enterprise only, no published price">
<title>Cody pricing</title>
<text x="0" y="30" font-size="15" fill="#0f1e3d">Cody is sold only inside Sourcegraph Enterprise.</text>
<text x="0" y="60" font-size="15" fill="#0f1e3d">Enterprise: custom price, contact sales.</text>
<text x="0" y="90" font-size="15" fill="#0f1e3d">No free plan. No per-seat price is published.</text>
<text x="0" y="120" font-size="15" fill="#0f1e3d">Free and Pro ended 23 July 2025.</text>
<text x="0" y="170" font-size="12" fill="#64748b">Checked 6 December 2026. Independent reviews report Enterprise from $16,000 a year.</text>
</svg>

## Responsible use

> **Note:** Cody reads your codebase to answer questions. Use Context Filters to exclude repositories that hold secrets, credentials or sensitive data, and check your company's policy before connecting a new code host. Sourcegraph states it does not use your data to train models, but your code still travels to the model provider.

Do not paste secrets, credentials or customer data into Cody chat. Review every edit Cody proposes before accepting it, and run your tests. For regulated work, confirm with your admin which models are approved and whether your deployment is self-hosted.

## Cody vs alternatives

**GitHub Copilot** is the practical choice for most developers. It has a free tier and paid plans you can start today, it works in every major editor, and it covers chat, completions and agent mode. Cody wins only on whole-codebase context across many repositories, and only inside an Enterprise contract.

**Claude Code** is an agent that works in your terminal and editor, with strong reasoning and the ability to carry multi-step tasks through. It is self-serve and available to individuals. Cody's edge is Sourcegraph search context; Claude Code's edge is that you can actually use it.

**Cursor** is an AI-first editor with an agent built in, and it is available to individuals with a free tier. It is the better pick for day-to-day coding. Cody is the better pick for understanding a very large codebase you did not write, if your company already pays for Sourcegraph Enterprise.

### Compare at a glance

| | Cody | GitHub Copilot | Claude Code | Cursor |
|---|---|---|---|---|
| Free plan | No, ended July 2025 | Yes | No | Yes |
| Paid plans from | Custom, Enterprise only | $10 a month (Pro) | $20 a month (Pro) | $8 a month (Plus) |
| Best for | Large multi-repo codebases | Everyday coding | Agentic coding tasks | AI-first editing |
| Whole-codebase search | Yes, via Sourcegraph | Limited | Limited | Limited |
| Self-serve signup | No | Yes | Yes | Yes |
| Self-hosting | Yes, Enterprise | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Cody in action

Two videos, both checked 6 December 2026. Both are official Sourcegraph videos from before the 2025 change, so they show the individual product as it was. The features are the same, but the way you buy Cody has changed since they were made.

- **Open Sourcing Cody** (Sourcegraph, official, 2023). The launch video for Cody, showing chat and completions grounded in your codebase. [Watch on YouTube](https://www.youtube.com/watch?v=EKCtoU0oiCU)
- **The Anatomy of an AI Coding Assistant** (Sourcegraph, official, 2024). How Cody fetches context for chat, autocomplete, test generation and editing, and why context matters. [Watch on YouTube](https://www.youtube.com/watch?v=XaOqSAXNkaM)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, individual access, what Cody is, supported editors, whole-codebase context, training data, Context Filters, ongoing development and alternatives.

## Source

Facts checked 6 December 2026 against the official Sourcegraph Cody documentation and pricing page at sourcegraph.com, with the discontinuation dates and Enterprise floor confirmed by independent reviews dated October to November 2026. Re-check on the official site before publishing: https://sourcegraph.com/cody
