---
id: AIT-1420
title: KICS
slug: kics
description: "KICS is a free open source scanner that finds security flaws and misconfigurations in Terraform, Kubernetes, Docker and other infrastructure code."
category: ai-security-tools
subcategory: Infrastructure as Code Security
topics: [iac-security, terraform, kubernetes]
entities: [kics, checkmarx]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is KICS free?"
    a: "Yes. KICS is free open source software from Checkmarx, with no licence fee for the scanner."
  - q: "What does KICS scan?"
    a: "Terraform, Kubernetes, Docker, AWS CloudFormation, Ansible, Helm, Pulumi, Crossplane, OpenAPI and more, per the official site."
  - q: "How many checks does KICS run?"
    a: "The official site lists over 2,400 queries covering vulnerabilities, compliance issues and misconfigurations."
  - q: "Is KICS an AI tool?"
    a: "No. It is a rules based static scanner with no prompt box. The queries are open and readable."
  - q: "Does KICS send my code to the cloud?"
    a: "No. It runs locally or in your own pipeline, so code stays in your environment."
  - q: "Can KICS run in CI?"
    a: "Yes. It is built for pipeline use and can fail a build on serious findings."
  - q: "Can I write my own KICS rules?"
    a: "Yes. Queries are open and editable, and teams can add rules for internal standards."
  - q: "Does KICS check running cloud resources?"
    a: "No. It reads files. Live drift needs a cloud posture tool as well."
  - q: "Who makes KICS?"
    a: "Checkmarx, an application security company, powers the open source project."
  - q: "What should I fix first?"
    a: "Start with high severity findings on public exposure, secrets and wide network access."
vendor: Checkmarx
officialUrl: https://kics.io
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [checkov, trivy, snyk]
kind: tool
---

## Summary

KICS, short for Keeping Infrastructure as Code Secure, is a free open source scanner from Checkmarx. It reads Terraform, Kubernetes, Docker, CloudFormation, Ansible, Helm and other infrastructure files and flags security vulnerabilities, compliance issues and misconfigurations before anything is deployed. The official site lists over 2,400 queries, and both the engine and the queries are open for anyone to read, edit and extend.

## Key facts

| Fact | Detail |
|---|---|
| What it does | static analysis tool for infrastructure as code |
| Vendor | Checkmarx |
| Free plan | Yes, free open source, no licence fee |
| Paid plans | No paid tier for the open source scanner |
| Platforms | linux, macos, windows, docker |
| Official site | https://kics.io |
| Facts checked on | 12 December 2026 |

## What is KICS?

Infrastructure code decides who can reach a database, whether storage is public and how wide a network rule opens. One wrong line can expose a whole system, and the mistake is easy to miss in review because the file still looks tidy. KICS checks those files automatically, in the same place where application code is checked, so problems surface while the change is still a pull request.

KICS is not a chatbot and it has no prompt box. It is a rules based scanner. Each query describes a pattern that should not appear, such as a public bucket or an open port, and the scanner reports where the pattern occurs, how serious it is and what to change. Because the queries are open, a team can read exactly why a finding fired and adjust the rule to fit its own policy instead of trusting a black box.

The honest limit matters too. No single tool covers a whole security or operations programme, and KICS is one layer among several. Teams get the best results when they name the exact job it owns, measure whether it does that job, and keep the surrounding basics in place: patching, backups, least privilege access and people who review what the tool reports. That plain framing is how this page treats every claim, with prices and limits stated as checked on the official site.

Adoption usually starts small. A team adds KICS to one repository, fixes the worst findings, then rolls the same pipeline step across the estate. That order matters. Turning on every query everywhere at once creates a wall of findings that nobody owns, and the scanner gets switched off within a month. A short list of enforced rules that developers trust beats a long list that everyone bypasses. Over time, tuned queries become a written record of the organisation security standards, reviewed in pull requests like any other code, which is a healthy place for those decisions to live.

## Features

1. **Wide format support.** One scan covers Terraform, Kubernetes, Docker, AWS CloudFormation, Ansible, Helm, Pulumi, Crossplane, OpenAPI and more, so mixed estates need one tool instead of five.
2. **Over 2,400 open queries.** The official site lists over 2,400 queries. Every query is readable and editable, so false positives can be tuned rather than ignored.
3. **Severity and guidance.** Findings carry severity levels and point at the exact file and line, which makes triage fast for developers who did not write the rule.
4. **CI integration.** KICS is built to run in continuous integration pipelines and to fail a build when a serious finding appears, before the change merges.
5. **Local and private.** The scanner runs on your own machine or runner. Your infrastructure code does not need to leave your environment to be checked.
6. **Extensible rules.** Teams can write their own queries for internal standards, such as approved regions or required tags, and share them across repositories.

## Use cases

