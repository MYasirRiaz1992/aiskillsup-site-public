---
id: AIT-2247
title: Tines
slug: tines
description: "Tines is a workflow and AI agent platform born in security, used to triage alerts, connect tools by API and route work to analysts for approval."
category: ai-security-tools
subcategory: Security Automation Platforms
topics: [security automation, workflow automation, ai agents]
entities: [tines, stories, ai agent action]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Tines free?"
    a: "Yes. Readings from the official pricing page in October and November 2026 list a free edition at $0 with unlimited users, spaces and connectors, but only 3 live workflows."
  - q: "What does the free edition include for AI?"
    a: "It includes a one time $50 AI allowance. That allowance is not monthly, so heavy AI testing can use it up and then need a paid plan."
  - q: "How much do paid Tines editions cost?"
    a: "No public price was published in the October and November 2026 readings checked. Paid editions are quote only, so you must ask Tines for a written quote."
  - q: "What do paid editions add?"
    a: "Readings list unlimited users, spaces and connectors, unlimited workflows, flexible deployment options and the option to bring your own AI model."
  - q: "What is a Story in Tines?"
    a: "A Story is a workflow built in Tines. It connects steps, tools and people so a repeatable process runs the same way each time."
  - q: "What does the AI Agent action do?"
    a: "It is an AI step inside a workflow. Official help readings describe task mode for work from defined input and chat mode for pages people can interact with."
  - q: "Can Tines triage security alerts?"
    a: "Yes. A workflow can collect alert details, enrich them from connected tools, apply your rules and route the result to an analyst for a decision."
  - q: "Why do older pages show different Tines prices?"
    a: "Older and conflicting readings describe a Community plan with 1 builder, 3 flows and 25,000 events per month, plus a Starter plan at $500 per month in June 2026. This page follows the newer October and November 2026 pricing readings instead."
  - q: "Can automation in Tines act wrongly?"
    a: "Yes. A wrong rule, bad data or an over broad permission can block a user, close a real alert or send data to the wrong place. Keep human approval on actions that are hard to undo."
  - q: "What should I check before buying Tines?"
    a: "Confirm the current edition limits, deployment options, AI model terms, connector needs and total quote on the official site, because packaging has changed before and may change again."
vendor: Tines
officialUrl: https://www.tines.com
pricing:
  free: true
  currency: USD
platforms: [web, cloud]
factsCheckedOn: 2026-12-13
alternatives: [zapier, make, n8n]
kind: tool
---

## Summary

Tines is a workflow and AI agent platform that was born in security. Teams build Stories, which are workflows that connect tools through connectors and APIs, gather facts, apply rules and route work to people. A common security use is alert triage, where the workflow enriches an alert and sends a clear summary to an analyst for a decision. The free edition costs $0 with unlimited users, spaces and connectors, but only 3 live workflows and a one time $50 AI allowance. Paid editions are quote only, with unlimited workflows, flexible deployment and bring your own model options in readings checked.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Workflow and AI agent automation for security and other teams |
| Vendor | Tines |
| Workflow name | Stories |
| Free edition | $0, unlimited users, spaces and connectors, only 3 live workflows |
| Free AI allowance | One time $50, not monthly |
| Paid editions | Quote only, no public price in readings checked |
| Paid additions | Unlimited workflows, flexible deployment, bring your own model |
| AI step | AI Agent action inside a workflow |
| Official site | https://www.tines.com |
| Facts checked on | 13 December 2026 |

## What is Tines?

Tines helps teams turn repeatable work into governed workflows. The official homepage, read on 13 December 2026, presents Tines as a secure environment for AI agents, apps and automation, with build, deploy and operationalize stages, secure connectivity, protected credentials, administration, access control, governance and monitoring. It also says IT and Security keep visibility and control while other teams build.

The security roots matter. Security teams face alerts from many tools, each with partial facts. An analyst may need to check who owns a device, whether an account is active, what a file hash means and whether similar alerts fired before. Doing that by hand for every alert is slow and uneven. A Tines Story can collect those facts in a fixed order, present them together and route the case to the right analyst.

A workflow is only as good as its rules and data. If the source alert is wrong, the enrichment can still look neat and confident. That is why routing to a person stays central on this page. Automation should prepare the decision and carry out approved steps. It should not quietly replace judgement on actions that affect users, access or evidence.

