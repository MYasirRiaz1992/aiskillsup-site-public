---
id: AIT-0796
title: Sublime Security
slug: sublime-security
description: "Sublime Security is AI email security with transparent editable detections and agents that triage threats. Core is free for 100 mailboxes."
category: ai-security-tools
subcategory: "Email Security"
topics: [email security, phishing, ai agents]
entities: [sublime security]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Sublime Security free?"
    a: "Yes. The Core plan is free for the first 100 mailboxes on Sublime Cloud, with essential protection and standard actions."
  - q: "How much does Sublime Security cost?"
    a: "Core is free up to 100 mailboxes. Enterprise is priced by quote, so ask for pricing at your mailbox count."
  - q: "What does Sublime Security catch?"
    a: "Phishing, business email compromise, vendor compromise, spam, email bombing and other email borne threats."
  - q: "How is Sublime deployed?"
    a: "Through an API connection to Google Workspace or Microsoft 365, with no MX record changes."
  - q: "What are ASA and ADE?"
    a: "ASA is the Autonomous Security Analyst that triages threats. ADE is the Autonomous Detection Engineer that writes new detections."
  - q: "Can I edit the detections?"
    a: "Yes. Detections are written in a readable query language that teams can inspect, copy and change."
  - q: "Is free self hosting available?"
    a: "No. Free self hosted Sublime has been retired. The free route is Sublime Cloud for the first 100 mailboxes."
  - q: "Does Sublime replace my email provider filters?"
    a: "It adds a detection and response layer over Google Workspace or Microsoft 365. Keep your provider protections on as well."
  - q: "Who is Sublime best for?"
    a: "Small organisations that fit the free tier, and security teams that want transparent detections and agent triage."
  - q: "What should I test in a pilot?"
    a: "Attack catch rate, false positives, verdict quality and analyst time saved, on your own real mail."
vendor: Sublime Security
officialUrl: https://sublime.security
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-12
alternatives: [malwarebytes, avast, wordfence]
kind: tool
---

## Summary

Sublime Security is an AI email security platform that catches phishing, business email compromise, vendor compromise and spam. Its detections are transparent and editable, and AI agents triage reported mail and write new detections. The Core plan is free for the first 100 mailboxes, and Enterprise is priced by quote.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Sublime Security is an AI email security platform that catches phishing, business email compromise, vendor compromise and spam. |
| Vendor | Sublime Security |
| Free plan | Yes, Core free for first 100 mailboxes |
| Paid plans | Enterprise by quote |
| Category | ai-security-tools |
| Subcategory | Email Security |
| Platforms | web, api |
| Official site | https://sublime.security |
| Facts checked on | 12 December 2026 |

## What is Sublime Security?

Most email security products are black boxes. A message is flagged or delivered, and the security team cannot see why. Sublime takes the opposite approach. Every detection is written in its Message Query Language, so teams can read, copy and change the logic that protects their mailboxes.

On top of those rules sit two AI agents. The Autonomous Security Analyst triages threats and reported messages, and the Autonomous Detection Engineer writes new detections for emerging attacks. Sublime says agents triage in seconds and write detections in hours, and every verdict shows its reasoning. Treat those as vendor claims and test them on your own mail.

Deployment is through an API connection to Google Workspace or Microsoft 365, with no MX record changes. The free Core plan covers the first 100 mailboxes with essential protection and standard actions such as trash and move to spam. Enterprise adds quarantine actions, warning banners, backtesting, premium support and the full agent set, at a quoted price.

## Features

1. **Transparent detections.** Detection logic is readable and editable, so a team can see exactly why a message was flagged and tune rules to its own environment instead of trusting a hidden score.
2. **Autonomous Security Analyst.** The ASA agent triages reported and detected threats, clearing abuse mailbox backlogs and explaining each verdict for the analyst who reviews it.
3. **Autonomous Detection Engineer.** The ADE agent writes new detections for emerging threats, which a human can review before they protect the whole organisation.
4. **Business email compromise defence.** Behavioural signals and sender profiles help catch impersonation and vendor compromise, the attacks that carry no malicious attachment or link to scan.
5. **API deployment.** Sublime connects to Google Workspace or Microsoft 365 through APIs, with no MX changes and no mail flow redesign. Cloud and self hosted options are listed for Enterprise.
6. **Remediation actions.** Standard actions trash or move messages to spam on Core. Enterprise adds quarantine, quarantine and release, warning banners and malicious calendar event removal.

## Use cases

1. **Small team protection.** A 40 person company protects every mailbox on the free Core plan and reviews flagged mail each morning.
2. **Phishing triage.** A security analyst lets the ASA agent clear user reported phishing, then spot checks the verdicts.
3. **Vendor compromise watch.** A finance team gets alerted when a supplier mailbox starts sending unusual payment requests.
4. **Detection tuning.** An engineer edits a rule that flags legitimate invoices, without waiting for a vendor update.
5. **Threat hunting.** A team searches past mail for a new campaign pattern and removes every matching message at once.
6. **Executive impersonation.** Messages pretending to be the chief executive are caught by behaviour signals, not just by domain checks.
7. **Email bombing defence.** A flood of subscription mail used to hide a real attack is detected and contained.
8. **Compliance evidence.** A team shows auditors readable detection logic and verdict reasons instead of a vendor score.

