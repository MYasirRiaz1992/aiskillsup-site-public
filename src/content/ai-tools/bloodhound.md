---
id: AIT-2471
title: BloodHound
slug: bloodhound
description: "BloodHound maps Active Directory and Entra ID attack paths as a graph, with a free Community Edition and a paid Enterprise edition."
category: ai-security-tools
subcategory: Identity Attack Path Management
topics: [active-directory, entra-id, attack-paths, identity-security]
entities: [bloodhound, specterops, crowdstrike, tenable, qualys]
priority: P1
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
factsCheckedOn: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "Is BloodHound free?"
    a: "Community Edition is free and open source under Apache 2.0. Enterprise is paid, with a high annual minimum in December 2026 marketplace readings."
  - q: "Is BloodHound an AI tool?"
    a: "No. It uses graph theory to find attack paths. It sits in this directory because identity teams use it for security work."
  - q: "What is the difference between Community Edition and Enterprise?"
    a: "Community Edition is manual, self hosted and built for time bound assessments. Enterprise runs continuously with prioritisation and remediation guidance for defenders."
  - q: "What data does BloodHound need?"
    a: "Collectors such as SharpHound and AzureHound gather users, groups, computers, sessions and permissions from Active Directory and Entra ID."
  - q: "How much is BloodHound Enterprise?"
    a: "SpecterOps publishes no price list. December 2026 readings of the AWS Marketplace listing start at $30.90 per employee a year with a $77,250 minimum."
  - q: "Do I need admin rights to collect?"
    a: "Collection can start with ordinary domain access for much of the data, but scope and methods must be agreed with the identity owners first."
  - q: "Is the collected data sensitive?"
    a: "Yes. It is a map of attack paths in your organisation. Encrypt it, limit access and delete it when finished."
  - q: "Can BloodHound fix the paths it finds?"
    a: "It shows paths and, in Enterprise, remediation guidance. People still make and approve the permission changes."
  - q: "Does BloodHound cover cloud identity?"
    a: "Yes. AzureHound collects Entra ID data, and OpenGraph extensions can bring in other platforms."
  - q: "How often should defenders collect?"
    a: "Community Edition gives a point in time view, so collect after major changes. Enterprise is built for continuous monitoring."
vendor: SpecterOps
officialUrl: https://bloodhound.specterops.io/get-started/introduction
pricing:
  free: true
  currency: USD
platforms: [web, windows, macos, linux]
alternatives: [crowdstrike, tenable, qualys]
kind: tool
---

## Summary

BloodHound shows how an attacker could move through Active Directory and Entra ID by chaining permissions, group memberships and sessions. The Community Edition is free and open source under Apache 2.0, and you host it yourself. BloodHound Enterprise is the paid, continuous version for defenders. December 2026 readings put Enterprise list pricing on AWS Marketplace from $30.90 per employee a year with a $77,250 minimum, while SpecterOps publishes no price list on its own site. It is graph analysis, not AI at its core.


## Key facts

| Fact | Detail |
| --- | --- |
| What it does | BloodHound maps Active Directory and Entra ID attack paths as a graph, with a free Community Edition and a paid Enterprise edition. |
| Vendor | SpecterOps |
| Free plan | Yes |
| Pricing | $0, Apache 2.0, self hosted |
| Platforms | Web, Windows, Macos, Linux |
| Official site | https://bloodhound.specterops.io/get-started/introduction |
| Facts checked on | 14 December 2026 |

## What is BloodHound?

BloodHound collects identity data with collectors such as SharpHound for Active Directory and AzureHound for Entra ID, then draws it as a graph. Nodes are users, groups, computers and other objects. Edges are relationships such as member of, admin to, or can reset password. The tool then finds paths from a low privilege account to a high value target, which is often a chain nobody intended. Community Edition is built for penetration testers and red teams doing time bound assessments. Enterprise runs continuously for security and identity teams, with prioritisation and remediation guidance.


## Features

1. **Attack path graph.** See chained permissions from any starting account to critical assets such as Domain Admins.
2. **Collectors.** SharpHound gathers Active Directory data and AzureHound gathers Entra ID data for analysis.
3. **Path queries.** Ask for the shortest path to a target, or all paths that pass through a choke point.
4. **OpenGraph extensions.** Bring in data from other platforms so identity paths cross system boundaries.
5. **Community Edition web app.** A self hosted interface with a REST API, usually run in containers.
6. **Enterprise monitoring.** Continuous collection, prioritised choke points and remediation guidance for defenders.


## Use cases

1. **Red team assessment.** A tester finds a path from a standard user to Domain Admins and proves it with care.
2. **Defender cleanup.** An identity team removes the few memberships that create thousands of paths.
3. **Merger review.** A company maps a newly acquired domain before trusting it.
4. **Tiering check.** A team verifies that admin accounts cannot be reached from ordinary workstations.
5. **Entra ID review.** Cloud roles and group memberships are checked for hidden privilege chains.
6. **Audit evidence.** A graph export shows auditors why a permission change mattered.
7. **Incident scoping.** After a compromise, responders see what the stolen account could reach.
8. **Change testing.** A proposed group change is checked for new paths before it goes live.


## Best for

1. Penetration testers and red teams assessing Active Directory or Entra ID.
2. Identity teams that need to find and remove privilege chains.
3. Large organisations where manual permission review cannot keep up.
4. Defenders who want a free starting point before buying continuous monitoring.


## How to use BloodHound

1. Get authorisation. Collection touches identity systems, so agree scope and timing with the owners first.
2. Install Community Edition. SpecterOps recommends the BloodHound CLI, which runs the app in Docker with its databases.
3. Collect data. Run SharpHound or AzureHound with an account that has the agreed access, and import the results.
4. Query paths. Start from ordinary users and look for paths to high value groups and servers.
5. Fix choke points first. Remove the memberships and permissions that appear in the most paths, then collect again and confirm the paths are gone.


