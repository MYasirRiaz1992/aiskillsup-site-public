---
id: AIT-1447
title: OWASP Amass
slug: owasp-amass
description: "OWASP Amass is a free open source framework that maps an organisation attack surface with OSINT and network data. Install it and run it yourself."
category: ai-security-tools
subcategory: Attack Surface Discovery
topics: [attack-surface, osint, network-mapping]
entities: [owasp-amass, owasp]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is OWASP Amass free?"
    a: "Yes. OWASP Amass is free and open source. Some outside data sources need your own API keys and may bill you separately for their data."
  - q: "Is OWASP Amass a generative AI tool?"
    a: "No. OWASP Amass is not generative AI and it has no prompt box. It is a security framework that you install and run yourself."
  - q: "What does OWASP Amass do?"
    a: "It maps the footprint of an organisation. It collects data, maps networks and uses open source intelligence to show assets and the links between them."
  - q: "Is OWASP Amass only for subdomain enumeration?"
    a: "No. Subdomain enumeration is only one part. The project describes work that goes beyond it, covering physical and digital assets and their relationships."
  - q: "What is the Open Asset Model?"
    a: "It is the model Amass uses to describe assets. It covers physical and digital assets and the relationships between them, so findings can be stored in a shared shape."
  - q: "How do I install OWASP Amass?"
    a: "The official docs cover building with Go, installing with Homebrew and running the official Docker image named owaspamass/amass. Follow the docs for your system."
  - q: "What is the difference between passive and active work?"
    a: "Passive work uses data that is already public and does not touch the target. Active work touches the target, so it needs clear permission and an agreed scope."
  - q: "Does a found name prove a system is live or at risk?"
    a: "No. A found name is not proof that a system is live, vulnerable or owned by the organisation. Each finding still needs a careful check by a person."
  - q: "Do I need API keys to use OWASP Amass?"
    a: "Not for the tool itself. Some data sources need your own API keys before Amass can use them, and those providers may charge for access."
  - q: "Who should use OWASP Amass?"
    a: "Security teams, asset owners and authorised testers who need a fuller picture of what an organisation exposes. It suits people who are happy on the command line."
vendor: OWASP Amass Project
officialUrl: https://owasp-amass.github.io/docs/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [subfinder, censys, shodan]
kind: tool
---

## Summary

OWASP Amass is a free open source framework for attack surface intelligence. It helps a security team map the footprint of an organisation, using data collection, network mapping and open source intelligence. It goes beyond subdomain enumeration and records assets and their relationships. It is not generative AI and it has no prompt box. You install it, set the scope in writing and run it yourself.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Maps an organisation footprint and attack surface |
| Vendor | OWASP Amass Project |
| Price | Free and open source |
| Extra costs | Some data sources need your own API keys and may bill separately |
| Install options | Go build, Homebrew, official Docker image owaspamass/amass |
| Asset model | Open Asset Model for physical and digital assets |
| Platforms | Linux, macOS, Windows |
| Official site | https://owasp-amass.github.io/docs/ |
| Facts checked on | 12 December 2026 |

## What is OWASP Amass?

OWASP Amass is an open source attack surface intelligence framework. Attack surface means everything an organisation exposes that an attacker could find or reach, such as domains, hosts, addresses and services. Many teams know their main website well but lose track of older names, test systems and services set up by other departments. Amass exists to close that gap.

The project brings three kinds of work together. It collects data from public sources, it maps networks, and it uses open source intelligence, often shortened to OSINT. OSINT means information that is already public, such as public records and public data sets. Put together, these sources give a wider picture than any single list held inside the organisation.

Amass goes beyond subdomain enumeration. Finding subdomains is useful, but a list of names on its own does not explain what each name is, who owns it or how it links to other assets. The Open Asset Model gives Amass a shared way to describe physical and digital assets and the relationships between them. That structure helps a team store findings, compare runs over time and pass results to other tools.

State this plainly: OWASP Amass is not generative AI. It does not write text, answer questions in chat or accept prompts. There is no prompt box. It is a security tool that you install and run, and its value comes from the data it gathers and the care you take when you read the results.

## Features

1. **Attack surface mapping.** Amass builds a picture of an organisation footprint, so a team can see exposed assets in one place instead of scattered lists.
2. **Data collection from public sources.** The framework gathers data from many public sources, which helps it find assets that internal records may have missed.
3. **Network mapping.** Amass maps network information alongside names, so a team can see how assets connect rather than reading a flat list.
4. **Open source intelligence.** OSINT sources add public context about an organisation, which can reveal names and assets that nobody remembered to record.
5. **Open Asset Model.** Physical and digital assets and their relationships are stored in a shared model, which makes results easier to sort, share and compare.
6. **Flexible install options.** The official docs cover a Go build, Homebrew and the official Docker image owaspamass/amass, so teams can pick the route that fits their systems.

## Use cases

1. **Building an asset inventory.** A security lead runs Amass against the company domains and compares the findings with the official asset list to spot gaps.
2. **Finding forgotten systems.** An old campaign site or test host still answers on the internet. Amass surfaces the name so the owner can confirm whether it should stay.
3. **Preparing for an authorised test.** A tester uses passive data first to understand the footprint, then agrees the active scope with the asset owner in writing.
4. **Checking a merger or purchase.** A team maps the footprint of a company it is about to buy, so unknown exposed assets are part of the risk discussion.
5. **Watching for change over time.** A team runs Amass on a regular schedule and reviews what is new, what has gone and what has changed since the last run.
6. **Supporting incident work.** During an incident, responders use the asset picture to judge which systems may be involved and which owners need to be contacted.
7. **Cleaning up public records.** Findings show stale names that point to services no longer in use, so the team can remove or correct the records.
8. **Teaching attack surface thinking.** A trainer uses Amass output to show students why an organisation footprint is wider than its main website.

