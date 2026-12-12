---
id: AIT-1295
title: Fail2ban
slug: fail2ban
description: "Fail2ban is free open source software that watches server logs and bans IP addresses after too many failed login attempts, using firewall rules."
category: ai-security-tools
subcategory: Intrusion Prevention
topics: [intrusion-prevention, log-monitoring, brute-force-protection, firewall]
entities: [fail2ban]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Fail2ban free?
    a: "Yes. It is free open source software under the GNU General Public License, version 2 or later. There is no paid tier."
  - q: Is Fail2ban an AI tool?
    a: "No. It is rule based log monitoring and banning software. It is not generative AI and has no prompt box."
  - q: What does Fail2ban do?
    a: "It scans logs for repeated failed logins, then bans the IP address for a set time through firewall rules."
  - q: Which services can Fail2ban protect?
    a: "It comes ready for many standard logs, such as sshd and Apache. You can also point it at another log file."
  - q: Does Fail2ban support IPv6?
    a: "Yes. The project states that Fail2ban has supported matching IPv6 addresses since version 0.10."
  - q: How do I install Fail2ban?
    a: "Most Linux distributions package it, so use your normal package manager. The official GitHub page explains source installation."
  - q: What does Fail2ban need to run from source?
    a: "Python 3.5 or newer, or PyPy3, plus python-setuptools. A distribution package handles its own needs."
  - q: Can Fail2ban lock me out of my own server?
    a: "Yes, if your address causes too many failures. Keep a safe way back in and test settings with care."
  - q: Does Fail2ban stop weak passwords from being a risk?
    a: "No. It reduces the rate of guessing, but it cannot remove the risk from weak authentication. Use strong login methods too."
  - q: Where is the official Fail2ban site?
    a: "The official website is https://www.fail2ban.org and the official code repository is https://github.com/fail2ban/fail2ban."
vendor: Fail2Ban community
officialUrl: https://www.fail2ban.org
pricing:
  free: true
  currency: USD
platforms: [linux, macos, bsd]
factsCheckedOn: 2026-12-12
alternatives: [crowdsec, suricata, modsecurity]
kind: tool
---

## Summary

Fail2ban is free open source software that guards a server against repeated failed login attempts. It watches log files, counts failures from each IP address, and bans an address that crosses a limit you set. The ban updates system firewall rules for a set time. Fail2ban is rule based log monitoring and banning. It is not generative AI and it has no prompt box.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Watches logs and bans IP addresses after too many failed logins |
| Type | Rule based intrusion prevention, not generative AI |
| Vendor | Fail2Ban community |
| Free offer | Yes, free open source software |
| Paid plans | None from the project, so no starting price is listed |
| Licence | GNU General Public License, version 2 or any later version |
| Platforms | Linux, macOS and BSD style systems |
| Official site | https://www.fail2ban.org |
| Facts checked on | 12 December 2026 |

## What is Fail2ban

Fail2ban is a small background service that runs on your own server. It reads log files, such as the authentication log on a Linux system. It looks for lines that show a failed login or another unwanted action. When one IP address causes too many failures, Fail2ban bans that address for a time you choose.

The ban is not a guess by a model. You set the rules. A filter says which log lines count as failures. A jail ties a filter to a service and sets how many failures trigger a ban, how fast they must happen, and how long the ban lasts. An action says what happens next, most often a firewall rule that rejects new connections from the banned address.

The project says Fail2ban comes ready to read many standard log files, such as those for sshd and Apache. You can also set it up to read a log file of your choosing, for an error pattern you choose. That makes it useful beyond one service, as long as the service writes clear logs.

Fail2ban is written in Python. The official repository lists Python 3.5 or newer, or PyPy3, and notes IPv6 matching since version 0.10. Most people install the package from their Linux distribution rather than from source.

One limit matters. Fail2ban slows guessing attacks. It does not make a weak password safe. The project says this plainly and points people toward two factor login or key based login. Treat it as one layer, not the whole wall.

## Features

1. **Log scanning.** Fail2ban reads log files such as the system authentication log and looks for failure patterns as new lines arrive, so bans can happen during an attack.
2. **Ready made filters.** It ships ready to read many standard log files, including sshd and Apache logs, so common services can be guarded without writing your own pattern first.
3. **Custom filters and jails.** You can point a jail at another log file and define the error pattern that counts. Each jail can have its own limits for each service.
4. **Firewall bans.** When an address crosses the limit, Fail2ban updates firewall rules to reject new connections from it for a time you set.
5. **IPv4 and IPv6 support.** The project states that matching IPv6 addresses has been supported since version 0.10, so both address families can be banned.
6. **Command line control.** You manage the service with fail2ban-client. The official page says to use it and never call fail2ban-server directly.

## Use cases

1. **Guarding SSH login.** Bots that guess passwords get banned after a few failures, so the log grows quieter and real logins stay open.
2. **Slowing web login guessing.** A site admin watches the web log for repeated failed sign in attempts and bans addresses that keep failing.
3. **Protecting a mail server.** A jail counts failed account logins and bans the worst addresses before they try thousands of passwords.
4. **Calming a home server.** A home lab machine facing the internet gets less guessing noise while the owner keeps key based login.
5. **Guarding a small business server.** Separate jails watch mail, files and the website, with limits that fit how the team works.
6. **Watching a custom app.** A custom filter reads the app login log and bans addresses that fail too often.
7. **Buying time during an attack.** Fail2ban bans the loudest addresses at once, which buys time to check accounts later.
8. **Teaching server safety.** A trainer shows how logs, rules and firewall bans fit together in one simple system.