## How to get the best results

1. Fix choke points, not single paths. One group membership change can remove thousands of paths at once.
2. Collect again after fixes. A path is only gone when fresh data says so.
3. Protect the collected data. A BloodHound database is a map of your weaknesses. Encrypt it and limit access.
4. Watch sessions and local admin rights. They create paths that group reviews miss.
5. Treat Enterprise pricing as a quote. The marketplace figure is a starting point, and add ons cost extra.


## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. "Explain this attack path in plain words for a manager, step by step."
2. "List the three permission changes that would remove the most paths here."
3. "Write a remediation ticket for this choke point group, with risk and owner."
4. "Summarise what this compromised account could reach, for incident responders."


## Pros and cons

**Pros:** Community Edition is free and actively maintained. The graph makes hidden privilege chains visible. Collectors cover Active Directory and Entra ID. Enterprise adds continuous monitoring and prioritisation.

**Cons:** Community Edition is manual and point in time, and you host and feed it yourself. Enterprise is expensive, with a high annual minimum in marketplace readings. Collected data is sensitive. Findings need identity expertise to fix safely.


## Pricing

Community Edition is free under Apache 2.0. Enterprise pricing is not published on the SpecterOps site. December 2026 readings of its AWS Marketplace listing start at $30.90 per employee a year with a $77,250 annual minimum on a 12 month contract, with volume discounts and paid add ons. Confirm a quote before budgeting. Prices checked 14 December 2026.

| Plan | Price |
| --- | --- |
| Community Edition | $0, Apache 2.0, self hosted |
| Enterprise | From $30.90 per employee a year in marketplace readings |
| Enterprise minimum | $77,250 a year in marketplace readings |
| Add ons | Extra cost, confirm by quote |


## Limits to know before you start

A graph is only as complete as the data behind it. If collectors cannot see sessions, local admin rights or a whole forest, paths will be missing and the picture will look safer than reality. Collection methods also have different noise and permission needs, so the method should be agreed with identity owners and, where relevant, the detection team, so the exercise is not mistaken for an attack. Record what was collected, when, and with which account, so results can be compared after fixes.

Fixing paths is identity engineering, not a tidy up task. Removing a group membership can break a service, a scheduled task or a support process that nobody documented. Work with owners, stage changes, and keep a rollback plan. Start with choke points that are clearly wrong, such as ordinary users in privileged groups or stale service accounts with broad rights. For paths that exist for a real business reason, add monitoring and tighter controls around the accounts involved instead of pretending the risk is gone.

Cost needs honest handling. Community Edition is free, but the people to run collection, interpret paths and drive remediation are not. Enterprise removes much of the manual work and adds continuous monitoring, yet the annual minimum in marketplace readings puts it beyond small organisations. A sensible path for many teams is a free Community Edition assessment first, fix the worst choke points, then judge whether continuous monitoring is worth a quote. Whatever edition you use, protect the database. It contains a ready made attack plan for your organisation, so encryption, access control, backup handling and deletion dates are part of the project, not an afterthought.

## A worked example

An identity team suspects years of group changes have created hidden privilege. With approval, they install Community Edition, collect Active Directory data with SharpHound, and import it. The first query asks for paths from ordinary users to Domain Admins. The graph shows hundreds of paths, which sounds alarming until the team looks for choke points. Most paths pass through one helpdesk group that was given broad local admin rights years ago, plus a stale service account that can reset passwords for a set of admin users.

The team takes the graph to the helpdesk manager and the service owner. The helpdesk still needs local admin on workstations, but not on servers, so the rights are narrowed. The stale service account is disabled after checks show nothing has used it for months. A smaller set of paths remains through a backup group, which is legitimate, so those accounts get stronger authentication and monitoring instead of removal.

Fresh collection a week later shows the path count has fallen sharply, and the remaining paths are known and owned. The team exports a short summary for leadership, stores the database encrypted with a deletion date, and schedules quarterly collection. No licence was bought, yet the organisation now knows its real privilege shape. If leadership later wants continuous monitoring and automated prioritisation, the Enterprise quote can be judged against evidence rather than fear.

## Responsible use

Only collect from identity systems you own or are authorised to test. BloodHound data shows exactly how to attack an organisation, so store it encrypted, limit access and delete it when the work ends. Fix paths with the identity owners, because removing permissions can break real work.


## BloodHound vs alternatives

**CrowdStrike.** CrowdStrike is an endpoint and identity protection platform. BloodHound focuses on mapping attack paths in the identity graph itself.

**Tenable.** Tenable scans for vulnerabilities and exposure across assets. BloodHound answers a narrower question, which identity paths lead to critical assets.

**Qualys.** Qualys covers vulnerability and risk management at scale. BloodHound Community Edition is free and deeper on Active Directory paths.


### Compare at a glance

| Feature | BloodHound | Alternatives |
| --- | --- | --- |
| Free plan | Yes | Check official site |
| Pricing | $0, Apache 2.0, self hosted | Check official site |
| Best for | Penetration testers and red teams assessing Active Directory or Entra ID. | Check official site |


## Watch: BloodHound in action

No verified video is listed here. Start with the official site and documentation at https://bloodhound.specterops.io/get-started/introduction and check the date and source of any tutorial before following it.


## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, limits and fit.


## Source

Facts checked 14 December 2026 against SpecterOps BloodHound documentation at https://bloodhound.specterops.io/get-started/introduction and December 2026 readings of its marketplace listing for Enterprise pricing.
