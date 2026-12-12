---
id: AIT-0945
title: TruffleHog
slug: trufflehog
description: "TruffleHog is a free open source secret scanner that finds and verifies leaked credentials in code, git history, cloud storage and Docker images."
category: ai-security-tools
subcategory: Secret Scanning
topics: [secret scanning, credential leaks, code security, DevSecOps]
entities: [TruffleHog, Truffle Security, GitHub, GitLab]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is TruffleHog?"
    a: "TruffleHog is a secret scanner made by Truffle Security. It searches code, git history, cloud storage and Docker images for leaked passwords, keys and tokens."
  - q: "Is TruffleHog free?"
    a: "Yes. The open source command line tool is free to use under the AGPL-3.0 licence. The Enterprise plan has custom pricing."
  - q: "What does verified mean in TruffleHog results?"
    a: "It means TruffleHog tested the found credential with the provider where possible. A verified result is a live secret that still works."
  - q: "What can TruffleHog scan?"
    a: "It can scan GitHub and GitLab repositories, git history, Amazon S3, Google Cloud Storage, Docker images and local files and folders."
  - q: "How many secret detectors does TruffleHog have?"
    a: "TruffleHog has more than 800 secret detectors. They cover many cloud services, APIs and tools."
  - q: "How do I install TruffleHog?"
    a: "You can install it with Homebrew, download a binary release, or run it with Docker. Pick the method that fits your system."
  - q: "Does TruffleHog work on Windows?"
    a: "Yes. TruffleHog runs on Linux, macOS and Windows. It also runs in Docker."
  - q: "What does TruffleHog Enterprise add?"
    a: "Enterprise adds a dashboard, continuous monitoring, analytics and reporting, role based access control, single sign on and integrations."
  - q: "What should I do when TruffleHog finds a verified secret?"
    a: "Revoke or rotate the secret at once. Then remove it from the code and check logs for misuse."
  - q: "Is TruffleHog good for beginners?"
    a: "Yes. A basic scan takes one command. Reading the results is also simple because verified findings are marked clearly."
vendor: Truffle Security
officialUrl: https://trufflesecurity.com
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [gitguardian, snyk, semgrep]
kind: tool
---

## Summary

TruffleHog is a secret scanner from Truffle Security. It looks for passwords, API keys and tokens that people left in code by mistake. It can search GitHub and GitLab repositories. It can also search git history, cloud storage, Docker images and local folders. Its best feature is verification. Where possible, it tests a found credential with the provider. So a verified result is not just a string that looks like a key. It is a live secret that still works. That makes triage much faster. The open source command line tool is free. A paid Enterprise plan adds a dashboard and continuous monitoring for larger teams.

## Key facts

| Fact | Detail |
| --- | --- |
| Vendor | Truffle Security |
| Type | Secret scanning tool |
| Licence | AGPL-3.0 for the open source tool |
| Price | Free open source tool. Enterprise uses custom pricing |
| Detectors | More than 800 secret detectors |
| Scan targets | GitHub, GitLab, git history, S3, GCS, Docker images, local files |
| Platforms | Linux, macOS, Windows and Docker |
| Install | Homebrew, binary download or Docker |
| Official site | https://trufflesecurity.com |

## What is TruffleHog?

Developers often paste a real key into code while testing. Sometimes they commit it to git. Deleting the line later does not help much. The key stays in the git history. Anyone with access to the repository can find it. The same problem happens in Docker images and cloud storage buckets. Old files can hold live credentials for years.

TruffleHog was built to find these leaks. You point it at a repository, a folder, a bucket or an image. It reads the content and checks it against more than 800 detectors. Each detector knows the shape of secrets from a known service. When it finds a match, it tries to verify the secret with the provider where that is possible. Verified findings need action first. Unverified findings still deserve a look, but they may be old, revoked or fake test values.

The tool is open source under the AGPL-3.0 licence. You can run it on your own machine or in your build pipeline. Truffle Security also sells an Enterprise plan for teams that want central control and ongoing monitoring.

## Features

1. **More than 800 detectors.** TruffleHog knows the format of secrets from hundreds of services. This covers cloud keys, API tokens and many other credential types. Wide coverage means fewer blind spots in a scan.
2. **Credential verification.** Where possible, TruffleHog tests a found secret with the provider. A verified result is a live secret. This cuts noise and helps you fix the most urgent leaks first.
3. **Many scan targets.** One tool can scan GitHub and GitLab repositories, full git history, Amazon S3, Google Cloud Storage, Docker images and local files and folders. You do not need a separate scanner for each place.
4. **Git history scanning.** TruffleHog reads past commits, not just the current files. A key that was committed and later deleted will still be found. This matters because attackers search history too.
5. **Simple command line use.** You run one command and get clear results. The tool fits local checks, scripts and automated pipelines. There is no heavy setup for a first scan.
6. **Enterprise controls.** The paid plan adds a dashboard, continuous monitoring, analytics and reporting, role based access control, single sign on and integrations. Large teams can track findings across many projects in one place.

## Use cases

