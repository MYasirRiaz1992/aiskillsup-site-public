---
id: AIT-2221
title: Maltego
slug: maltego
description: "Maltego is an OSINT investigation platform for mapping links between people, domains, IP addresses and other entities, with a free edition."
category: ai-security-tools
subcategory: OSINT Investigation Platforms
topics: [osint, investigation, threat-intelligence]
entities: [maltego]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Maltego free?"
    a: "Yes. The Basic plan costs 0 euros per year and includes 200 credits per month with Graph Community Edition and limited commercial data."
  - q: "What is Maltego Basic+?"
    a: "Basic+ is free for qualified government and organisation email addresses. It includes 1000 credits and Maltego Search, and it is subject to vetting."
  - q: "Can I use Maltego Community Edition for commercial work?"
    a: "Yes. Commercial use of Community Edition has been allowed since Graph 4.8.0, according to the official FAQ readings checked on 13 December 2026."
  - q: "What are the Community Edition limits?"
    a: "Readings of the official pages put the limits at 24 results per transform and 10000 entities per graph. Check the official site for the current limits."
  - q: "How much does Maltego Entry cost?"
    a: "Entry Standard was listed at 3000 euros per year and includes Hunchly. Credit readings conflicted between 10000 and 20000, so check the official pricing page."
  - q: "How much does Maltego Professional cost?"
    a: "Professional Standard was listed at 7500 euros per year with 20000 credits. The Advanced option was listed with 40000 credits."
  - q: "Are paid Maltego plans open to everyone?"
    a: "No. Paid plans are subject to vetting. Maltego checks applicants before granting access, which helps limit misuse of investigation data."
  - q: "How do Maltego credits work?"
    a: "Credits are spent per query, and the cost varies by data source. A simple lookup may cost little, while rich commercial data may cost more."
  - q: "Is Maltego a generative AI tool?"
    a: "No. Maltego is an investigation and link analysis platform at its core. It gathers and maps data from sources rather than generating text or images."
  - q: "Is a link on a Maltego graph proof?"
    a: "No. A graph link is a lead, not proof. Always verify each link against the original source before you act on it or share it."
vendor: Maltego
officialUrl: https://www.maltego.com/pricing/
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux, web]
factsCheckedOn: 2026-12-13
alternatives: [shodan, censys, virustotal]
kind: tool
---

## Summary

Maltego is an investigation platform for open source intelligence, often shortened to OSINT. You start with one known item, such as a domain name, an email address, an IP address or a person, then run queries called transforms to find connected items. The results appear as a visual graph, so links between people, organisations, websites and infrastructure are easier to see and question. A free Basic plan exists, and paid plans add more credits and richer data. It is not a generative AI tool at its core.

## Key facts

| Fact | Detail |
|---|---|
| What it does | OSINT investigation and visual link analysis |
| Vendor | Maltego |
| Free plan | Basic at 0 euros per year with 200 credits per month |
| Free qualified plan | Basic+ with 1000 credits for vetted government and organisation users |
| Paid plans | Entry Standard 3000 euros per year, Professional Standard 7500 euros per year |
| Community Edition limits | 24 results per transform and 10000 entities per graph in official readings |
| Commercial use of free edition | Allowed since Graph 4.8.0, per official FAQ readings |
| Access control | Paid plans and Basic+ are subject to vetting |
| Official site | https://www.maltego.com/pricing/ |
| Facts checked on | 13 December 2026 |

## What is Maltego?

Maltego helps an investigator answer a simple question: what is connected to this? The starting point is called an entity. An entity might be a domain name, a website, an email address, a phone number, a username, a company or a person. A transform is a query that asks a data source for related entities. For example, a transform on a domain name might return related subdomains, mail servers, hosting addresses or public records that mention the domain.

The graph is the heart of the product. Each entity is a node, and each found relationship is a line between nodes. As you run more transforms, the graph grows into a map of the case. That map helps you spot clusters, shared infrastructure and paths between items that looked unrelated at first, and gives a team one picture to discuss.

Maltego draws on many data sources. Some are public, and some are commercial data feeds that cost credits to query. The free Basic plan includes Graph Community Edition with limited commercial data and 200 credits per month. Higher plans raise the credit allowance and widen the data you can reach. Credits are spent per query, and the cost varies by source, so two investigations of the same size can cost very different amounts.

