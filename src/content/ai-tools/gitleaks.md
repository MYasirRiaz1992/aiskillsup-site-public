---
id: AIT-0946
title: Gitleaks
slug: gitleaks
description: "Gitleaks is a free open source tool that scans Git repositories, folders and files for hardcoded passwords, API keys, tokens and private keys."
category: ai-security-tools
subcategory: Secret Scanning
topics: [secrets, git, security, passwords, tokens]
entities: [gitleaks, git, github, betterleaks]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Gitleaks?"
    a: "Gitleaks is a free open source command line tool that scans Git repositories, folders, files and standard input for hardcoded passwords, API keys, tokens and private keys."
  - q: "Is Gitleaks free to use?"
    a: "Yes. Gitleaks is free open source software under the MIT licence. There is no paid tier for the tool itself."
  - q: "Does Gitleaks upload my code anywhere?"
    a: "No. Gitleaks runs locally on your own computer or in your own build system. Your code and secrets are not uploaded to a Gitleaks service."
  - q: "What can Gitleaks scan?"
    a: "It can scan a Git repository and its history, a directory, individual files, and text passed through standard input."
  - q: "How does Gitleaks find secrets?"
    a: "It uses regular expression rules for known secret formats and entropy checks that flag random looking strings that may be keys or tokens."
  - q: "How many rules does Gitleaks include?"
    a: "Gitleaks was reported in December 2026 to include 222 built in rules. You can also add your own custom rules in a TOML configuration file."
  - q: "Can Gitleaks run before I commit code?"
    a: "Yes. Gitleaks can run as a pre commit hook, so it checks your staged changes and can stop a commit that contains a likely secret."
  - q: "What should I do if Gitleaks finds a real secret?"
    a: "Treat the secret as exposed. Revoke or rotate it at once, issue a new one, and only then clean the code and history. Deleting the line alone is not enough."
  - q: "Is Gitleaks still maintained?"
    a: "The project is described as feature complete, with security patches only. The original author has moved focus to a successor called Betterleaks, while gitleaks.io says Truffle Security maintains Gitleaks."
  - q: "Does the official GitHub Action cost money?"
    a: "The official GitHub Action is a separate project from the Gitleaks tool. Organisation repositories need a free licence key to use it."
vendor: Gitleaks
officialUrl: https://github.com/gitleaks/gitleaks
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [gitguardian, snyk, semgrep]
kind: tool
---

## Summary

Gitleaks is a free open source tool that looks for secrets hidden in code. It scans Git repositories and their history, folders, files and text passed to it. It searches for hardcoded passwords, API keys, tokens and private keys. It runs on your own computer, so nothing is uploaded. It is written in Go and released under the MIT licence.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Scans code for hardcoded passwords, API keys, tokens and private keys |
| Vendor | Gitleaks |
| Licence | MIT, free open source |
| Paid tier | None for the tool itself |
| Built in rules | 222, as reported in December 2026 |
| Latest release checked | v8.30.1, March 2026 |
| Platforms | Linux, macOS, Windows, Docker |
| Runs where | Locally, with nothing uploaded |
| Official site | https://github.com/gitleaks/gitleaks |
| Facts checked on | 12 December 2026 |

## What is Gitleaks?

Gitleaks is a command line scanner for secrets in source code. A secret is a value that should stay private, such as a password, an API key, a token or a private key. Developers sometimes paste these values into code while testing. If that code is shared, anyone can read and use the secret.

Gitleaks finds those values before they cause harm. It reads your repository, including past commits, and checks the text against many rules. Each rule looks for a known pattern, such as the shape of a cloud access key. Entropy checks flag long random looking strings, which are more likely to be keys than ordinary words.

The tool is written in Go, so it is fast and installs as a single program. It works on Linux, macOS and Windows, through Docker, or with Homebrew on supported systems. Because it runs locally, private code stays on your machine or in your build system.

One point needs plain words. The project is described as feature complete, with security patches only. The original author has moved focus to a successor project called Betterleaks. At the same time, gitleaks.io says Truffle Security maintains Gitleaks. The latest release checked for this page was v8.30.1 in March 2026. The tool still works well, but you should not expect a stream of new features.

## Features

1. **Repository and history scanning.** Gitleaks scans a Git repository and its full history. A secret removed later can still sit in an older commit.
2. **Folder, file and stdin scanning.** You are not limited to Git. Gitleaks can scan a directory, individual files, or text passed through standard input, which makes it easy to use in scripts.
3. **222 built in rules.** As reported in December 2026, Gitleaks ships with 222 built in rules for common secret formats. Regular expressions match known patterns, and entropy checks catch random looking strings.
4. **Custom rules and allowlists.** Add your own rules and allowlists in a TOML file. Allowlists ignore known safe values and cut false alarms.
5. **Baselines and redaction.** A baseline records known findings, so new scans focus on new problems. Redaction hides secret values in reports.
6. **Pre commit hook and Docker support.** Gitleaks can run as a pre commit hook to check changes before you commit. Official Docker images and a Homebrew install make setup quick on most systems.

## Use cases

1. **Checking a repository before making it public.** Scan the full history first, so an old test key does not become public with the code.
2. **Stopping secrets at commit time.** A pre commit hook warns you while the fix is still small and private.
3. **Guarding a build pipeline.** Run Gitleaks in continuous integration so a secret that slips past a laptop is caught before release.
4. **Auditing an inherited codebase.** When you take over a project, a first scan shows what may already be exposed.
5. **Scanning folders outside Git.** Check exported files, backups or shared folders that never went through version control.
6. **Reviewing configuration files.** Configuration files often hold keys and passwords, and a focused scan finds them fast.
7. **Training new developers.** A clear scan report teaches a team what a leaked secret looks like and why it matters.
8. **Checking text before sharing.** Pass a log extract through standard input before pasting it into a ticket.

