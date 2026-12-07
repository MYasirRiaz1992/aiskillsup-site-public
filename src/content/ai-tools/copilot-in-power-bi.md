---
id: AIT-0178
title: Copilot in Power BI
slug: copilot-in-power-bi
description: "Copilot in Power BI is Microsoft's AI assistant for reports and dashboards. It writes DAX, builds visuals and answers questions about your data."
category: ai-productivity-tools
topics: [business-intelligence, dashboards, microsoft-365]
entities: [copilot-in-power-bi, microsoft-copilot]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Microsoft
officialUrl: https://www.microsoft.com/en-us/power-bi
pricing:
  free: false
  currency: USD
platforms: [web, windows]
factsCheckedOn: 2026-12-06
alternatives: [tableau-pulse, hex, chatgpt]
kind: tool
faq:
  - q: "Is Copilot in Power BI free?"
    a: "No. There is no free plan and no per-seat price. It needs Fabric capacity F2 or higher, or Premium capacity P1 or higher, which is a paid capacity license. Trial capacities do not count."
  - q: "How much does Copilot in Power BI cost?"
    a: "There is no per-user price. The entry point is Fabric capacity F2 at $262.80 a month on pay as you go, or about $156.33 a month reserved for a year. The practical threshold for sustained use is F64, which is about $8,409.60 a month pay as you go."
  - q: "Do I need Fabric capacity for Copilot in Power BI?"
    a: "Yes. Copilot needs Fabric capacity F2 or higher, or Premium capacity P1 or higher, in the same region. A Power BI Pro license at $14 a user a month and a Premium Per User license at $24 a user a month are not enough on their own."
  - q: "Can Copilot in Power BI write DAX?"
    a: "Yes. It writes DAX measures in the pane, and it can fix a broken measure you paste in, then explain what was wrong. It also uses the DAX query view, which is built for asking questions in natural language."
  - q: "What are data agents in Power BI?"
    a: "Data agents were AI agents that answered questions over a dataset in Teams and Outlook. Microsoft removed them on 26 August 2026, after a short preview, and points users to Copilot in the Microsoft 365 app instead."
  - q: "Does Copilot in Power BI work on Premium Per User?"
    a: "No. Premium Per User at $24 a user a month is a per-user license, not capacity, and it does not unlock Copilot. You need Fabric capacity F2 or higher, or Premium capacity P1 or higher."
  - q: "What is Fabric capacity F2?"
    a: "F2 is the smallest Fabric capacity SKU: 2 capacity units, or CUs. It costs $262.80 a month on pay as you go, or about $156.33 a month reserved for a year. It is enough to try Copilot, but it exhausts quickly under real use."
  - q: "Can I share a Copilot report with someone on a free license?"
    a: "No. Sharing reports still needs a Pro license, and the content needs capacity. A free user cannot view a report that uses Copilot features."
  - q: "Does Copilot in Power BI work with Snowflake or Databricks?"
    a: "Yes. It works with a semantic model on top of any source, and the Microsoft 365 app can also read from Snowflake and Databricks. It does not need Microsoft's own data warehouse."
  - q: "Is my data used to train Copilot?"
    a: "No. Microsoft says Copilot in Microsoft 365 does not train on your work data. Your data stays inside your Microsoft 365 tenant and its enterprise controls."
---

## Summary

Copilot in Power BI is Microsoft's AI assistant for reports and dashboards. It sits in a pane, writes DAX measures, builds visuals and answers questions about your data. It is not a standalone product and it has no per-seat price. It is unlocked by Fabric capacity, and the entry point is F2 at $262.80 a month.

## Key facts

| | |
|---|---|
| What it does | AI assistant inside Power BI for reports, dashboards and DAX |
| Vendor | Microsoft |
| Free plan | No, and no per-seat price |
| Needs | Fabric capacity F2 or higher, or Premium P1 or higher |
| Entry point | Fabric F2, $262.80 a month on pay as you go |
| Practical threshold | Fabric F64 for sustained use |
| Platforms | Power BI Service (web), Power BI Desktop (Windows) |
| Official site | https://www.microsoft.com/en-us/power-bi |
| Facts checked on | 6 December 2026 |

## What is Copilot in Power BI?

Copilot in Power BI is the Power BI half of Microsoft 365 Copilot. Open a report in the Power BI Service or in Power BI Desktop, open the Copilot pane, and ask a question in plain words. Copilot can build a visual, write a DAX measure, summarize a page, or explain why a number moved. It can also generate a full report page, with visuals and text, and it can use the semantic model to answer questions about the data behind the report.

Copilot in Power BI is not a standalone product and it is not sold per seat. It is a feature unlocked by capacity. A Power BI Pro license at $14 a user a month and a Premium Per User license at $24 a user a month are not enough on their own. You need Fabric capacity F2 or higher, or Premium capacity P1 or higher, in the same region as your tenant, and trial capacities do not count.

That pricing model is the whole story. Copilot in Power BI is powerful, but it is priced for organizations that already run Fabric, not for one person who wants an AI in their report. If you have no Fabric capacity, the cheapest route is F2 at $262.80 a month on pay as you go, and that capacity exhausts fast under real use.

