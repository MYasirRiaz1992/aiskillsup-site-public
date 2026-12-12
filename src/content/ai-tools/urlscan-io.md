---
id: AIT-0872
title: urlscan.io
slug: urlscan-io
description: "urlscan.io loads a suspicious website in a sandbox and records its screenshot, requests, domains and verdict. Free account for personal use."
category: ai-security-tools
subcategory: Website Security
topics: [website security, phishing, url scanning]
entities: [urlscan-io]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What does urlscan.io do?"
    a: "It loads a website address in a controlled browser and records what the page does. The result can include a screenshot, the page structure, requests, contacted domains, certificates and a verdict."
  - q: "Is urlscan.io free?"
    a: "Yes. A free account is available for personal and noncommercial use. Reported daily quotas are 50 private scans, 1,000 unlisted scans, 5,000 public scans and 1,000 searches."
  - q: "Are public scans visible to everyone?"
    a: "Yes. A public scan is visible to everyone and can appear in public search results. Use a private or unlisted scan when the address or page should not be shared widely."
  - q: "What is the difference between public, unlisted and private scans?"
    a: "Public scans are open to everyone. Unlisted scans are not listed in the same public way. Private scans are restricted to your account. Choose the visibility before you submit the address."
  - q: "Can urlscan.io tell me if a link is phishing?"
    a: "It can give a verdict that may mark a page as phishing or malicious. Treat that verdict as strong evidence, not as a final guarantee. Check the screenshot, final address and contacted domains too."
  - q: "What does a scan result show?"
    a: "A result can show a screenshot, the rendered page structure known as the DOM, network requests, contacted domains, certificates, redirects and verdict information."
  - q: "Can I use the free plan for business work?"
    a: "No. The free service is for personal and noncommercial use under its terms. A business or commercial workflow needs a paid plan that allows that use."
  - q: "How much do paid plans cost?"
    a: "Reported prices checked on 12 December 2026 were Automate at $5,000 a year, Professional at $1,250 a month, Enterprise at $2,500 a month and Ultimate at $5,000 a month. Check the official pricing page before you buy."
  - q: "Should I scan a link that contains a password or token?"
    a: "No. Never submit an address that contains a password, private token, personal data or a private reset link. Remove sensitive parts first or do not scan it at all."
  - q: "Is urlscan.io an antivirus program?"
    a: "No. It is a website scanner and sandbox for inspecting what a page does when it loads. It does not clean your computer or replace antivirus protection on your device."
vendor: urlscan GmbH
officialUrl: https://urlscan.io
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [virustotal, guardio, malwarebytes]
kind: tool
---

## Summary

urlscan.io is a website scanner and sandbox. You give it a web address, and it loads the page in a controlled browser instead of your own browser. It records what happened during that visit, including a screenshot, the rendered page structure, requests, contacted domains, certificate details and a verdict about phishing or malicious behaviour. A free account covers personal and noncommercial use, and public scans are visible to everyone.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Loads a website in a sandbox and records what the page does |
| Vendor | urlscan GmbH |
| Free plan | Yes, for personal and noncommercial use |
| Free daily quotas | 50 private scans, 1,000 unlisted scans, 5,000 public scans and 1,000 searches |
| Scan visibility | Public, unlisted or private |
| Result details | Screenshot, DOM, requests, domains, certificates and verdicts |
| Paid plans | Automate, Professional, Enterprise and Ultimate |
| Platforms | Web |
| Official site | https://urlscan.io |
| Facts checked on | 12 December 2026 |

## What is urlscan.io?

urlscan.io describes itself as a sandbox for the web. A sandbox is a controlled place where something can run while you watch it from a safe distance. Here, the thing being watched is a web page. Instead of opening a suspicious link on your laptop or phone, you submit the address and its browser loads the page and records the visit.

That record is the real value. A simple safe or unsafe label rarely tells the whole story. With urlscan.io you can see what the page looked like, where the address landed after redirects, which domains it contacted, what requests it made and which certificates it used. You can also inspect the DOM, the structured form of the page after the browser has built it. 
The verdict adds another layer, and it can mark a page as phishing or malicious. Read it with the evidence beside it. A page can change after a scan or wait for a click before acting, so a clean result is not a promise of safety.

urlscan.io is not an antivirus program and does not clean an infected device. Its job is to inspect an address and give you a record you can study and share.

## Features

1. **Sandboxed page loading.** The page loads in a controlled browser, so you can inspect a suspicious address without opening it in your own browser first.
2. **Screenshot and DOM capture.** Results can show how the page looked and the rendered structure behind it, which helps spot fake brands and login forms.
3. **Request and domain records.** The scan records requests and contacted domains, so hidden redirects and unusual outside calls become easier to see.
4. **Certificate details.** Certificate information helps you check the connection and whether details match the site the page claims to be.
5. **Phishing and malicious verdicts.** Verdicts flag pages that look harmful. Read them with the screenshot and domain list, not on their own.
6. **Public, unlisted and private scans.** You choose visibility before submitting. Public scans are visible to everyone, while private scans stay restricted to your account.

## Use cases

1. **Checking a suspicious email link.** A message claims to be from a bank. The scan screenshot shows a copied login page on an unrelated domain.
2. **Investigating a text message scam.** A message promises a parcel update. The scan shows where the link really goes and which domains load behind it.
3. **Reviewing a fake shop.** A store offers very low prices. The record helps check the page, contacted domains and verdict before payment details are entered.
4. **Triage for a security team.** An analyst receives many reported links. Each result gives a first record with a screenshot and domains for the next step.
5. **Studying a phishing campaign.** Shared domains, certificates and page structure across scans can show that several pages belong to one campaign.
6. **Checking a redirect chain.** A short link hides its destination. The scan follows the visit and shows where the browser ended up.
7. **Verifying your own website.** A site owner scans a public page to see which outside domains it contacts and whether any request is unexpected.
8. **Teaching link safety.** A teacher uses a public result in a lesson so students can see a fake page and learn why the domain matters.

