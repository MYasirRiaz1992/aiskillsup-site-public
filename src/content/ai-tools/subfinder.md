---
id: AIT-1397
title: Subfinder
slug: subfinder
description: "Subfinder discovers subdomains passively from public sources so teams can map their external attack surface. Free and open source."
category: ai-security-tools
subcategory: Attack Surface Discovery
topics: [subdomain discovery, reconnaissance, attack surface]
entities: [subfinder, projectdiscovery]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Subfinder free?"
    a: "Yes. It is open source under the MIT licence. Some data sources it can query sell API access separately, and those are optional."
  - q: "Is Subfinder an AI tool?"
    a: "No. It queries passive data sources and deduplicates names. It has no generative AI features and no prompt box."
  - q: "Does Subfinder scan the target domain?"
    a: "No. It reads records held by third parties such as certificate logs and passive DNS. It sends nothing to the target itself."
  - q: "Why are some subdomains missing?"
    a: "Coverage depends on sources. Names never seen by certificate logs, archives or datasets may not appear, and some sources need API keys for full data."
  - q: "Is it legal to run Subfinder?"
    a: "Reading public records is generally lawful, but follow up testing needs permission. Use it on your own domains or inside a written scope."
  - q: "What do I do with the output?"
    a: "Resolve names, confirm ownership, retire stale hosts, fix dangling DNS and add real assets to monitoring. Repeat runs and diff the results."
  - q: "Who makes Subfinder?"
    a: "ProjectDiscovery, the security company behind Nuclei and other open source tools."
  - q: "Can Subfinder output JSON?"
    a: "Yes. JSON lines output includes source detail, which suits pipelines and asset inventories."
  - q: "Does a found subdomain mean it is vulnerable?"
    a: "No. It means a name exists in public records. It may be dead, parked or provider owned. Verify before reporting."
  - q: "How often should I run it?"
    a: "Weekly is a practical rhythm for most teams, plus after acquisitions, launches and decommissions."
vendor: ProjectDiscovery
officialUrl: https://docs.projectdiscovery.io/quickstart
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [nuclei, trivy, prowler]
kind: tool
---

## Summary

Subfinder asks public data sources what subdomains exist for a domain and prints a clean, deduplicated list. It never probes the target itself, which makes it a fast first step for attack surface mapping. The tool is free and open source from ProjectDiscovery. Page states plainly that it is a discovery tool, not generative AI, and a found name is not proof of a live or vulnerable asset.

## Key facts

| Fact | Detail |
|---|---|
| What it does | passive subdomain discovery from public sources |
| Vendor | ProjectDiscovery |
| Free plan | Yes, free open source under the MIT licence |
| Paid plans | No paid tier for the tool; some data sources sell API access |
| Platforms | linux, macos, windows |
| Official site | https://docs.projectdiscovery.io/quickstart |
| Facts checked on | 12 December 2026 |

## What is Subfinder?

Subfinder is a command line tool from ProjectDiscovery, the team behind the Nuclei scanner. Given a domain, it queries passive sources in parallel, including certificate transparency logs, passive DNS datasets, web archives, search services and threat intelligence feeds, then merges and deduplicates the answers.

Passive is the key word. Subfinder sends nothing to the target domain. It reads records that third parties already hold, so a run reveals names that were exposed through certificates, archives and datasets, including forgotten staging hosts and old marketing sites that nobody remembered to retire.

The output is a starting point, not a verdict. A name in the list may not resolve, may belong to a provider, or may be a takeover risk if it points at a deleted cloud resource. Teams follow up by checking which names are live, who owns them, and whether they should exist at all.

## Features

1. **Many passive sources.** Certificate logs, passive DNS, archives and intelligence feeds are queried together, so coverage is wider than any single source. December 2026 readings describe more than 50 sources.
2. **Fast parallel queries.** Sources are asked at the same time and results are deduplicated, so a run finishes quickly even for large domains.
3. **Clean scriptable output.** Plain lists for piping into other tools, or JSON lines when you need source detail for each name. Silent mode keeps pipelines tidy.
4. **Optional API keys.** Some sources give more data with a free or paid API key. Without keys you still get results, just a thinner list, and the page states that plainly.
5. **Source selection.** You can include or exclude sources, set timeouts and rate limits, and tune a run for speed or completeness.
6. **Fits the ProjectDiscovery chain.** Output pipes naturally into tools that probe live hosts and crawl sites, and into Nuclei for template based checks on assets you are authorised to test.

## Use cases

1. **Mapping your own attack surface.** A security team lists every subdomain under the company domain and finds a forgotten test server that still resolves.
2. **Bug bounty scoping.** A researcher working inside a programme scope builds the asset list first, then tests only what the programme allows.
3. **Checking certificate exposure.** Names in certificate transparency logs show what the organisation has exposed publicly, including internal sounding hosts.
4. **Hunting dangling DNS.** Subdomains pointing at deleted cloud resources are takeover risks. Discovery is the first step to finding and removing them.
5. **Merger and acquisition review.** After an acquisition, the team enumerates the new domains to fold them into monitoring and patching.
6. **Verifying a decommission.** After a service is retired, a fresh run confirms its names no longer appear or no longer resolve.
7. **Feeding continuous monitoring.** Scheduled runs diff against last week, so a new subdomain appearing without a ticket gets questioned quickly.
8. **Training reconnaissance basics.** New analysts learn passive discovery on domains they own before touching any active scanning.