Tines also reaches beyond security into IT and other business teams. That wider use can help a company share one automation platform. It also raises the stakes for permissions, because a workflow built for a routine request may hold credentials that reach sensitive systems. Spaces, access control and governance are therefore part of the product story, not extras to think about later.

## Features

1. **Stories and workflows.** Build a repeatable process as connected steps, so the same checks run in the same order every time an alert or request arrives.
2. **Connectors and API access.** Connect the tools your team already uses and call APIs where a ready connector does not fit. Unlimited connectors are listed even on the free edition in readings checked.
3. **Alert triage and routing.** Gather alert details, add context from connected systems, apply your rules and send the result to an analyst with the facts needed to decide.
4. **AI Agent actions.** Add an AI step inside a workflow. Official help readings describe task mode from defined input and chat mode for interactive pages.
5. **Spaces and access control.** Organise work by team or purpose and limit who can build, view or run each workflow. The homepage stresses permissions, oversight and accountability.
6. **Flexible deployment on paid editions.** Paid readings list flexible deployment options and bring your own model, which helps organisations with strict data or model rules.

## Use cases

1. **Phishing report triage.** Collect the reported message details, check links and sender facts, then route a summary to an analyst before anyone clicks further.
2. **Alert enrichment.** When a detection fires, pull user, device and asset context into one view so the analyst starts with facts, not tab hunting.
3. **Account risk review.** Gather sign in and account signals, flag the risky ones by your rules and ask an analyst to approve any account action.
4. **Remediation routing.** Send an approved fix to the owning team with the alert evidence attached, then track whether the work came back done.
5. **Access request handling.** Collect a request, check manager and policy facts, and route it for human approval before access changes.
6. **Incident notifications.** Notify the right people with a consistent summary when a serious alert meets your escalation rules.
7. **Compliance evidence gathering.** Pull records from connected tools on a schedule so reviewers see the same evidence pack each time.
8. **IT service automation.** Handle routine requests with clear steps and approvals, while IT keeps visibility over what is live and who owns it.

## Best for

1. **Security teams drowning in alerts.** Triage and routing workflows cut manual gathering while keeping an analyst in charge of the decision.
2. **IT teams that govern automation.** Access control, spaces and monitoring suit teams that must say yes to builders without losing oversight.
3. **Organisations with strict model rules.** Bring your own model on paid editions helps where data handling must follow existing AI contracts.
4. **Teams testing before buying.** Unlimited users on the free edition let a whole team judge real workflows, within the 3 live workflow limit.

## How to use Tines

1. **Start on the official site.** Go to https://www.tines.com and confirm the current editions and limits before you plan. Packaging has changed, so trust the live pricing page over older reviews.
2. **Pick one painful process.** Choose a single alert type or request that repeats often and has clear steps. A narrow first Story proves value faster than a grand design.
3. **Map the decision points.** Write down which steps automation may do alone and which steps need a named human to approve. Put approval before actions that are hard to undo.
4. **Connect tools with least privilege.** Give each connector only the access its step needs. Test with safe sample data before the workflow touches real alerts or accounts.
5. **Review runs and tune.** Read the run history, check wrong routes and missed facts, then tighten rules. Treat early weeks as supervised learning for the workflow.

## How to get the best results

1. **Enrich before you escalate.** Analysts decide faster when user, device and history facts arrive with the alert, not after three more searches.
2. **Keep approval gates visible.** Make the approver see the evidence, the proposed action and the undo path on one screen.
3. **Name an owner for every Story.** Workflows rot when nobody owns them. The owner reviews failures, rule changes and connector permissions.
4. **Spend the AI allowance with care.** The free $50 is one time, not monthly. Test AI steps on representative cases and measure value before it runs out.
5. **Log what automation did.** Keep a clear record of inputs, decisions and actions so an auditor or the next analyst can replay the story.

## Prompts to try

Use these as briefs for an AI Agent action or as design notes for a Story. Replace the bracketed parts with your own values, and keep human approval on the final action.

1. **Alert summary.** "Summarise this alert for an analyst. List the user, device, time, source tool and the three facts that most affect risk, then state what you could not verify." Good for consistent triage notes.
2. **Phishing review.** "Review this reported message about [topic]. Check sender, links and attachment names against our rules, then recommend close, escalate or block, with reasons." Good for first pass sorting.
3. **Routing decision.** "Given this [alert type] and our team list, name the owning team, the urgency and the evidence they need, then draft the handover note." Good for clean escalation.
4. **Workflow review.** "Read this Story design for [process]. Find steps that act without approval, credentials with wider access than needed and places where bad data could cause a wrong action." Good before go live.

