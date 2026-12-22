---
id: AIT-2445
title: urlscan.io
slug: urlscan-io
description: "urlscan.io loads a link in a real browser and records requests, redirects, a screenshot and safety verdicts so you can check a suspicious page."
category: ai-security-tools
subcategory: URL and Phishing Analysis
topics: [phishing, url-analysis, threat-hunting, web-security]
entities: [urlscan.io, virustotal, greynoise, shodan]
priority: P1
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
factsCheckedOn: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "What does urlscan.io do?"
    a: "It loads a web address in a real browser and records what happens. You get a screenshot, the requests the page made, any redirects, page content details and safety verdicts."
  - q: "Is urlscan.io free?"
    a: "Yes, for personal and noncommercial use only. The free plan has daily quotas of 50 private scans, 1,000 unlisted scans, 5,000 public scans, 1,000 searches and 10,000 search results."
  - q: "Can other people see my scan?"
    a: "Yes, if you choose a public scan. Public scans are visible to everyone. Use a private or unlisted scan for anything sensitive, and never scan a link that contains a password or a private token."
  - q: "How much does urlscan.io cost for work?"
    a: "Automate costs $5,000 a year for API access. Professional costs $1,250 a month or $12,500 a year. Enterprise costs $2,500 a month or $25,000 a year. Ultimate costs $5,000 a month or $50,000 a year."
  - q: "Is urlscan.io an AI tool?"
    a: "Not at its core. It is a browser based scanning and search service for web addresses. It sits in this directory because security teams use it for phishing and threat work, often next to AI tools."
  - q: "Does a clean scan mean a page is safe?"
    a: "No. A clean result means nothing bad was seen in that one visit. A page can behave well for the scanner and badly for a real visitor, or it can change later."
  - q: "What is the difference between public, unlisted and private scans?"
    a: "A public scan is visible to everyone. An unlisted scan is not listed in public results but can still be opened by anyone with its link. A private scan is kept for your account only."
  - q: "Can I use the free plan inside my own product?"
    a: "No. The free plan is for personal and noncommercial use only. Commercial use and putting the service inside a product need a paid plan."
  - q: "What does the Professional plan add?"
    a: "It adds threat hunting, data feeds, saved searches, alerts and team seats, with higher limits than the free plan. It costs $1,250 a month or $12,500 a year."
  - q: "Why did two scans of the same link give different results?"
    a: "Pages can change by time, place, device and visitor. Some harmful pages hide from scanners. Always read the scan date and check again before you act."
vendor: urlscan
officialUrl: https://urlscan.io
pricing:
  free: true
  from: 416
  currency: USD
platforms: [web]
alternatives: [virustotal, greynoise, shodan]
kind: tool
---

## Summary

urlscan.io checks a suspicious link without you opening it yourself. It loads the address in a real browser and records the visit. You see a screenshot, every request the page made, each redirect, details from the page content and safety verdicts. There is a free plan for personal use. Paid plans start with Automate at $5,000 a year, shown as $416 a month. It is a security tool first. AI is not its core.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Loads a web address in a real browser and records requests, redirects, a screenshot, page content and verdicts |
| Vendor | urlscan |
| Free plan | Yes, for personal and noncommercial use only, with daily quotas |
| Paid plans from | $5,000 a year for Automate, shown as $416 a month |
| Platforms | Web |
| Official site | https://urlscan.io |
| Facts checked on | 14 December 2026 |

## What is urlscan.io?

urlscan.io is a service for looking at a web page from a safe distance. You give it an address. It opens that address in a real browser on its own systems. It then shows you what the browser saw and did during that visit.

That record is the useful part. A screenshot shows what a visitor would see. The request list shows which servers the page contacted. The redirect chain shows where a short or hidden link really leads. Page content details help you search for words, file names, scripts and other clues. Verdicts sum up whether known bad signs were found.

This matters for phishing. A phishing page often copies a bank or a sign in page, with an address close to the real one. Opening it yourself is risky. A scan gives you evidence first.

You can also search past scans. If a bad page uses a rare script name or a strange server, a search may find other pages with the same clue.

Be clear about what it is not. It is not a chatbot. It does not write text for you. It does not promise that a page is safe. It records one visit, at one time, from one place. A careful reader treats that record as strong evidence, not as a final guarantee.

