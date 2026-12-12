---
id: AIT-1796
title: CyberArk
slug: cyberark
description: "CyberArk, now Idira by Palo Alto Networks, vaults and controls privileged accounts and secrets. Paid plans only, with quote based pricing."
category: ai-security-tools
subcategory: Privileged Access Management
topics: [privileged access, secrets management, identity security]
entities: [cyberark]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is CyberArk free?"
    a: "No. There is no free plan. A trial may be arranged through sales."
  - q: "How much does CyberArk cost?"
    a: "Most pricing is by quote. December 2026 readings of the AWS Marketplace listing show Privilege Cloud Standard at $44,712 a year for 25 privileged users."
  - q: "Is CyberArk still called CyberArk?"
    a: "Palo Alto Networks completed the acquisition in February 2026 and relaunched the platform as Idira in May 2026. Older CyberArk pages point to Idira."
  - q: "What does CyberArk protect?"
    a: "Privileged accounts, admin sessions, endpoint admin rights and application secrets."
  - q: "Does it record admin sessions?"
    a: "Yes. Sessions brokered through the platform can be recorded and reviewed for audit."
  - q: "Can it remove local admin rights?"
    a: "Yes. Endpoint Privilege Manager removes standing local admin and elevates approved tasks under policy."
  - q: "Who should use CyberArk?"
    a: "Regulated or large organisations where privileged accounts are a real attack path and audit proof matters."
  - q: "Is it right for a small team?"
    a: "Usually not. The cost and operating weight suit larger estates. A team password manager plus cloud access controls may be enough."
  - q: "What else should I budget?"
    a: "Connector servers, deployment services, internal project time and renewal increases."
  - q: "What should I check before buying?"
    a: "How privileged users are counted, modules included, deployment model, services cost, pack sizes and renewal terms."
vendor: Palo Alto Networks
officialUrl: https://www.cyberark.com
pricing:
  free: false
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-13
alternatives: [okta, palo-alto-networks, 1password]
kind: tool
---

## Summary

CyberArk protects the accounts attackers want most. It vaults privileged passwords, rotates them, brokers admin sessions with recording, removes standing admin rights on endpoints, and manages secrets for applications. Palo Alto Networks completed its acquisition in February 2026 and relaunched the platform as Idira in May 2026. There is no free plan and pricing is mostly by quote.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Privileged access, endpoint privilege and secrets management |
| Vendor | Palo Alto Networks, sold as Idira |
| Free plan | No free plan. Trial by request |
| Paid plans | Modular subscriptions by privileged user and module |
| Public price anchor | AWS Marketplace Privilege Cloud Standard $44,712 a year for 25 users in December 2026 readings |
| Platforms | Web, Windows, macOS, Linux |
| Official site | https://www.cyberark.com |
| Facts checked on | 13 December 2026 |

## What is CyberArk?

Privileged accounts can change systems, read data and turn off defences. CyberArk puts those credentials in a vault, checks them out under policy, rotates passwords after use, and records admin sessions so a team can see who did what. The goal is simple. No shared admin password should sit in a spreadsheet or stay valid forever.

The platform is modular. Privilege Cloud covers vaulting and session management as a service, with a self hosted option for strict estates. Endpoint Privilege Manager removes local admin rights and elevates only approved tasks. Secrets Manager serves credentials to applications and pipelines. Workforce identity pieces cover sign in and multi factor for staff. Since February 2026 the owner is Palo Alto Networks, and since May 2026 the platform name is Idira, so older CyberArk pages now point there.

This is enterprise software with enterprise weight. Deployment, connector servers and policy design take real project time, and the per user price only makes sense where privileged access is a genuine attack path. A small team with a handful of admins should compare simpler tools first and be honest about the operating cost, not just the licence.

## Features

1. **Credential vault.** Privileged passwords and keys sit in a controlled vault with check out, rotation and full audit history.
2. **Session brokering.** Admins connect through CyberArk instead of directly, with session recording and live oversight for sensitive work.
3. **Endpoint privilege.** Local admin rights are removed and approved tasks are elevated under policy, which shrinks malware damage.
4. **Secrets management.** Applications and pipelines fetch secrets at run time instead of storing them in code or config files.
5. **Vendor access.** Outside support firms get time bound, recorded access without a shared VPN account.
6. **Identity analytics.** Risk signals on privileged use help spot odd behaviour, such as access at strange hours or to new systems.

## Use cases

1. **Domain admin control.** A company vaults domain admin accounts and requires recorded, approved sessions for every use.
2. **Cloud root protection.** Cloud break glass accounts are vaulted, rotated and alarmed so emergency access stays controlled.
3. **Vendor support.** A maintenance firm connects to one system for one window, with the session recorded.
4. **Removing local admin.** Staff laptops lose standing admin rights while approved software installs still work.
5. **Pipeline secrets.** Build systems fetch database credentials at run time instead of storing them in the repository.
6. **Audit evidence.** Auditors review who used which privileged account, when, and under what approval.
7. **Merger clean up.** Acquired company admin accounts are found, vaulted and rotated under one policy.
8. **Regulated access.** Banks and hospitals prove privileged access control to regulators with session records.