Access is controlled. Basic+ is free only for qualified government and organisation email addresses, subject to vetting, and paid plans are vetted too, because investigation data can be sensitive.

Maltego is not generative AI at its core. Its value is structured gathering and visual reasoning: collect what sources say, show the links, and let a human judge what they mean. A graph link is a lead to verify, never proof.

## Features

1. **Visual graph analysis.** Entities and relationships appear as nodes and lines, so clusters and shared links stand out. You can rearrange, group and annotate the graph as your understanding of the case improves.
2. **Transforms.** A transform queries a data source from a chosen entity and returns related entities. Transforms turn one known item into a wider, ordered picture without manual searching in many places.
3. **Many data sources.** Public sources sit beside commercial data feeds in one workspace. The free plan includes limited commercial data, while paid plans widen access and raise monthly credits.
4. **Maltego Search.** Basic+ and higher plans include Maltego Search for qualified users. It gives vetted investigators another way to search investigation data before building a full graph.
5. **Credit based querying.** Each query spends credits, and the cost varies by source. This lets you spend a small allowance on cheap checks and save credits for rich data that matters.
6. **Case organisation.** Graphs can be saved, revisited and shared with a team, so an investigation keeps its structure over time. Notes and grouping help separate confirmed facts from open leads.

## Use cases

1. **Domain investigation.** Start from a suspicious domain name and map subdomains, mail servers and hosting addresses to judge whether it belongs to a wider campaign.
2. **Threat intelligence.** Analysts map infrastructure linked to phishing or malware, then share the graph so defenders can block related addresses with care.
3. **Fraud research.** Investigators connect email addresses, usernames and websites that appear across fake shops or scam accounts, looking for shared points.
4. **Brand protection.** A company checks lookalike domains and accounts that misuse its name, then gathers evidence for takedown requests.
5. **Journalism research.** Reporters map public records, companies and websites around a story, keeping each claim tied to a source they can verify.
6. **Due diligence.** A team checks a new partner by mapping its domains, public filings and connected organisations before signing an agreement.
7. **Incident response.** During an incident, responders trace an IP address or domain name outward to find other systems that may need attention.
8. **Learning OSINT.** Students practise structured investigation on public data with the free edition, learning to verify links instead of trusting a picture.

## Best for

1. **Security analysts.** Threat intelligence and incident teams gain a clear map of infrastructure and a disciplined way to follow leads from one indicator to the next.
2. **Investigators with a lawful basis.** Fraud, brand protection and due diligence work fits well when the purpose is clear, documented and lawful.
3. **Journalists and researchers.** Public record research becomes easier to organise, provided every graph link is checked against its original source before publication.
4. **OSINT learners.** The free Basic plan lets a beginner learn entities, transforms and graph thinking before paying for richer data.

## How to use Maltego

1. **State your lawful purpose.** Write down why you are investigating, what question you must answer, and what data you may use. Do not start with a person and go looking for a reason.
2. **Choose a starting entity.** Begin with the strongest known item, such as a domain name from a phishing email. A precise start gives cleaner results than a common name.
3. **Run one transform at a time.** Query one source, read what came back, and remove noise before expanding further. Small steps keep the graph readable and save credits.
4. **Verify each important link.** Open the original source behind any link you plan to rely on. Record the source, the date and what it actually proves.
5. **Save and report with care.** Keep the graph, your notes and your sources together. In your report, separate confirmed facts from leads that still need checking.

## How to get the best results

1. **Start narrow.** One exact domain name or email address beats a broad name search. Narrow starts reduce false matches and wasted credits.
2. **Watch your credits.** Check what a transform costs before running it on many entities at once. Costs vary by source, and rich commercial data can drain a monthly allowance fast.
3. **Prune the graph often.** Remove duplicates, dead ends and entities that do not serve the question. A clean graph is easier to reason about and to present.
4. **Treat links as leads.** A shared hosting address or a similar username suggests a question, not a conclusion. Confirm identity and ownership from primary sources.
5. **Keep an audit trail.** Note which transforms you ran, when, and what each source said. Good records protect your findings if they are challenged later.

## Prompts to try

Maltego has no chat box to prompt in the usual sense. These are four investigation starting points. Replace the bracketed parts with your own lawful case details.