> **Tip:** Before you buy capacity, try Copilot on a report you already use. If the first question it answers is one you ask every week, the capacity is worth it. If it is a novelty, it is not.

## Features

1. **Copilot pane.** A pane beside your report that answers questions, builds visuals and explains what a chart shows, in plain English.
2. **DAX generation and repair.** Copilot writes DAX measures in the pane, and it can fix a broken measure you paste in, then explain what was wrong.
3. **Report page generation.** Ask Copilot to generate a full report page, with visuals and text, from your data model.
4. **Smart narrative.** Copilot writes a text summary of a visual or a page, so a report reads like a story instead of a wall of charts.
5. **Q and A over the model.** Ask a question in natural language and Copilot turns it into a visual from the semantic model, with the DAX query view for deeper questions.
6. **Copilot in the Microsoft 365 app.** The same assistant can answer questions about data from Snowflake and Databricks, not just from Microsoft's own warehouse.

## Use cases

1. **Monthly sales review.** A sales manager opens the dashboard and asks Copilot for a summary of the month, the top movers and the regions that fell behind.
2. **Write a DAX measure.** An analyst asks Copilot to write a year-to-date measure, then asks it to explain the result in plain words.
3. **Fix a broken measure.** A report builder pastes a measure that returns the wrong total and gets a corrected version with an explanation of the bug.
4. **Explain a chart.** A director asks Copilot what a chart shows and why a line dropped, and gets a written answer to paste into the meeting notes.
5. **Build a report page.** A team lead asks Copilot to generate a page for the new product launch, with the key visuals and a summary.
6. **Answer a question in a meeting.** A manager asks a question about the data live in a meeting and gets a visual back in seconds, instead of promising to check later.
7. **Onboard a new analyst.** A new hire asks Copilot what the semantic model contains, which measures matter, and how the reports are built.
8. **Audit a report.** An auditor asks Copilot to list the measures in a report and explain what each one does, before checking the numbers.

## Best for

1. **Fabric customers.** Organizations that already run Fabric capacity, where Copilot is already unlocked and the cost is already paid.
2. **Power BI teams.** Teams that build and maintain reports in Power BI and want AI to speed up the repetitive parts.
3. **Analysts who write DAX.** Analysts who write DAX every day and want a faster way to draft measures and fix bugs.
4. **Managers who live in dashboards.** Managers who need answers from a dashboard without learning DAX or waiting for the data team.

## How to use Copilot in Power BI

1. **Check your capacity.** You need Fabric capacity F2 or higher, or Premium capacity P1 or higher, in the same region as your tenant. Trial capacities do not count.
2. **Open a report in Power BI.** Use the Power BI Service on the web, or Power BI Desktop on Windows, and open a report with a semantic model.
3. **Open the Copilot pane.** Click the Copilot icon. The pane opens beside your report, with suggested questions to start.
4. **Ask in plain words.** "Summarize this page" or "Write a year-to-date measure" works better than a long technical request.
5. **Check the result before you share it.** Copilot can misread a model or assume the wrong measure. Verify the numbers against the raw data, then save or share the report.

## How to get the best results

1. **Name the measure.** "Summarize Total Revenue by Region" is safer than "summarize this page", because Copilot knows exactly which numbers to use.
2. **Ask one question at a time.** A single clear question gets a better answer than a list of five unrelated jobs in one message.
3. **Use the DAX query view for hard questions.** The DAX query view is built for asking questions in natural language and shows the query behind the answer.
4. **Check the assumption.** When a request could mean more than one thing, Copilot states the assumption it made. Read it, because a wrong assumption gives a wrong answer.
5. **Keep the model clean.** Copilot works best on a tidy semantic model with clear measure names and good descriptions. A messy model gives messy answers.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Summarize a page.** "Summarize this report page: the three biggest changes from last month, the top 3 regions by revenue, and one thing that needs attention." Good for a monthly review.
2. **Write a DAX measure.** "Write a DAX measure called Year to Date Revenue that sums the Revenue column for the current year up to today, and explain each line." Good for learning DAX.
3. **Explain a visual.** "Explain what this chart shows and why the line dropped in [month]. List the three most likely causes from the data." Good for a meeting.

## Pros and cons

**Pros:** built into Power BI with nothing to install, writes and fixes DAX, generates full report pages, works with Snowflake and Databricks as well as Microsoft sources, and your data is not used for training.

**Cons:** no free plan and no per-seat price, so the entry point is a capacity license at $262.80 a month. F2 exhausts fast under real use, and the practical threshold is F64, which costs about $8,409.60 a month on pay as you go. Data agents were removed in August 2026, and standalone Copilot is moving to the Microsoft 365 Copilot experience.

## Pricing

Copilot in Power BI has no per-seat price. It is unlocked by Fabric capacity, and the capacity decides what it costs. Prices checked 6 December 2026 from Microsoft's own pages and independent reads dated November 2026.