## Best for

1. **Solo developers and small teams.** The tool is free, quick to install and easy to run without an account or a dashboard.
2. **Teams that want local scanning.** Nothing is uploaded, which suits private code and strict data rules.
3. **Open source maintainers.** A scan before release protects both the project and its users from exposed keys.
4. **Anyone adding a first security check.** Gitleaks is a practical starting point before you consider larger paid platforms.

## How to use Gitleaks

1. **Install the tool.** Use Homebrew, a release download for Linux, macOS or Windows, or the official Docker image.
2. **Run your first scan.** Point Gitleaks at your repository. It reports likely secrets with the file and line for each one.
3. **Review each finding.** Open the file and decide whether the value is a real secret, a test value or a false alarm. Use redaction in reports when you share results with others.
4. **Fix real secrets properly.** Revoke or rotate each real secret, then remove it from code. Store the new value in an environment variable or secrets manager.
5. **Make scanning routine.** Add a pre commit hook and run Gitleaks in your build pipeline. Save a baseline and allowlist in a TOML file.

## How to get the best results

1. **Scan the whole history, not just the latest code.** Old commits are where forgotten secrets hide. A clean latest version does not prove the history is clean.
2. **Tune the allowlist with care.** Allowlist only values you have checked and know are safe. A broad allowlist can hide a real leak.
3. **Add custom rules for your own formats.** A custom TOML rule catches company keys more reliably than entropy alone.
4. **Use a baseline for old findings.** Record known findings once, then treat every new finding as work to fix. This keeps the report short and useful.
5. **Rotate first, clean second.** When a real secret appears, revoke it before you spend time rewriting history. A revoked secret is useless to anyone who copied it.

## Prompts to try

Use these prompts with an AI assistant after a scan. Always redact real secret values before you paste any output.

1. "Here is redacted Gitleaks output from my repository: [paste redacted output]. Group the findings by type, explain which ones look most serious, and list the order I should fix them in."
2. "Gitleaks flagged this line in my [language] project: [paste redacted line]. Explain why it may have been flagged, and show me how to move the value into an environment variable instead."
3. "Write a TOML custom rule for Gitleaks that matches our internal key format, which looks like [describe the format with a fake example]. Explain each part of the rule in plain words."
4. "Here are findings I believe are false alarms: [paste redacted findings]. Draft a careful allowlist for my Gitleaks TOML configuration, and warn me about any entry that looks too broad."

## Pros and cons

**Pros**

- Free open source software under the MIT licence, with no paid tier for the tool.
- Runs locally, so private code and secrets are never uploaded.
- Scans repositories, history, folders, files and standard input.
- Large built in rule set, with custom rules and allowlists in TOML.
- Fast to install through Homebrew, release downloads or Docker.

**Cons**

- The project is feature complete, with security patches only, so new features are unlikely.
- Pattern and entropy checks can raise false alarms that need human review.
- It finds secrets but does not manage them for you. You still need a safe place to store new values.
- The official GitHub Action is separate, and organisation repositories need a free licence key.

## Pricing

Gitleaks is free. It is open source software under the MIT licence, and there is no paid tier for the tool itself.

- **Tool:** Free for personal and commercial use under the MIT licence.
- **Docker images and Homebrew install:** Free.
- **Official GitHub Action:** A separate project. Organisation repositories need a free licence key to use it.

Your only costs are your time and the computers you run it on.

## Responsible use

Only scan repositories and files you own or have permission to check. Store reports safely and use redaction when sharing. Never paste a real secret into a chat, ticket or AI assistant.

If Gitleaks finds a real secret, treat it as exposed even if the repository was private. Revoke or rotate it at once and look for misuse. Removing the line does not undo exposure, because copies may exist in history or forks.

Gitleaks is one check, not a full security programme. Pair it with safe secret storage, code review and access control. A clean scan is not proof that no secret exists.

## Gitleaks vs alternatives

**GitGuardian** is a commercial secret detection platform with a hosted service and team workflows. It can suit larger organisations that want central reporting. Gitleaks is a free local tool with no dashboard. For GitGuardian pricing, check the official site.

**Snyk** is a broader security platform covering dependencies, code and containers, as well as secrets in some workflows. It may suit teams wanting many checks in one product. Gitleaks does one job, free and locally. For Snyk pricing, check the official site.

**Semgrep** is known for static analysis, where rules search code for risky patterns and bugs. It can also look for hardcoded secrets. Gitleaks is narrower and purpose built for secret scanning. For Semgrep pricing, check the official site.

### Compare at a glance

| Tool | Main focus | Runs where | Pricing |
|---|---|---|---|
| Gitleaks | Secret scanning in code and history | Locally, nothing uploaded | Free, MIT licence |
| GitGuardian | Secret detection platform | Hosted service | Check official site |
| Snyk | Broad application security platform | Hosted service and local tools | Check official site |
| Semgrep | Static analysis with custom rules | Locally and hosted service | Check official site |

## Watch: Gitleaks in action

No verified video is listed on this page. For install steps, usage examples and release notes, use the official project page at https://github.com/gitleaks/gitleaks and follow the documentation there.

## Frequently asked questions

The questions and answers for this page are stored in the frontmatter and rendered by the site template in this section.

## Source

Official project page: https://github.com/gitleaks/gitleaks. Facts on this page were checked against the official source on 12 December 2026.
