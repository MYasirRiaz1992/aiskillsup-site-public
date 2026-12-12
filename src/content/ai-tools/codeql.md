---
id: AIT-1070
title: CodeQL
slug: codeql
description: "CodeQL is GitHub's code scanning engine. It queries your code like data to find security flaws. Free for public repos, paid for private code."
category: ai-security-tools
subcategory: Code Security Scanning
topics: [code scanning, static analysis, application security, github]
entities: [codeql, github, github code security, copilot autofix]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is CodeQL free?"
    a: "Yes, for public repositories on GitHub.com. Private repositories need GitHub Code Security on a Team or Enterprise plan."
  - q: "How much does CodeQL cost for private code?"
    a: "GitHub Code Security is listed at $30 per active committer per month. Active means a commit pushed to an enabled repository in the last 90 days."
  - q: "Is CodeQL an AI tool?"
    a: "No. CodeQL is a semantic analysis engine that runs queries on a database built from your code. Copilot Autofix is the separate GitHub AI fix feature."
  - q: "What languages does CodeQL support?"
    a: "C and C++, C#, Go, Java and Kotlin, JavaScript and TypeScript, Python, Ruby, Rust, Swift, and GitHub Actions workflows. PHP and Scala are not supported."
  - q: "How does CodeQL find vulnerabilities?"
    a: "It builds a database from your codebase, then runs queries that can follow data through functions and files to risky operations."
  - q: "Do I need to write my own CodeQL queries?"
    a: "No. GitHub maintains standard query suites. You can add query packs or custom queries when your team needs its own checks."
  - q: "Can I run CodeQL outside GitHub Actions?"
    a: "Yes. Use default or advanced setup in GitHub, or run the CodeQL CLI in external CI and upload results. Licence terms still apply."
  - q: "Is CodeQL open source?"
    a: "Partly. Standard queries are open source. The CLI is used under GitHub CodeQL terms, and free use is limited for private code."
  - q: "What is Copilot Autofix?"
    a: "A GitHub feature that generates fix suggestions for code scanning alerts. GitHub docs say it does not need a separate Copilot subscription."
  - q: "CodeQL or Semgrep: which should I choose?"
    a: "CodeQL for deep data flow analysis inside GitHub. Semgrep for fast custom rules or work outside GitHub."
vendor: GitHub
officialUrl: https://codeql.github.com
pricing:
  free: true
  from: 30
  currency: USD
platforms: [web, github-actions, vscode, cli]
factsCheckedOn: 2026-12-12
alternatives: [semgrep, snyk, sonarqube-cloud]
kind: tool
---

## Summary

CodeQL is GitHub's code scanning engine. It treats code like data. It builds a database from your codebase, then runs security queries against that database to find vulnerabilities and errors.

CodeQL itself is not an AI model. It is a semantic analysis engine with expert written queries. Copilot Autofix is the separate GitHub AI feature that can suggest fixes for some alerts.

Code scanning with CodeQL is free for public repositories on GitHub.com. Private repositories need GitHub Code Security, listed at $30 per active committer per month.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Code scanning engine that queries code like data |
| Vendor | GitHub |
| Free plan | Yes, free for public repositories on GitHub.com |
| Paid use | GitHub Code Security at $30 per active committer per month |
| AI feature | CodeQL is not AI. Copilot Autofix is the separate AI fix feature |
| Languages | C and C++, C#, Go, Java and Kotlin, JavaScript and TypeScript, Python, Ruby, Rust, Swift, GitHub Actions workflows |
| Ways to run it | Default setup, advanced setup, or CodeQL CLI in external CI |
| Official site | https://codeql.github.com |
| Facts checked on | 12 December 2026 |

## What is CodeQL?

CodeQL is the code analysis engine developed by GitHub to automate security checks. Simple scanners search for risky text patterns. CodeQL goes further. It generates a database that represents your codebase, then runs queries on that database. Results appear as code scanning alerts in GitHub.

A query can ask a precise question. It can look for user input that flows into a database query without safe handling, and follow that flow across functions and files. That helps find problems a plain text search would miss.

GitHub experts, security researchers, and community contributors maintain the default queries. GitHub says they are regularly updated to improve analysis and reduce false positives. The standard queries are open source, so your team can read what a check does.

