---
id: AIT-0965
title: Roomote
slug: roomote
description: "Roomote is an open source cloud coding agent you host yourself. It takes tasks from chat apps and returns pull requests. Free to run, bring your own keys."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, open source, self hosted, pull requests]
entities: [roomote, roo code]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Roomote free?"
    a: "Yes. Roomote is open source and free to run on your own infrastructure. You pay for your hosting, your sandboxes and the AI models you connect with your own keys."
  - q: "What is Roomote?"
    a: "Roomote is a cloud coding agent from the creators of Roo Code. You give it a task in Slack, Teams, Discord or Telegram, and it works in a real development environment and returns a pull request with a live preview."
  - q: "What happened to Roo Code?"
    a: "The Roo Code extension, cloud service and router were shut down on 15 May 2026 and the repository was archived. The team moved to Roomote, and roocode.com now points to Roomote."
  - q: "Which AI models can Roomote use?"
    a: "Roomote is model agnostic. You bring your own keys and can mix providers and models, assigning a different model to each job based on performance, latency or cost."
  - q: "Where does Roomote run?"
    a: "Roomote runs in a single tenant deployment on infrastructure you control, with isolated sandboxes. The site says it is self hostable and source available, so you can inspect and modify it."
  - q: "Which code hosts does Roomote support?"
    a: "The official site lists GitHub, GitLab, Azure DevOps, Gitea and Bitbucket."
  - q: "Can Roomote work without a prompt?"
    a: "Yes. Configurable automations can handle inbound issues or look for things to improve on their own, so you review results instead of writing every prompt."
  - q: "How does Roomote check its own work?"
    a: "It runs your actual app before calling work done, gives reviewers a live preview URL, and reviews its own changes with a different model in a built in review loop."
  - q: "Do I need to install anything locally?"
    a: "No. Roomote works through your messaging apps and a mobile web interface, so non engineers can request work without setting up a local development environment."
  - q: "Is my code private with Roomote?"
    a: "Roomote is single tenant by design and runs on infrastructure you control, so code and conversations stay with you. What you send to a model provider still follows that provider and its terms."
vendor: Roo Code team
officialUrl: https://roomote.dev
pricing:
  free: true
  currency: USD
platforms: [web, slack, teams, discord, telegram]
factsCheckedOn: 2026-12-12
alternatives: [cline, opencode, cursor]
kind: tool
---

## Summary

Roomote is an open source cloud coding agent from the creators of Roo Code. You send it a task from Slack, Teams, Discord or Telegram. It works in a real development environment on infrastructure you control, checks its own work, and hands back a pull request with a live preview for you to approve. It is free to run. You pay for hosting and for the AI models you connect with your own keys.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Cloud coding agent that turns chat requests and issues into pull requests |
| Vendor | The Roo Code team |
| Free plan | Yes, open source and free to self host |
| Paid plans from | No paid price listed on the official site, checked 12 December 2026 |
| Models | Bring your own keys, mix providers and models per job |
| Platforms | Web, Slack, Teams, Discord, Telegram |
| Official site | https://roomote.dev |
| Facts checked on | 12 December 2026 |

## What is Roomote?

Roomote is a coding agent that lives outside your editor. Most AI coding tools sit inside VS Code or a terminal and wait for you to drive them. Roomote takes the opposite approach. It runs as your own single tenant deployment, connected to your repository, issues, logs, docs and database. You ask for work in a chat app, and it gets on with the job in an isolated sandbox.

The team behind it built Roo Code, a popular open source VS Code extension. In April 2026 they announced they would shut down the Roo Code extension, cloud service and router, saying they did not believe editors are the future of coding. The shutdown happened on 15 May 2026, the repository was archived, and roocode.com now points to Roomote. Roomote is the product they chose to build instead.

Two ideas shape the product. The first is ownership. Roomote is open source, model agnostic and self hostable, so you choose the model, the tools and where it lives. The second is verification. It runs your actual app before calling work done, reviews its own changes with a different model, and gives reviewers a live preview URL. The aim is pull requests you can judge quickly, not code you have to take on faith.

You run Roomote on infrastructure you control. That gives privacy and control, and setup and upkeep are your job.

## Features

1. **Chat based tasks.** Send a request from Slack, Teams, Discord or Telegram, or use the mobile web interface. Work is asynchronous by design, so you can start a task and come back to a pull request.
2. **Real development environment.** Roomote runs your actual dev environment in isolated sandboxes, connected to your repo, issues, logs, docs and database, so it works with the same context a developer would use.
3. **Model choice per job.** Mix and match providers and models, and assign the best one for each job. The site says a different model reviews the code, which is a simple way to catch mistakes.
4. **Live previews.** Before work is called done, Roomote runs the app and gives reviewers a live URL to inspect, with screenshots for visual changes.
5. **Automations.** Configurable automations handle inbound issues or proactively find things to improve. You review results instead of prompting every task.
6. **Analytics.** Built in charts show inference cost and team productivity, so you can see what the agent costs and what it ships.

## Use cases

1. **Fixing small bugs from chat.** A support lead pastes a bug report into Slack. Roomote investigates, fixes it, runs the app and opens a pull request with a preview.
2. **Clearing a backlog of issues.** Automations pick up inbound issues that match your rules, so simple tickets get a first attempt without a developer touching them.
3. **Parallel feature work.** Because tasks run in isolated sandboxes, several jobs can run at once. A team can explore three approaches and merge the best one.
4. **Non engineer requests.** A product manager asks for a copy change or a small page update in plain words, with no local setup, then reviews the preview.
5. **Working from a phone.** A founder on the move sends a task from Telegram and approves the pull request later from the same thread.
6. **Regulated industries.** A company that cannot send code to a multi tenant vendor runs Roomote on its own infrastructure and keeps code and conversations in house.
7. **Code review support.** The built in review loop checks changes with a second model before a human reviewer sees them, which cuts obvious errors.
8. **Routine improvements.** Automations look for things to improve, such as failing tests or stale dependencies, and propose fixes for review.

