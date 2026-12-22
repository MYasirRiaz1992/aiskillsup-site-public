---
id: AIT-2470
title: GoPhish
slug: gophish
description: "GoPhish is a free open source framework for authorised phishing simulations, with templates, landing pages, target groups and campaign results."
category: ai-security-tools
subcategory: Phishing Simulation
topics: [phishing, security-awareness, simulation, red-team]
entities: [gophish, knowbe4, proofpoint, huntress]
priority: P1
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
factsCheckedOn: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "Is GoPhish free?"
    a: "Yes. It is free and open source under the MIT licence, with no paid edition. You pay for hosting, a sending domain and staff time."
  - q: "Is GoPhish an AI tool?"
    a: "No. It is a phishing simulation framework. It sits in this directory because security teams use it for awareness work, often next to AI tools."
  - q: "What does GoPhish track?"
    a: "It tracks emails sent, opens, clicks and submitted form data for each recipient, and shows results in a dashboard with export options."
  - q: "Do I need permission to run a simulation?"
    a: "Yes. Get written approval, agree the target groups and dates, and decide the follow up before sending. Testing people without authority can break policy and law."
  - q: "Does GoPhish include training?"
    a: "No. There is no training library and no report button. You build the follow up training yourself or buy it elsewhere."
  - q: "Can GoPhish send SMS or chat lures?"
    a: "No. It is email only in December 2026 readings. Commercial platforms cover more channels."
  - q: "How current is GoPhish?"
    a: "December 2026 readings put the last release at v0.12.1 from September 2022, with the repository not archived. Isolate the host and patch the system around it."
  - q: "Where does result data live?"
    a: "On your own host, because you self host it. That gives control, and also makes backups, access control and deletion your job."
  - q: "Will my email gateway block the campaign?"
    a: "It may. Work with your mail team to allowlist the exercise in a controlled way, or you will measure filters instead of people."
  - q: "Should I capture passwords on the landing page?"
    a: "Avoid it. Record that a submission happened without storing a real password. If a password is captured, treat it as a secret and delete it fast."
vendor: GoPhish project
officialUrl: https://getgophish.com
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux, web]
alternatives: [knowbe4, proofpoint, huntress]
kind: tool
---

## Summary

GoPhish lets an authorised security team send simulated phishing emails to its own staff and measure who opens, clicks or submits data. It is free and open source under the MIT licence, and you host it yourself. There is no paid edition and no training library. The last release in December 2026 readings is v0.12.1 from September 2022, so maintenance looks slow and the host needs care. It is not an AI tool at its core.


## Key facts

| Fact | Detail |
| --- | --- |
| What it does | GoPhish is a free open source framework for authorised phishing simulations, with templates, landing pages, target groups and campaign results. |
| Vendor | GoPhish project |
| Free plan | Yes |
| Pricing | $0, MIT licence |
| Platforms | Windows, Macos, Linux, Web |
| Official site | https://getgophish.com |
| Facts checked on | 14 December 2026 |

## What is GoPhish?

GoPhish is a self hosted phishing simulation framework written in Go. An admin builds an email template, a landing page, a sending profile and a target group, then launches a campaign and watches results in a web dashboard. A REST API lets teams script campaigns and pull results into other systems. It was built for legitimate security testing and awareness programmes, and the same openness means criminals also abuse it, which is why authorised use and tight host control matter.


## Features

1. **Email templates.** Build or import HTML templates, including pasting a raw email, and personalise fields for each recipient.
2. **Landing pages.** Clone or write the page a click leads to, with the option to capture submitted form data for the exercise.
3. **Target groups.** Import staff lists from CSV and split them into groups for different campaigns.
4. **Sending profiles.** Connect your own SMTP relay and control the from address and headers.
5. **Campaign tracking.** See sent, opened, clicked and submitted events per person in near real time, with exportable results.
6. **REST API.** Create campaigns and read results from scripts instead of clicking through the console.


## Use cases

1. **Baseline test.** A security lead measures click rates before any training so later campaigns can show change.
2. **Targeted follow up.** Staff who clicked get a short training session and a retest a month later.
3. **New starter checks.** A company includes a simulation in the first month so new staff learn the report route early.
4. **Finance lure test.** A team tests a fake invoice lure on the finance group with manager approval first.
5. **Report button drill.** A campaign measures how many staff report the email instead of only counting clicks.
6. **Vendor comparison.** A small team runs GoPhish free for a quarter before deciding whether a paid platform is worth it.
7. **Red team support.** An authorised test uses a simulation as the first step, with written scope and rules.
8. **Board reporting.** Results by department show where awareness money should go next.


## Best for

1. Small security teams with one technical owner who can run a server.
2. Penetration testers who need a quick authorised simulation inside a wider test.
3. Organisations that want full control of staff result data on their own host.
4. Teams with no budget for a commercial awareness platform.


## How to use GoPhish

1. Get written approval. Agree scope, target groups, dates and what happens to people who click, before anything is sent.
2. Install GoPhish on an isolated host. Use the official download or Docker image and put the admin console behind your own access controls.
3. Set up sending. Buy a lookalike domain for the exercise, configure SPF, DKIM and DMARC, and allowlist the campaign with your email gateway so results measure people, not filters.
4. Build the campaign. Create the template, landing page and target group, then send a test to yourself and check it on phone and desktop.
5. Launch and follow up. Watch results, send training to people who clicked, thank people who reported, and delete or archive personal results on your agreed schedule.