1. **Suspicious domain.** "Start from the domain [example domain], find its subdomains, mail servers and hosting addresses, and mark anything shared with known bad infrastructure."
2. **Phishing email.** "Start from the sender address [email address], map related domains and usernames, and verify each link in the original source before reporting."
3. **Lookalike brand.** "Start from the lookalike domain [domain name], find registration and hosting details, and gather evidence for a takedown request."
4. **Partner check.** "Start from the company domain [domain name], map connected organisations and public records, and list which links are confirmed and which are only leads."

## Pros and cons

**Pros:** the visual graph makes complex links easier to see and explain. Transforms gather from many public and commercial sources in one workspace. A free Basic plan with 200 credits per month lets you learn and run small cases, and commercial use of Community Edition is allowed since Graph 4.8.0. Vetting for richer plans adds a measure of control over sensitive data.

**Cons:** useful data costs credits, and costs vary by source, so budgets need watching. Community Edition readings show limits of 24 results per transform and 10000 entities per graph. Paid plans start at 3000 euros per year and require vetting, so access is not instant. A graph can also mislead when a weak link looks strong on screen.

## Pricing

Official pricing is listed in euros, checked on 13 December 2026, so paid prices stay in euros and are not converted. Basic is free with 200 credits per month, Graph Community Edition and limited commercial data. Basic+ is free for qualified government and organisation users, with 1000 credits and Maltego Search, subject to vetting.

Entry Standard was listed at 3000 euros per year and includes Hunchly. One warning: credit readings for Entry conflicted between 10000 and 20000 across December 2026 pages, so confirm the current allowance on the official pricing page before buying. Professional Standard was listed at 7500 euros per year with 20000 credits, and the Advanced option with 40000 credits. Enterprise pricing is tailored. Paid plans are subject to vetting.

| Plan | Price | Credits and notes |
|---|---|---|
| Basic | 0 euros per year | 200 credits per month, Graph Community Edition, limited commercial data |
| Basic+ | Free for qualified users | 1000 credits, Maltego Search, vetting applies |
| Entry Standard | 3000 euros per year | Includes Hunchly, credit readings conflict at 10000 and 20000 |
| Professional Standard | 7500 euros per year | 20000 credits |
| Professional Advanced | Check official site | 40000 credits |
| Enterprise | Tailored | Terms agreed with Maltego |

## Responsible use

Investigate only with a lawful basis and a clear purpose. Do not use Maltego to dox, stalk or harass anyone, and do not publish private personal details you find. Collect only what the case needs, store it securely, and delete it when the purpose ends. Privacy laws differ by country, so take advice when a case touches real people.

Verify before you act. Graph links are leads, not proof. A shared server, a reused username or a similar name can point at the wrong person. Check the original source, look for a second source, and state uncertainty plainly in anything you write or share.

## Maltego vs alternatives

**Shodan** searches internet connected devices and services. Choose it when your question is about exposed servers, ports and banners. Choose Maltego when your question is about relationships between many kinds of entities on one graph.

**Censys** maps internet assets and certificates, helping teams see their exposed footprint. It is strong for asset discovery. Maltego is broader for investigation work that mixes domains, people, organisations and public records.

**VirusTotal** checks files, URLs, domains and IP addresses against many security engines and datasets. It is excellent for a quick verdict on one indicator. Maltego is better when you need to follow that indicator outward into a wider case map.

### Compare at a glance

| Feature | Maltego | Shodan | Censys | VirusTotal |
|---|---|---|---|---|
| Main job | OSINT link analysis graph | Device and service search | Internet asset mapping | Indicator reputation checks |
| Free option | Yes, Basic plan | Check official site | Check official site | Check official site |
| Price | From 0 euros, paid from 3000 euros per year | Check official site | Check official site | Check official site |
| Best for | Mapping relationships in a case | Finding exposed devices | Seeing external footprint | Judging one file or URL |
| Access control | Vetting on richer plans | Check official site | Check official site | Check official site |

Check each official site before you choose, because features and prices change.

## Watch: Maltego in action

No verified video is listed here, because video details change and an unchecked link helps no one. Start with the official site at https://www.maltego.com/pricing/ for current plans, then look for official Maltego training material that shows a graph being built and verified step by step.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free Basic and Basic+ plans, commercial use, Community Edition limits, Entry and Professional pricing, vetting, credits, the lack of generative AI at the core, and why graph links are leads rather than proof.

## Source

Facts checked on 13 December 2026 against the official Maltego pricing page, including the Entry credit conflict between 10000 and 20000 found across December 2026 readings. Check again before buying: https://www.maltego.com/pricing/
