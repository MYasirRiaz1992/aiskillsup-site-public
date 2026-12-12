---
id: AIT-1120
title: Dependabot
slug: dependabot
description: "Dependabot is GitHub automation that alerts on vulnerable dependencies and opens pull requests to update them. Core features are free on all plans."
category: ai-security-tools
subcategory: Dependency Security
topics: [dependency security, vulnerability alerts, github, automation]
entities: [dependabot, github]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Dependabot free?"
    a: "Yes. Alerts, security updates and version updates are available on all GitHub plans, with no need to buy GitHub Code Security."
  - q: "Is Dependabot an AI chatbot?"
    a: "No. It is automation inside GitHub that watches dependencies, raises alerts and opens pull requests."
  - q: "What does Dependabot do?"
    a: "It warns about vulnerable dependencies and opens pull requests to update vulnerable or outdated packages."
  - q: "Do I need GitHub Advanced Security for Dependabot?"
    a: "Not for core features. Some premium features need GitHub Code Security or GitHub Advanced Security."
  - q: "How do I turn on Dependabot?"
    a: "Open repository Settings, go to Advanced Security, and enable alerts, security updates and version updates."
  - q: "What is the dependabot.yml file for?"
    a: "It tells Dependabot which ecosystems and folders to check, and sets schedules and update options."
  - q: "Does Dependabot merge updates by itself?"
    a: "No. It opens pull requests. Your team reviews, checks tests and decides when to merge."
  - q: "Can Dependabot catch every security problem?"
    a: "No. Only advisories reviewed by GitHub trigger alerts, and new flaws may take time to appear."
  - q: "Does Dependabot work outside GitHub?"
    a: "No. It is built into GitHub repositories. Other platforms need a separate tool."
  - q: "What are Dependabot malware alerts?"
    a: "They warn when a package is flagged as malicious in the GitHub Advisory Database."
vendor: GitHub
officialUrl: https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/dependabot-quickstart
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [snyk, semgrep, socket-dev]
kind: tool
---

## Summary

Dependabot is GitHub automation for dependency security. It watches the packages your project relies on. When a package has a known vulnerability, it raises an alert. When a fixed version is available, it can open a pull request that updates the package. It can also open routine pull requests that keep packages current.

The core features are free on all GitHub plans. Some premium features need a paid GitHub security product. Dependabot is not an AI chatbot. It is automation that works in the background of a GitHub repository.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Dependency alerts and update pull requests |
| Vendor | GitHub |
| Free use | Alerts, security updates and version updates on all GitHub plans |
| Paid extras | Some premium features in GitHub security products |
| Where it runs | Inside GitHub repositories on the web |
| Setup file | dependabot.yml in the .github folder |
| Official site | https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/dependabot-quickstart |
| Facts checked on | 12 December 2026 |

## What is Dependabot?

Most software is built on packages written by other people. Each package can rely on more packages. This chain is your dependency graph. It saves time, but a flaw in one small package can put your whole project at risk.

GitHub describes three main features. Dependabot alerts tell you about vulnerabilities in your dependencies. Dependabot security updates raise pull requests to update dependencies with known vulnerabilities. Dependabot version updates raise pull requests to keep dependencies current.

Alerts come from the GitHub Advisory Database. Dependabot scans the default branch and alerts you when a new vulnerability appears or your dependency graph changes. Each alert links to the affected file, shows severity, and names a fixed version when available.

Dependabot also has malware alerts for packages flagged as malicious. GitHub lists Composer, Go, Maven, npm, NuGet, pip, RubyGems and Rust as supported ecosystems for malware alerts.

Know the limits. GitHub says alerts cannot catch every security issue. Only advisories reviewed by GitHub trigger alerts. New vulnerabilities may take time to appear. Archived repositories are not scanned. Treat Dependabot as a strong safety net, not proof of safety.

## Features

### Vulnerability alerts

Alerts notify you when a dependency has a known vulnerability. They appear on the Security and quality tab, with the affected file, severity and fixed version when available. They work for organisation owned and user owned repositories.

### Security update pull requests

When an alert is raised, Dependabot checks whether it can upgrade the package without breaking the dependency graph. If it can, it opens a pull request for the minimum version that includes the patch, linked to the alert. If not, it reports an error on the alert.