## Best for

1. **Small organisations.** Core is free for 100 mailboxes, which covers many small companies in full.
2. **Security teams that want control.** Editable detections suit teams who refuse black box verdicts.
3. **Google Workspace and Microsoft 365 shops.** API deployment avoids MX changes and gateway projects.
4. **Lean analyst teams.** Agent triage cuts the manual work of reported phishing queues.

## How to use Sublime Security

1. **Start a free Core account.** Sign up for Sublime Cloud and connect Google Workspace or Microsoft 365 with admin approval.
2. **Protect a test group first.** Begin with a small set of mailboxes and watch what gets flagged before you cover everyone.
3. **Review verdicts daily.** Read the reasoning on flagged mail, release false positives and note patterns worth a custom rule.
4. **Tune one rule at a time.** Edit detections carefully and watch the effect, rather than changing many rules at once.
5. **Decide on Enterprise.** If you need quarantine actions, backtesting or the full agents, ask for a quote at your mailbox count.

## How to get the best results

1. **Feed it your real mail.** Behavioural detection learns from your senders and patterns. A pilot on real mailboxes tells you more than any demo.
2. **Watch false positives early.** The first weeks decide whether staff trust the system. Release good mail fast and tune the rules that caught it.
3. **Keep a human on verdicts.** Agents triage at speed, but a person should review high impact actions such as releasing quarantined payment mail.
4. **Write rules for your risks.** Add detections for your suppliers, executives and payment processes, the targets attackers actually use.
5. **Measure before you upgrade.** Count attacks caught, false positives and analyst time saved on Core, then judge the Enterprise quote against those numbers.

## Prompts to try

These four prompts are ready to paste into an AI assistant or adapt as briefs. Replace the bracketed parts with your own details.

1. **Explain a verdict.** "Explain in plain words why this email was flagged and what a user should do next: [paste headers and body]."
2. **Draft a detection.** "Write a detection rule idea for invoices that change bank details, listing the signals to check." Use it as a starting point, then test in Sublime.
3. **Train staff.** "Write a short staff note on spotting vendor impersonation emails, with three checks before paying an invoice."
4. **Summarise a campaign.** "Summarise these flagged messages into one incident note with sender, lure and affected mailboxes: [paste list]."

## Pros and cons

**Pros:** a genuinely free Core plan for 100 mailboxes, transparent editable detections, AI agents for triage and detection writing, and API deployment with no MX changes.

**Cons:** Enterprise pricing is quote only, so the jump from free is hard to budget. The product assumes some security skill to get full value from editable rules. Free self hosting has been retired, so the free route is Sublime Cloud.

## Pricing

Prices checked 12 December 2026. Confirm current terms on the official site before you pay, because plans change.

- Core is free for the first 100 mailboxes, with essential protection, the detection engine and standard actions such as trash and move to spam or junk.
- Enterprise is priced by quote and adds autonomous protection, quarantine actions, warning banners, backtesting, advanced controls, premium support and integrations.
- Add ons listed on the official plans page include Email DLP and tailored phishing simulations and training, both for Enterprise customers.
- Confirm current plan boundaries on the official site before you rely on the free tier, because packaging changes.

## Responsible use

Email security tools read mail, so tell staff what is scanned and why, and limit who can read flagged messages. Keep human review on actions that release or delete important mail. No email tool catches everything, so keep backups, multifactor authentication and payment verification habits in place.

## Sublime Security vs alternatives

**Malwarebytes.** Malwarebytes protects devices against malware and scams, including checks on texts and links. Sublime protects the mailbox itself and gives security teams editable detection logic.

**Avast.** Avast is free antivirus with scam checks for messages and links on personal devices. Sublime is built for company mailboxes in Google Workspace or Microsoft 365.

**Wordfence.** Wordfence secures WordPress sites with a firewall and malware scanner. Sublime secures email, so the two tools cover different attack paths and can sit side by side.

### Compare at a glance

| Feature | Sublime Security | Malwarebytes | Avast | Wordfence |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 100 mailboxes | Check official site | Check official site | Check official site |
| Paid plans | Enterprise by quote | Check official site | Check official site | Check official site |
| Best for | Company email security | Device protection | Personal antivirus | WordPress security |
| Editable detections | Yes | No | No | Check official site |
| AI agents | Yes, ASA and ADE | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: Sublime Security in action

No video length was verified for this page, so no video is embedded here. Start with the official site and its product tour or documentation: https://sublime.security

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, main features, limits and who it suits best.

## Source

Facts checked 12 December 2026 on the official Sublime plans page and official blog guidance on the free Core plan, cross checked against December 2026 readings of the official pricing page. Enterprise prices are not published: https://sublime.security
