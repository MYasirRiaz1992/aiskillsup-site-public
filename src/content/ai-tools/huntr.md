---
id: AIT-0797
title: huntr
slug: huntr
description: "huntr is a free bug bounty platform for AI and machine learning open source software, with cash rewards for valid vulnerability reports."
category: ai-security-tools
subcategory: "AI Bug Bounty"
topics: [bug bounty, ai security, open source]
entities: [huntr, protect ai]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is huntr free?"
    a: "Yes. Researchers join free, and valid reports earn cash bounties. No paid researcher plan is listed."
  - q: "What can I hunt on huntr?"
    a: "Listed AI and machine learning open source projects, including libraries and model file formats."
  - q: "Who runs huntr?"
    a: "Protect AI acquired huntr in August 2023. Protect AI is now part of Palo Alto Networks."
  - q: "How do bounties work?"
    a: "The board shows reward ranges per target. Reports are triaged, and valid findings are paid by severity and impact."
  - q: "What are huntr challenges?"
    a: "Timed contests against purpose built AI assistants or agents, with prize pools and a leaderboard."
  - q: "Do traditional bugs count?"
    a: "Yes, when they affect AI systems. Priority goes to flaws that allow reading or writing models or training data."
  - q: "I maintain an AI project. What do I get?"
    a: "Listed projects get funded bounties, researcher attention and triage support from the huntr and Protect AI teams."
  - q: "Can I test anything I like?"
    a: "No. Only listed targets, only within the published policies. Read the rules before you start."
  - q: "Will my finding get a CVE?"
    a: "Published CVEs are reviewed by a maintainer or huntr staff, giving public credit for valid work."
  - q: "Is huntr good for beginners?"
    a: "Challenges and listed targets with clear rules make it a structured way to learn AI security research."
vendor: Protect AI, part of Palo Alto Networks
officialUrl: https://huntr.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [garak, pyrit, promptfoo]
kind: tool
---

## Summary

huntr is a bug bounty platform built only around AI and machine learning. Security researchers report flaws in open source AI libraries and model file formats, maintainers get help triaging and fixing them, and valid reports earn cash bounties. Joining is free, and there is no paid plan for researchers.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | huntr is a bug bounty platform built only around AI and machine learning. |
| Vendor | Protect AI, part of Palo Alto Networks |
| Free plan | Yes, free to join for researchers |
| Paid plans | No paid plan for researchers, bounties are paid out |
| Category | ai-security-tools |
| Subcategory | AI Bug Bounty |
| Platforms | web |
| Official site | https://huntr.com |
| Facts checked on | 12 December 2026 |

## What is huntr?

huntr began as huntr.dev, an open source bug bounty platform, and was acquired by Protect AI in August 2023. The focus then narrowed to AI and machine learning. Targets are the libraries AI code runs on, such as model frameworks and data tools, and the file formats models are saved in.

The model is simple. A bounty board lists repositories and reward ranges, so a researcher knows what a valid report is worth before reading code. Reports go through triage with maintainer involvement, and a published CVE is reviewed by a maintainer or by huntr staff. Traditional software flaws still count when they affect AI systems, with priority on flaws that allow reading or writing models or training data.

Timed challenges add a second route in. These contests set researchers against a purpose built AI assistant or agent, with prize pools and a leaderboard. For maintainers, the value is funded attention on security work that open source projects rarely have budget for. For researchers, it is paid, legal, AI focused hunting with clear rules.

## Features

1. **AI focused bounty board.** Listed targets are AI and machine learning projects, with reward ranges shown up front so effort goes where it is funded.
2. **Model file format research.** Flaws in how models are saved and loaded are in scope, a class of bug that can turn a downloaded model into code execution.
3. **Triage with maintainers.** Reports are reviewed with project maintainers, and Protect AI security staff support triage, which cuts the silence researchers often face.
4. **Upfront bounty calculator.** huntr describes an upfront bounty calculator that keeps reward expectations transparent before a report is judged.
5. **Timed AI challenges.** Contests against purpose built AI assistants and agents offer prize pools and leaderboard ranking for fast, skilled work.
6. **CVE publication.** Valid findings can be published as CVEs after maintainer or staff review, giving researchers public credit for the work.

## Use cases

1. **Researcher income.** A security researcher hunts flaws in a listed ML library and earns a bounty for a valid report.
2. **Maintainer support.** An open source maintainer gets funded reports and triage help instead of vague security emails.
3. **Model loading safety.** A team checks whether a popular model format can be abused when loading untrusted files.
4. **Skills building.** A new researcher learns AI specific bug classes through challenges before hunting paid targets.
5. **Supply chain review.** A company checks whether the AI libraries it depends on are listed and actively tested.
6. **Responsible disclosure.** A finder reports a flaw through huntr instead of publishing it, so a fix ships first.
7. **Hiring signal.** A researcher builds a public record of accepted AI security reports and CVEs.
8. **Challenge competition.** A team enters a timed contest against an AI agent and races the leaderboard.

