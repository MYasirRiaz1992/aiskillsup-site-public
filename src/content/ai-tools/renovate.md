---
id: AIT-1395
title: Renovate
slug: renovate
description: "Renovate finds outdated dependencies in your repositories and opens update pull requests on your rules. Free CLI and Community editions."
category: ai-security-tools
subcategory: Dependency Security
topics: [dependency updates, pull requests, software supply chain]
entities: [renovate, mend]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Renovate free?"
    a: "Yes. The CLI is free and open source, and the Community edition is free hosted or self hosted. Enterprise is paid by quote."
  - q: "Is Renovate an AI tool?"
    a: "No. Renovate is rules based automation. It applies your configuration and opens pull requests. It has no generative AI assistant and no prompt box."
  - q: "Which package managers does Renovate support?"
    a: "December 2026 readings of Mend material describe more than 90, including npm, Maven, NuGet, pip, Go modules, Docker, Terraform and GitHub Actions. Check the official docs for the current list."
  - q: "Does Renovate work with GitLab and Bitbucket?"
    a: "Yes. Renovate supports several Git hosts, which is a common reason teams choose it over a host native bot."
  - q: "Can Renovate merge updates on its own?"
    a: "Yes, if you allow automerge. A common setup automerges patch updates when tests pass and requires human review for major updates."
  - q: "How often does Renovate run?"
    a: "You set the schedule in configuration. Hosted Community readings in December 2026 describe jobs every four hours, while self hosted runs follow your own scheduler."
  - q: "What is Merge Confidence?"
    a: "Mend data about how widely an update is adopted and how often tests pass for it. It helps reviewers judge risk, but your own tests still decide."
  - q: "How much is Renovate Enterprise?"
    a: "Mend sells Enterprise by quote and did not publish a simple starting price on the page checked. Confirm current pricing with Mend before paying."
  - q: "Can Renovate update Docker images?"
    a: "Yes. It watches image tags and digests in Dockerfiles and compose files and proposes updates as pull requests."
  - q: "Is Renovate safe to automerge with?"
    a: "Only as safe as your tests and rules. Keep automerge to patch updates with green tests, protect the main branch, and review major updates by hand."
vendor: Mend
officialUrl: https://www.mend.io/renovate-lp/
pricing:
  free: true
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [dependabot, snyk, trivy]
kind: tool
---

## Summary

Renovate scans your repositories for outdated packages and opens pull requests to update them. You set the rules for grouping, scheduling and automerging, and your normal tests decide whether each update is safe to merge. The CLI and the Community edition are free. Page states plainly that Renovate is automation, not a generative AI chatbot, and it has no prompt box.

## Key facts

| Fact | Detail |
|---|---|
| What it does | automated dependency updates delivered as pull requests |
| Vendor | Mend |
| Free plan | Yes, free CLI and free Community edition |
| Paid plans | Enterprise by quote, confirm current price with Mend |
| Platforms | web, linux, macos, windows |
| Official site | https://www.mend.io/renovate-lp/ |
| Facts checked on | 12 December 2026 |

## What is Renovate?

Renovate is a dependency update tool from Mend. It reads the package files in a repository, checks registries and other sources for newer versions, and raises a pull request for each update or group of updates. Each pull request can carry release notes, a changelog summary and the results of your own continuous integration checks.

The tool covers a wide range of ecosystems. December 2026 readings of Mend material describe support for more than 90 package managers, including npm, Maven, NuGet, pip, Poetry, Go modules, Docker images, Terraform providers and GitHub Actions. That breadth is the main reason teams pick it over a host native bot that only knows one platform.

Renovate is rules based automation. It does not write code with a language model and it does not judge whether an update is wise. It applies the configuration you commit to the repository. The safety net is your test suite, your review process and the limits you set on how much may change at once.

## Features

