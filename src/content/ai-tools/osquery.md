---
id: AIT-1122
title: osquery
slug: osquery
description: "osquery turns Linux, Windows and macOS devices into SQL tables, so security teams can query processes, users, ports and installed software."
category: ai-security-tools
subcategory: Endpoint Visibility
topics: [security, monitoring, sql, endpoints]
entities: [osquery, linux-foundation, facebook]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is osquery free?"
    a: "Yes. It is free open source software under the Apache License, with project code also described under Apache 2.0 or GPL 2.0 terms."
  - q: "Is osquery an AI tool?"
    a: "No. It is a query tool, not an AI model. It returns device facts as rows for people or other software to judge."
  - q: "What does osquery do?"
    a: "It presents operating system details as tables. You query processes, users, ports, installed software and more with SQL."
  - q: "Which systems does osquery support?"
    a: "Windows, macOS, CentOS and almost every Linux system released since 2011, per the official site. Some tables are platform specific."
  - q: "What is the difference between osqueryi and osqueryd?"
    a: "osqueryi is the interactive shell for one device. osqueryd is the background service for scheduled queries."
  - q: "Do I need to know SQL to use osquery?"
    a: "Basic SQL helps. Most work uses simple SELECT queries, a WHERE condition and sometimes a JOIN."
  - q: "Can osquery block attacks?"
    a: "No. It gives visibility only. Pair it with other tools for response and prevention."
  - q: "Who created osquery?"
    a: "Facebook created it and open sourced it in 2014. It later moved under the Linux Foundation."
  - q: "Can osquery monitor many computers at once?"
    a: "Yes. Install the background service on each device, schedule queries and send results to a searchable place."
  - q: "Where do I download osquery?"
    a: "Use https://www.osquery.io/ and follow its download links. Avoid random download sites."
vendor: Linux Foundation
officialUrl: https://www.osquery.io/
pricing:
  free: true
  currency: USD
platforms: [linux, windows, macos]
factsCheckedOn: 2026-12-12
alternatives: [wazuh, falco, lynis]
kind: tool
---

## Summary

osquery is free open source software for endpoint visibility. It lets you ask questions about Linux, Windows and macOS devices with SQL, the language used to query databases. You query tables such as processes, users and listening_ports instead of learning a different command for every system. Facebook created osquery and open sourced it in 2014. The project now sits under the Linux Foundation. It is not AI itself. It collects facts from computers so security and IT teams can spot problems, check settings and investigate incidents.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Queries device state with SQL tables |
| Vendor | Linux Foundation project, created at Facebook |
| Free plan | Yes, free open source software |
| Paid plans | No paid tier from the project itself |
| Licence | Apache License on the official site, with project code described under Apache 2.0 or GPL 2.0 terms |
| Platforms | Linux, Windows and macOS |
| Main parts | osqueryi shell and osqueryd background service |
| Official site | https://www.osquery.io/ |
| Facts checked on | 12 December 2026 |

## What is osquery?

A computer knows a great deal about itself. It knows which programs are running, which users exist, which network ports are open and which software is installed. The hard part is asking for that information in a clean and repeatable way across many machines.

osquery presents the device as a set of tables. One table holds a row for each running process. Another lists local users. Another lists listening ports. You write a SQL query to select columns and filter rows. The official site gives a clear example. It queries the processes table for a process whose original file is no longer on disk. That can signal suspicious activity, because an attacker may delete a file while leaving the process running.

There are two main parts. osqueryi is an interactive shell for one computer. osqueryd is a background service that runs scheduled queries across laptops and servers. osquery is not an AI assistant. It does not block malware or patch software. It gives trustworthy endpoint facts for people and other systems to use.

## Features

### SQL tables for device state

Processes, users, ports, interfaces, packages, startup items, browser extensions and file details appear as rows. Joins add power, for example joining listening ports to processes to show the program behind each open port.

### Interactive shell for live questions

osqueryi gives a prompt on one device. List tables, inspect a table shape and test queries before scheduling them. Analysts get fast answers during incidents, and beginners learn from real rows.

### Scheduled queries with the background service

osqueryd runs queries at set intervals. Check hourly for new admin users or daily for software needing attention. Change focused results make added or removed rows stand out.

### Query packs

A pack is a bundle of related scheduled queries. Packs help teams share checks for incident response, compliance or common signs of compromise without copying loose queries. They also make review easier. Test a pack on a small group before wide use.

### File integrity monitoring

osquery can watch selected files and folders and record changes. Official documentation describes this for Linux and macOS. Keep scope small, because watching everything creates noise and load.

### Cross platform reach

The official site says Windows, macOS, CentOS and almost every Linux system since 2011 are supported with no dependencies. Not every table exists on every platform.

## Use cases

1. **Finding suspicious processes.** Query for processes whose file is missing from disk, then check the owner and start time.
2. **Checking open ports.** List listening ports joined to process names, so an unknown service stands out.
3. **Auditing local users.** Check which accounts exist, which have admin rights and whether any appeared without approval.
4. **Building a software inventory.** Query installed packages to see versions across laptops and servers for patch planning.
5. **Watching sensitive files.** Monitor key configuration paths and review change events for edits nobody can explain.
6. **Supporting incident response.** Ask live questions about processes, connections, startup items and recent logins.
7. **Checking security settings.** Confirm disk encryption, firewall state or required agents match policy.
8. **Feeding a central log system.** Send results from many devices to a search platform for alerts and dashboards.

## Best for