CodeQL supports compiled and interpreted languages, listed in Key facts above. GitHub is clear that languages outside the list are not supported, including PHP and Scala. If your main stack is PHP, choose another tool.

There are three ways to use it. Default setup chooses languages, query suite, and scan events for you. Advanced setup adds a workflow file you can customise. You can also run the CodeQL CLI in external CI and upload results to GitHub.

## Features

1. **Code as data.** A queryable database captures structure and data flow, so queries can trace a risky value through several steps.
2. **Standard security queries.** GitHub maintains default query suites for common vulnerability patterns. They are open source and updated over time.
3. **Pull request alerts.** Results appear in GitHub close to the code change, while the change is fresh and cheaper to fix.
4. **Default and advanced setup.** Start fast with default setup. Move to a custom workflow when you need control over build steps or query packs.
5. **Custom queries and packs.** Run extra query packs or write your own checks for company frameworks and banned patterns.
6. **Copilot Autofix beside CodeQL.** Copilot Autofix can suggest fixes for alerts. CodeQL finds the problem. The AI feature proposes the change.

## Use cases

1. **Open source protection.** A maintainer enables CodeQL free on a public repository and scans every pull request before merge.
2. **Injection flaws.** A web team finds untrusted input reaching database or command paths, with the flow shown in the alert.
3. **Compiled code.** A Java or C++ team scans in CI with its normal build and follows data across a large codebase.
4. **Workflow checks.** A platform team includes GitHub Actions workflow files in analysis beside application code.
5. **Custom rules.** A security engineer writes a query that flags new uses of a dangerous internal helper.
6. **Alert backlog.** A team uses Copilot Autofix suggestions as first drafts, then reviews and tests each fix.
7. **Release audit.** A security team scans the default branch before a major release and fixes high severity alerts first.
8. **Teaching.** A trainer shows students an alert data flow path and how validation breaks the risky path.

## Best for

1. **Teams already on GitHub.** Alerts, pull requests, and Actions fit in one place with no separate dashboard to learn.
2. **Open source maintainers.** Public repositories get code scanning free in supported languages.
3. **Security engineers.** Query based analysis and custom queries suit deep data flow work and company specific risks.
4. **Private code teams.** Organisations on GitHub Team or Enterprise can add Code Security for private repositories.

## How to use CodeQL

1. **Check language and repository type.** Confirm support, then confirm the repository is public or has GitHub Code Security enabled.
2. **Open repository settings.** Find the code security area and choose code scanning setup. Pick default setup for a quick start.
3. **Review the configuration.** Default setup chooses languages, query suite, and scan events. Check the detected languages match your code.
4. **Enable and scan.** GitHub Actions runs the workflow. Review alerts in the Security area, highest severity first.
5. **Fix and keep scanning.** Fix real problems in a pull request. Record a reason before dismissing any alert as a false positive.

## How to get the best results

1. **Start simple.** Run default setup first. Customise only after you see real alerts.
2. **Make CI builds succeed.** Compiled languages need a working build for complete analysis.
3. **Triage by risk.** Fix internet facing and sensitive data paths first. Note why lower items wait.
4. **Model custom libraries.** Use the CodeQL extension for Visual Studio Code to model internal frameworks standard queries do not know.
5. **Review AI fixes.** Test every Copilot Autofix suggestion and read the diff before you accept it.

## Prompts to try

CodeQL queries are code, not chat prompts. Use these prompts with a coding assistant to understand alerts or plan custom queries. Never paste secrets.

1. **Explain an alert.** "Explain this CodeQL alert in plain English. Show where untrusted data enters and where it is used: [paste alert text]."
2. **Plan a custom query.** "For Python, list sources, sinks, and sanitizers I should model to flag user input reaching [dangerous function]."
3. **Review a fix.** "Check this Copilot Autofix diff. Does it fully fix the data flow problem? List tests to add: [paste diff]."
4. **Plan triage.** "Group these CodeQL alerts by severity and likely exploit path. Suggest a fix order: [paste alert titles]."

## Pros and cons

**Pros:** deep data flow analysis, strong GitHub pull request fit, free scanning for public repositories, open source standard queries, custom queries, and Copilot Autofix suggestions beside alerts.