## Features

1. **Real browser scans.** The service loads the address in a real browser, so scripts run and the page builds much as it would for a visitor. You get a screenshot of the result.
2. **Request and redirect records.** Each scan lists the requests the page made and the path it took to reach the final page. Hidden hops and outside servers become visible.
3. **Page content details.** The scan records details from the loaded page, including its structure and the files it used. These details make later searches possible.
4. **Safety verdicts.** A scan ends with verdicts that flag known bad signs. They help you sort a clear threat from a page that needs a closer human look.
5. **Search across past scans.** You can search earlier results for addresses, words, files and other clues. This is how one bad link can lead you to a family of related pages.
6. **Visibility choices and an API.** Scans can be public, unlisted or private. Paid plans add API access, and higher plans add threat hunting, feeds, saved searches, alerts and seats.

## Use cases

1. **Checking a strange email link.** A worker receives a delivery notice with an odd address. A scan shows the final page before anyone clicks on a work computer.
2. **Reviewing a reported phishing page.** A help desk gets a report from staff. The screenshot and redirect chain confirm whether the page copies a real sign in page.
3. **Tracing a short link.** A short address hides its true home. The redirect record shows each hop and the final address in plain view.
4. **Hunting related pages.** One bad page uses a rare file name. A search for that name finds other pages that may belong to the same campaign.
5. **Checking a new supplier site.** A buyer wants a first look at an unknown shop. A scan shows where the page loads files from and whether verdicts flag it.
6. **Watching a brand name.** A team searches for pages that copy its name or logo text. Saved searches and alerts on paid plans make this a routine job.
7. **Teaching staff about phishing.** A trainer uses a real scan record in a lesson. Staff see the fake page, the true address and the outside servers in one place.
8. **Feeding other security tools.** A paid API plan lets a team send addresses for scanning from its own systems and pull the results back for review.

## Best for

1. **Security and IT staff.** They get fast evidence about a link, with a record they can share, search and act on.
2. **Help desk teams.** They can answer the question staff ask most, which is whether a strange link is real, without opening it first.
3. **Careful home users.** The free plan suits a personal check of a strange message, as long as the scan stays private when it should.
4. **Threat hunters.** Search, feeds, saved searches and alerts on paid plans support steady hunting for related bad pages.

## How to use urlscan.io

1. **Open the official site.** Go to https://urlscan.io and create an account if you want private scans, higher control or a record of your own work.
2. **Paste the address with care.** Copy the full address from the message. Do not click the link in the message itself. Check that the address holds no password or private token.
3. **Choose who can see the scan.** Pick private for anything sensitive. Pick unlisted only when you plan to share the result link. Pick public only when the address is safe for everyone to see.
4. **Read the result in order.** Start with the screenshot and the final address. Then read the verdicts, the redirect chain and the request list. Note any outside server you do not expect.
5. **Act on the evidence.** Warn the people who got the link, block the address where you can and report it through the right channel. Keep the scan link with your notes.

## How to get the best results

1. **Scan the exact address.** Small changes in an address can lead to a different page. Copy it in full, including the part after the main name, and check it before you submit.
2. **Compare with the real site.** Open the known real site in a separate scan or tab. Compare the address, the page words and the servers each page contacts.
3. **Search for one strong clue.** A rare file name, a strange word or an unusual server makes a better search than a common word. Strong clues return fewer false matches.
4. **Read the date and place.** A scan is a record of one visit. Note when it ran. If the page may have changed, run a fresh scan and compare the two records.
5. **Use a second source for big calls.** Before you block a supplier or clear a page for staff, check the address with another trusted source as well. Two views beat one.

## Prompts to try

urlscan.io is not a chatbot, so these prompts are for planning your check with an AI assistant or a colleague. Never paste a sensitive address, a password, a private token or a personal link into a prompt or a public scan. Describe the link in general words instead.

1. **Plan the check.** "I received a message that claims to be from [company]. Give me a short list of signs to compare between the message address and the real company address, without opening the link."
2. **Read a scan record.** "Here is a summary of a scan with names removed. The final address differs from the first address and the page contacts [number] outside servers. What should I check next?"
3. **Write a staff warning.** "Write a short warning for staff about a fake [company] sign in page. Tell them not to click, how to report the message and where to get help. Keep it calm and plain."
4. **Plan a hunt.** "A bad page used a rare file name. List search clues I can try in a scan database to find related pages, from strongest clue to weakest clue, and say why each may help."