1. **Security analysts.** Direct answers from endpoints, with queries to test a theory fast.
2. **IT and platform teams.** Software inventory, setting checks and drift detection across mixed fleets.
3. **Incident responders.** Fast live questions on one machine, plus scheduled data that shows change over time.
4. **Learners and small teams.** Free software, approachable SQL and one laptop is enough to start.

## How to use osquery

1. **Download from the official site.** Go to https://www.osquery.io/ and follow the guidance for your operating system. Use project packages only.
2. **Open the interactive shell.** Start osqueryi on a test computer. List tables and inspect one table shape so you know exact column names.
3. **Run a simple query.** Select the name and path of running processes with a row limit. Confirm the output matches what you expect.
4. **Add a condition or a join.** Filter rows, or join ports to processes. Save useful queries with a note on what each checks.
5. **Schedule the checks that matter.** Add tested queries to the background service with a sensible interval. Send results where your team reviews them.

## How to get the best results

1. **Start with one clear question.** Which devices have a new admin user beats a broad dump of every table.
2. **Test before you schedule.** Check how long a query takes and how many rows it returns. Heavy queries can burden busy servers.
3. **Use sensible intervals.** Fast changing data may need frequent checks. Slow inventory data does not.
4. **Keep a shared query library.** Store tested queries with purpose, platform and expected output.
5. **Review and tune.** Remove checks that only create noise. Add checks after each incident teaches a lesson.

## Prompts to try

osquery has no chat box, so these prompts are for an AI assistant that helps draft SQL. Test every result in osqueryi and check table and column names on your device.

1. **Draft a process check.** "Write an osquery SQL query that lists running processes whose file is not on disk. Show name, path and pid, and explain each column."
2. **Explain a query.** "Explain this osquery query in plain English and tell me what could make it slow: [paste query]."
3. **Join ports to processes.** "Write an osquery query that joins listening ports to processes so I can see the program behind each open port on Linux."
4. **Plan a schedule.** "Suggest five scheduled osquery checks for a small company with Windows and macOS laptops. Give a reason and an interval for each."

## Pros and cons

**Pros:** Free and open source, with an easy SQL model across Linux, Windows and macOS. Fast shell answers, fleet monitoring through the service, structured results and shared community queries.

**Cons:** Visibility, not protection. It will not block an attack or fix a setting. You need basic SQL skill and care with query cost. Fleet use needs deployment, storage and review planning. Some tables differ by platform.

## Pricing

osquery is free. There is no paid tier from the project itself and no per device licence fee. The official site says osquery is released under the Apache License. Project code is also described under Apache 2.0 or GPL 2.0 terms, so read the licence file in the repository if exact terms matter.

Running costs remain: installation, queries, storage, review and perhaps a separate log platform. Those are setup costs, not an osquery price.

## Responsible use

Only monitor devices you own or have permission to monitor. Tell staff what is collected and why, limit collection to the purpose, protect results and set a retention limit. Test queries on a small group first. Treat results as evidence to check, not proof on their own.

## osquery vs alternatives

**Wazuh** is a broader security monitoring platform. osquery is narrower, asking SQL questions of the device itself for your own systems.

**Falco** focuses on runtime security in container and cloud native environments. osquery focuses on device state such as users, packages and ports.

**Lynis** audits Unix like systems and reports hardening advice. osquery is a general query engine. Lynis is more guided, osquery more flexible.

### Compare at a glance

| Feature | osquery | Wazuh | Falco | Lynis |
| --- | --- | --- | --- | --- |
| Main job | SQL queries over device state | Security monitoring platform | Runtime security detection | Host security auditing |
| Price | Free open source | Check official site | Check official site | Check official site |
| Best for | Endpoint visibility and investigation | Central security monitoring | Container runtime | Guided hardening checks |
| Blocks attacks | No | Check official site | Check official site | No |
| Platforms | Linux, Windows and macOS | Check official site | Check official site | Check official site |

Check the official site for each alternative before you choose, because details change.

## Watch

No verified video is listed here. For downloads, documentation and community resources, use the official site at https://www.osquery.io/ and follow the links there.

## Frequently asked questions

### Is osquery free?

Yes. osquery is free open source software. The official site says it is released under the Apache License, and the project code is also described as available under Apache 2.0 or GPL 2.0 terms.

### Is osquery an AI tool?

No. osquery is a query and monitoring tool, not an AI model. It collects facts from a device and returns them as rows. People or other software must decide what those facts mean.

### What does osquery do?

It presents parts of an operating system as database tables. You write SQL queries to ask about processes, users, listening ports, installed software and many other details.

### Which systems does osquery support?

The official site lists Windows, macOS, CentOS and almost every Linux operating system released since 2011. Some tables are only available on one platform, so check the table list for your system.

### What is the difference between osqueryi and osqueryd?

osqueryi is the interactive shell for questions you ask by hand on one device. osqueryd is the background service that runs scheduled queries and records the results.

### Do I need to know SQL to use osquery?

Basic SQL helps a lot. Most useful work starts with simple SELECT queries, a WHERE condition and sometimes a JOIN between two tables. You can learn those parts quickly.

### Can osquery block attacks?

No. osquery gives visibility. It does not block a process, remove malware or change a setting by itself. Teams pair it with other tools for response and prevention.

### Who created osquery?

Facebook created osquery and open sourced it in 2014. The project later moved under the Linux Foundation, where a wider community now helps guide it.

### Can osquery monitor many computers at once?

Yes, with planning. You install the background service on each device, give it scheduled queries, and send the results to a place where your team can search them.

### Where do I download osquery?

Use the official site at https://www.osquery.io/ and follow its download links. Avoid random download sites, because security tools should come from the project itself.

## Source

Facts checked on 12 December 2026 against the official osquery site: https://www.osquery.io/
