---
id: AIT-1020
title: Bandit
slug: bandit
description: "Bandit is a free open source security linter from PyCQA that scans Python code for common security issues and reports them with clear severity levels."
category: ai-security-tools
subcategory: Code Security Scanning
topics: [python, security, linting, static analysis]
entities: [bandit, pycqa, python]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Bandit free?"
    a: "Yes. Bandit is free and open source software under the Apache License 2.0. There is no paid plan for the tool itself."
  - q: "Is Bandit an AI tool?"
    a: "No. Bandit is a rule based scanner. It checks Python code against fixed security tests and does not use a language model."
  - q: "What language does Bandit scan?"
    a: "Bandit scans Python code only. It reads each Python file, builds a tree of the code structure, and runs security plugins against that tree."
  - q: "How do I install Bandit?"
    a: "Install it from PyPI with pip by running pip install bandit. The official docs suggest using a virtual environment first."
  - q: "What kinds of issues does Bandit find?"
    a: "It looks for common risks such as hard coded passwords, shell injection risks, unsafe loading of data, weak cryptography, and debug mode left on in web apps."
  - q: "Can I use Bandit in continuous integration?"
    a: "Yes. The docs say Bandit can run as a local tool for developers or as part of a full continuous integration and delivery pipeline."
  - q: "Does Bandit fix my code for me?"
    a: "No. Bandit reports the issue, the file, and the line. You review each finding and decide how to fix the code."
  - q: "Can I silence a finding that is not a real risk?"
    a: "Yes. You can mark a reviewed line with a nosec comment, skip a test in the config, or use a baseline report for known issues."
  - q: "What report formats does Bandit support?"
    a: "Bandit prints a report in the terminal and can also write structured output such as JSON. SARIF output is available with an extra install option."
  - q: "Who maintains Bandit?"
    a: "Bandit is maintained under PyCQA. It was first developed within the OpenStack Security Project and later moved to PyCQA."
vendor: PyCQA
officialUrl: https://bandit.readthedocs.io/en/latest/
pricing:
  free: true
  currency: USD
platforms: [cli, docker]
factsCheckedOn: 2026-12-12
alternatives: [semgrep, snyk, sonarqube-cloud]
kind: tool
---

## Summary

Bandit is a free security linter for Python code. You point it at a file or a folder. It reads the code, checks it against a set of security tests, and prints a report of the risky spots it found. Each finding names the issue and shows where it sits in your code.

Bandit is not AI. It is a rule based scanner with fixed tests written by people. That makes it fast and predictable. It will not catch every flaw, but it catches many common mistakes early. For a Python team that wants a simple first layer of checks at no cost, Bandit is a strong place to start.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Finds common security issues in Python code |
| Vendor | PyCQA |
| Price | Free and open source under the Apache License 2.0 |
| Install | pip install bandit from PyPI |
| Runs as | Command line tool, with a container image also published |
| Language scanned | Python only |
| Official site | https://bandit.readthedocs.io/en/latest/ |
| Facts checked on | 12 December 2026 |

## What is Bandit?

Bandit is a tool designed to find common security issues in Python code. That is how the official docs describe it, and it is a fair summary. Bandit processes each file, builds an abstract syntax tree from it, and runs the right plugins against the nodes of that tree. An abstract syntax tree is a structured map of your code. It shows calls, imports, strings, and other parts in a form a program can check. When the scan ends, Bandit generates a report.

The tests cover known risky patterns. Examples from the official plugin list include hard coded passwords, use of exec, unsafe shell commands, hard coded SQL expressions, unsafe YAML loading, weak cryptographic keys, requests without certificate checks, and Flask debug mode left on. Plugin groups also cover framework misconfiguration, blocked calls and imports, cryptography, injection, and cross site scripting risks.

Bandit was originally developed within the OpenStack Security Project and later moved to PyCQA. The source code lives on GitHub under PyCQA. The project is public and released under the Apache License 2.0. You can read the code, file issues, and contribute new tests.

Be clear about what Bandit is not. It does not run your app, test a live server, scan other languages, or check installed packages for known flaws. It flags Python patterns that often lead to security problems. A clean report is a good sign, not proof that your app is safe.

## Features

1. **Security tests for Python:** Bandit ships with many test plugins that check calls, imports, and strings for risky patterns. Teams can add new tests as plugins.
2. **Clear severity and confidence:** Each issue carries a severity level and a confidence level. Filter the report to high severity issues to fix the worst risks first.
3. **Simple command line use:** One command scans a whole folder tree. Run bandit with the recursive flag and a path. You can also pass code through standard input.
4. **Flexible configuration:** Config is optional. When needed, use an INI, YAML, or TOML file such as pyproject.toml to choose tests, skips, and excluded folders.
5. **Baseline reports:** Save a baseline report in JSON and compare later scans against it. Reviewed known issues can be set aside while new issues stand out.
6. **Pipeline and commit hooks:** Bandit fits local work and automated pipelines. The docs cover continuous integration and a `pre-commit` hook. A container image is also published.

## Use cases

1. Scan a Python web app before release to catch debug mode and hard coded secrets.
2. Add Bandit to a pipeline so every pull request gets the same basic checks.
3. Review an inherited Python codebase and map its risky patterns.
4. Check scripts that run shell commands for unsafe command building.
5. Teach new developers why hard coded passwords are risky, using findings from their own code.
6. Audit data loading code for unsafe pickle or YAML use with outside input.
7. Run a quick scan on a single file before you commit the change.
8. Set a baseline for a large project, then require no new findings.