## Best for

1. **Security teams.** A fast, repeatable asset list is the foundation for monitoring, patching and incident response.
2. **Bug bounty researchers.** Passive discovery inside programme scope finds the long tail of hosts that main site testing misses.
3. **Platform teams.** Knowing every public name helps with certificate renewal, DNS hygiene and cloud account cleanup.
4. **Small organisations.** One free command gives a first honest picture of what the internet can see.

## How to use Subfinder

1. **Install Subfinder.** Use the official ProjectDiscovery documentation for your system, a release binary, Homebrew, Docker or a Go install. Verify the version after installing.
2. **Run it on your domain.** Point it at a domain you own or are authorised to assess, and save the output to a file with silent mode for a clean list.
3. **Add source keys if needed.** Configure API keys for the sources that reward them, stored in the documented config location and never committed to a repository.
4. **Check what is live.** Resolve the names, identify owners, and separate real assets from stale records and provider names.
5. **Act on the findings.** Retire forgotten hosts, fix dangling DNS, add real assets to monitoring, and schedule repeat runs to catch new names.

## How to get the best results

1. **Stay inside authorisation.** Passive does not mean permission free. Assess your own domains or domains covered by a written scope, and follow programme rules.
2. **Diff over time.** The value grows when runs are compared. A new name is a question; a vanished name may be a cleanup or an incident.
3. **Verify before alarming.** A discovered name may be dead, parked or owned by a provider. Confirm resolution and ownership before escalating.
4. **Protect your API keys.** Source keys are credentials. Keep them in the config file with tight permissions, out of shell history and out of git.
5. **Combine with live checks.** Discovery plus resolution plus ownership review turns a name list into an asset inventory people can act on.

## Prompts to try

These four prompts are ready to paste into a separate chatbot where the tool itself has no prompt box, or to use as planning prompts. Replace the bracketed parts with your own details, and never paste secrets.

1. **Plan an asset review.** "Plan a subdomain review for a company with five root domains: discovery, ownership checks, dangling DNS checks and a weekly diff process." This is a planning prompt for a separate chatbot, because Subfinder has no prompt box.
2. **Triage a list.** "Here is a list of subdomains with naming patterns removed. Suggest categories by likely purpose and which to review first, and explain why." Remove real names before pasting.
3. **Explain takeover risk.** "Explain dangling DNS subdomain takeover risk in plain words for a manager, with the fix steps." Use it to brief owners of stale records.
4. **Write a runbook.** "Draft a weekly attack surface runbook using passive subdomain discovery, diffing and owner notification." Adapt it to your tools and scope.

## Pros and cons

**Pros:** free and open source, fast parallel passive sources, clean output for pipelines, no traffic sent to the target, active ProjectDiscovery maintenance.

**Cons:** results depend on third party sources, some sources need API keys for full coverage, found names still need verification, and it does not judge risk or ownership for you.

## Pricing

Prices and plan terms checked 12 December 2026. Confirm current terms on the official site before paying.

- **Subfinder.** Free and open source under the MIT licence, commercial use included. There is no paid tier for the tool itself, so pricing.from is omitted here.
- **Data sources.** Some third party sources offer free API tiers and some sell access. Those costs belong to the source providers, not to ProjectDiscovery, and they are optional.

## Responsible use

Use Subfinder on domains you own or have explicit permission to assess, such as a bug bounty programme scope. Passive discovery reads public records, but the follow up steps people take next, probing hosts and testing services, need authorisation. Treat output as sensitive: a full subdomain list is a map of your attack surface, so store it carefully and do not publish it. Protect source API keys like passwords. Finally, remember that discovery is not a finding. Confirm a host is live, owned by the target and actually exposed before reporting anything.

## Subfinder vs alternatives

**Nuclei** ProjectDiscovery template based scanner that checks live hosts for known issues. Subfinder finds the names; Nuclei tests what answers, inside your authorised scope.

**Trivy** Scans images, code and clusters for vulnerabilities and secrets. Trivy looks inside your software, while Subfinder looks at your public footprint from outside.

**Prowler** Cloud security auditing across accounts and providers. Prowler checks cloud configuration from inside, while Subfinder shows what the internet can discover.

### Compare at a glance

| Feature | Subfinder | Nuclei | Trivy | Prowler |
|---|---|---|---|---|
| Free plan | Yes, open source | Yes, open source | Yes, open source | Check official site |
| Paid plans from | No paid tier for the tool | Check official site | No paid tier for the scanner | Check official site |
| Best for | Passive subdomain discovery | Template based checks | Vulnerability scanning | Cloud auditing |
| Touches the target | No, passive sources only | Yes, sends requests | Scans artefacts you give it | Reads cloud APIs |
| Output | Name lists and JSON | Findings | Reports | Audit reports |

Prices checked 12 December 2026 where a figure is given. Check the official site before you pay, because prices change.

## Watch: Subfinder in action

No verified video with a confirmed length is listed here, so this page does not invent one. Start from the official site and documentation instead: https://docs.projectdiscovery.io/quickstart

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, what the tool does, limits and safe use.

## Source

Facts checked 12 December 2026 against ProjectDiscovery documentation and the official Subfinder project material. The tool has no paid tier; optional source API costs belong to those providers: https://docs.projectdiscovery.io/quickstart