## Best for

1. **Security researchers.** Free to join, AI focused targets and cash rewards for valid work.
2. **Open source maintainers.** Funded bounties and triage support for AI projects with no security budget.
3. **AI supply chain teams.** A view of which AI components attract funded security research.
4. **Learners.** Challenges teach AI bug classes in a legal, structured setting.

## How to use huntr

1. **Create a free account.** Sign up with email or a GitHub account and accept the code of conduct and participation terms.
2. **Read the policies.** Check the current rules and guidelines before hunting, including what counts as in scope.
3. **Pick a listed target.** Choose a repository or model format from the bounty board and note the reward range.
4. **Hunt and document.** Find a real flaw, build a clear proof, and write the report so a maintainer can reproduce it fast.
5. **Submit and follow triage.** Send the report through huntr, answer triage questions and wait for validation and payout.

## How to get the best results

1. **Read code where models load.** Parsing and loading paths are rich ground, because untrusted files meet complex code there.
2. **Write reports maintainers love.** A short summary, exact versions, clear steps and impact beat a long dump of scanner output every time.
3. **Stay inside the rules.** Only test listed targets in the ways the policies allow. Out of scope testing can cost you the bounty and the account.
4. **Check for duplicates.** Search past reports and CVEs first. A known flaw earns nothing, however well you write it up.
5. **Build a specialism.** Researchers who know one framework deeply find better bugs than generalists skimming many projects.

## Prompts to try

These four prompts are ready to paste into an AI assistant or adapt as briefs. Replace the bracketed parts with your own details.

1. **Plan a hunt.** "List risky code paths to review in a Python ML library that loads model files, ranked by likely impact."
2. **Write a report.** "Turn these notes into a clear vulnerability report with summary, steps, impact and fix suggestion: [paste notes]."
3. **Judge severity.** "Explain the real world impact of this flaw for teams that load untrusted models: [paste description]."
4. **Learn a bug class.** "Explain how unsafe model file loading leads to code execution, with a safe toy example."

## Pros and cons

**Pros:** free to join, focused only on AI and machine learning, funded bounties with ranges shown up front, maintainer triage support, and challenges for learning and competing.

**Cons:** only listed AI projects are in scope, so it is not a general bug bounty platform. Rewards depend on validation and severity, and duplicate or low quality reports earn nothing. Payout amounts vary by target and can change.

## Pricing

Prices checked 12 December 2026. Confirm current terms on the official site before you pay, because plans change.

- Joining huntr as a researcher is free, and no paid researcher plan is listed.
- Valid reports earn cash bounties, with reward ranges shown on the bounty board for each target.
- Timed challenges offer prize pools that vary by event.
- Maintainers of listed projects receive funded bounties and triage support through the platform. Confirm current terms on the official site.

## Responsible use

Only test targets listed on huntr, only in the ways its policies allow, and never access real user data to prove a point. Report flaws through the platform so maintainers can fix them before details go public. Responsible disclosure protects users and keeps your account and bounty safe.

## huntr vs alternatives

**garak.** garak is a free open source scanner that probes language models for weaknesses. huntr pays humans to find flaws in AI software, so one is a tool and the other is a marketplace for research.

**PyRIT.** PyRIT is an open source framework for red teaming generative AI systems. huntr funds and triages vulnerability reports in AI libraries and model formats.

**Promptfoo.** Promptfoo tests and evaluates LLM applications, including security checks. huntr is where researchers get paid for valid flaws in open source AI components.

### Compare at a glance

| Feature | huntr | Garak | Pyrit | Promptfoo |
| --- | --- | --- | --- | --- |
| Free plan | Yes, free to join | Check official site | Check official site | Check official site |
| Paid plans | None for researchers | Check official site | Check official site | Check official site |
| Best for | Paid AI bug hunting | Model probing | AI red teaming | LLM app testing |
| Cash bounties | Yes | No | No | No |
| Open source | Platform, not a tool | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: huntr in action

No video length was verified for this page, so no video is embedded here. Start with the official site and its product tour or documentation: https://huntr.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who it suits best.

## Source

Facts checked 12 December 2026 on the official huntr FAQ, cross checked against late 2026 platform listings. Bounty amounts vary by target, so confirm current rewards on the official site: https://huntr.com
