---
id: AIT-2445
title: PhishTank
slug: phishtank
description: "PhishTank is a free community clearinghouse for phishing links, run by Cisco Talos. Search, submit and verify reported links, or use its free API."
category: ai-security-tools
subcategory: URL and Phishing Analysis
topics: [phishing, url-analysis, threat-hunting, web-security]
entities: [phishtank, cisco-talos, virustotal, urlscan-io, abuseipdb]
priority: P1
status: published
datePublished: 2026-12-23
dateModified: 2026-12-23
factsCheckedOn: 2026-12-23
author: muhammad-yasir-riaz
faq:
  - q: "What is PhishTank?"
    a: "PhishTank is a free community clearinghouse for phishing links. People submit suspected phishing addresses, other members verify them, and the results can be searched by anyone."
  - q: "Who runs PhishTank?"
    a: "PhishTank is operated by Cisco Talos, the threat research team at Cisco. The service itself is free to use."
  - q: "Is PhishTank free?"
    a: "Yes. Searching is free, and the API and data downloads are free as well. Downloads come in XML, CSV and JSON formats and are refreshed hourly."
  - q: "Do I need an account to use PhishTank?"
    a: "You can search without an account. You do need an account to submit a suspected phishing link and to verify links that other people have submitted."
  - q: "What does verified mean on PhishTank?"
    a: "It means community members have reviewed a submitted link and judged it to be a real phishing page. Verification is a human community process, so a new submission may sit unverified for a while."
  - q: "If a link is not listed on PhishTank, is it safe?"
    a: "No. An unlisted link is not a guarantee of safety. It may be too new to have been reported, or nobody may have submitted it yet. Treat an empty result as no evidence, not as proof."
  - q: "Can PhishTank list a good link by mistake?"
    a: "Yes. False positives can happen when a link is submitted or verified in error. Before you block a partner or a supplier on the strength of a listing, check the record and confirm with a second source."
  - q: "Is PhishTank an antivirus tool?"
    a: "No. PhishTank does not scan your computer, remove malware or block pages in your browser. It is a shared list and checking service for phishing links, which other tools and people can consult."
  - q: "How can developers use PhishTank data?"
    a: "Through the free API, or through the hourly downloads in XML, CSV and JSON. A team can check addresses against the data inside its own mail filters, help desk tools or warning pages."
  - q: "Is PhishTank an AI tool?"
    a: "Not at its core. It is a community reporting and verification service for phishing links. It sits in this directory because security teams use it in phishing work, often next to AI tools."
vendor: Cisco Talos
officialUrl: https://www.phishtank.com
pricing:
  free: true
  from: 0
  currency: USD
platforms: [web]
alternatives: [virustotal, urlscan-io, abuseipdb]
kind: tool
---

## Summary

PhishTank is a free community clearinghouse for phishing links, operated by Cisco Talos. Anyone can search it to see whether a suspicious address has been reported and verified as phishing. Members with an account can submit new suspected links and verify the submissions of others. Developers get a free API and free hourly downloads in XML, CSV and JSON. It is not an antivirus tool, and a link that is not listed is not guaranteed safe. AI is not its core. People and shared reports are.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Collects, verifies and shares reports of phishing links |
| Operated by | Cisco Talos |
| Price | Free, including the API and downloads |
| Account needed | Only to submit and verify links, not to search |
| Downloads | XML, CSV and JSON, refreshed hourly |
| Antivirus tool | No |
| Platforms | Web |
| Official site | https://www.phishtank.com |
| Facts checked on | 23 December 2026 |

## What is PhishTank?

PhishTank is a shared pool of knowledge about phishing pages. A phishing page copies a trusted site, such as a bank or a mail sign in page, and tricks people into typing their password or card details. One person who spots such a page can warn everyone else by reporting it. PhishTank is where those reports gather.

The flow is simple. A member submits a suspected phishing address. Other members look at the submission and vote on whether it really is phishing. A link that passes this community check is marked verified. Anyone can then search the database and see the result, along with the record of the submission.

