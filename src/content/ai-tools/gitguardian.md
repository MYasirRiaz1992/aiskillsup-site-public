---
id: AIT-0571
title: GitGuardian
slug: gitguardian
description: "GitGuardian finds leaked passwords, keys and tokens in code and monitors them in real time, free for teams up to 25 developers."
category: ai-security-tools
subcategory: Secrets Security
topics: [security, secrets, code scanning]
entities: [gitguardian]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is GitGuardian free?"
    a: "Yes. The Starter plan is $0 always for up to 25 developers, with unlimited real time scanning and no card needed."
  - q: "How much do paid plans cost?"
    a: "GitGuardian does not publish paid prices. Growth and Enterprise are quoted by sales, and paid features can be tried free for 30 days."
  - q: "What secrets does it find?"
    a: "Passwords, API keys, tokens, private keys and many provider specific credentials committed to code or configuration files."
  - q: "Does deleting a secret from code fix the leak?"
    a: "No. The secret stays in commit history and may already be copied. Revoke and rotate it first, then clean the code."
  - q: "Which code hosts are supported?"
    a: "GitHub, GitLab, Bitbucket, Azure DevOps and Gerrit are listed in the official documentation."
  - q: "What is ggshield?"
    a: "It is the GitGuardian command line tool. It scans code before commit and in build pipelines to catch secrets earlier."
  - q: "What happens at 26 developers?"
    a: "You leave the free plan limit. GitGuardian may start a trial, and continued monitoring needs a paid plan."
  - q: "Can it check if a secret is still valid?"
    a: "For many secret types, yes. Validity checks help you rotate live credentials before dead test keys."
  - q: "Does it monitor public leaks?"
    a: "Public secrets monitoring is a paid capability on higher tiers. The free plan covers your internal repositories."
  - q: "Is GitGuardian an AI tool?"
    a: "Its core detection is pattern and context based, and paid tiers add AI powered investigation and remediation. The value is fast, accurate alerts."
vendor: GitGuardian
officialUrl: https://www.gitguardian.com
pricing:
  free: true
  currency: USD
platforms: [web, cli]
factsCheckedOn: 2026-12-12
alternatives: [semgrep, socket, aikido-security]
kind: tool
---

## Summary

GitGuardian watches your code repositories for leaked secrets such as passwords, API keys and tokens, and alerts you the moment one is committed. The free Starter plan covers up to 25 developers with unlimited real time scanning and no card needed. Paid plans add wider monitoring and remediation tools, priced through sales.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Finds leaked secrets in code and helps teams remove and rotate them |
| Vendor | GitGuardian |
| Free plan | Yes, Starter, up to 25 developers, no card needed |
| Paid plans from | Not published, contact sales |
| Historical scan | Up to 500 detections on the free plan |
| Platforms | Web, command line tool, editor extension |

## What is GitGuardian?

One leaked key can open a whole system. Developers paste keys into code by accident, commit a settings file, or share a test token that turns out to be live. GitGuardian is built for that single, costly mistake.

It scans repositories in real time as code is pushed, and it can also scan history, because a secret deleted in a later commit is still visible in the old one. When it finds a secret, it tells you where it is, whether it looks valid, and who committed it, so the owner can rotate it fast.

Newer parts of the platform cover public leaks outside your own repositories, secrets stored in vaults and managers, and AI powered investigation and remediation on paid plans. The free plan covers internal monitoring for small teams, which is where most teams should start.

## Features

1. **Real time scanning.** Every push is checked for secrets, so a leaked key raises an alert in minutes, not at the next audit.
2. **Historical scanning.** Past commits are scanned too. The free plan covers up to 500 historical detections.
3. **Validity checks.** GitGuardian checks whether many found secrets are still active, so you fix live keys first.
4. **Developer alerts.** The person who committed the secret gets a clear alert with steps to remove and rotate it.
5. **Command line tool.** The ggshield tool scans before commit and in build pipelines, catching secrets even earlier.
6. **Vault inventory.** Paid and free tiers can inventory secrets in managers, with up to 500 shown on the free plan.

## Use cases

1. **Cleaning a first repository.** A team connects its main repository and finds old test keys in history, then rotates the ones still active.
2. **Guarding pull requests.** Checks on each pull request stop a new secret from reaching the main branch.
3. **Onboarding developers.** New joiners get instant feedback when they commit a key, which teaches the habit early.
4. **Preparing for an audit.** A startup shows customers a clean secrets report instead of answering questions from memory.
5. **Responding to a leak.** When a key is found, the alert names the owner and location so rotation starts at once.
6. **Watching public code.** Paid public monitoring looks for your secrets leaked in public repositories outside your control.
7. **Governing machine identities.** Teams inventory service accounts and tokens in vaults to find stale access before it is abused.
8. **Checking build pipelines.** Scanning in the pipeline catches secrets added through configuration files and scripts.