## How to get the best results

1. Measure reporting, not only clicking. A reported phish helps the whole company, so count reports as a win.
2. Keep lures fair. A cruel or personal lure damages trust and teaches little. Use realistic work lures.
3. Tell managers first. Surprised managers can block the exercise or punish staff, which ruins the programme.
4. Rotate lures and timing. Staff who learn one template have not learned phishing in general.
5. Protect the results. Click data is personal data. Limit who sees names and report departments to leadership.


## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. "Draft a fair simulation email about a shared document, with no real brand logos and no threats."
2. "Write a two minute training page for staff who clicked, in plain words, with the report steps."
3. "Summarise these campaign results by department and suggest the next three actions."
4. "Write a manager briefing that explains the exercise, the dates and the no blame rule."


## Pros and cons

**Pros:** Free with no licence fee, full control of data, simple campaign builder, REST API, runs anywhere.

**Cons:** You host, patch and secure it. No training content, no report button and no vendor support. Email only, with no SMS or chat lures. The last release is old in December 2026 readings, so isolate the host. Deliverability and allowlisting are your problem.


## Pricing

GoPhish costs nothing to license. It is MIT licensed open source with no paid edition. Your real costs are a small server or container, a sending domain, an SMTP relay if you need one, and staff time to build templates, landing pages and training. Prices checked 14 December 2026.

| Plan | Price |
| --- | --- |
| GoPhish software | $0, MIT licence |
| Hosting | Your server or container cost |
| Sending domain and relay | Your cost |
| Training content | Not included, build or buy separately |


## Limits to know before you start

The free licence is only part of the cost picture. Somebody must own the server, keep the operating system patched, renew certificates, watch disk space and delete old campaign data. Because the last release is old in December 2026 readings, the admin console should never sit open on the public internet. Put it behind a VPN or an identity aware proxy, use strong passwords with a second factor where your setup allows it, and keep the sending host separate from your main mail systems so a blocklist problem cannot hurt real company email.

Deliverability decides whether the exercise means anything. If the gateway silently drops the campaign, a low click rate proves nothing. If every message lands in spam, staff learn to ignore spam, which they already knew. Work with the mail team on a controlled allowlist, test with seed accounts in each department, and record how many messages were delivered, not only how many were sent. Report delivered, opened, clicked, submitted and reported as separate numbers, because each one tells a different story.

Fairness matters as much as measurement. Lures about pay cuts, bonuses, medical results or disciplinary action can cause real distress and destroy trust in the security team. Keep to ordinary work lures, agree red lines with human resources, and give staff a clear route to ask questions afterwards. People who click should get short, kind training within days, while the lesson is fresh. People who report should be thanked by name where policy allows. Over a year, the trend in reporting rate is usually more valuable than any single click rate.

Finally, plan the data lifecycle before launch. Decide who can see named results, how long they are kept, and when they are deleted. Export only what leadership needs, usually department level counts. If a landing page captured a real password, force a reset for that account and delete the captured value at once. A simulation programme that leaks its own results teaches the wrong lesson.

## A worked example

A company with 300 staff wants a baseline before buying training. The security lead gets written approval, agrees that nobody will be named to leadership, and sets a two week window. She installs GoPhish on an isolated virtual machine, buys a lookalike domain that does not impersonate a real bank or supplier, and configures SPF, DKIM and DMARC so the exercise mail is authenticated. The mail team allowlists the sending address for the window and confirms seed accounts in each department receive the test message.

The lure is a shared document notice, similar to real attacks the company has seen. The landing page records a click and a submission event, but it does not store passwords. Staff who submit see a short training page at once, while the lesson is fresh, with the exact signs they missed and the report button steps. Staff who report the email through the normal route get a thank you message from the security team.

Results are reported as delivered, opened, clicked, submitted and reported, split by department. Suppose 290 messages were delivered, 60 people clicked, 25 submitted and 80 reported. The headline is not that 25 people failed. The headline is that reporting is already strong, finance needs extra support, and the next campaign should test a different lure after targeted training. Named results stay with the security lead, are kept for an agreed period, and are then deleted. That is a fair, useful programme, and it cost staff time rather than licence fees.

## Responsible use

Only run simulations on people you are authorised to test, with written approval. Never collect real passwords. If a landing page captures a submitted password, treat it as a secret, restrict access and delete it fast. Do not shame staff who click. The goal is reporting and learning, not catching people out.


## GoPhish vs alternatives

**KnowBe4.** KnowBe4 is a commercial awareness platform with training content and reporting built in. It costs money per user. GoPhish is free but gives you only the simulation engine.

**Proofpoint.** Proofpoint sells email security and awareness tools for larger organisations. GoPhish suits a technical team that wants a free, self hosted test.

**Huntress.** Huntress focuses on managed detection for small businesses, with awareness features beside it. GoPhish does one job, simulations, and does it free.


### Compare at a glance

| Feature | GoPhish | Alternatives |
| --- | --- | --- |
| Free plan | Yes | Check official site |
| Pricing | $0, MIT licence | Check official site |
| Best for | Small security teams with one technical owner who can run a server. | Check official site |


## Watch: GoPhish in action

No verified video is listed here. Start with the official site and documentation at https://getgophish.com and check the date and source of any tutorial before following it.


## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, limits and fit.


## Source

Facts checked 14 December 2026 against the official GoPhish site at https://getgophish.com and December 2026 readings of its documentation and repository. Release status should be rechecked before use.
