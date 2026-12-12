---
id: AIT-1296
title: Hashcat
slug: hashcat
description: "Hashcat is a free open source password recovery and auditing tool for authorised testing. It uses GPUs and CPUs to test password hashes fast."
category: ai-security-tools
subcategory: Password Auditing
topics: [password-auditing, password-recovery, security-testing]
entities: [hashcat]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Hashcat free?"
    a: "Yes. Hashcat is free and open source under the MIT license. There is no paid tier and no account to create."
  - q: "Is Hashcat an AI tool?"
    a: "No. Hashcat is a password recovery and auditing tool. It is not generative AI and it has no prompt box or chat window."
  - q: "What does Hashcat do?"
    a: "It tests password candidates against password hashes that you are allowed to test. It shows which passwords are weak enough to recover."
  - q: "Which systems does Hashcat run on?"
    a: "The official site lists Linux, Windows and macOS. It also says Hashcat builds from source on BSD and Android."
  - q: "Does Hashcat need a graphics card?"
    a: "No, but a supported GPU usually helps a lot. Hashcat can use CPUs and GPUs through CUDA, HIP, Metal and OpenCL backends."
  - q: "How many hash modes does Hashcat support?"
    a: "The official site said over 780 hash modes when checked on 12 December 2026. Check the official site for the current list."
  - q: "What is an attack mode in Hashcat?"
    a: "An attack mode is a way to generate password candidates to test. The official site listed 12 attack modes when checked in December 2026."
  - q: "Can I use Hashcat on any password hash I find?"
    a: "No. Use it only on your own systems or where you have clear written permission. Testing other people's passwords without permission can be unlawful."
  - q: "Does Hashcat work in a web browser?"
    a: "No. Hashcat is a command line program that you download and run on your own computer. It is not a hosted web service."
  - q: "What should I do if Hashcat recovers a password?"
    a: "Treat that password as exposed. Change it at once, check where else it was reused, and turn on multi factor authentication where you can."
vendor: Hashcat
officialUrl: https://hashcat.net/hashcat/
pricing:
  free: true
  currency: USD
platforms: [linux, windows, macos]
factsCheckedOn: 2026-12-12
alternatives: [prowler, kubescape, osquery]
kind: tool
---

## Summary

Hashcat is a free open source password recovery and auditing tool. It runs on your own computer and uses CPUs and GPUs to test password candidates at high speed.

Hashcat is not generative AI. It has no prompt box, no chat window and no language model. It is a specialist security tool, and it should only be used on your own systems or with clear written permission.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Password recovery and password auditing for authorised testing |
| Vendor | Hashcat project |
| Free offer | Free and open source under the MIT license |
| Paid plans | None. There is no paid tier |
| Hash modes | Over 780, as listed on the official site when checked |
| Attack modes | 12 ways to generate password candidates |
| Compute backends | CUDA, HIP, Metal and OpenCL |
| Platforms | Linux, Windows and macOS |
| Official site | https://hashcat.net/hashcat/ |
| Facts checked on | 12 December 2026 |

## What is Hashcat?

Hashcat tests password guesses against password hashes. A hash is a scrambled form of a password. Hashcat guesses a candidate, hashes the guess the same way, and checks for a match.

This sounds like an attack tool, and it can be used that way. Its proper use is defensive. A security team takes hashes from its own systems, with permission, and runs Hashcat against them in a controlled way. Any password Hashcat recovers quickly is a password an attacker could also recover. Those accounts need new passwords, and the password policy may need to change.

The official site calls Hashcat the world's fastest password cracker. That is the project's own claim, and speed depends heavily on your hardware and on the hash type. Fast hash types can be tested far more quickly than slow, modern password hashing schemes.
When checked on 12 December 2026, the official site listed version 8.1.0, dated 30 November 2026, with binaries and source code to download. It also listed over 780 hash modes and 12 attack modes. Those numbers grow over time, so check the official site for the current release before you rely on them.

