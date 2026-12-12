---
id: AIT-0947
title: Shodan
slug: shodan
description: "Shodan is a search engine for internet connected devices that helps security teams find exposed services, open ports and known risks."
category: ai-security-tools
subcategory: Internet Scanning
topics: [internet scanning, attack surface, vulnerability research, network security]
entities: [Shodan, Censys, Intruder, urlscan.io]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Shodan used for?"
    a: "Shodan is used to find devices and services that are visible on the internet. It helps teams check open ports, software versions and possible exposure."
  - q: "Is Shodan free to use?"
    a: "Yes. A free account is available, but it is limited. Searches, results, filters and deeper pages can use query credits."
  - q: "How much is Shodan Membership?"
    a: "Membership was listed at 49 dollars as a one time payment when checked on 12 December 2026. It is not a monthly price."
  - q: "What does Shodan Membership include?"
    a: "Membership includes 100 query credits and 100 scan credits a month, monitoring for 16 IP addresses, more results, and API and CLI access."
  - q: "What are query credits in Shodan?"
    a: "Query credits are used for some searches, filters and deeper result pages. Paid plans give more credits than the free account."
  - q: "What is Shodan Monitor?"
    a: "Shodan Monitor watches IP addresses you add and sends alerts when those addresses change. It helps teams spot new open ports or services."
  - q: "Can I use Shodan for commercial work?"
    a: "Commercial use is reported to start from the Freelancer plan up. Check the official pricing page before you buy a plan for work."
  - q: "Does Shodan show vulnerabilities?"
    a: "Shodan indexes details such as banners, software versions, TLS certificates and known vulnerabilities. You still need to verify each finding yourself."
  - q: "Can Shodan be used through an API?"
    a: "Yes. Shodan offers API access, and Membership includes API and CLI access. This helps teams add searches to their own tools and scripts."
  - q: "Is it legal to use Shodan?"
    a: "Searching public scan data is different from breaking into a device. Only check systems you own or have clear permission to test."
vendor: Shodan
officialUrl: https://www.shodan.io
pricing:
  free: true
  from: 49
  currency: USD
platforms: [web, api, cli]
factsCheckedOn: 2026-12-12
alternatives: [censys, intruder, urlscan-io]
kind: tool
---

## Summary

Shodan is a search engine for internet connected devices and services. It helps you see what is visible from the public internet. That includes open ports, service banners, software versions, TLS certificates and known vulnerabilities. Security teams use it to find exposed systems before attackers do. Researchers use it to study how devices and services appear online. A free account is available, but the free tier is limited. Filters, deeper result pages and some searches use query credits. Membership costs 49 dollars as a one time payment. It is not monthly. Higher plans add many more credits and much wider monitoring.

## Key facts

| Fact | Detail |
| --- | --- |
| Vendor | Shodan |
| Official site | https://www.shodan.io |
| Category | Internet Scanning |
| Platforms | Web, API and CLI |
| Free plan | Yes, with limited searches and results |
| Paid plans start | Membership at 49 dollars one time |
| Monitoring | Alerts when watched IP addresses change |
| Facts checked | 12 December 2026 |

## What is Shodan?

Most search engines index web pages. Shodan indexes devices and services that answer on the internet. It records details such as open ports and the banner a service sends back. A banner can reveal the product name and sometimes the software version. Shodan also indexes TLS certificates and known vulnerability details linked to a service. You search this data from the Shodan website, through its API, or with its CLI. The result is a clear view of exposure. You can ask simple questions. Which of our servers show an old service version? Which ports are open to the world? Did a new service appear on an address we own? Shodan gives fast answers to questions like these. It does not fix the problem for you. Your team still needs to check each finding, close ports that should not be open, and update software that is out of date. Used well, Shodan turns a vague worry about exposure into a short list of systems to review first.

## Features

1. **Device and service search.** Search for internet connected devices and services by product, port, organisation, country and other filters. Results show what a system exposes to the public internet.
2. **Port and banner data.** See open ports and service banners for each result. Banners can show product names and software versions that help you judge risk.
3. **Certificate and vulnerability details.** Review TLS certificate data and known vulnerability details tied to a service. This helps you sort urgent fixes from low risk noise.
4. **Query credits and filters.** Filters and deeper result pages use query credits. Paid plans raise your credit limits so you can run wider and deeper searches.
5. **Monitor alerts.** Add IP addresses to Shodan Monitor and get alerts when they change. A new open port or service can be spotted soon after it appears.
6. **API and CLI access.** Use the API and CLI to run searches from scripts and other tools. Membership includes API and CLI access for regular checks.

## Use cases

1. **Check your own exposure.** Search for your company addresses and domains. Confirm that only the ports you expect are open to the internet.
2. **Find forgotten systems.** Old test servers and spare devices often stay online. Shodan helps you find them so you can secure or remove them.
3. **Review software versions.** Look for services that show old version numbers in their banners. Plan updates for the systems with the highest risk first.
4. **Watch for change.** Use Monitor on key IP addresses. Alerts tell you when a watched address changes, such as a new port opening.
5. **Support incident review.** After an incident, check what was visible from outside. This helps you understand how an attacker may have found a way in.
6. **Study a product footprint.** Researchers can see how widely a device or service is exposed online. This supports honest reporting about real world risk.
7. **Check a new network range.** When your company gains new addresses, scan the public view first. You may find services that nobody in your team knew about.
8. **Feed other security tools.** Pull results through the API into your own reports. Your team can track exposure over time in one place.