### Version update pull requests

Version updates handle routine maintenance. Dependabot checks for newer releases on your schedule and opens a pull request with the changelog and release notes. Small regular updates are easier to review than one large update.

### The dependabot.yml config file

You control version updates with a dependabot.yml file in the .github folder. It sets the ecosystems, folders and schedule. GitHub can create a default file for you to edit and commit.

### Grouped updates and triage rules

Grouped security updates combine updates by ecosystem into one pull request. Triage rules reduce alert noise. GitHub preset rules work for all repositories. Custom rules work on public repositories, and on organisation owned repositories with GitHub Code Security.

### Malware alerts and GitHub Actions coverage

Malware alerts warn about known malicious packages. Dependabot can also update vulnerable GitHub Actions in your workflows to the minimum patched version, and keep action references current.

## Use cases

1. **A small team with no security staff.** Known flaws in packages arrive as ready made pull requests instead of silent risks.
2. **An open source project.** Maintainers get alerts, and contributors review the fix pull request in the open.
3. **A startup shipping fast.** Routine version updates keep packages near current releases and avoid a painful upgrade marathon later.
4. **A company with many repositories.** Security leads enable Dependabot across the organisation and see which projects carry vulnerable packages.
5. **A project with old dependencies.** Version updates show how far behind each package is, so upgrades can happen in small tested steps.
6. **A team worried about malicious packages.** Malware alerts flag packages GitHub has marked as malicious, so they can be removed quickly.
7. **A repository that uses GitHub Actions.** Dependabot updates vulnerable actions in workflows and protects the build process.
8. **A solo developer.** Dependabot does the watching and opens the pull requests. The developer only reviews and merges.

## Best for

1. **Teams that already use GitHub.** Dependabot is built in. There is no new account or separate dashboard to learn.
2. **Projects with many dependencies.** More packages mean more value from automatic alerts and fix pull requests.
3. **Maintainers who want steady maintenance.** Scheduled updates turn dependency care into a small weekly habit.
4. **Organisations that need a security baseline.** Free core features on every repository give a consistent floor.

## How to use Dependabot

1. **Open your repository on GitHub.** You need admin access to change security settings.
2. **Open Advanced Security settings.** Click Settings, then Advanced Security in the Security and quality section.
3. **Enable the three features.** Under Dependabot, enable alerts, security updates and version updates. GitHub enables the dependency graph if needed.
4. **Edit the dependabot.yml file.** Set the ecosystems, folders and schedule for your project, then commit the file.
5. **Review alerts and pull requests.** Check the Security and quality tab. Confirm tests pass, read release notes and merge when ready.

## How to get the best results

1. **Keep manifest and lock files current.** Dependabot reads them to build your dependency graph. Stale files mean missed alerts.
2. **Merge security updates promptly.** A fix only helps after it merges. Review security pull requests within one working day.
3. **Use grouping when pull requests pile up.** One reviewed pull request beats ten ignored ones.
4. **Tune notifications instead of turning alerts off.** Use triage rules or the weekly digest to cut email volume.
5. **Test before you merge.** Let your test suite run on every update and check changelogs for breaking changes.

## Prompts to try

Dependabot itself does not take prompts. These prompts are for an AI assistant or your own planning.

1. **Draft a config file.**

```text
Write a dependabot.yml file for a Node project and a GitHub Actions setup. Check weekly. Explain each line in simple words.
```

2. **Plan a rollout.**

```text
Make a simple rollout plan for turning on Dependabot alerts and security updates in 20 GitHub repositories. Include owners and a weekly review habit.
```

3. **Review an alert.**

```text
Explain this Dependabot alert in plain English. Tell me the risk, the fixed version and the safest next step.
```

4. **Write a team checklist.**

```text
Write a short checklist for reviewing a Dependabot pull request. Cover tests, changelog and breaking changes.
```

## Pros and cons

**Pros**

* Core features are free on all GitHub plans, with no trial clock.
* It is built into GitHub, so setup is fast.
* Security updates arrive as pull requests your review process can handle.
* Alerts link to the affected file and name the fixed version.
* Grouped updates and triage rules help control noise.
* It also covers malicious packages and vulnerable GitHub Actions.