**Cons:** private code needs a paid licence, PHP and Scala are not supported, compiled projects need a reliable CI build, custom queries take skill, and free CLI use is limited by licence terms.

## Pricing

Public repositories on GitHub.com can use code scanning with CodeQL free of charge. That is the main reason many open source projects turn it on first.

Private and internal repositories need GitHub Code Security, listed at $30 per active committer per month on a GitHub Team or Enterprise plan. An active committer is a person whose commit was pushed to an enabled repository in the last 90 days, so occasional contributors can still count inside that window.

Code Security is wider than CodeQL. GitHub describes it as covering code scanning, premium Dependabot features, and dependency review. Secret Protection is a separate product for leaked secrets.

Check official GitHub pricing before you buy. Prices, plan rules, and AI credit rules can change.

## Responsible use

Use CodeQL only on code you own or have permission to test. A clean scan does not prove software is safe. It means the queries you ran found no covered patterns in the code they could analyse. Keep dependency updates, secret scanning, access control, logging, and manual review for sensitive changes.

Read the licence before running the CLI on private code. Standard queries are open source, but free CLI use is limited under GitHub CodeQL terms.

Do not paste secrets or private code into outside chat tools when asking about an alert. Review every AI fix suggestion and run tests after the change.

## CodeQL vs alternatives

**Semgrep** suits fast custom rules that look like the code they match. CodeQL is stronger for deep data flow reasoning inside GitHub, within its supported languages and licence model.

**Snyk** covers more application security checks in one platform, beyond code scanning. CodeQL is narrower and deeper on code analysis inside GitHub.

**SonarQube Cloud** combines code quality, maintainability, and security checks. CodeQL focuses on security queries and data flow.

### Compare at a glance

| Feature | CodeQL | Semgrep | Snyk | SonarQube Cloud |
|---|---|---|---|---|
| Main strength | Deep data flow analysis | Fast custom rules | Broad security platform | Quality plus security |
| Free use | Free for public GitHub repositories | Check current limits | Check current limits | Check current limits |
| Best fit | Teams on GitHub | Many custom rules | Several checks together | Quality and security together |
| Watch out for | Paid private licence, no PHP | Rule quality is on your team | Wider scope, wider cost | More than security alone |

Check each official site before you buy, because plans change.

## Watch

No video is embedded here, because no video length was verified for this entry. Start with the official CodeQL documentation and GitHub code scanning docs linked below.

## Frequently asked questions

### Is CodeQL free?

Yes, for public repositories on GitHub.com. Private repositories need GitHub Code Security on a Team or Enterprise plan.

### How much does CodeQL cost for private code?

GitHub Code Security is listed at $30 per active committer per month. Active means a commit pushed to an enabled repository in the last 90 days.

### Is CodeQL an AI tool?

No. CodeQL is a semantic analysis engine that runs queries on a database built from your code. Copilot Autofix is the separate GitHub AI fix feature.

### What languages does CodeQL support?

C and C++, C#, Go, Java and Kotlin, JavaScript and TypeScript, Python, Ruby, Rust, Swift, and GitHub Actions workflows. PHP and Scala are not supported.

### How does CodeQL find vulnerabilities?

It builds a database from your codebase, then runs queries that can follow data through functions and files to risky operations.

### Do I need to write my own CodeQL queries?

No. GitHub maintains standard query suites. You can add query packs or custom queries when your team needs its own checks.

### Can I run CodeQL outside GitHub Actions?

Yes. Use default or advanced setup in GitHub, or run the CodeQL CLI in external CI and upload results. Licence terms still apply.

### Is CodeQL open source?

Partly. Standard queries are open source. The CLI is used under GitHub CodeQL terms, and free use is limited for private code.

### What is Copilot Autofix?

A GitHub feature that generates fix suggestions for code scanning alerts. GitHub docs say it does not need a separate Copilot subscription.

### CodeQL or Semgrep: which should I choose?

CodeQL for deep data flow analysis inside GitHub. Semgrep for fast custom rules or work outside GitHub.

## Source

Facts checked 12 December 2026 against [codeql.github.com](https://codeql.github.com) and GitHub Docs on code scanning with CodeQL, supported languages, Code Security billing, and Copilot Autofix. Re-check pricing on the official GitHub site before you buy.
