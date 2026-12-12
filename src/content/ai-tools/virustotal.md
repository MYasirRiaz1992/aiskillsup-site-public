---
id: AIT-0572
title: VirusTotal
slug: virustotal
description: "VirusTotal checks files, links and domains against more than 70 security engines, with AI summaries and a free community tier."
category: ai-security-tools
subcategory: Threat Analysis
topics: [security, malware, threat intelligence]
entities: [virustotal, google]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is VirusTotal free?"
    a: "Yes, for community and non commercial use. Web checks are free, and the public API allows 500 requests a day within its terms."
  - q: "Who owns VirusTotal?"
    a: "Google owns VirusTotal. Its Code Insight AI is based on Google Gemini."
  - q: "How many engines check a file?"
    a: "More than 70 antivirus engines and blocklists contribute verdicts to a report."
  - q: "What is Code Insight?"
    a: "It is the AI feature that summarises what a script or file does in plain language, helping analysts judge samples faster."
  - q: "Are my uploads private?"
    a: "No, not on the free tier. Submissions are shared with the community and partners, so never upload private files. Private scanning is a paid feature."
  - q: "Can I use the free API in my product?"
    a: "No. The public API is for non commercial use with quotas. Commercial use needs a paid licence."
  - q: "Does a clean report mean a file is safe?"
    a: "No. New malware may not be detected yet. A clean report lowers risk but never removes it."
  - q: "What can I check besides files?"
    a: "Web addresses, domains, IP addresses and file hashes, with reputation and relationship details."
  - q: "How much do paid tiers cost?"
    a: "Full paid pricing is not published. Premium and Intelligence tiers are quoted by sales based on use and volume."
  - q: "Should I open a flagged file to check?"
    a: "No. Delete it, warn anyone who received it, and contact your IT team if it was opened."
vendor: Google
officialUrl: https://www.virustotal.com
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [aikido-security, semgrep, socket]
kind: tool
---

## Summary

VirusTotal checks a suspicious file, link, domain or IP address against more than 70 antivirus engines and blocklists in one report. Its Code Insight AI explains what a script does in plain words. Community use is free for non commercial work, and paid tiers add private scanning and higher limits through sales.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Checks files, links, domains and IPs against 70 plus security engines |
| Vendor | Google |
| Free plan | Yes, Community tier for non commercial use |
| Paid plans from | Not published in full, contact sales |
| AI feature | Code Insight plain language summaries of scripts and files |
| Platforms | Web and API |

## What is VirusTotal?

VirusTotal answers a simple question fast: has anyone seen this file or link before, and did they judge it harmful? You upload a file or paste a link, and the report shows verdicts from more than 70 engines side by side.

That breadth is the point. One engine can miss new malware or flag a safe file by mistake. A report where most engines agree gives you a far better first judgement, and the details show file behaviour, contacted domains and related samples for deeper work.

Code Insight is the AI layer. Built on Google Gemini, it reads scripts and similar files and writes a plain language summary of what the code does, which helps a busy analyst decide whether a sample deserves a closer look.

## Features

1. **File scanning.** Upload a file or search by its hash to see engine verdicts, behaviour details and related samples.
2. **Link and domain checks.** Paste a web address, domain or IP to see blocklist verdicts and reputation signals.
3. **Code Insight AI.** AI summaries explain what a script or document appears to do, in words a non specialist can follow.
4. **Community comments.** Analysts share notes and votes on samples, adding context that raw verdicts lack.
5. **Public API.** A free API key allows limited lookups for personal and research use, within daily quotas.
6. **Hunting and intelligence.** Paid tiers add advanced search, YARA hunting, sample downloads and private scanning.

## Use cases

1. **Checking an email attachment.** A worker uploads a strange invoice file and sees most engines flag it before opening anything.
2. **Vetting a download.** Before installing a tool from an unknown site, a user checks the file hash and link first.
3. **Triaging alerts.** An analyst pastes a hash from a security alert and gets a verdict in seconds instead of starting from zero.
4. **Investigating a domain.** A team checks a lookalike domain from a phishing email to see blocklist status and related infrastructure.
5. **Learning malware analysis.** Students study real samples and AI summaries to understand how malicious scripts behave.
6. **Checking a script.** A developer reviews a PowerShell script from the internet and reads the Code Insight summary before running it.
7. **Enriching automation.** Paid API access feeds verdicts into security tools so alerts arrive with context attached.
8. **Verifying a false alarm.** When one product flags a safe file, a broad report shows whether other engines agree.