## Pros and cons

**Pros:** security roots show in triage and routing use cases. The free edition allows unlimited users, spaces and connectors, so a real team can test together. Paid editions remove the workflow limit and add flexible deployment plus bring your own model. Governance, access control and monitoring are central in the official message.

**Cons:** the free edition stops at 3 live workflows, which is an evaluation limit, not a production estate. The $50 AI allowance is one time and can vanish during serious testing. Paid prices are not public, so budgeting needs a sales quote. Older packaging readings conflict with newer ones, which makes careful checking essential.

## Pricing

Readings from the official pricing page in October and November 2026 list two broad editions. The free edition costs $0 with unlimited users, spaces and connectors, only 3 live workflows and a one time $50 AI allowance. Paid editions have no public price and are quote only. They list unlimited users, spaces and connectors, unlimited workflows, flexible deployment options and bring your own AI model.

Older and conflicting readings tell a different story. They describe a Community plan with 1 builder, 3 flows and 25,000 events per month, and a Starter plan at $500 per month in June 2026. Those figures conflict with the newer October and November 2026 readings, so this page does not use them as current prices and lists no starting price. If a salesperson quotes you, ask which packaging the quote follows and get the limits in writing.

| Plan | Price in USD | What you get |
|---|---|---|
| Free edition | 0 | Unlimited users, spaces and connectors, 3 live workflows, one time $50 AI allowance |
| Paid editions | Quote only, no public price | Unlimited workflows, flexible deployment, bring your own model |
| Older Community and Starter readings | Not used here | Conflicting June 2026 and older figures, flagged above |

Prices checked on 13 December 2026. Confirm the current edition, limits and quote on the official site before you commit.

## Responsible use

Automation can act wrongly at machine speed. A bad rule can disable the wrong account, close a real alert or message the wrong team, and connected credentials widen the blast radius. Give connectors the least access possible, protect credentials, test with sample data and keep human approval before actions that affect access, evidence or people.

Treat AI output as a draft, not a verdict. An AI Agent action can summarise and recommend, but an analyst should own decisions with real consequences. Review run logs, watch for drift in source data and retire workflows whose owner has left. Only automate processes you are authorised to run, on systems you are allowed to touch.

## Tines vs alternatives

**Zapier** is a broad automation platform known for connecting business apps with simple triggers and actions. It suits general office automation. Tines leans toward governed security and IT workflows where approval, credentials and audit matter more.

**Make** is a visual automation platform for building multi step scenarios across many apps. It suits builders who want flexible general workflows. Tines puts more weight on security triage, spaces and enterprise control.

**n8n** is a workflow automation tool known for technical flexibility and self hosting options. It suits teams that want close control of their stack. Tines offers a governed platform story aimed at security and IT oversight.

### Compare at a glance

| Feature | Tines | Zapier | Make | n8n |
|---|---|---|---|---|
| Main job | Security born workflow and AI agents | General app automation | Visual general automation | Technical workflow automation |
| Price | Free edition, paid by quote | Check official site | Check official site | Check official site |
| Free limits | 3 live workflows, one time $50 AI allowance | Check official site | Check official site | Check official site |
| Human approval focus | Central to triage routing | Check official site | Check official site | Check official site |
| Bring your own model | Paid editions in readings | Check official site | Check official site | Check official site |
| Best for | Governed security and IT automation | Simple business app links | Flexible visual scenarios | Teams wanting stack control |

Check each official site before you choose, because features, limits and prices change.

## Watch: Tines in action

No verified video is listed here, because video details change and an unchecked link helps no one. Start with the official site at https://www.tines.com for the current product tour, editions and pricing.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free edition, the one time AI allowance, quote only paid pricing, Stories, the AI Agent action, alert triage, older conflicting prices, automation risk and checks before buying.

## Source

Facts checked on 13 December 2026 against the official Tines homepage and help pages, with pricing from October and November 2026 readings of the official pricing page and older conflicting readings flagged in the text. Check again before deploying or buying: https://www.tines.com