## Best for

1. **Teams that want an agent they own.** Open source code, your infrastructure, your keys and your choice of model, with nothing locked inside a vendor.
2. **Former Roo Code users.** The same team built Roomote after shutting Roo Code down in May 2026, so it is the direct successor in spirit, even though the shape is different.
3. **Busy product teams.** Chat based requests and automations suit teams where work arrives as issues and messages, not as editor sessions.
4. **Privacy conscious companies.** Single tenant deployment on your own infrastructure suits regulated work where code cannot leave your control.

## How to use Roomote

1. **Read the official site and docs.** Start at roomote.dev and confirm how deployment works for your stack before you commit time to setup.
2. **Deploy on your infrastructure.** Roomote is self hostable with isolated sandboxes. Plan where it runs, how it reaches your repositories, and who administers it.
3. **Connect your code host.** Link GitHub, GitLab, Azure DevOps, Gitea or Bitbucket, plus the issue trackers, docs and tools your team uses.
4. **Add your model keys.** Bring your own keys and assign models to jobs. Use a strong model for writing code and a different one for review.
5. **Send a first small task.** Ask for a small, clear change from Slack or Telegram. Review the pull request and the live preview before you merge anything.

## How to get the best results

1. **Write tasks like good tickets.** Say what should change, where, and how you will know it works. Clear acceptance checks give the agent a target and give you an easy review.
2. **Start with low risk work.** Bug fixes, tests, docs and small features build trust. Keep large refactors and sensitive changes under close human control.
3. **Use the preview.** Open the live preview and click through the change yourself. A passing build is not the same as a correct product change.
4. **Watch the cost charts.** Inference cost is yours now, because you bring the keys. Check the analytics and tune model choices per job.
5. **Set automations with care.** Let automations handle clear, repeatable issue types first. Review their pull requests until the pattern is proven.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details.

1. **Fix a bug.** "Fix the bug where [describe the problem] on [page or file]. Reproduce it first, fix the cause, run the tests, and open a pull request with a preview." Good for small, clear defects.
2. **Add a small feature.** "Add [feature] to [area]. Follow the existing patterns in the codebase, add tests, and explain your choices in the pull request." Good for scoped product work.
3. **Improve test coverage.** "Find the least tested module in [folder], write tests for its main paths, and open a pull request. Do not change production code unless a test shows a real bug." Good for safe backlog work.
4. **Investigate before coding.** "Investigate why [symptom] happens. Read the logs and related code, then report the likely cause and a fix plan before you change anything." Good when the problem is not yet understood.

## Pros and cons

**Pros:** open source and free to run, single tenant on your infrastructure, any model with your own keys, works from chat apps and mobile, runs the real app and returns live previews, automations can work without prompts, and the team has a track record from Roo Code.

**Cons:** you host and maintain it, so setup is real work. There is no simple hosted plan price on the official site, and your total cost depends on hosting and model usage. It is a young product in a fast moving category, so expect change. An agent with repo access still needs human review on every merge.

## Pricing

Roomote is open source and free to run. The official site, checked 12 December 2026, lists no paid plan price. Your costs are your own infrastructure, your sandboxes and the AI models you connect with your own keys.

- **Self hosted, $0 for the software.** Open source, single tenant, on infrastructure you control. Bring your own model keys and pay providers directly.
- **Hosting and models, varies.** Sandbox compute, storage and model tokens depend on your usage and your provider rates. Use the built in analytics to track inference cost.

Check the official site before you plan a budget, because packaging can change and a managed option may appear.

## Responsible use

Give Roomote the least access it needs. Scope repository permissions, protect secrets, and never put production credentials in a prompt. Review every pull request and preview before merging, and keep tests and branch protection on. Code sent to a model provider follows that provider and its terms. Tell your team when an agent wrote code.

## Roomote vs alternatives

**Cline** is an open source agent inside VS Code. It suits developers who want to drive the work in their editor and approve each step. Roomote suits teams who want tasks handled asynchronously from chat, on their own infrastructure.

**OpenCode** is an open source terminal agent. It is strong for a developer working locally with their own keys. Roomote adds chat entry points, automations, previews and a shared team deployment.

**Cursor** is a commercial AI editor with its own models and subscription. It is polished and fast to adopt. Roomote trades that polish for ownership, model choice and single tenant control.

### Compare at a glance

| Feature | Roomote | Cline | OpenCode | Cursor |
| --- | --- | --- | --- | --- |
| Free to use | Yes, open source | Yes, open source | Yes, open source | Free tier, check official site |
| Paid plans from | None listed | Check official site | Check official site | Check official site |
| Where it runs | Your infrastructure | VS Code | Terminal | Its own editor |
| Model choice | Your keys, any provider | Your keys | Your keys | Vendor models |
| Best for | Team tasks from chat | Editor based agent work | Terminal agent work | Polished AI editing |

Prices checked 12 December 2026 where stated. Check each official site before you pay, because prices change.

## Watch: Roomote in action

The official site carries product videos showing model mixing and the chat workflow. Watch them on the official site before you deploy: https://roomote.dev

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free open source model, what happened to Roo Code, model choice, hosting, code hosts, automations, self review, local setup and privacy.

## Source

Facts checked 12 December 2026 against the official Roomote site, which roocode.com now serves, and December 2026 reporting of the Roo Code shutdown on 15 May 2026. Re-check on the official site before publishing: https://roomote.dev