1. **Terraform review.** A platform team scans every Terraform pull request and blocks public storage buckets before they reach AWS.
2. **Kubernetes manifests.** A developer checks deployment files for privileged containers and missing resource limits before applying them.
3. **Dockerfile hygiene.** A small team catches images that run as root or copy secrets into layers.
4. **Compliance evidence.** A security lead exports scan results to show auditors that infrastructure changes are checked.
5. **Legacy cleanup.** An engineer scans an old repository and works through findings by severity, worst first.
6. **API specifications.** A backend team checks OpenAPI files for missing authentication on sensitive endpoints.
7. **Helm charts.** A chart maintainer scans values and templates so unsafe defaults do not ship to every user.
8. **Training.** A mentor uses findings as teaching material, showing juniors why a setting is risky.

## Best for

1. **Platform and DevOps teams.** They own the infrastructure code and feel the cost of a misconfiguration first.
2. **Security teams.** Open queries and local running make KICS easy to approve and audit.
3. **Small teams.** Free, with no account and no licence conversation, it fits a tight budget.
4. **Regulated organisations.** Repeatable scans in CI produce evidence that checks happen on every change.

## How to use KICS

1. **Install KICS.** Download the binary or use the Docker image from the official project. No account is needed.
2. **Point it at your code.** Run a scan against the folder that holds your Terraform, Kubernetes or Docker files.
3. **Read the findings.** Sort by severity. Open the flagged file and line, and read the query explanation.
4. **Fix or justify.** Change the setting, or record why the risk is accepted in your own tracking. Do not silence findings without a reason.
5. **Add it to CI.** Run the same scan in your pipeline so new changes are checked the same way every time.

## How to get the best results

1. **Start with high severity only.** A first scan of an old repository can return hundreds of findings. Fix the serious ones first, then widen the net.
2. **Tune queries to your policy.** If a rule fights a deliberate standard, edit the query and commit the change so the decision is visible.
3. **Scan the whole repository.** Infrastructure risk hides in examples, tests and old modules, not only in the main folder.
4. **Pair it with runtime checks.** KICS reads files, not running systems. A clean scan does not prove the live cloud matches the code.
5. **Keep the version current.** New queries arrive with releases. An old scanner misses newer misconfiguration patterns.

## Prompts to try

KICS has no built in prompt box, so these prompts are for your usual chatbot while planning, learning or reviewing your setup. Replace bracketed parts with your own details, and never paste secrets, keys or private customer data into a chatbot.

1. **Explain a finding.** "Explain why a public S3 bucket policy is risky and show a safer Terraform version." Use it with your usual chatbot to learn the fix.
2. **Plan a cleanup.** "Here is a list of scanner findings by severity. Make a one week plan to fix the high ones first: [paste list]."
3. **Write a team rule.** "Draft a short policy for our team on open network ports in Terraform, in plain words."
4. **Review my fix.** "Check this Terraform change for security problems and list anything you are unsure about: [paste code]."

## Pros and cons

**Pros:** Free and open source, very wide format support, over 2,400 readable queries, runs locally, easy CI fit, no account.

**Cons:** Static only, so it cannot see drift in live systems. Large repositories can produce noisy first scans. It checks configuration, not application code or dependencies, so other scanners are still needed. Support is community based unless you buy Checkmarx products.

## Pricing

KICS is free open source software. There is no paid tier for the scanner itself, no per user fee and no scan limit stated on the official site. Checkmarx sells separate commercial application security products, and those prices are not published as a simple list on the KICS site, so this page states no starting price for them. Your real cost is the time to triage findings and the compute your pipeline uses.

## Responsible use

Treat a clean scan as one check, not proof of safety. Review findings with a person who understands the system, because context decides whether an open port is a flaw or a deliberate public service. Never paste secrets from your infrastructure files into a chatbot while asking for help. Keep accepted risks written down with an owner and a review date.

## KICS vs alternatives

**Checkov** Checkov covers similar ground with a large policy library and a commercial platform behind it. KICS stands out for open, editable queries and Checkmarx backing.

**Trivy** Trivy scans images, dependencies and infrastructure files in one tool. KICS goes deeper on infrastructure queries across many formats.

**Snyk** Snyk is a commercial platform spanning code, dependencies, containers and infrastructure. KICS is the free, focused, open source option for infrastructure files.

### Compare at a glance

| Feature | KICS | Checkov | Trivy | Snyk |
|---|---|---|---|---|
| Free option | Yes | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier for the open source scanner | Check official site | Check official site | Check official site |
| Best for | Platform and DevOps teams | See text above | See text above | See text above |
| Official site | https://kics.io | Check official site | Check official site | Check official site |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: KICS in action

The official KICS site and documentation at https://kics.io explain installation and CI integration in plain steps. Read the query documentation there before tuning rules, so changes match how the engine expects queries to be written.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free option, pricing, main features, limits and who it suits.

## Source

Facts checked 12 December 2026 against the official KICS site, https://kics.io, which lists supported formats and over 2,400 queries. No paid tier for the scanner was found there, so no starting price is stated.