1. **Update pull requests.** Renovate opens a branch and a pull request for an outdated dependency, with the version change, release notes and links to the upstream project. Reviewers see the change in the same place as every other code change.
2. **Grouping rules.** Related packages can move together in one pull request. Grouping a framework and its plugins, for example, cuts noise and avoids a half updated set that fails tests for reasons nobody can read.
3. **Schedules and limits.** You choose when Renovate runs and how many pull requests may be open at once. A weekly schedule with a small cap keeps update work steady instead of flooding the team after a quiet month.
4. **Automerge controls.** Patch updates with green tests can merge on their own if you allow it. Major updates can wait for a human. The split is yours to set per package, per ecosystem or per repository.
5. **Many platforms.** Renovate works with GitHub, GitLab, Bitbucket and other hosts, and it can run as a hosted app, in your own continuous integration, or on a server you operate.
6. **Merge Confidence data.** Mend publishes adoption and test pass signals for many updates. The data helps a reviewer judge risk quickly, although it never replaces running your own tests.

## Use cases

1. **Keeping a web app current.** A small team lets Renovate raise weekly patch updates for its JavaScript dependencies and automerges them when tests pass.
2. **Taming a monorepo.** A platform team groups shared libraries so one pull request updates every service that uses them, instead of twenty separate ones.
3. **Updating Docker base images.** Renovate watches image tags and digests in Dockerfiles and proposes new base images as they publish, which keeps operating system patches flowing.
4. **Pinning GitHub Actions.** Workflow actions are pinned by digest for supply chain safety, and Renovate proposes digest updates with the release notes attached.
5. **Terraform provider updates.** Infrastructure repositories get provider and module updates as pull requests, so plan output can be reviewed before anything applies.
6. **Catching security fixes early.** When a dependency ships a security fix, the update pull request arrives with the advisory context, and the team can fast track it.
7. **Reducing stale dependency debt.** A repository that has not updated in a year gets a controlled stream of small updates instead of one giant upgrade nobody dares to merge.
8. **Standardising across repositories.** Shared presets let an organisation apply one update policy everywhere, with local overrides where a team needs them.

## Best for

1. **Teams not only on GitHub.** Renovate works across hosts, so GitLab and Bitbucket teams get the same automation GitHub teams get from Dependabot.
2. **Repositories with many ecosystems.** One tool watching npm, Docker, Terraform and Actions is simpler than four separate bots with four rule sets.
3. **Teams with strong tests.** Automerge only makes sense when tests are trustworthy. With good coverage, most patch updates need no human touch.
4. **Platform teams.** Presets, grouping and schedules give central control while each repository keeps its own overrides.

## How to use Renovate

1. **Choose how to run it.** Install the Mend Renovate app on your host, or run the free CLI in your own continuous integration or on a server. The hosted app is the fastest start.
2. **Onboard one repository.** Renovate opens an onboarding pull request with a starter configuration file. Read it, adjust the schedule and limits, then merge it to switch the repository on.
3. **Set grouping and automerge rules.** Group related packages, allow automerge only for patch updates with green tests, and require review for major versions.
4. **Watch the first weeks.** Check that pull requests are readable, tests run on each one, and the volume suits the team. Tune the schedule and the open pull request cap.
5. **Roll out with presets.** Once one repository works well, publish a shared preset and apply it to the rest, keeping local overrides small and deliberate.

## How to get the best results

1. **Start with a low cap.** Limit open pull requests at first. A short queue that reviewers clear beats a long queue everyone learns to ignore.
2. **Group by meaning.** Group packages that must move together, such as a framework and its official plugins, and leave unrelated packages separate.
3. **Let tests decide automerge.** Automerge patch updates only when the full test suite passes. If tests are flaky, fix the flakiness before trusting automerge.
4. **Read release notes on majors.** Major updates can change behaviour. Read the upstream notes, check your usage, and update code in the same pull request when needed.
5. **Keep the config in the repository.** Configuration in version control means every rule change is reviewed like code, and new team members can see why updates behave as they do.

## Prompts to try