That community model is the strength and the limit of the service. Reports arrive from people all over the world who see real attacks in their own inboxes. At the same time, a brand new phishing page may exist for hours before anyone reports it, and a submission may wait before enough members verify it.

Be clear about what it is not. It is not an antivirus program. It does not sit in your browser and block pages for you. It does not scan files or clean an infected computer. It answers one question well: has this address been reported and verified as phishing? What you do with that answer is up to you and your other tools.

It is also not an AI tool at its core. The judgement comes from community members and the Cisco Talos team that operates the service. Security teams still use it beside AI tools, because a verified list of bad links is exactly the kind of ground truth that filters and models need.

## Features

1. **Search.** Anyone can search the database for a suspicious address and see whether it has been reported and verified, with no account and no cost.
2. **Submit.** Members can submit suspected phishing links they receive, so one report can protect many other people.
3. **Verify.** Members review the submissions of others and judge whether each one is truly phishing. This human check keeps casual mistakes from becoming verified listings.
4. **Free API.** Developers can check addresses against PhishTank data from inside their own systems, at no cost.
5. **Hourly downloads.** The full data is offered as downloads in XML, CSV and JSON, refreshed hourly, for teams that want a local copy.
6. **Operated by Cisco Talos.** A known threat research team runs the service, which gives the community process a stable home.

## Use cases

1. **Checking a strange message link.** A worker gets a delivery notice with an odd address. A quick search shows whether that address is already a verified phishing link.
2. **Answering a staff report.** A help desk receives a reported message. Checking the link on PhishTank helps decide whether to warn all staff at once.
3. **Warning others about a new attack.** You spot a fake sign in page in your inbox. Submitting it lets the community verify it and warn people you will never meet.
4. **Feeding a mail filter.** A team pulls the hourly download into its own filtering rules, so known phishing addresses are caught before they reach inboxes.
5. **Checking links inside an app.** A developer uses the free API to test addresses that users post, and flags the ones that match verified phishing records.
6. **Training staff.** A trainer shows real verified examples from the database in a lesson, so staff learn what current phishing pages look like.
7. **Confirming a takedown.** After reporting a phishing page to its host, a team searches PhishTank later to see the record and confirm the page is known.
8. **Building a block list.** A small business without a big security budget uses the free downloads as one source for its own list of addresses to block.

## Best for

1. **Security and IT staff.** They get a fast, free answer on a reported link, backed by community verification.
2. **Help desk teams.** They can check the link in a staff report in seconds and decide on a warning with evidence in hand.
3. **Developers and small teams.** The free API and hourly downloads let them add phishing checks to their own tools without a contract.
4. **Careful home users.** Anyone can search a suspicious address for free before deciding what to do with a strange message.

## How to use PhishTank

1. **Open the official site.** Go to https://www.phishtank.com. Searching needs no account, so you can check a link right away.
2. **Copy the address without clicking it.** Take the full address from the message with care. Do not open the link itself to find out where it goes.
3. **Search the address.** Paste it into the search and read the result. Note whether it is listed, and whether it is verified or still waiting for review.
4. **Create an account to take part.** If you want to submit a suspected link or verify the submissions of others, register first. Both actions need an account.
5. **Act on what you find.** Warn the people who received the link, delete the message, and report the page through the right channels. Keep a note of the address and the date.

## How to get the best results

1. **Search the exact address.** Small changes can point to a different page. Copy the address in full and check it before you search.
2. **Read the status, not just the listing.** A verified record carries more weight than a fresh submission that nobody has reviewed yet. The record tells you which you have.
3. **Treat an empty result with care.** No listing means no report, not proof of safety. A new phishing page may simply be unreported. Stay suspicious of the message itself.
4. **Use a second source for big calls.** Before you block a supplier or clear a link for staff, confirm with another trusted source. Listings can be wrong, and false positives do happen.
5. **Submit what you find.** The database is only as good as its reports. If you confirm a phishing page, submit it so the next person gets a warning in time.

## Prompts to try

PhishTank is not a chatbot, so these prompts are for planning your check with an AI assistant or a colleague. Never paste a password, a private token or a personal link into a prompt. Describe the message in general words instead.