## Best for

1. **Everyday users.** A free check before opening a suspicious file or link is better than guessing.
2. **Security analysts.** Fast first verdicts and a huge sample corpus speed up triage and investigations.
3. **Small IT teams.** Community checks cover occasional incidents without buying a full threat platform.
4. **Researchers and students.** Public reports, comments and AI summaries make real samples easier to study.

## How to use VirusTotal

1. **Open VirusTotal.** Go to the site. Basic checks need no account, and a free community account adds API access.
2. **Upload or search.** Upload the file, or paste the link, domain, IP or file hash you want checked.
3. **Read the verdicts.** Look at how many engines flag it and how strong the agreement is, not just the headline count.
4. **Read the AI summary.** For scripts and documents, read the Code Insight summary to understand behaviour in plain words.
5. **Act with care.** If verdicts are bad, do not open the file. Delete it, warn others who received it, and tell your IT team.

## How to get the best results

1. **Remember uploads are shared.** Free submissions are visible to the community and partners. Never upload private or customer files.
2. **A clean report is not a guarantee.** New malware can pass every engine on day one. Treat unknown files with care even after a clean check.
3. **Check the hash first.** Searching by hash avoids uploading the file itself when someone may have submitted it already.
4. **Read behaviour, not just counts.** Contacted domains and dropped files often tell you more than the detection ratio.
5. **Respect the free limits.** The public API is for non commercial use with quotas. Commercial use needs a paid licence.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details, and never paste secrets or private data.

1. **Explain a report.** "Explain this VirusTotal report in plain words and tell me the risk level: [paste summary]." Good for non specialists.
2. **Summarise a script.** "Summarise what this script does and flag anything risky: [paste script]." Good before running unknown code.
3. **Write a warning.** "Write a short warning message to staff about a phishing attachment, calm and clear." Good during an incident.
4. **Compare verdicts.** "These engines disagree on a file. Explain what could cause that and what I should check next: [paste verdicts]." Good for learning.

## Pros and cons

**Pros:** more than 70 engines in one free report, a huge history of samples, fast hash lookups, community context, and AI summaries that make scripts readable.

**Cons:** free submissions are public, so private files must never be uploaded. The free API is non commercial with tight quotas, paid pricing is largely through sales, and a clean report never proves a file is safe.

## Pricing

VirusTotal is free for community use and paid for professional and commercial use. Prices checked 12 December 2026.

- **Community, $0.** Web checks and a public API for non commercial or academic use. The public API is limited to 500 requests a day and 4 a minute.

- **Premium and Intelligence, contact sales.** Higher or unlimited quotas, private scanning, advanced search, hunting, sample downloads and service guarantees. Full prices are not published.

- **VirusTotal AI access.** Agent and API access to reports is offered free within published quotas.

If your use is commercial, ask for a licence quote. Using the free API in a commercial product breaks the terms.

## Responsible use

Never upload private, customer or company files to the free service, because submissions are shared. A clean report does not prove safety, and a flagged file should not be opened to test it. If you already opened a suspicious file, disconnect the device from the network and contact your IT or security team at once.

## VirusTotal vs alternatives

**Aikido Security.** Aikido scans your own code and cloud for flaws you can fix. VirusTotal judges suspicious files and links from outside. They solve different problems and work well together.

**Semgrep.** Semgrep finds unsafe patterns in code you write. VirusTotal tells you whether a file someone sent you is known to be harmful.

**Socket.** Socket blocks risky open source packages in your build. VirusTotal is the quick check for attachments, downloads and links.

### Compare at a glance

| Feature | VirusTotal | Aikido Security | Semgrep | Socket |
| --- | --- | --- | --- | --- |
| Free plan | Yes, community | Yes | Yes | Yes |
| Paid plans from | Contact sales | Check official site | Check official site | Check official site |
| Best for | Suspicious files and links | Code and cloud scanning | Code rules | Bad packages |
| AI summaries | Yes, Code Insight | Yes | Yes | Limited |
| Private scanning | Paid tiers | Yes | Yes | Yes |

Prices and limits checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: VirusTotal in action

No verified video length was available at checking time, so no video is embedded here. See the product in action on the official site: https://www.virustotal.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits and safe use.

## Source

Facts checked 12 December 2026 against VirusTotal and Google sources, including the official blog description of Code Insight and Crowdsourced AI, and published free API limits of 500 requests a day and 4 a minute for non commercial use. Paid prices are not fully published, so re-check before buying: https://www.virustotal.com