- **Fabric F2, $262.80 a month.** Pay as you go, $0.36 an hour. About $156.33 a month reserved for a year. The smallest capacity SKU: 2 capacity units, or CUs. Enough to try Copilot, but it exhausts fast under real use.
- **Fabric F8, $1,051.20 a month.** Pay as you go. About $625.33 a month reserved for a year. 8 CUs.
- **Fabric F64, $8,409.60 a month.** Pay as you go. About $5,002.67 a month reserved for a year. 64 CUs. The practical threshold for sustained use.
- **Power BI Pro, $14 a user a month.** Needed to share reports, but not enough on its own to unlock Copilot.
- **Premium Per User, $24 a user a month.** A per-user license, not capacity, and it does not unlock Copilot.

Copilot usage is metered in capacity units. Microsoft charges 100 CU-seconds per 1,000 input tokens and 400 CU-seconds per 1,000 output tokens. Microsoft's example request, 2,000 input tokens and 500 output tokens, uses 400 CU-seconds, which is about 2 cents. A field measurement found F2 exhausts after about 20 questions a day, which is why F64 is the practical threshold for a team that uses Copilot every day.

Copilot in Power BI changed in 2026. Data agents were removed on 26 August 2026 after a short preview, and standalone Copilot is moving to the Microsoft 365 Copilot experience. Embedded Q and A ends in February 2027.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Copilot in Power BI monthly prices: Fabric F2 262.80 dollars, Fabric F8 1051.20 dollars, Fabric F64 8409.60 dollars">
<title>Copilot in Power BI monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Fabric F2</text>
<rect x="70" y="10" width="9" height="18" fill="#2563eb" />
<text x="85" y="22" font-size="14" fill="#0f1e3d">$262.80</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Fabric F8</text>
<rect x="70" y="50" width="37" height="18" fill="#2563eb" />
<text x="113" y="62" font-size="14" fill="#0f1e3d">$1,051.20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Fabric F64</text>
<rect x="70" y="90" width="294" height="18" fill="#7c3aed" />
<text x="370" y="102" font-size="14" fill="#0f1e3d">$8,409.60</text>
<text x="0" y="142" font-size="12" fill="#64748b">Fabric capacity pay-as-you-go monthly cost, checked 6 December 2026.</text>
<text x="0" y="170" font-size="12" fill="#64748b">Pro seats at $14 a user a month sit underneath, on top of capacity.</text>
</svg>

## Responsible use

> **Note:** Copilot usage is metered in capacity units, and F2 exhausts after about 20 questions a day. Watch the capacity in the Fabric admin portal, or a busy week can stop Copilot working for the whole team.

Do not paste passwords, private customer data or trade secrets into any AI tool, and remember that a Copilot answer about numbers can be confidently wrong. Check totals, measures and claims before they go into a report or a decision. For regulated or audited work, keep a human in the loop and keep version history on, so a bad edit can be undone.

## Copilot in Power BI vs alternatives

**Tableau Pulse** is Tableau's AI for dashboards. It answers questions in plain English and flags changes in the data, and it has no separate charge: it is included in Tableau Cloud, with seats from $15 a viewer a month and Creator at $75 a month billed annually. Copilot wins if your team already runs Fabric and Power BI.

**Hex** is the notebook-based alternative. It combines SQL, Python and AI in one canvas, with a free Community plan, Professional at $36 an editor a month, Team at $75 an editor a month, and Enterprise by contract. Copilot wins on native Power BI integration and DAX.

**ChatGPT** is the broader generalist. It writes DAX, explains code and analyzes uploaded files, from $8 a month. Copilot wins on working inside the report itself, with no add-in and no copy-paste.

### Compare at a glance

| | Copilot in Power BI | Tableau Pulse | Hex | ChatGPT |
|---|---|---|---|---|
| Free plan | No | No | Yes | Yes |
| Paid plans from | $262.80 a month (Fabric F2) | $15 a viewer a month (Tableau Cloud) | $36 an editor a month (Professional) | $8 a month (Go) |
| Best for | Power BI teams on Fabric | Tableau Cloud users | Data teams in notebooks | Everyday work, drafting, coding |
| Lives inside the app | Yes | Yes | Yes | No |
| Needs capacity | Yes | No | No | No |
| Writes DAX | Yes | No | No | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Copilot in Power BI in action

Two videos, both checked 6 December 2026:

- **Microsoft Fabric Copilot for Power BI - Dashboard Tutorial** (YouTube, Pragmatic Works). A walkthrough of Copilot in Power BI: asking questions, building visuals and using the pane. [Watch on YouTube](https://www.youtube.com/watch?v=IkU6S7WSAm4)
- **Microsoft Fabric Copilot for Power BI - Admin Setup 2026** (YouTube, Pragmatic Works). How to enable Copilot in Fabric, set up capacity, and configure admin settings. [Watch on YouTube](https://www.youtube.com/watch?v=-JuPO512nN8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, Fabric capacity, DAX, data agents, Premium Per User, F2, sharing, Snowflake and Databricks, and data training.

## Source

Facts and prices checked 6 December 2026 on Microsoft's official Power BI page at https://www.microsoft.com/en-us/power-bi, with capacity prices corroborated by independent reads of Microsoft's Fabric pricing pages dated November 2026. Re-check on the official site before publishing: https://www.microsoft.com/en-us/power-bi