These four prompts are ready to paste into a separate chatbot where the tool itself has no prompt box, or to use as planning prompts. Replace the bracketed parts with your own details, and never paste secrets.

1. **Plan a rollout.** "Plan a Renovate rollout for 30 repositories across GitHub and GitLab, with weekly schedules and automerge only for patch updates. List the risks." This is a planning prompt for a separate chatbot, because Renovate has no prompt box.
2. **Draft a config.** "Draft a Renovate configuration that groups React packages, limits open pull requests to five, and requires review for major updates. Explain each rule." Check every option against the official docs before use.
3. **Triage an update.** "Here are the release notes for a major update. List breaking changes that could affect a typical web app and the checks to run." Paste the notes from the pull request.
4. **Explain a failure.** "This update pull request fails tests with this error. Explain likely causes and the smallest fix to try." Paste the failing log, not secrets.

## Pros and cons

**Pros:** free CLI and Community editions, very wide ecosystem coverage, works across Git hosts, fine control over grouping, schedules and automerge, configuration lives in the repository.

**Cons:** the configuration surface is large and easy to over tune, hosted Community jobs run on a fixed cadence, Enterprise pricing needs a quote, and automerge is only as safe as your test suite.

## Pricing

Prices and plan terms checked 12 December 2026. Confirm current terms on the official site before paying.

- **CLI.** Free and open source. You run it yourself, for example in continuous integration or on a server.
- **Community.** Free, hosted or self hosted, with job scheduling and API access. December 2026 readings describe unlimited public and private repositories on the hosted Community cloud, with one concurrent job and runs every four hours. Confirm current limits on the official site.
- **Enterprise.** Paid, cloud or self hosted, with enterprise scale features, Merge Confidence workflows and support. Mend does not publish a simple starting price on the page checked, so pricing.from is omitted here. Ask Mend for a quote and confirm before paying.

## Responsible use

Renovate opens pull requests, and a careless automerge rule can ship a bad update to production without a human reading it. Keep automerge narrow, keep tests strong, and require review for major versions and for anything that touches authentication, payments or data handling. Treat the bot account like any other privileged account: limit its permissions to what it needs, protect the main branch, and review configuration changes with the same care as code changes. An update pull request is evidence that a newer version exists, not proof that the newer version is safe for your system.

## Renovate vs alternatives

**Dependabot** GitHub native and zero setup for GitHub repositories, with security updates tied to the dependency graph. Renovate is the better fit when you need other hosts, wider ecosystems or finer grouping and scheduling rules.

**Snyk** A security platform that finds vulnerable dependencies and can raise fix pull requests, with broader scanning beyond updates. Renovate focuses on keeping versions current, which also removes many known vulnerabilities as a side effect.

**Trivy** A scanner for images, filesystems and repositories that reports vulnerabilities and misconfigurations. Trivy tells you what is wrong; Renovate proposes the version change that fixes part of it.

### Compare at a glance

| Feature | Renovate | Dependabot | Snyk | Trivy |
|---|---|---|---|---|
| Free plan | Yes, CLI and Community | Yes, on GitHub plans | Check official site | Yes, open source |
| Paid plans from | Enterprise by quote | Check official site | Check official site | No paid tier for the scanner |
| Best for | Configurable updates across hosts | GitHub native updates | Vulnerability management | Scanning images and code |
| Automerge | Yes, by your rules | Check official site | Check official site | No |
| Hosts | GitHub, GitLab, Bitbucket and more | GitHub | Check official site | Runs anywhere |

Prices checked 12 December 2026 where a figure is given. Check the official site before you pay, because prices change.

## Watch: Renovate in action

No verified video with a confirmed length is listed here, so this page does not invent one. Start from the official site and documentation instead: https://www.mend.io/renovate-lp/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, what the tool does, limits and safe use.

## Source

Facts checked 12 December 2026 against the Mend Renovate product page and the official Renovate documentation. Enterprise has no published starting price on the page checked, so confirm pricing with Mend before paying: https://www.mend.io/renovate-lp/