**Cons**

* It only works inside GitHub.
* Alerts depend on the GitHub Advisory Database, so new flaws may not appear at once.
* Only advisories reviewed by GitHub trigger alerts.
* Some premium features need a paid GitHub security product.
* Update pull requests still need human review and good tests.
* Archived repositories are not scanned.

## Pricing

Dependabot core features are free. GitHub says Dependabot alerts and security updates, and Dependabot version updates, are available for all GitHub plans. You do not need to buy GitHub Secret Protection or GitHub Code Security to use them. There is no separate Dependabot subscription for the core tool.

Paid features sit in GitHub security products. Custom triage rules are free on public repositories, but organisation owned private repositories need GitHub Code Security. Assigning alerts also requires GitHub Code Security or GitHub Advanced Security. Check official GitHub pricing before you budget. No starting price is listed here, because the core tool is free.

## Responsible use

Review update pull requests before you merge them. A new package version can change behaviour or break your app. Keep your tests strong.

Do not dismiss alerts without a reason. Write a clear comment when you dismiss one. Be careful with automatic dismissal rules. GitHub warns that a malware alert rule can hide a truly malicious package.

Keep manifest and lock files accurate, so alerts stay accurate. Remember the limits too. A quiet dashboard is not a guarantee of safety. Use Dependabot as one layer beside code review, secret protection and sensible access control.

## Dependabot vs alternatives

**Snyk** is a separate security platform for teams spread across platforms. Dependabot is simpler on GitHub, because it is built in and free at the core. Check the official Snyk site for prices.

**Semgrep** focuses on scanning your own code for risky patterns, a different job from watching packages. Many teams use both. Check the official Semgrep site for prices.

**Socket** focuses on package risk in the supply chain. Dependabot is the lighter starting point for GitHub users. Check the official Socket site for prices.

### Compare at a glance

| Feature | Dependabot | Snyk | Semgrep | Socket |
| --- | --- | --- | --- | --- |
| Main job | Dependency alerts and update pull requests | Security platform | Code scanning | Package risk checks |
| Built into GitHub | Yes | No | No | No |
| Free core use | Yes, on all GitHub plans | Check official site | Check official site | Check official site |
| Paid plans from | Core tool free | Check official site | Check official site | Check official site |
| Best for | GitHub teams | Teams wanting a separate platform | Teams scanning their own code | Teams focused on package risk |

Prices and plans change. Check each official site before you pay.

## Watch

We have not listed a video here, because we could not verify one for this page. The official Dependabot quickstart guide walks through setup, alerts and fixes step by step. Read it on GitHub Docs: [Dependabot quickstart guide](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/dependabot-quickstart)

## Frequently asked questions

### Is Dependabot free?

Yes. Alerts, security updates and version updates are available on all GitHub plans, with no need to buy GitHub Code Security.

### Is Dependabot an AI chatbot?

No. It is automation inside GitHub that watches dependencies, raises alerts and opens pull requests.

### What does Dependabot do?

It warns about vulnerable dependencies and opens pull requests to update vulnerable or outdated packages.

### Do I need GitHub Advanced Security for Dependabot?

Not for core features. Some premium features need GitHub Code Security or GitHub Advanced Security.

### How do I turn on Dependabot?

Open repository Settings, go to Advanced Security, and enable alerts, security updates and version updates.

### What is the dependabot.yml file for?

It tells Dependabot which ecosystems and folders to check, and sets schedules and update options.

### Does Dependabot merge updates by itself?

No. It opens pull requests. Your team reviews, checks tests and decides when to merge.

### Can Dependabot catch every security problem?

No. Only advisories reviewed by GitHub trigger alerts, and new flaws may take time to appear.

### Does Dependabot work outside GitHub?

No. It is built into GitHub repositories. Other platforms need a separate tool.

### What are Dependabot malware alerts?

They warn when a package is flagged as malicious in the GitHub Advisory Database.

## Source

Facts checked on 12 December 2026 against official GitHub Docs pages on Dependabot alerts, security updates, version updates, triage rules, malware alerts and GitHub security features. Start here: [Dependabot quickstart guide](https://docs.github.com/en/code-security/tutorials/secure-your-dependencies/dependabot-quickstart)