## Pros and cons

**Pros:** it opens the page for you in a real browser, so you see the page as a visitor would. The record is rich, with a screenshot, requests, redirects, page details and verdicts in one place. Search across past scans helps you find related pages. The free plan is generous for personal checks, with clear daily quotas.

**Cons:** the free plan is for personal and noncommercial use only, so work use needs a paid plan and the first paid step is steep. A public scan is visible to everyone, which is a real privacy risk if you choose it by habit. A clean scan is not proof that a page is safe. Pages can hide from scanners, change by place or time, or turn bad after your scan. It is also not an AI tool at its core, so do not expect chat or writing help from it.

## Pricing

Prices checked on the official pricing page on 14 December 2026. The free plan is for personal and noncommercial use only. It is not for commercial use and not for putting the service inside a product. Daily free quotas are 50 private scans, 1,000 unlisted scans, 5,000 public scans, 1,000 searches and 10,000 search results.

| Plan | Price | Main points |
| --- | --- | --- |
| Free | $0 | Personal and noncommercial use only. Daily quotas of 50 private, 1,000 unlisted and 5,000 public scans, plus 1,000 searches and 10,000 results |
| Automate | $5,000 a year, shown as $416 a month | API access only. Daily quotas of 2,500 private, 5,000 unlisted and 10,000 public scans |
| Professional | $1,250 a month or $12,500 a year | Threat hunting, feeds, saved searches, alerts and seats, with higher limits |
| Enterprise | $2,500 a month or $25,000 a year | Higher limits and more room for larger teams |
| Ultimate | $5,000 a month or $50,000 a year | The highest tier for the largest needs |

Paid plans offer a 30 day trial. There is no small monthly plan for a solo worker. Paid work means a jump from free personal use to $5,000 a year for API access, or $1,250 a month for Professional.

## Responsible use

Treat every scan as a record that may be seen by others. Public scans are visible to everyone. Never submit an address that contains a password, a private token, a reset link or personal details. Use a private scan for sensitive work, and think before you share an unlisted result link, since anyone with that link can open it.

Use the evidence fairly. A verdict is a sign, not a court ruling. Before you block a partner, check the record with care. Do not probe sites you have no right to test. When you find a live phishing page, report it and warn the people at risk. Keep notes with dates, addresses and scan links.

## urlscan.io vs alternatives

**VirusTotal** checks files and addresses against many security engines and a large history of past results. It is strong when you want many opinions on one address or file. urlscan.io is stronger when you want to see the page itself, with a screenshot, requests and redirects from a real browser visit.

**GreyNoise** focuses on internet wide scanning noise. It helps teams tell mass background probing from a focused attack on their own systems. That is a different job from opening one suspicious page. urlscan.io fits the single link question. GreyNoise fits the question of who is scanning everyone.

**Shodan** searches devices and services exposed on the internet. It shows what a server offers to the world and how it is set up. urlscan.io shows what a web page does in a browser. A team may use both, one for the server and one for the page.

### Compare at a glance

| Feature | urlscan.io | VirusTotal | GreyNoise | Shodan |
| --- | --- | --- | --- | --- |
| Main job | Open a page in a real browser and record the visit | Check files and addresses with many engines | Sort mass scanning noise from focused attacks | Search exposed devices and services |
| Screenshot of the page | Yes | No | No | No |
| Request and redirect record | Yes | Limited | No | No |
| Free plan | Yes, personal use only | Yes | Check official site | Check official site |
| Paid plans from | $5,000 a year | Check official site | Check official site | Check official site |
| Best for | Checking and hunting suspicious pages | Many opinions on a file or address | Cutting alert noise | Finding exposed systems |

## Watch

No video is listed here, because none was verified for this page. Start with the official site instead and run a private scan of a harmless address to learn the layout: https://urlscan.io

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, quotas, scan visibility, prices, safety limits and the Professional plan.

## Source

Facts and prices checked on 14 December 2026 against the official urlscan.io site and its pricing page. Check again before you pay: https://urlscan.io
