---
id: AIT-0565
title: Kiro
slug: kiro
description: "Kiro is the AWS AI coding agent for spec driven development in an IDE, CLI and web app. Free plan with 50 credits, paid plans from $20 a month."
category: ai-coding-tools
subcategory: AI Code Editors
topics: [coding, ai agent, ide]
entities: [kiro, aws]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Kiro free?
    a: Yes. Kiro Free costs $0 a month and includes 50 credits a month with open weight models and Claude Sonnet 4.5, with limits.
  - q: How much is Kiro Pro?
    a: Kiro Pro costs $20 per user a month. It includes 1,000 credits, premium models and the option to buy add on credits at $0.04 each.
  - q: Who makes Kiro?
    a: Kiro is an Amazon Web Services product. It is sold for individuals by subscription and for teams and enterprises through AWS.
  - q: What is spec driven development in Kiro?
    a: You describe a feature, and Kiro turns it into a spec with requirements, a design and a task list. The agent then works through the tasks.
  - q: What is a Kiro credit?
    a: A credit is a unit of agent work. Simple prompts can cost less than 1 credit. Bigger tasks and premium models cost more.
  - q: Which models does Kiro use?
    a: By default Kiro uses Auto, a mix of frontier models. You can also pick models from OpenAI, Anthropic, xAI and open weight model makers.
  - q: Can I use Kiro outside the IDE?
    a: Yes. One subscription works with Kiro IDE, Kiro CLI, Kiro Web, the iOS and Android apps and Kiro Crew.
  - q: Do unused Kiro credits roll over?
    a: Included monthly credits do not roll over. Add on credits you buy roll over and expire 12 months after purchase.
  - q: Is there a Kiro free trial?
    a: The first time you upgrade from Free to Pro, the rest of that month is free and you get 500 trial credits to use within 12 months.
  - q: How does Kiro team pricing work?
    a: Teams of 2 or more pay $20 per seat a month. Each seat adds 500 included credits a month to a shared pool.
vendor: Amazon Web Services
officialUrl: https://kiro.dev
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, macos, windows, linux, ios, android]
factsCheckedOn: 2026-12-12
alternatives: [cursor, windsurf, claude-code]
kind: tool
---

## Summary

Kiro is the AI coding agent from Amazon Web Services. It plans work as a spec first, then writes the code task by task. You can use it in its own IDE, in a terminal, on the web and on your phone. The free plan gives 50 credits a month. Paid plans start at $20 a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI coding agent built around spec driven development |
| Vendor | Amazon Web Services |
| Free plan | Yes, 50 credits a month |
| Paid plans from | $20 per user a month (Pro) |
| Where it runs | Kiro IDE, Kiro CLI, Kiro Web, iOS and Android apps |
| Official site | https://kiro.dev |
| Facts checked on | 12 December 2026 |

## What is Kiro?

Kiro is an agentic development environment from Amazon Web Services. Most coding assistants start writing code as soon as you type a prompt. Kiro slows that first step down on purpose. It turns your prompt into a spec. The spec holds the requirements, the design and a list of tasks. You read it, fix what is wrong, and then the agent builds from it.

That order matters on real projects. A wrong assumption caught in a spec costs a minute. The same assumption caught after three files are written costs an afternoon. The spec also stays in your project, so the next person can see why the code looks the way it does.

Kiro is not one app. One subscription covers the Kiro IDE for your desktop, Kiro CLI for the terminal, Kiro Web for cloud sessions in a browser, mobile apps for checking on work, and Kiro Crew. Credits are shared across all of them. A task started in the IDE can be checked from your phone.

Under the surface, Kiro runs on a mix of models. The default choice is called Auto. It routes each prompt to a model that fits the job. You can also pick a specific model from OpenAI, Anthropic or xAI, or an open weight model. Bigger models cost more credits per task, so the choice is also a budget choice.

Kiro is still an AI agent, with the usual limits. It can write code that looks right and fails in edge cases. It can misunderstand a vague spec. The spec step reduces that risk. It does not remove it. Read the diff and run the tests before you merge.

## Features

1. **Specs.** Describe a feature in plain words. Kiro writes requirements, a design and a task list, then works through the tasks one by one.
2. **Vibe mode.** For small jobs, skip the spec and chat with the agent directly, the way you would in other coding assistants.
3. **Steering files.** Project rules that Kiro reads on every task, so naming, style and architecture choices stay consistent.
4. **Agent hooks.** Automations that run when events happen, such as saving a file or finishing a task, for tests, docs and checks.
5. **Model choice.** Auto routing by default, or pick a named model from OpenAI, Anthropic, xAI or the open weight list.
6. **Everywhere access.** The same agent and credits in the IDE, the CLI, the web app and the mobile apps.

## Use cases

1. **Building a new feature.** A developer describes a billing page. Kiro writes the spec, the developer trims the scope, and the agent builds it task by task.
2. **Fixing a bug with context.** A maintainer points Kiro at a failing test. The agent reads the code, proposes a fix and shows the change for review.
3. **Writing tests.** A team with thin coverage asks Kiro to add tests for a module, one task per file, and reviews each batch.
4. **Refactoring safely.** A developer plans a rename across a codebase as a spec, so every call site is listed before any file changes.
5. **Working from the terminal.** A DevOps engineer runs Kiro CLI in a script or a CI job to review changes and suggest fixes.
6. **Checking work on the move.** A founder starts a task at a desk, then approves the next step from the mobile app on a train.
7. **Learning a codebase.** A new hire asks Kiro to explain how a service fits together, with the spec files as a map.
8. **Updating documentation.** Hooks run after code changes and draft doc updates, so the docs stop drifting behind the code.