1. **Plan the check.** "I received a message that claims to be from [company] with a link I do not trust. List the signs I should compare between the message address and the real company address, without opening the link."
2. **Read a result.** "A link search shows the address was submitted but not yet verified. Explain in plain words what that status means and what I should do while I wait."
3. **Write a staff warning.** "Write a short warning for staff about a fake [company] sign in page. Tell them not to click, how to report the message and where to get help. Keep it calm and plain."
4. **Plan a filter rule.** "My team downloads a list of verified phishing addresses every hour. Suggest simple rules for using that list in a mail filter, and warn me about false positives."

## Pros and cons

**Pros:** it is free in full, including search, the API and the hourly downloads in XML, CSV and JSON. Community verification means a verified listing has passed human review, not just one report. Cisco Talos operates the service, so it has a stable and known home. Searching needs no account, which makes a quick check easy for anyone.

**Cons:** an unlisted link is not a guarantee of safety, because new phishing pages take time to be reported and verified. False positives can happen, so a listing alone should not end a business relationship. It is not an antivirus tool and will not block anything for you by itself. Submitting and verifying need an account, and the quality of the data depends on the community showing up. It is also not an AI tool at its core.

## Pricing

PhishTank is free. There is no paid tier to compare and no card to enter. Searching is free with no account. Submitting and verifying are free with an account. The API is free, and the data downloads in XML, CSV and JSON are free and refreshed hourly.

| Use | Price | Main points |
| --- | --- | --- |
| Search | $0 | No account needed. Check whether an address is reported and verified |
| Submit and verify | $0 | Account required. Report suspected links and review the reports of others |
| API | $0 | Check addresses from inside your own systems |
| Downloads | $0 | XML, CSV and JSON, refreshed hourly, for a local copy of the data |

Free here means free as a community service operated by Cisco Talos. Read the terms on the official site before you build a product on the data, and respect any limits the service sets for heavy use.

## Responsible use

Submit only links you honestly believe are phishing. A false report can harm a real business and waste the time of the members who verify submissions. When you verify, look at the evidence with care and vote on what the page does, not on how it looks at first glance.

Use listings fairly. A verified record is strong evidence, but false positives exist. Before you block a partner, check the record and confirm with a second source. Never submit an address that contains a password, a private token or personal details. When you find a live phishing page, warn the people at risk and report it through the right channels as well.

## PhishTank vs alternatives

**VirusTotal** checks files and addresses against many security engines and a large history of past results. It is strong when you want many opinions on one address or file. PhishTank is narrower and deeper on one question: has this link been reported and verified as phishing by the community?

**urlscan.io** loads a suspicious address in a real browser and records the visit, with a screenshot, requests and redirects. It shows you the page itself. PhishTank tells you what the community has already judged about the address. The two pair well: one for evidence, one for the verdict of record.

**AbuseIPDB** collects reports about abusive internet addresses, such as servers that scan or attack other systems. That is about the machine behind an address. PhishTank is about the phishing page at the end of a link. A team may check both.

### Compare at a glance

| Feature | PhishTank | VirusTotal | urlscan.io | AbuseIPDB |
| --- | --- | --- | --- | --- |
| Main job | Community clearinghouse for phishing links | Check files and addresses with many engines | Open a page in a real browser and record the visit | Collect reports of abusive internet addresses |
| Community verification | Yes | No | No | Reports from users |
| Free API and downloads | Yes, hourly in XML, CSV and JSON | Check official site | Paid plans for API access | Check official site |
| Price | Free | Check official site | Free plan for personal use | Check official site |
| Best for | Checking and reporting phishing links | Many opinions on a file or address | Seeing what a page does | Judging a suspicious server address |

## Watch

No video is listed here, because none was verified for this page. Start with the official site instead and search a harmless address to learn the layout: https://www.phishtank.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free service, the account rules, verification, safety limits, false positives and the API.

## Source

Facts checked on 23 December 2026 against the official PhishTank site, covering the free community clearinghouse model, operation by Cisco Talos, search, submit and verify with an account for the last two, and the free API and hourly XML, CSV and JSON downloads. Check again before you rely on the data: https://www.phishtank.com