## Best for

1. **Regulated enterprises.** Finance, health and government teams that must prove privileged access control to auditors.
2. **Large admin estates.** Organisations with hundreds of privileged accounts across servers, cloud and network kit.
3. **Vendor heavy operations.** Companies that give outside firms admin access and need it time bound and recorded.
4. **Secrets at scale.** Engineering organisations moving application secrets out of code and into managed rotation.

## How to use CyberArk

1. **Inventory privileged accounts.** List admin, service and vendor accounts across servers, cloud and applications before buying modules.
2. **Get a scoped quote.** Pricing is per privileged user plus modules. Confirm user count, deployment model and services cost in writing.
3. **Vault the crown jewels first.** Start with domain, cloud root and database admin accounts, then widen in waves.
4. **Broker and record sessions.** Route admin access through CyberArk and set approval rules for the most sensitive systems.
5. **Remove standing rights.** Take away local admin and standing cloud roles once elevation and just in time access work.

## How to get the best results

1. **Count privileged users honestly.** The licence follows privileged users and modules. A clean inventory stops both overbuying and gaps.
2. **Plan connector capacity.** Session brokering needs connector servers placed near target systems. Size them before go live.
3. **Rotate everything on day one.** Vaulting a password without rotating it leaves the old copies valid. Rotate at onboarding.
4. **Set break glass rules early.** Emergency access must work during an outage and still alarm loudly. Test it.
5. **Budget services and time.** Deployment and policy design are project work. Put services and internal time in the business case.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Inventory plan.** "Make a checklist to find privileged, service and vendor accounts across Windows, Linux and cloud: [paste scope]."
2. **Policy draft.** "Draft a privileged access policy covering vaulting, rotation, session recording and break glass access."
3. **Quote questions.** "List questions to ask a privileged access vendor about licensing, connectors, services and renewal terms."
4. **Rollout plan.** "Plan a phased privileged access rollout for 200 admins, starting with domain and cloud root accounts."

## Pros and cons

**Pros:** deep privileged access control, strong session recording, mature secrets and endpoint modules, and a long track record in regulated estates.

**Cons:** there is no free plan, most pricing is quote only, the public list anchor is high, deployment is a real project, and small teams can buy far more platform than they can operate. Ownership and naming changed in 2026, so confirm product names and roadmap in the quote.

## Pricing

CyberArk, now Idira, shows no prices on its own website. Deals are modular subscriptions priced per privileged user plus modules, by quote. There is no free plan, and a trial is by request.

The clearest public anchor in December 2026 readings is the AWS Marketplace listing. Privilege Cloud Standard lists at $44,712 for 12 months for 25 privileged users, about $1,788 per user a year. Other module anchors in the same readings include Endpoint Privilege Manager and Secrets Manager blocks, each sold in fixed user packs. Private offers can come in lower, and larger estates are negotiated.

Budget beyond the licence. Connector infrastructure, deployment services and internal project time add real first year cost, and renewal terms should be locked in writing. Confirm which modules are included, how a privileged user is counted, and what happens when headcount grows past a pack size.

### Price at a glance

| Plan | Price |
| --- | --- |
| Privilege Cloud Standard list, 25 users | 44712 |
| Per privileged user list, about | 1788 |
| Other modules | Quote only |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Responsible use

Privileged access tools concentrate power. Protect the vault itself with strong multi factor, tight admin roles and tested break glass access. Record sessions, review them, and never share vaulted credentials outside the broker. Treat session recordings as sensitive data with strict access and retention rules.

## CyberArk vs alternatives

**Okta** manages workforce sign in and access. CyberArk controls the privileged layer behind that sign in. Many estates run both.

**Palo Alto Networks** is now the owner, and Idira sits inside its wider security platform. Check how much of that platform you already license before buying twice.

**1Password** is a team password manager for everyday credentials. It is far simpler and cheaper, but it does not broker or record privileged sessions.

### Compare at a glance

| Feature | CyberArk | Okta | Palo Alto Networks | 1Password |
| --- | --- | --- | --- | --- |
| Free plan | No | Check official site | Check official site | Check official site |
| Paid plans from | Quote. AWS list $44,712 a year for 25 users | Check official site | Check official site | Check official site |
| Best for | Privileged access control | Workforce identity | Network and cloud security | Team passwords |
| Main output | Vaulted, recorded admin access | Sign in and access policy | Threat prevention | Shared credentials |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: CyberArk in action

No verified video is listed here. Start with the official site and product material at https://www.cyberark.com and check pricing there before you buy.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main uses, limits and what to check before buying.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of official pricing and product pages. Re-check before publishing or paying: https://www.cyberark.com