## Best for

1. **Security teams.** Teams that protect company networks need a fast outside view. Shodan shows exposed services without a long setup process.
2. **System administrators.** Admins can confirm that firewalls and server settings work as planned. A quick search shows what the internet can really see.
3. **Security researchers.** Researchers study device exposure and product risk. Shodan data helps them measure problems with real evidence.
4. **Small teams with limited time.** The free account allows basic checks, and Membership is a one time payment. Small teams can start small and upgrade only when needed.

## How to use Shodan

1. **Create an account.** Go to the official site and sign up for a free account. Start with simple searches to learn how results look.
2. **Search for your own systems.** Enter an IP address, domain or organisation name that you own or may test. Review the open ports and banners shown.
3. **Add filters with care.** Use filters to narrow results by port, product or country. Remember that filters and deeper pages can use query credits.
4. **Check each finding.** Open the result details and verify the service yourself. Confirm the version, the owner and whether the port should be public.
5. **Set up monitoring.** Add your important IP addresses to Monitor. Alerts will tell you when those addresses change so you can react early.

## How to get the best results

1. **Start with what you own.** Search your own addresses and domains first. Clear ownership makes every finding easier to act on.
2. **Save credits for deep searches.** The free tier is limited, so plan your filters before you run them. Broad searches can use credits fast.
3. **Verify before you act.** Scan data can be old or incomplete. Always confirm a finding on the real system before you change settings.
4. **Track change over time.** Monitor key addresses and review alerts each week. Small changes often matter more than one large report.
5. **Fix and recheck.** Close ports that should not be open and update old software. Then search again to confirm the exposure is gone.

## Prompts to try

1. "List the open ports and services visible for [domain or IP address] and flag anything that should not be public."
2. "Find systems in [organisation] that show [product name] with a version older than [version] and sort them by risk."
3. "Compare the public exposure of [IP range] this week with last week and explain every change in plain words."
4. "Write a short action plan to secure [service] found on [host], with checks to run after each fix."

## Pros and cons

**Pros**

1. Fast outside view of devices, ports, banners and versions.
2. Free account for basic checks, with a one time Membership option.
3. Monitor alerts help teams spot change on watched addresses.
4. API and CLI access suit scripts, reports and repeat checks.

**Cons**

1. The free tier is limited, and filters use query credits.
2. Scan data can be old, so findings need your own check.
3. Commercial use is reported to need a higher plan, so read the terms.
4. Results alone do not fix anything. Your team must still act.

## Pricing

Prices below were read from the official pricing page in December 2026. Check the official site before you buy, as plans can change.

1. **Free.** A free account with limited searches and results. Filters and deeper pages use query credits.
2. **Membership.** 49 dollars one time, not monthly. Includes 100 query credits and 100 scan credits a month, monitoring for 16 IP addresses, more results, and API and CLI access.
3. **Freelancer.** 69 dollars a month. Includes 10,000 query credits and monitoring for up to 5,120 IP addresses.
4. **Small Business.** 359 dollars a month. Includes 200,000 query credits and monitoring for 65,536 IP addresses.
5. **Corporate.** 1,099 dollars a month. Includes unlimited query credits.
6. **Enterprise.** Custom pricing. Contact Shodan for details.

Commercial use is reported to start from the Freelancer plan up. If you plan to use Shodan for client work or a business, confirm the right plan on the official site first.

## Responsible use

Use Shodan to protect systems, not to harm them. Only check systems you own or have clear permission to test. Never break into devices, guess passwords, or change settings on systems that are not yours. Finding an exposed device does not give you the right to enter it. If you find a serious problem on a system owned by someone else, report it to the owner in a calm and clear way. Keep records of your permission and your checks. Good security work is careful, honest and easy to explain to the system owner.

## Shodan vs alternatives

**Censys** also indexes internet connected systems and services. Teams often compare the two on data depth, search filters and monitoring. Shodan is widely known and offers a one time Membership option. For Censys pricing, check the official site.

**Intruder** focuses on vulnerability scanning for your own systems. It is built to find weaknesses and guide fixes for assets you control. Shodan gives a broader public view of devices and services. For Intruder pricing, check the official site.

**urlscan.io** focuses on websites and web pages. It records how a page loads and what it connects to. That suits web checks and phishing review. Shodan looks wider, across ports, banners and device services. For urlscan.io pricing, check the official site.

### Compare at a glance

| Tool | Main focus | Free option | Paid pricing |
| --- | --- | --- | --- |
| Shodan | Devices, ports, banners and exposure | Yes, limited | Membership 49 dollars one time |
| Censys | Internet systems and services | Check official site | Check official site |
| Intruder | Vulnerability scanning for your systems | Check official site | Check official site |
| urlscan.io | Website and page scanning | Check official site | Check official site |

## Watch: Shodan in action

No verified video is listed on this page. To see Shodan in action, visit the official site at https://www.shodan.io and run a search for a system you own.

## Frequently asked questions

Answers to common questions about Shodan are rendered from the frontmatter of this page.

## Source

Official site: https://www.shodan.io. Facts checked on 12 December 2026.
