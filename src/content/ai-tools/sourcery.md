---
id: AIT-0790
title: Sourcery
slug: sourcery
description: "Sourcery reviews pull requests on GitHub and GitLab with AI comments, summaries and fixes. Free for public repos, paid from $24 a seat monthly."
category: ai-coding-tools
subcategory: AI Code Review
topics: [code review, pull requests, security scanning]
entities: [sourcery, github, gitlab]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Sourcery free?"
    a: "Yes for public repositories. The Open Source plan is free and includes 10,000 reviewed lines a month on GitHub or GitLab."
  - q: "How much does Sourcery cost for private repos?"
    a: "Team costs $24 per developer a month billed annually, or $30 billed monthly. Scale is $48 or $60, and Max is $96 or $120."
  - q: "Does Sourcery work with GitLab?"
    a: "Yes. Sourcery reviews merge requests on GitLab.com and self managed GitLab on every plan."
  - q: "Is there a free trial?"
    a: "Yes. Installing Sourcery gives your whole organisation 14 days of Team, with scheduled scans on 5 repositories and no card needed."
  - q: "What counts as a reviewed line?"
    a: "Any line added or removed in a file Sourcery reviews. Ignored paths and security scans do not count. New pushes count only the lines changed since the last review."
  - q: "What happens if we run out of lines?"
    a: "Reviews pause until your allowance resets. On paid plans an admin can turn on auto top up at $20 per 10,000 extra lines, with a spend limit."
  - q: "Who counts as a seat?"
    a: "Only developers you assign seats to. You buy as many seats as you need and assign them to specific developers."
  - q: "Is my code used to train models?"
    a: "Sourcery says no. It says code is used only for the review, no copy is kept afterwards, and it is SOC 2 Type II compliant."
  - q: "Can Sourcery approve pull requests?"
    a: "Yes, it can auto approve low risk changes. You decide which changes count as low risk through your rules and settings."
  - q: "Does Sourcery support GitHub Enterprise Server?"
    a: "Yes, on the Enterprise plan, along with self hosting, single sign on and invoice billing."
vendor: Sourcery
officialUrl: https://www.sourcery.ai
pricing:
  free: true
  from: 24
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [coderabbit, qodo, greptile]
kind: tool
---

## Summary

Sourcery is an AI code reviewer for GitHub and GitLab. It reads each pull request or merge request, posts a summary, leaves line comments, suggests fixes you can apply with one click, and checks the change for security issues. Public repositories are free. Private repositories need a paid plan, and Team starts at $24 per developer a month billed annually.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI code review, pull request summaries, suggested fixes and security checks |
| Vendor | Sourcery |
| Free plan | Yes, Open Source plan for public repos, 10,000 reviewed lines a month |
| Paid plans from | $24 per developer a month billed annually, $30 billed monthly |
| Works with | GitHub, GitLab.com and self managed GitLab |
| Platforms | Web |
| Official site | https://www.sourcery.ai |
| Facts checked on | 12 December 2026 |

## What is Sourcery?

Sourcery sits inside your normal review flow instead of asking you to open a separate editor. You install it on a GitHub or GitLab organisation, choose the repositories, and it reviews new pull requests and merge requests on its own. The review arrives as comments on the change itself, so the discussion stays where your team already works.
The tool looks for bugs, risky patterns, unclear code and security problems. It also writes a summary of what changed, which helps a human reviewer start with the intent of the change instead of reading every file cold. When it finds a clear improvement, it can suggest the exact code change, and you accept or reject it in the pull request.
Sourcery is a reviewer, not a replacement for tests or for a human who knows the product. Treat its comments as a fast first pass. It can miss context that lives outside the diff, and it can flag code that is correct for reasons it cannot see. The value is speed and consistency: every change gets the same careful look, including small changes that humans often wave through.

## Features

1. **Pull request reviews.** Line by line comments on GitHub pull requests and GitLab merge requests, posted automatically when the change opens and updated as you push.
2. **Pull request summaries.** A short summary of what the change does, so reviewers understand the goal before they read the code.
3. **One click fixes.** Suggested code changes you can accept directly in the pull request when the fix is clear and safe.
4. **Security checks.** Each pull request is checked for security issues. Scale and Max plans add scheduled nightly scans across many repositories.
5. **Custom review rules.** Write your own rules in plain words so reviews follow your team style, naming and safety standards.
6. **Auto approve low risk changes.** Small safe changes can be approved automatically, which keeps routine work moving without waiting for a human.

## Use cases

1. **Open source maintainers.** A maintainer gets a free review on every public pull request, which catches problems before a human spends time on the change.
2. **Small product teams.** A team of five uses Sourcery as the first reviewer on private repos, so human review focuses on design and product choices.
3. **Security minded teams.** A team on Scale scans its repositories every night and reviews the issues dashboard each morning.
4. **New joiner support.** A new developer learns team standards from review comments on real changes instead of a long style document.
5. **Large diff triage.** A reviewer reads the summary first, then jumps to the files Sourcery flagged, instead of reading a huge diff top to bottom.
6. **Style enforcement.** A team writes custom rules for error handling and logging, and Sourcery checks every change against them.
7. **Release safety.** Before a release branch merges, the team checks that Sourcery found no security issues in the final changes.
8. **Review bottleneck relief.** When senior developers are busy, auto approval of low risk changes stops small fixes from waiting for days.

## Best for