## Best for

1. **Security teams with a wide footprint.** Teams that manage many domains and services gain most, because manual lists fall behind quickly at that scale.
2. **Asset owners who want a second view.** An outside view from public data is a useful check against what internal records claim.
3. **Authorised testers.** Testers who work under a written scope can plan careful work from a fuller map of the target footprint.
4. **Command line users.** Amass suits people who are comfortable installing tools, reading docs and handling structured output. It is not a point and click product.

## How to use OWASP Amass

1. **Read the official docs first.** Start at the official documentation and confirm the current install route and commands, because an open source project changes over time.
2. **Install it in a safe place.** Build with Go, install with Homebrew or run the official Docker image owaspamass/amass on a machine you control.
3. **Write the scope down.** List the domains and assets you own or have written permission to examine. Keep that list beside you for the whole run.
4. **Start passive.** Use public data first. Passive work does not touch the target and already shows a large part of the footprint.
5. **Review before you act.** Check each finding by hand. Confirm ownership and whether the asset is live before you plan any active step or raise a ticket.

## How to get the best results

1. **Feed it good starting points.** Accurate seed domains and organisation names give the data sources something solid to work from. Wrong seeds produce noise.
2. **Add data sources with care.** Some sources need your own API keys. Add them one at a time, note any cost, and check the terms of each provider.
3. **Compare runs, not single results.** One run is a snapshot. The real value comes from seeing what changed between runs and asking why.
4. **Verify ownership every time.** A found name is not proof that a system is live, vulnerable or owned by the organisation. Confirm before you report or act.
5. **Keep records of each run.** Save the date, scope, settings and output. Good records make later questions easy to answer and keep the work defensible.

## Prompts to try

OWASP Amass has no prompt box, so these prompts are for planning the work with a chatbot or your team. They are not typed into Amass.

1. **Scope checklist.** "Write a scope checklist for an authorised attack surface review of [organisation]. Include domains, owners, approvals and what is out of scope." Good for agreeing limits before any run.
2. **Finding review.** "Turn these asset findings into a review table with columns for owner, live or not, business purpose and next action: [paste findings]." Good for sorting raw output.
3. **Change summary.** "Compare last month asset list with this month list and summarise what is new, removed or changed: [paste both lists]." Good for a short report to a manager.
4. **Owner questions.** "Write five polite questions to ask a system owner when a forgotten public asset is found." Good for chasing answers without blame.

## Pros and cons

**Pros:** Amass is free and open source, so there is no licence fee to start. It looks beyond subdomain enumeration and records assets with their relationships. Public data gives an outside view that internal lists often miss. Install options cover Go, Homebrew and Docker.

**Cons:** It is a command line framework, so beginners face a learning curve. Some data sources need your own API keys and may bill separately. Output still needs human review, because a found name proves very little on its own. Active work carries risk if scope and permission are not clear.

## Pricing

OWASP Amass is free. It is open source software from the OWASP Amass Project, and there is no paid plan for the tool itself. Prices checked 12 December 2026.

The cost to watch is data. Some outside data sources need your own API keys before Amass can use them, and those providers may bill you separately under their own terms. Your own time is also a real cost, since setup, review and follow up work all take staff hours. Check the terms of any data provider before you add its key.

## Responsible use

Only examine assets you own or have clear written permission to examine. Passive work uses public data and does not touch the target, but active work touches the target directly. Active steps belong inside an authorised scope, with agreed limits, timing and contacts in case something goes wrong.

Treat every finding with care. A found name is not proof that a system is live, vulnerable or owned by the organisation. Acting on a wrong assumption can waste time, alarm the wrong team or touch a system that belongs to someone else. Store results safely too, because a full map of an attack surface is sensitive information in the wrong hands.

## OWASP Amass vs alternatives

**Subfinder** is a focused tool for subdomain discovery. It suits a team that only needs names, quickly. Amass covers a wider job, with network mapping, OSINT and an asset model that records relationships.

**Censys** is a search service for internet assets. It suits teams that want to query data that a provider has already collected. Amass runs under your control and builds its picture from sources you choose.

**Shodan** is a search service for internet connected devices and services. It is handy for quick lookups. Amass is better when you need your own repeatable mapping of one organisation footprint over time.

### Compare at a glance

| Feature | OWASP Amass | Subfinder | Censys | Shodan |
|---|---|---|---|---|
| Main job | Attack surface mapping | Subdomain discovery | Internet asset search | Device and service search |
| Price | Free and open source | Check official site | Check official site | Check official site |
| Runs on your machine | Yes | Check official site | Check official site | Check official site |
| Asset relationships | Yes, Open Asset Model | Check official site | Check official site | Check official site |
| Best for | Full footprint reviews | Fast name lists | Querying collected data | Quick device lookups |

Prices checked 12 December 2026. Check the official site before you pay, because prices and plans change.

## Watch: OWASP Amass in action

No verified video is listed here. Start with the official documentation, which covers install routes and usage: [OWASP Amass docs](https://owasp-amass.github.io/docs/)

## Frequently asked questions

The ten questions and answers are rendered from the frontmatter by the template. They cover price, install routes, passive and active work, API keys and who should use the tool.

## Source

Facts checked 12 December 2026 against the official OWASP Amass documentation. Check again on the official site before publishing: https://owasp-amass.github.io/docs/