## Best for

1. **Careful everyday users.** Anyone who receives odd links can check one before clicking, within personal and noncommercial free use.
2. **Security analysts.** The detailed record suits first checks, evidence gathering and comparison across related phishing pages.
3. **Researchers and journalists.** Screenshots, domains and certificates help document what a page did at scan time.
4. **Website owners.** A scan can reveal outside requests and redirects on a public page that the owner did not expect.

## How to use urlscan.io

1. **Copy the link without opening it.** Copy the address from the message or page. Do not click it first to see where it goes.
2. **Remove anything sensitive.** Check for passwords, tokens, personal data or private reset details. If those are present, do not submit the full address.
3. **Choose the visibility.** Pick public only when everyone may see the result. Pick unlisted or private when the address should not be shared widely.
4. **Submit the scan and wait.** The controlled browser loads the page and builds the record. Let it finish before you judge it.
5. **Read the evidence in order.** Start with the verdict, then check the screenshot, final address, contacted domains, requests and certificates.

## How to get the best results

1. **Search before you scan again.** A recent public result may already exist. Searching first saves quota and may show useful history.
2. **Use private scans for sensitive work.** Public scans are visible to everyone. If an address reveals a client or private system, keep it private or do not scan it.
3. **Compare the claim with the domain.** A page can copy a famous logo in seconds. The domain and certificate deserve more trust than the design.
4. **Scan again when timing matters.** Phishing pages change fast. A result from last week may not describe the page today.
5. **Keep notes with the result.** Record who sent the link, when it arrived and what the scan showed, in case the case is reviewed later.

## Prompts to try

Use these prompts with your notes after a scan, replacing the bracketed parts.

1. **Explain the verdict.** "Explain this scan result in plain words. Verdict: [verdict]. Final domain: [domain]. Contacted domains: [list]. Say what looks normal and what looks suspicious."
2. **Write a warning for staff.** "Write a short warning about a phishing link. The page copied [brand] and used the domain [domain]. Tell staff not to click and to report similar messages."
3. **Compare two scans.** "Compare these scan results. First domain: [domain]. Second domain: [domain]. Shared contacted domains: [list]. List signs that the pages may be related."
4. **Make a checklist from evidence.** "Turn these scan details into a checklist for blocking and reporting: [details]. Include the domain, final address and related domains."

## Pros and cons

**Pros:** urlscan.io shows evidence, not just a label. The screenshot, DOM, requests, domains and certificates make a result easy to study and share. A free account covers personal checks with generous public scan quotas. Visibility choices keep sensitive scans away from public view, and phishing or malicious verdicts give a clear starting point.

**Cons:** Public scans are visible to everyone, so a careless submission can expose a sensitive address. Free use is personal and noncommercial only. Paid plans are priced for organisations, not casual buyers. A scan is one visit, so a changing page may look cleaner than it is.

## Pricing

Prices were checked on 12 December 2026. Read the official pricing page before you buy, because plans and quotas can change.

Free costs $0 for personal and noncommercial use. Reported daily quotas for a free account are 50 private scans, 1,000 unlisted scans, 5,000 public scans and 1,000 searches. It is not a free business plan.

Automate was reported at $5,000 a year. Professional was reported at $1,250 a month. Enterprise was reported at $2,500 a month. Ultimate was reported at $5,000 a month. These are organisation level prices for higher volume and commercial use.

## Responsible use

Never submit an address that contains a password, private token, personal data or a private account reset link. A public scan is visible to everyone, and even a private scan is not a place to store secrets. When in doubt, remove the sensitive part or do not scan the address.

Respect the free plan terms. If your employer, clients or a commercial product depend on the scans, use a paid plan that allows that use. A verdict can be wrong, so check the evidence before you accuse a person or business. If a link already led to a password entry or payment, change the password and contact the bank or service involved.

## urlscan.io vs alternatives

**VirusTotal** checks files, addresses and domains against many security engines and blocklists. It is often the faster first opinion when you want many verdicts at once. urlscan.io is stronger when you want to see what one page did in a browser, with a screenshot and request record.

**Guardio** works in the browser and aims to block scams and phishing while you surf. urlscan.io does not sit in your browser; it inspects an address when asked and gives a deeper record.

**Malwarebytes** protects devices against malware and offers browser protection against malicious pages and scams. urlscan.io will not clean a device, but it can explain a suspicious page before anyone visits it.

### Compare at a glance

| Feature | urlscan.io | VirusTotal | Guardio | Malwarebytes |
| --- | --- | --- | --- | --- |
| Main job | Inspect what a page does in a sandbox | Check items against many engines and blocklists | Block scams and phishing in the browser | Protect devices and browsing from malware and scams |
| Free option | Yes, personal and noncommercial use | Yes | Yes, limited | Browser Guard is free |
| Screenshot and DOM | Yes | Limited page detail | No scan record focus | No scan record focus |
| Best for | Evidence about one suspicious page | Many opinions on a file or address | Everyday browsing protection | Device protection and cleanup |
| Paid focus | High volume and commercial scanning | Advanced intelligence services | Consumer protection plans | Consumer and business security plans |

## Watch: urlscan.io in action

No verified video is included on this page. See https://urlscan.io for the scanner and documentation.

## Frequently asked questions

Rendered from the frontmatter by the template, with ten questions and answers.

## Source

Checked on 12 December 2026 against https://urlscan.io and its reported plan details.