1. **Open source projects.** The free plan covers public repositories with 10,000 reviewed lines a month.
2. **GitHub and GitLab teams.** It works where your code already lives, with no new editor to learn.
3. **Teams with slow reviews.** Summaries and first pass comments shorten the time to a useful human review.
4. **Teams that want security in review.** Security checks run on each pull request, with nightly scans on higher plans.

## How to use Sourcery

1. **Install Sourcery.** Sign in at sourcery.ai with GitHub or GitLab and install it on your organisation. The site says setup takes about two minutes.
2. **Choose repositories.** Pick the public or private repositories you want reviewed. Public repos use the free plan.
3. **Open a pull request.** Push a branch and open a pull request as usual. Sourcery posts its summary and comments on the change.
4. **Act on the comments.** Accept the suggested fixes that are correct, reply to the rest, and push updates. Sourcery reviews the new lines.
5. **Tune the rules.** Add custom review rules for your team standards, and ignore paths you do not want reviewed.

## How to get the best results

1. **Start on a public repo.** The free plan lets you judge comment quality on real work before you pay for private repos.
2. **Write clear custom rules.** Short plain rules work best. Say what to flag and what to allow, with one example each.
3. **Keep pull requests small.** Smaller diffs get sharper reviews and stay inside your monthly line allowance.
4. **Watch your line usage.** Reviewed lines count added and removed lines in reviewed files. Ignore generated files to save allowance.
5. **Keep humans in charge.** Use Sourcery for the first pass and keep a human approver for product and design decisions.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Custom rule for errors.** "Flag any function that catches an error and returns without logging it." Paste this into your review rules.
2. **Custom rule for secrets.** "Flag any hard coded password, token or key, and suggest reading it from the environment instead."
3. **Custom rule for tests.** "If a pull request changes business logic and adds no test, ask the author to add one."
4. **Full review request.** Comment "@sourcery-ai review" on a pull request when you want a fresh full review of the whole change.

## Pros and cons

**Pros:** Free for public repositories, works on GitHub and GitLab, summaries save reviewer time, one click fixes are easy to accept, custom rules match team standards, and Sourcery says it keeps no copy of your code after review and never trains models on it.

**Cons:** Private repositories need a paid plan, and Team at $24 per developer a month billed annually is not cheap for a large team. Reviews are metered by lines, so huge diffs can use allowance fast. Comments can be noisy on unusual code, and it cannot judge product intent.

## Pricing

Sourcery prices every plan per developer seat. You pay only for developers you assign seats to. Prices checked 12 December 2026 on the official pricing page.
**Open Source, free.** For public repositories on GitHub or GitLab. Includes 10,000 reviewed lines a month, and usage resets each calendar month.
**Team, $24 per developer a month billed annually, or $30 billed monthly.** Code review for private repos with 40,000 reviewed lines per developer, pull request summaries, security scanning on pull requests, one click fixes, auto approval of low risk changes, custom rules, cycle time analytics, and Jira and Linear integrations.
**Scale, $48 per developer a month billed annually, or $60 billed monthly.** Everything in Team, 80,000 reviewed lines per developer, nightly security scans of 25 repos, a full issues dashboard, on demand scans and a shared Slack channel.
**Max, $96 per developer a month billed annually, or $120 billed monthly.** Everything in Scale, 160,000 reviewed lines per developer and nightly scans of 100 repos.
**Enterprise, custom price.** Self hosting, single sign on, GitHub Enterprise Server, invoice billing, a custom line allowance and your own model keys.
Installing Sourcery starts a 14 day trial of Team for your whole organisation, with scheduled scans on 5 repositories and no card needed. If you run out of reviewed lines on a paid plan, reviews pause until the allowance resets, or an admin can turn on auto top up at $20 per 10,000 extra lines. Annual billing saves 20 percent.

## Responsible use

Sourcery says it uses your code only for the review, keeps no copy afterwards, never trains models on it, and is SOC 2 Type II compliant. Still, check your company policy before installing any tool on private code. Do not accept suggested fixes without reading them, especially in security sensitive code. Keep secrets out of repositories in the first place, because no reviewer can undo a leaked key.

## Sourcery vs alternatives

**CodeRabbit.** CodeRabbit is the best known rival and also reviews pull requests with summaries and chat. Sourcery is a strong pick if you want GitLab support on every plan and a free tier for public repos with a clear line allowance.
**Qodo.** Qodo focuses on code quality and test generation across the development cycle. Sourcery is simpler if your main need is a fast review on each pull request.
**Greptile.** Greptile builds a deep index of your codebase and answers questions about it. Sourcery is more focused on the review itself and on security checks in the change.

### Compare at a glance

| Feature | Sourcery | CodeRabbit | Qodo | Greptile |
| --- | --- | --- | --- | --- |
| Free plan | Yes, public repos | Check official site | Check official site | Check official site |
| Paid plans from | $24 per developer a month billed annually | Check official site | Check official site | Check official site |
| Best for | Pull request review and security checks | Pull request review | Code quality and tests | Codebase questions |
| GitLab support | Yes, every plan | Check official site | Check official site | Check official site |

Prices checked 12 December 2026. Check the official site before you pay, because prices change. Rival prices say check official site where we did not verify a current figure for this page.

## Watch: Sourcery in action

We did not verify a video length for this page, so there is no embedded video here. See the product on the official site instead: [Sourcery official site](https://www.sourcery.ai)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and safety.

## Source

Facts and prices checked 12 December 2026 on the official Sourcery pricing page. Confirm current prices before you pay: https://www.sourcery.ai/pricing