1. **Check a repository before you open source it.** Scan the full history first. Remove or rotate any live secret before the code becomes public.
2. **Audit old projects.** Long lived repositories collect mistakes over time. A history scan shows what leaked and whether it still works.
3. **Guard your build pipeline.** Run TruffleHog on each change. A new verified secret can fail the build before it ships.
4. **Scan Docker images.** Images often carry config files and build leftovers. Scanning the image catches secrets that never appear in the source code.
5. **Check cloud storage.** Old buckets can hold backup files with keys inside. Scanning S3 and GCS helps you find them before someone else does.
6. **Respond to an incident.** After a suspected leak, scan every related repository and bucket. Verified results tell you exactly which credentials to revoke.
7. **Review code from vendors or contractors.** Scan delivered code before you merge it. You catch their leaked keys before they become your problem.
8. **Teach secure habits.** Show a team real findings from their own code. Verified results make the risk concrete and easy to understand.

## Best for

1. **Solo developers and small teams.** The free tool gives strong coverage with no budget needed. One command is enough to start.
2. **Security teams that hate noise.** Verification separates live secrets from dead strings. You spend time on real risk, not false alarms.
3. **Teams with many repositories.** GitHub and GitLab scanning plus history checks make broad audits practical. Enterprise monitoring helps at larger scale.
4. **Anyone shipping Docker images or using cloud storage.** Image and bucket scanning covers places that code only tools miss.

## How to use TruffleHog

1. **Install the tool.** Use Homebrew on macOS or Linux, download a binary release, or pull the Docker image. Confirm it runs by asking for its version or help output.
2. **Pick a target.** Choose a local folder for a quick first test. Then move on to a git repository with full history.
3. **Run the scan.** Point TruffleHog at the target and let it finish. Large histories can take a while, so start with one project.
4. **Read the results.** Look at verified findings first. Note the file, the commit and the service for each one.
5. **Fix and rescan.** Revoke or rotate each live secret. Remove it from the code, then scan again to confirm the finding is gone.

## How to get the best results

1. **Scan history, not just current files.** Most leaks hide in old commits. A scan of current files alone gives false comfort.
2. **Treat verified findings as urgent.** A verified secret works right now. Rotate it before you do anything else.
3. **Rotate first, clean second.** Removing a key from code does not disable it. Revoke it at the provider, then clean the repository.
4. **Add scanning to your pipeline.** A manual scan helps once. An automated scan on every change stops new leaks early.
5. **Scan images and buckets too.** Secrets escape through build files and backups. Cover every place code and config are stored.

## Prompts to try

Use these prompts with an AI assistant after a scan. Paste in the relevant output and fill in the brackets.

1. "Here is TruffleHog output for [project name]. List the verified findings first. For each one, tell me which service it belongs to and the exact steps to revoke and rotate it."
2. "Explain this TruffleHog finding in plain words: [paste finding]. What could an attacker do with this secret, and how urgent is the fix?"
3. "Write a short incident note for my team. We found [number] verified secrets in [repository name]. Include what we revoked, what we still need to check and how we will prevent this again."
4. "Help me write a checklist for secret hygiene in [team or project name]. Base it on these scan results: [paste summary]. Keep each item short and practical."

## Pros and cons

**Pros**

- Free and open source under AGPL-3.0
- Verification shows which secrets are still live
- More than 800 detectors for wide coverage
- Scans code, history, cloud storage and Docker images
- Runs on Linux, macOS, Windows and Docker

**Cons**

- Command line use can feel plain for new users
- Enterprise features need a custom quote
- Large history scans can take time
- Verification is not possible for every secret type

## Pricing

- **Open source tool:** Free. The full command line scanner is open source under the AGPL-3.0 licence. You can use it for personal and commercial work within the licence terms.
- **Enterprise:** Custom pricing. You need to contact Truffle Security for a quote. The plan adds a dashboard, continuous monitoring, analytics and reporting, role based access control, single sign on and integrations.

Prices were checked on the official site. Enterprise cost depends on your team size and needs, so ask for a quote before you budget.

## Responsible use

Only scan code, images and storage that you own or have clear permission to test. A verified secret is sensitive. Do not share it in tickets, chats or screenshots. Store scan output in a safe place and delete it when you no longer need it. When you find a live secret, revoke or rotate it at the provider first. Then check access logs for misuse. If you find a secret that belongs to someone else, tell the owner through a private channel and do not use the credential yourself.

## TruffleHog vs alternatives

**GitGuardian** focuses on secret detection across repositories and developer workflows, with a strong dashboard for teams. TruffleHog stands out for credential verification and its free open source scanner. For current GitGuardian pricing, check the official site.

**Snyk** is a broader security platform. It covers dependencies, code and containers as well as secrets. Choose Snyk if you want one vendor for many security checks. Choose TruffleHog if secret scanning with verification is your main need. For current Snyk pricing, check the official site.

**Semgrep** is known for static code analysis with custom rules. It finds risky code patterns, and it can also flag some secrets. TruffleHog goes deeper on secrets, with more detectors and live verification. For current Semgrep pricing, check the official site.

### Compare at a glance

| Tool | Main focus | Free option | Secret verification |
| --- | --- | --- | --- |
| TruffleHog | Secret scanning | Yes, open source | Yes, where possible |
| GitGuardian | Secret detection for teams | Check official site | Check official site |
| Snyk | Broad application security | Check official site | Check official site |
| Semgrep | Static code analysis | Check official site | Check official site |

## Watch: TruffleHog in action

We have not verified a specific video for this page, so we do not link one here. You can learn more and find current demos and docs on the [official Truffle Security site](https://trufflesecurity.com).

## Frequently asked questions

The questions and answers for this page are stored in the page data and rendered below this section.

## Source

Facts on this page come from the [official Truffle Security site](https://trufflesecurity.com), including its pricing page. Checked on 12 December 2026.