Hashcat is a command line program. There is no web dashboard and no account to sign up for. You download it, install the right drivers for your hardware, prepare a hash file, and run a command.
## Features

1. **Many hash modes.** The official site listed over 780 hash modes when checked. They cover raw hashes, operating system passwords, network protocols, databases, archives, documents and more.
2. **Twelve attack modes.** Attack modes are different ways to generate candidates. They include wordlist based guessing and mask based guessing, where you describe the shape of a password.
3. **GPU and CPU support.** Hashcat uses CUDA, HIP, Metal and OpenCL backends. It can use several devices at once, and it can mix device types in one system.
4. **In kernel rule engine.** Rules change wordlist entries in realistic ways, such as adding numbers or changing letter case. The official site says its rule engine works inside the kernel and in every attack mode.
5. **Sessions, pause and restore.** Long audits can run for hours or days. Hashcat supports named sessions, interactive pause and resume, and restore after an interruption. The Brain feature skips candidates that an earlier session already tried.
6. **Benchmark and thermal watchdog.** A built in benchmark shows how fast your hardware is for each hash mode. A thermal watchdog watches device temperatures.

## Use cases

1. **Auditing company passwords.** A security team tests hashes from its own directory, with written approval. Weak and reused passwords are found before an attacker finds them.
2. **Checking password policy.** A team tests whether its minimum length and complexity rules actually stop common passwords. The results guide a stronger, evidence based policy.
3. **Testing after a breach.** After an incident, responders test exposed hashes to see which accounts are at real risk. Those users get forced password resets first.
4. **Recovering your own file password.** You forgot the password to your own archive or document. If the format is supported and you can guess part of the password, Hashcat may recover it.
5. **Comparing hashing schemes.** A developer benchmarks a fast hash against a slow password hashing scheme. The speed gap shows why slow schemes protect users better.
6. **Training security students.** A class runs Hashcat on sample hashes made for teaching. Students learn why short and common passwords fail so quickly.
7. **Checking Wi-Fi password strength.** With permission, a tester checks whether a wireless network password can be recovered from captured material. A weak result leads to a longer passphrase.
8. **Validating a migration.** A team moves to a stronger hashing scheme and retests old and new hashes. The new hashes should take far longer to crack.

## Best for

1. **Security teams and auditors.** Hashcat is a standard tool for authorised password audits. Its speed and wide hash support suit serious defensive work.
2. **Penetration testers.** Testers with a signed scope use it to show clients how weak passwords turn into account access.
3. **System administrators.** Admins can test their own users' password strength in a controlled way.
4. **Students and researchers.** Hashcat is free, well documented and widely discussed.

## How to use Hashcat

1. **Get permission first.** Confirm in writing that you may test these hashes on this system. Keep that approval with your project records.
2. **Download from the official site.** Get the current release from https://hashcat.net/hashcat/ and unpack it. Install the drivers your hardware needs, such as the NVIDIA driver and CUDA Toolkit for NVIDIA cards.
3. **Prepare your hash file.** Put the hashes you are authorised to test into a plain text file, one per line where the mode expects that. Work on a copy, never on the only original.
4. **Choose the hash mode and attack mode.** Find the mode number for your hash type in the official documentation. Start with a wordlist attack and sensible rules, because human passwords are rarely random.
5. **Run, monitor and record.** Start the session with a clear session name. Watch progress and temperatures, and record what was recovered, how long it took, and what action followed.

## How to get the best results

1. **Start with likely candidates.** Common passwords, local language words and company related terms are tried first by real attackers. Your audit should try them first too.
2. **Use rules, not just wordlists.** People add years, symbols and capital letters in predictable ways. Rules model those habits and find far more passwords than a plain list.
3. **Use masks when you know the shape.** If policy forces a pattern, a mask attack tests that pattern directly.
4. **Benchmark before a long run.** A short benchmark tells you the speed for your hash mode.
5. **Protect the results.** Recovered passwords are secrets. Store them encrypted, share them only with people who must act, and delete them when the work is done.