## Best for

1. **Teams up to 25 developers.** The free Starter plan is generous enough to protect a whole small company at no cost.
2. **Open source maintainers.** Public repositories are scanned by attackers daily. Fast alerts limit the damage from one bad commit.
3. **Startups facing security reviews.** Secrets hygiene is a common customer question. GitGuardian gives evidence, not promises.
4. **Platform teams.** Vault inventory and machine identity governance help larger teams find forgotten tokens.

## How to use GitGuardian

1. **Create a free account.** Sign up on the GitGuardian site. The Starter plan needs no card.
2. **Connect your repositories.** Link GitHub, GitLab, Bitbucket or another supported host and choose what to monitor.
3. **Run the historical scan.** Review past detections, starting with secrets marked valid and active.
4. **Rotate, then remove.** Revoke the leaked secret at its provider first, issue a new one, then clean the code. Deleting the line alone is not enough.
5. **Add pre-commit checks.** Install the command line tool so secrets are blocked before they are committed.

## How to get the best results

1. **Rotate first, clean second.** A secret in history stays readable. Revoking it is the only step that removes the risk.
2. **Use a secrets manager.** Store keys in a vault and inject them at run time. Code should never hold live values.
3. **Alert the committer, kindly.** Fast, clear alerts to the author fix leaks sooner than blame. Make the safe path the easy path.
4. **Scan history, not just new code.** Old commits are where forgotten keys hide. Run the historical scan on every important repository.
5. **Review valid secrets weekly.** Sort findings by validity and age. A live production key outranks ten dead test tokens.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details, and never paste secrets or private data.

1. **Explain the risk.** "Explain in plain words what an attacker could do with this leaked key type: [paste type only, never the key]." Good for team training.
2. **Write a rotation checklist.** "Write a step by step checklist to rotate a leaked database password safely." Good during an incident.
3. **Draft a team rule.** "Draft a short team rule for handling secrets in code, five lines, friendly tone." Good for onboarding docs.
4. **Summarise findings.** "Summarise these secrets findings for a manager, worst risk first: [paste counts, never secret values]." Good for weekly reports.

## Pros and cons

**Pros:** a genuinely free plan for up to 25 developers, real time and historical scanning, validity checks that rank live secrets first, and clear alerts to the developer who can fix the leak.

**Cons:** paid plan prices are not published, so budgeting needs a sales call. The free plan stops at 25 developers and 500 historical detections, and wider public monitoring sits on paid tiers. Finding a secret still leaves you the work of rotating it everywhere it was used.

## Pricing

GitGuardian publishes its free plan price and keeps paid pricing with sales. Prices checked 12 December 2026.

- **Starter, $0 always.** Up to 25 developers, unlimited real time scanning, up to 500 historical detections, 10,000 API calls a month, no card needed.

- **Growth and Enterprise, contact sales.** Wider monitoring across code, build tools and containers, remediation playbooks, public secrets monitoring on higher tiers, and self hosting on Enterprise.

- **Trial.** Paid features can be tried free for 30 days.

Because paid prices are not published, ask for a written quote for your developer count before you plan a budget.

## Responsible use

Never paste a real secret into a ticket, chat or prompt while investigating a leak. Rotate the secret first, then clean the code and history. Treat any secret that reached a public repository as compromised, even if you deleted it quickly. GitGuardian finds leaks; only revoking the credential removes the danger.

## GitGuardian vs alternatives

**Semgrep.** Semgrep scans code for flaws and secrets with custom rules and an open source engine. GitGuardian goes deeper on secrets, with validity checks and remediation workflow.

**Socket.** Socket blocks malicious open source packages before they enter your build. GitGuardian solves a different problem: your own leaked credentials.

**Aikido Security.** Aikido bundles wider application and cloud scanning for small security teams. GitGuardian is the specialist choice when leaked secrets are the main risk.

### Compare at a glance

| Feature | GitGuardian | Semgrep | Socket | Aikido Security |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 25 developers | Yes | Yes | Yes |
| Paid plans from | Contact sales | Check official site | Check official site | Check official site |
| Best for | Leaked secrets | Code flaws and rules | Bad packages | All round scanning |
| Historical scan | Yes, 500 free | Limited | No | Yes |
| Validity checks | Yes | Limited | Not applicable | Limited |

Prices and limits checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: GitGuardian in action

No verified video length was available at checking time, so no video is embedded here. See the product in action on the official site: https://www.gitguardian.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits and safe use.

## Source

Facts and prices checked 12 December 2026 on the official GitGuardian pricing page and documentation: free Starter at $0 for up to 25 developers, unlimited real time scanning, up to 500 historical detections, paid plans through sales with a 30 day trial. Re-check before buying: https://www.gitguardian.com