## Best for

1. **Developers who plan before they build.** The spec step fits people who want to approve the approach before code appears.
2. **AWS teams.** Billing, single sign on and admin controls run through AWS, which suits companies already on the platform.
3. **Teams sharing a budget.** Credit pooling lets heavy users draw on credits that lighter users do not need.
4. **Solo builders on a budget.** The free plan is enough to test the workflow on a small project before paying.

## How to use Kiro

1. **Download Kiro from kiro.dev.** Install the IDE for macOS, Windows or Linux, or start with Kiro Web in your browser.
2. **Sign in and open a project.** Use a social login or an AWS Builder ID. The free plan needs no card.
3. **Describe the feature.** Write what you want in plain words. Ask for a spec when the job is bigger than a quick fix.
4. **Review the spec.** Read the requirements and the task list. Cut scope, add missing rules, then approve.
5. **Review the code.** Check each diff, run your tests, and only then merge. Watch your credit use in the dashboard.

## How to get the best results

1. **Write specs like briefs.** Say who the feature is for, what must happen and what must never happen. Vague specs produce vague code.
2. **Keep tasks small.** One clear job per task is easier to review and cheaper to redo when the agent goes wrong.
3. **Use steering files.** Put your naming rules, test commands and folder habits in steering once, instead of repeating them in every prompt.
4. **Match the model to the job.** Use Auto for routine work. Save premium models for hard design problems, because they burn credits faster.
5. **Check credits weekly.** Usage updates in the dashboard at least every 5 minutes. A quick look stops a surprise bill at month end.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Spec a feature.** "Write a spec for [feature]. Include requirements, a simple design and a task list I can approve step by step." Good for starting bigger work in control.
2. **Explain this code.** "Explain how [file or module] works, what depends on it, and where it could break." Good for joining a new project.
3. **Add tests.** "Write unit tests for [function]. Cover the normal case, empty input and one error case." Good for raising coverage fast.
4. **Plan a refactor.** "Plan how to rename [old name] to [new name] across this project. List every file that changes before you edit anything." Good for safe, reviewed changes.

## Pros and cons

**Pros:** the spec step catches wrong assumptions early. One subscription covers IDE, CLI, web and mobile. Model choice is wide, with Auto as a sensible default. Team credit pooling is fairer than fixed seats. The free plan is real, with no card needed.

**Cons:** 50 free credits run out fast on real work. Credit pricing is harder to predict than a flat seat price. Premium models cost several times more credits per task. Unused included credits expire each month. It is an AWS product, so teams outside AWS get less from the admin side.

## Pricing

Kiro pricing is built on credits. Prices checked 12 December 2026 on the official pricing page. Taxes are not included.

- **Free, $0 a month.** 50 credits a month, with open weight models and Claude Sonnet 4.5, with limits.
- **Pro, $20 per user a month.** 1,000 credits, premium models, and add on credits at $0.04 each.
- **Pro+, $40 per user a month.** 2,000 credits and premium models.
- **Pro Max, $100 per user a month.** 5,000 credits and premium models.
- **Power, $200 per user a month.** 10,000 credits and premium models.
- **Teams, $20 per seat a month.** For teams of 2 or more. Each seat adds 500 included credits a month to a shared pool.

The first upgrade from Free to Pro gives the rest of that month free, plus 500 trial credits to use within 12 months. Add on credit packs run from $5 to $100 and expire 12 months after purchase.

## Responsible use

Review every change before it merges. An agent can introduce security holes, licence problems or quiet data loss while sounding confident. Keep secrets, customer data and private keys out of prompts and steering files. Use the admin controls for model access and spending limits when a team shares a pool. For regulated work, check what your plan says about data use before you connect a private repository.

## Kiro vs alternatives

**Cursor** is the polished AI code editor most developers compare against. It is fast for editing and chat inside one editor. Kiro answers with specs, a CLI, a web app and AWS billing.

**Windsurf** is another AI native editor with strong flow features for writing code in the editor. Kiro is the better fit when you want a written plan and agent work across several surfaces.

**Claude Code** is Anthropic's terminal agent. It is excellent in the command line and tied to Claude models. Kiro gives you model choice and a spec workflow, at the cost of credit based pricing.

### Compare at a glance

| Feature | Kiro | Cursor | Windsurf | Claude Code |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 50 credits | Yes | Yes | No |
| Paid plans from | $20 a month | Check official site | Check official site | Check official site |
| Best for | Spec driven agent work | AI editing in one editor | Flow based coding | Terminal agent work |
| Model choice | Many providers | Many providers | Several providers | Claude models |
| CLI and web | Yes | Limited | Limited | CLI yes |

Prices checked 12 December 2026 for Kiro. Check each official site before you pay, because prices change.

## Watch: Kiro in action

No verified video is listed here yet. Start with the official site and docs at https://kiro.dev, where the pricing page and guides explain specs, credits and models in plain terms.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Pro pricing, AWS, specs, credits, models, surfaces, rollover, the trial and team pricing.

## Source

Facts and prices checked 12 December 2026 against the official Kiro pricing page: https://kiro.dev/pricing