## Best for

1. **Python developers:** Fast security feedback in your terminal, with almost no setup.
2. **Small teams:** A real scanner for free. The Apache License 2.0 also suits company use.
3. **Teams building a pipeline:** A simple first gate in continuous integration, with a clear report.
4. **Learners and teachers:** Concrete findings tied to lines of code make secure coding habits easy to teach.

## How to use Bandit

1. **Create a virtual environment:** The docs suggest this optional step first. It keeps Bandit apart from the rest of your system. Activate it before you install.
2. **Install Bandit with pip:** Run pip install bandit. Extras add TOML config support, the baseline tool, and SARIF output.
3. **Run your first scan:** Use the recursive flag, for example bandit -r path/to/your/code. Bandit checks the Python files under that path and prints a report.
4. **Read the findings:** Each finding shows the test name, severity, confidence, and line of code. Start with high severity items and read the code around each line.
5. **Fix, then scan again:** Fix real risks. For a reviewed safe line, add a nosec comment with a short reason. Scan again to confirm the result.

## How to get the best results

1. **Scan the code you ship:** Point Bandit at app code, not sample or vendor folders. Exclude tests only with care, since test code can hold real secrets.
2. **Tune the filters:** Use severity and confidence levels to cut noise while the team learns. Raise the bar over time.
3. **Use a baseline with care:** A baseline helps an old project adopt Bandit. Review it often. It should shrink as you fix issues.
4. **Explain every nosec:** Say why the line is safe, and name the exact test to silence so other checks still run.
5. **Pair it with other checks:** Add package checks, secret scanning, and human review. Each layer catches a different problem.

## Prompts to try

Bandit has no chat box, so use these prompts with your usual AI assistant to act on a Bandit report.

1. "Explain this Bandit finding in plain words: [paste the finding]. Then show a safer version of this code: [paste the code]."
2. "Here is my Bandit report: [paste the report]. Sort the findings by real risk for a public web app and tell me which three to fix first."
3. "This line was flagged by Bandit test [test id]: [paste the line]. Is it a real risk if the input comes from [describe the input source]? Give reasons for and against."
4. "Write a short secure coding checklist for our Python team based on these repeat Bandit findings: [paste the findings]. Keep each rule to one line."

## Pros and cons

**Pros**

1. Free and open source under the Apache License 2.0, with no paid plan to weigh up.
2. Built for Python, so the tests match Python risks and Python libraries well.
3. Fast to install with pip and simple to run with one command.
4. Config, baselines, and nosec comments give teams control over noise.
5. Works locally, in pipelines, in commit hooks, and as a container image.

**Cons**

1. Python only. Other languages in your stack need other tools.
2. Rule based tests can flag safe code and can miss flaws that need deeper analysis.
3. It does not check installed packages, live servers, or cloud settings.
4. Findings need human review. Bandit reports risk, it does not judge your full design.
5. Teams must keep config and baselines honest, or real issues can be hidden by habit.

## Pricing

Bandit is free. It is open source software under the Apache License 2.0. You install it from PyPI with pip at no cost, and the project publishes a container image. There is no paid tier, seat fee, or trial clock. Your only costs are time to review findings and fix code, plus your pipeline costs. Paid support from another firm would be their offer, not a Bandit plan.

## Responsible use

Run Bandit on code you own or have permission to review. A finding is a signal, not a verdict. Read the code, check where data comes from, and fix the root cause. Never paste real passwords or private keys into reports or tickets. If Bandit flags a hard coded secret, treat it as exposed. Change it and move it to a proper secret store. Keep Bandit updated, and never treat a clean scan as a safety promise.

## Bandit vs alternatives

Semgrep is a static analysis tool that covers many languages, not just Python. Teams with a mixed codebase often like that wider reach. Bandit is narrower and simpler, so it is easier to adopt for Python code. Check the official Semgrep site for current plans and prices.

Snyk is a developer security platform with checks beyond source code, such as package risks, plus hosted reporting. Bandit is a local scanner you run yourself. Choose Bandit for a free Python check in your pipeline. Look at Snyk for a broader hosted platform. Check the official Snyk site for current plans and prices.

SonarQube Cloud is a hosted service for code quality and security analysis across many languages, with dashboards and quality gates. Bandit gives a report in your terminal or pipeline, with no account. Choose Bandit for a light free Python tool. Look at SonarQube Cloud for hosted tracking. Check the official SonarQube Cloud site for current plans and prices.

### Compare at a glance

| Tool | Focus | Price note |
| --- | --- | --- |
| Bandit | Python code security scanning | Free and open source |
| Semgrep | Static analysis across many languages | Check the official site |
| Snyk | Hosted developer security platform | Check the official site |
| SonarQube Cloud | Hosted code quality and security analysis | Check the official site |

## Watch: Bandit in action

We have not verified an official video for Bandit, so we do not embed one here. The official documentation shows install steps, usage examples, and the full plugin list, and it is the best place to see how the tool works: https://bandit.readthedocs.io/en/latest/

## Frequently asked questions

Answers to common questions about Bandit are rendered from the frontmatter of this page.

## Source

Official documentation: https://bandit.readthedocs.io/en/latest/ and source code: https://github.com/PyCQA/bandit, checked 12 December 2026.
