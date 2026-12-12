---
id: AIT-0865
title: Kodus
slug: kodus
description: "Kodus is an open source AI code reviewer for pull requests, with team rules and your own model key. Free Community plan, Teams from $8 a month."
category: ai-coding-tools
subcategory: AI Code Review
topics: [code review, pull requests, open source]
entities: [kodus, kody]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Kodus free?"
    a: "Yes. The Community plan is free on Kodus Cloud or self hosted, with unlimited users and pull requests when you connect your own model key. You still pay your model provider for tokens."
  - q: "How much is Kodus Teams?"
    a: "Teams costs $10 per active developer a month, or $8 billed yearly, plus model token costs. It is cloud only and adds unlimited rules and plugins, custom agents and metrics."
  - q: "Which git platforms does Kodus support?"
    a: "GitHub, GitLab, Bitbucket, Azure Repos and Forgejo, according to the official site."
  - q: "Can I self host Kodus for free?"
    a: "Yes. The Community edition can run on your own infrastructure, including with Docker Compose, at no licence cost."
  - q: "What are Kody Rules?"
    a: "They are team standards written in plain words that Kody checks on each pull request. Rules can be scoped to an organisation, a repository or a directory. The free plan allows 10 active rules."
  - q: "Which AI models can Kodus use?"
    a: "You bring your own key for providers such as OpenAI, Anthropic or Gemini, or connect a local model through an OpenAI compatible endpoint. Kodus says it adds no markup to token costs."
  - q: "Is Kodus open source?"
    a: "The core is open source under AGPLv3. Some enterprise marked files use a commercial licence, so read the licence before modifying or redistributing."
  - q: "Does Kodus replace human review?"
    a: "No. It is a first pass that catches common problems and rule breaches. A human should still approve every merge."
  - q: "What are the free plan limits?"
    a: "Up to 10 Kody Rules and 3 active plugins, with community support. Users and pull requests are unlimited with your own key."
  - q: "How is Kodus different from CodeRabbit?"
    a: "CodeRabbit bundles the model into a hosted seat price and is free for public repositories. Kodus lets you self host, bring your own key and write scoped team rules."
vendor: Kodus
officialUrl: https://kodus.io
pricing:
  free: true
  from: 8
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [coderabbit, greptile, sourcery]
kind: tool
---
## Summary

Kodus reviews your pull requests with an AI agent called Kody. It reads the change with repository context, applies rules your team writes in plain words, and comments where a human reviewer would. The Community plan is free on Kodus Cloud or on your own servers, and you bring your own model key, so model costs go straight to your provider with no markup.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI review of pull requests and merge requests |
| Vendor | Kodus |
| Free plan | Yes, Community, cloud or self hosted, bring your own model key |
| Paid plans from | $8 per active developer a month billed yearly, plus model tokens |
| Works with | GitHub, GitLab, Bitbucket, Azure Repos and Forgejo |
| Licence | Open source core under AGPLv3, some enterprise files under a commercial licence |
| Official site | https://kodus.io |
| Facts checked on | 12 December 2026 |

## What is Kodus?

Kodus is an open source AI code review platform. When a developer opens a pull request, its agent Kody reads the diff together with context from the wider codebase, checks the change against your engineering standards, and leaves comments on bugs, security risks, logic problems and rule breaches. It can also check whether the change matches the requirements of the task behind the pull request.

The feature that sets Kodus apart is Kody Rules. Your team writes its conventions in natural language, for example how errors should be handled or which patterns are banned in a folder, and scopes each rule to the whole organisation, one repository or one directory. Rules can live inside the repository, so they are versioned with the code they govern.

Kodus is model agnostic. You connect your own OpenAI, Anthropic or Gemini key, or an OpenAI compatible endpoint for local models, and Kodus says it adds no markup to token costs. You can run the free Community edition on Kodus Cloud or self host it with Docker Compose, which matters for teams that cannot send code to a third party cloud.

## Features

1. **Pull request review.** Kody reviews each pull request with repository context, not just the diff, and comments on likely bugs, security issues and unclear logic.
2. **Kody Rules.** Write team standards in plain words and scope them by organisation, repository or directory. The free plan allows up to 10 active rules.
3. **Bring your own key.** Connect OpenAI, Anthropic or Gemini, or a local model through an OpenAI compatible endpoint. You pay the provider directly, with no markup.
4. **Self hosting.** Run Kodus on your own servers, including on the free Community plan, so code and keys stay inside your infrastructure.
5. **Memory and learnings.** Kody learns from feedback on its comments, so repeated false alarms can be reduced over time instead of argued about on every pull request.
6. **Plugins and metrics.** Plugins connect outside context, and paid plans add a Cockpit view with engineering metrics. The free plan allows 3 active plugins.

## Use cases

1. **First pass review.** A small team lets Kody comment first, so human reviewers spend their time on design and intent instead of style and obvious bugs.
2. **Enforcing house rules.** A platform team writes its logging, error handling and testing rules once, and every repository gets checked against them on each pull request.
3. **Reviewing in a regulated codebase.** A finance team self hosts Kodus, keeps code inside its own network, and still gets AI comments on every merge request.
4. **Checking task requirements.** A product engineer links the ticket, and Kody flags where the change does not cover what the task asked for.
5. **Onboarding new developers.** A new joiner gets instant feedback on local conventions before a senior engineer ever opens the pull request.
6. **Keeping a monorepo consistent.** Directory level rules let one part of a large repository follow stricter standards than the rest, without a separate tool.
7. **Cutting review wait time.** Pull requests opened at night already carry a first review in the morning, so approval depends less on time zones.
8. **Auditing review quality.** Leads read Kody comments across repositories to see which mistakes keep recurring, then fix the cause in docs or templates.