## Prompts

Hashcat has no prompt box, so these are planning prompts for a separate chatbot. Use them to plan an authorised audit and to explain results. Never paste real password hashes or recovered passwords into a chatbot.

1. **Plan an audit.** "Help me plan an authorised password audit for my own company. List the approvals, scope limits, safety steps and report sections I should prepare." Good for setting up the work properly.
2. **Explain hashing simply.** "Explain password hashing and salting to a non technical manager in 150 words, and say why slow hashing schemes protect users better." Good for a briefing note.
3. **Improve a policy.** "Draft a password policy for a small company that favours long passphrases and multi factor authentication. Keep it to one page in plain English." Good for turning findings into rules.
4. **Write user guidance.** "Write a short message telling staff to change a weak password. Be clear and kind, explain why, and give three steps." Good for the reset campaign after an audit.

## Pros and cons

**Pros:** Hashcat is free and open source under the MIT license, with no paid tier. It supports over 780 hash modes and 12 attack modes, as listed on the official site when checked. It uses GPUs and CPUs through CUDA, HIP, Metal and OpenCL, and it can use several devices at once. Sessions, restore, benchmarking and a thermal watchdog suit long, careful audits.

**Cons:** Hashcat is a command line tool, so the learning curve is real for beginners. You must install the right drivers, and driver problems are a common first hurdle. Speed depends on hardware you own, so a laptop audit is far slower than a dedicated GPU system. Finally, the tool is dual use. Used without permission, it can cause legal and ethical harm.

## Pricing

Hashcat is free. It is open source software under the MIT license, and there is no paid tier, no subscription and no account. You download it from the official site and run it on your own hardware. Your real costs are hardware, electricity and staff time.



## Responsible use

Use Hashcat only for authorised testing. That means your own systems, your own files, or systems where the owner has given you clear written permission that covers password testing. Keep the permission, the scope and the dates in writing before you start.

Do not test passwords belonging to other people without that permission. Do not download leaked hash lists to crack them for curiosity. Do not use recovered passwords to sign in to accounts, even to prove a point, unless your written scope clearly allows it and the owner expects it.

Handle hashes and recovered passwords as secrets. Store them encrypted, limit who can see them, and delete them when the audit ends. Report findings in a way that helps owners fix the problem without spreading the passwords further.

## Hashcat vs alternatives

**Prowler** works at a different layer. It focuses on cloud security posture, checking cloud accounts and settings for risky configuration. Hashcat focuses on one narrow question, which is whether specific passwords can be recovered.

**Kubescape** focuses on Kubernetes security. It checks clusters and workloads for risky settings and known issues. Hashcat does not scan clusters at all.

**osquery** focuses on endpoint visibility. It lets teams ask questions about devices, such as what is running or installed. Hashcat does not inventory devices.

None of these three replaces Hashcat, and Hashcat replaces none of them. They answer different security questions.

### Compare at a glance

| Feature | Hashcat | Prowler | Kubescape | osquery |
| --- | --- | --- | --- | --- |
| Main job | Password recovery and auditing | Cloud security posture | Kubernetes security | Endpoint visibility |
| Free offer | Free and open source | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier | Check official site | Check official site | Check official site |
| Runs where | Your own computer | Check official site | Check official site | Check official site |
| Best for | Testing password strength | Finding cloud misconfiguration | Finding cluster risk | Asking questions about devices |

## Watch

This page does not list videos, because no video was verified for this update. Start with the official site and its documentation and wiki links at https://hashcat.net/hashcat/ and read the requirements for your hardware before a long run.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, AI status, systems, GPUs, modes and permission.

## Source

Facts checked on 12 December 2026 against the official Hashcat site, including the current release, license, platforms, backends, hash mode count and attack mode count: https://hashcat.net/hashcat/