## Best for

1. **Linux server owners.** If you run your own server and can edit config files, this is a simple first layer against password guessing.
2. **Small teams.** The setup is light, the cost is zero, and the plain text rules are easy to explain to the next person.
3. **Admins who read logs.** Fail2ban rewards clear logs. If your services log failures well, its filters have solid material.
4. **People who want control.** You decide what counts as a failure, how many tries are allowed, and how long a ban lasts.

## How to use Fail2ban

1. **Install the package.** Use your distribution package manager first, since the project says Fail2ban is likely already packaged for your Linux distribution.
2. **Check the version.** Run fail2ban-client with the version option to confirm what is installed.
3. **Review the config.** Settings live in the Fail2ban config folder. Read the jail settings before changing them, and keep your changes in local override files.
4. **Turn on one jail first.** Start with the service you worry about most, often sshd. Set the failure limit, counting window and ban length.
5. **Test with care.** Check jail status with fail2ban-client and watch the Fail2ban log. Keep a safe way into the server before relying on the rules.

## How to get the best results

1. **Fix login strength first.** Use key based or two factor login where you can. Fail2ban cannot remove the risk from weak authentication.
2. **Start with gentle limits.** A fast ban can lock out real users who mistype a password. Begin fair, watch results, then tighten if needed.
3. **Keep a way back in.** Know how to reach the server if your own address gets banned, and test that route before you need it.
4. **Read the logs weekly.** Check which jails ban most and whether real users get caught. Adjust limits from what you see.
5. **Keep it updated.** Install package updates like any server software. Do not leave an old copy running for years.

## Prompts

Fail2ban has no prompt box, so you cannot paste prompts into it. These are planning prompts for a separate chatbot. Use them to plan, then apply settings yourself and check them against the official docs.

1. **Plan a first jail.**

```text
I run a small Linux server with SSH login by key. Help me plan Fail2ban settings. Ask about my users first, then suggest a failure limit, counting window and ban length. Explain each choice in plain words.
```

2. **Review a config.**

```text
Here is my draft Fail2ban jail config with private details removed. Check it for settings that could lock out real users. List each risk and a safer value. Do not invent options Fail2ban does not have.
```

3. **Explain a log pattern.**

```text
My app writes this log line when a login fails: [paste one sample line with the real address removed]. Explain which parts show the failure and which part holds the IP address, so I can write a Fail2ban filter.
```

4. **Make a weekly check list.**

```text
Make a short weekly check list for a server running Fail2ban. Cover banned addresses, locked out real users, new failure patterns and package updates. Keep it under ten steps.
```

## Pros and cons

**Pros:** Fail2ban is free and open source, with no paid tier and no account. It is light and easy to reason about, because the rules are plain text you set. It ships ready for sshd and Apache, can watch a custom log, supports IPv6 matching, and keeps your logs on your own server.

**Cons:** It only sees what logs show, so poor logging gives it little to work with. It reacts after failures, so the first few guesses get through. Bad settings can ban real users, including you. It does not fix weak passwords. There is no friendly dashboard in the core tool, so you work in config files and the terminal.

## Pricing

Fail2ban is free open source software under the GNU General Public License, version 2 or any later version. The project sells no paid tier, subscription or hosted plan, so this page lists no starting price. Your costs are the server and your time. A company may charge to manage a server for you, but that is its service fee, not a Fail2ban price.

## Responsible use

Only run Fail2ban on servers you own or have permission to manage. One IP address can stand for many people, such as an office or school, so set fair limits. Tell users what happens after too many failed logins and how to ask for help. Keep logs private, since they can hold addresses, account names and times. Do not use ban lists to shame or track people. If attacks continue, follow provider rules and local law rather than striking back.

## Fail2ban vs alternatives

**CrowdSec** is the closest match in spirit, since it also works from behaviour seen on your systems. Choose Fail2ban for the simplest local rules on one server. Check the official CrowdSec site for a larger setup.

**Suricata** works at network traffic level rather than login log level. It suits teams watching traffic across a network. Fail2ban is smaller when the problem is failed logins on one host.

**ModSecurity** guards web applications and the requests they receive. It fits when risk sits inside a website. Fail2ban fits when several services need one simple log based ban rule.

### Compare at a glance

| Feature | Fail2ban | CrowdSec | Suricata | ModSecurity |
| --- | --- | --- | --- | --- |
| Main focus | Banning addresses after failed logins | Behaviour based protection | Network traffic inspection | Web application requests |
| Free offer | Yes, free open source | Check official site | Check official site | Check official site |
| Paid plans from | None, no paid tier | Check official site | Check official site | Check official site |
| Best for | One server, simple log based bans | Check official site | Network level watching | Protecting a website |
| Prompt box | No, rule based software | Check official site | Check official site | Check official site |

## Watch

We list no video here, because we only link videos we have checked. Start with the official website and GitHub repository, which link to the wiki, man pages and developer documentation: https://www.fail2ban.org and https://github.com/fail2ban/fail2ban

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free licence, why it is not AI, what it does, services, IPv6, installation, lockout risk, weak passwords and the official site.

## Source

Facts checked on 12 December 2026 against the official Fail2Ban GitHub repository, including log scanning, firewall bans, install notes, the IPv6 note and licence text. Official website: https://www.fail2ban.org. Official repository: https://github.com/fail2ban/fail2ban