## Best for

1. **Teams with strong conventions.** If your standards live in a wiki nobody reads, Kody Rules turn them into checks that run on every pull request.
2. **Privacy conscious teams.** Self hosting on the free plan, plus your own model key, keeps control of code and costs in your hands.
3. **Open source maintainers.** The Community plan has unlimited users and pull requests with your own key, which suits public projects with many contributors.
4. **Multi platform teams.** GitHub, GitLab, Bitbucket, Azure Repos and Forgejo are all supported, so one reviewer can cover mixed estates.

## How to use Kodus

1. **Create a workspace.** Sign up on Kodus Cloud or install the self hosted edition with Docker Compose on your own server.
2. **Connect your git provider.** Link GitHub, GitLab, Bitbucket, Azure Repos or Forgejo and choose the repositories Kody should watch.
3. **Add your model key.** Connect an OpenAI, Anthropic or Gemini key, or point Kodus at a local model endpoint. Set a spending limit with the provider first.
4. **Write your first rules.** Start with three to five rules that catch mistakes your team actually makes, scoped to the folders where they matter.
5. **Open a test pull request.** Watch Kody comment, reply where it is wrong, and tune the rules before rolling it out to every repository.

## How to get the best results

1. **Write rules like a reviewer.** A rule that says what to flag and why works better than a vague instruction to write clean code. Give examples where you can.
2. **Start narrow.** Turn Kodus on for one active repository first. A week of real comments tells you more than any feature list.
3. **Pick the model for the job.** A stronger model costs more per review. Test a mid range model first and compare comment quality before paying for the top tier.
4. **Treat comments as advice.** Kody can be wrong, especially on intent. Keep a human approver on every merge, and use replies to teach it your context.
5. **Watch token spend.** Unlimited reviews still cost tokens. Check provider usage weekly at first, and set alerts before a busy month surprises you.

## Prompts to try

1. **Rule for error handling.** "Flag any new code that catches an exception and continues silently. Require a log entry with context or a rethrow." Paste this into a Kody Rule for your backend folders.
2. **Rule for tests.** "Flag changes to payment or authentication code that arrive without new or updated tests." Good for protecting the riskiest paths.
3. **Rule for naming.** "Flag new public functions whose names do not describe what they return. Suggest a clearer name." Keeps APIs readable as they grow.
4. **Ask about a comment.** "Explain why this change could fail under concurrent requests, and show a small example." Use it when a Kody comment needs more detail before you act.

## Pros and cons

**Pros:** Free Community plan with unlimited users and pull requests, self hosting even when free, your own model key with no markup, rules written in plain words and scoped by folder, and support for five git platforms.

**Cons:** You pay model tokens on top of any plan fee, so costs vary with review volume. The free plan caps rules at 10 and plugins at 3. Teams is cloud only, and some enterprise files sit under a commercial licence rather than AGPLv3. Setup takes more work than a one click hosted reviewer.

## Pricing

- **Community, $0.** Cloud or self hosted, unlimited users and pull requests with your own model key, up to 10 Kody Rules and 3 active plugins, community support on Discord.
- **Teams, $10 per active developer a month, or $8 billed yearly, plus tokens.** Cloud only, unlimited rules and plugins, custom agents, Cockpit metrics, priority queue and email support. A 14 day trial is offered.
- **Enterprise, custom.** Cloud or self hosted with SSO, role based access, audit logs, SOC 2 and dedicated support.
On every plan you pay your model provider directly for tokens. Budget for that separately, because a busy repository can spend more on tokens than on the Kodus seat fee.


## Responsible use

AI review comments are advice, not proof. Kody can miss real bugs and can flag correct code, so keep human approval, tests and security checks in your merge process. If you use Kodus Cloud, check what code context leaves your network, and self host when your rules require it. Guard model keys like passwords, with spending limits and rotation.

## Kodus vs alternatives

**CodeRabbit** is the polished hosted option, free for public repositories, with the model bundled into its seat price. Kodus wins when you want self hosting, your own key and rules that encode your exact standards.

**Greptile** focuses on deep codebase understanding and question answering alongside review. Kodus leans harder on governance, with scoped rules and deployment control.

**Sourcery** is a lighter reviewer with a free open source plan and simple setup. Kodus gives larger teams more control over rules, models and hosting.

### Compare at a glance

| Feature | Kodus | CodeRabbit | Greptile | Sourcery |
| --- | --- | --- | --- | --- |
| Free plan | Yes, Community | Yes, public repos | Check official site | Yes |
| Paid plans from | $8 per developer a month plus tokens | Check official site | Check official site | Check official site |
| Self hosting | Yes, even when free | No | Check official site | Check official site |
| Own model key | Yes, no markup | No, model bundled | Check official site | Check official site |
| Team rules | Yes, scoped by folder | Yes | Check official site | Limited |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Kodus in action

No verified video is listed here, because a current video length could not be confirmed. Start from the official site and documentation at https://kodus.io and test Kody on a real pull request.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the official Kodus site and its published plan details. Confirm current pricing at https://kodus.io before you buy.
