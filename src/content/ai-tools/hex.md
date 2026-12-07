---
id: AIT-0180
title: Hex
slug: hex
description: "Hex is a collaborative analytics workspace where data teams write SQL and Python in AI notebooks, then publish the results as interactive data apps."
category: ai-productivity-tools
subcategory: ""
topics: [analytics, sql, python]
entities: [hex]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Hex free?
    a: "Yes. The Community plan is free, with a Hex agent trial, any data source, small compute and up to 5 published apps."
  - q: How much does Hex cost?
    a: "Professional is $36 per editor per month and Team is $75 per editor per month. Enterprise is custom priced. AI credits and larger compute cost extra."
  - q: What is the Hex agent?
    a: "The Hex agent is an AI assistant that writes SQL and Python cells, builds charts and whole analyses from a plain-language question, inside your notebook."
  - q: What is a data app in Hex?
    a: "A data app is a published, interactive version of a notebook, with filters and charts, that business users can explore without writing code."
  - q: Which data sources does Hex connect to?
    a: "Snowflake, BigQuery, Databricks, Redshift, PostgreSQL, MySQL, Google Drive, S3 and GCS, plus file uploads and semantic models like dbt and Cube."
  - q: What are AI credits in Hex?
    a: "AI work consumes credits based on effort. Professional includes 30 credits per editor a month, Team 40 per editor and 10 per Explorer. Top-ups cost $25 per 50 credits."
  - q: Is there a free trial?
    a: "Yes. Anyone can try the Team plan free for 14 days with no card. If you do nothing, you drop to the free Community plan at the end."
  - q: Can business users ask questions in Hex?
    a: "Yes, on Team and Enterprise. Threads lets business users ask questions in plain language, and Explorer seats exist for that role on those plans."
  - q: What is Hex 4.0?
    a: "Hex 4.0 is a from-scratch rewrite for the agent era, announced in October 2026 with a $100 million round at a $1.2 billion valuation. It launched in private beta."
  - q: Is Hex secure for company data?
    a: "Hex is audited annually for SOC 2 Type II and HIPAA. Enterprise adds OIDC SSO, audit logs, bring your own key and single-tenant deployment."
vendor: Hex Technologies
officialUrl: https://hex.tech
pricing:
  free: true
  from: 36
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [deepnote, tableau-pulse, rows]
kind: tool
---

## Summary

Hex is a collaborative analytics workspace for data teams. Analysts write SQL and Python in notebooks, ask the Hex agent to draft the analysis, and publish it as an interactive data app anyone can use. It connects to Snowflake, BigQuery and other warehouses teams already run. Community is free; paid plans start at $36 per editor per month.

## Key facts

| | |
|---|---|
| What it does | AI notebooks, data apps and self-serve questions for data teams |
| Vendor | Hex Technologies |
| Free plan | Yes, Community, with a Hex agent trial |
| Paid plans from | $36 per editor per month (Professional) |
| Current version | Hex 4.0, announced October 2026 |
| Platforms | Web |
| Official site | https://hex.tech |
| Facts checked on | 6 December 2026 |

## What is Hex?

Hex is a browser-based workspace where data work happens in one place. A project starts as a notebook: SQL cells, Python cells, charts, text and no-code cells, all live in the same document and all reactive, so a change upstream flows through the analysis. When the analysis is done, the same project becomes a data app, a clean interactive page with filters and controls that a business user can explore without seeing code.

The Hex agent sits inside the notebook. You ask it a question in plain language, and it writes the SQL or Python, builds the chart, and explains what it did. The work is saved as cells you can inspect and edit, so the agent is a starting point, not a black box. Threads extends the same idea to business users: they ask a question in plain language, or even from Slack, and get an answer grounded in your semantic models.

Hex is not a BI dashboard tool and it is not a chatbot. It is a workspace for people who work with data every day, with publishing built in, so analysis does not die in a notebook nobody opens.

> **Tip:** Build your first project on the demo dataset Hex preloads. It shows how cells, charts and apps connect, and you learn the workspace before you point it at real company data.

## Features

1. **Agentic notebooks.** SQL, Python and no-code cells in one reactive notebook, with the Hex agent able to draft whole chains of cells from a question.
2. **Data apps.** Publish any project as an interactive app with filters, inputs and charts, branded with your own themes, for stakeholders who do not code.
3. **Threads.** Conversational self-serve: business users ask questions in plain language and get answers grounded in semantic models, starting in Slack.
4. **Semantic models.** Sync dbt MetricFlow, Cube or Snowflake Semantic Views, so the agent and the business users share one definition of every metric.
5. **Scheduled runs and alerts.** On Team and above, projects run on a schedule and alert you when a number changes or a run fails.
6. **Git sync and collaboration.** Version history, comments, shared collections and components, and git project export keep team work organised and reviewable.

## Use cases

1. **Weekly revenue report.** An analyst builds a notebook that pulls from Snowflake, charts revenue by region, and publishes it as an app the sales team checks every Monday.
2. **Churn investigation.** A data scientist asks the agent why churn rose last month, reviews the generated SQL, and finds the segment that drove the change.
3. **Self-serve questions.** A product manager asks Threads how many users completed onboarding this week, and gets an answer without waiting in the analyst queue.
4. **Forecasting app.** A finance analyst builds a forecasting model in Python, wraps it in an app with inputs for growth assumptions, and shares it with leadership.
5. **Marketing performance.** A growth analyst combines ad spend from three sources, builds one dashboard app, and schedules it to refresh daily.
6. **Data quality checks.** A data engineer schedules a notebook that checks for missing values and broken joins, with an alert when a check fails.
7. **Board reporting.** A team publishes a branded app with the quarter's key metrics, so the board sees live numbers instead of a static slide deck.
8. **Ad-hoc exploration.** An analyst uploads a CSV, asks the agent for a first look, and has charts and a summary in minutes instead of an afternoon.

## Best for

1. **Data teams on modern warehouses.** Teams already running Snowflake, BigQuery or Databricks who want notebooks, apps and self-serve in one tool.
2. **Analysts who publish.** People whose work ends with someone else using it, not with a notebook file on their own laptop.
3. **Companies with a semantic layer.** Teams that invested in dbt or Cube get the most from Threads and the agent, because answers stay grounded.
4. **Solo analysts learning.** The free Community plan and the demo dataset are enough to learn the workflow before spending anything.

## How to use Hex

1. **Sign up at hex.tech.** A work email or Google or GitHub sign-in is enough. The Community plan is free, and the Team plan has a 14-day trial with no card.
2. **Connect a data source.** Link your warehouse or upload a file. Hex prompts you in the onboarding flow, and you can skip it and connect later.
3. **Create a project and ask the agent.** Open a new project, describe the analysis in plain language, and let the agent draft the first cells. Review the SQL and Python it wrote.
4. **Refine the analysis.** Edit cells, add charts and text, and check the numbers against a source you trust. The agent drafts, you decide.
5. **Publish as an app.** Switch to App view, add filters and layout, then publish. Share the link with stakeholders, and schedule runs so the numbers stay fresh.

## How to get the best results

1. **Connect a semantic model first.** The agent is far more accurate when it works from dbt or Cube definitions than when it guesses at raw table names.
2. **Review the generated SQL.** The agent shows its work as cells. Read the query before you trust the chart, especially on joins and filters.
3. **Keep notebooks short and focused.** One question per project, with clear text cells explaining each step, makes the work reviewable and reusable.
4. **Use scheduled runs for recurring reports.** A report that refreshes itself beats a report someone has to re-run by hand every Monday.
5. **Watch your AI credits.** Agent work costs credits, and the grant resets monthly without rolling over. Check usage before a big agent-heavy project.

## Prompts to try

These three prompts work with the Hex agent inside a notebook. Adjust the bracketed parts to your own data.

1. **First look at new data.** "Summarise this dataset: row count, date range, key columns, missing values, and the three most interesting patterns. Show one chart per pattern." Good for the first hour with a new table.
2. **Monthly breakdown.** "Show monthly [metric] by [segment] for 2026, excluding refunds, as a bar chart with a table of the underlying numbers." Good for a recurring report you will publish as an app.
3. **Find the driver.** "Revenue fell last month. Compare the last two months by [segment], and tell me which segment explains most of the drop, with the numbers." Good for turning a vague worry into a named cause.

## Pros and cons

**Pros:** notebooks, apps and self-serve questions in one workspace; the agent drafts real SQL and Python you can inspect; free Community plan is genuinely usable; strong semantic model support keeps answers grounded; scheduled runs and git sync suit real team workflows.

**Cons:** paid plans are per editor, so costs grow with every analyst; AI credits are a second meter to watch, and the grant does not roll over; business-user Threads need Team or Enterprise; SSO and audit logs sit behind custom Enterprise pricing; it assumes your team writes SQL or Python, so pure business users get less from it.

## Pricing

Hex charges per editor seat, plus AI credits and optional compute. Prices checked 6 December 2026 on hex.tech/pricing, corroborated by independent reads dated 20 November to 2 December 2026.

- **Community, $0.** Hex agent trial, any data source, all cell types, small compute, up to 5 published apps, 5 AI credits per editor a month.
- **Professional, $36 per editor per month.** Hex agent, 30 credits per editor a month, up to 5 published apps, 30-day version history, medium compute.
- **Team, $75 per editor per month.** 40 credits per editor and 10 per Explorer, unlimited published apps, scheduled runs and alerts, git sync, MCP server, compute add-ons. 14-day free trial, no card.
- **Enterprise, custom.** Explorer seat add-on, audit logs, OAuth connections, OIDC SSO, bring your own key, HIPAA and single-tenant add-ons, dedicated support.

Credit top-ups cost $25 per 50 credits, bought automatically when the shared pool drops below 25 credits, and they roll over. Extra small, small and medium compute are free; larger profiles cost from $0.32 an hour for Large to $4.06 an hour for an A10G GPU, billed per minute on Team and Enterprise. Students and educators can get Professional free, and non-profits get a discount.

### Monthly price per editor at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Hex monthly prices per editor: Community 0 dollars, Professional 36 dollars, Team 75 dollars">
<title>Hex monthly prices per editor</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Community</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Professional</text>
<rect x="70" y="50" width="108" height="18" fill="#2563eb" />
<text x="184" y="62" font-size="14" fill="#0f1e3d">$36</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Team</text>
<rect x="70" y="90" width="225" height="18" fill="#7c3aed" />
<text x="301" y="102" font-size="14" fill="#0f1e3d">$75</text>
<text x="0" y="170" font-size="12" fill="#64748b">Per editor per month, checked 6 December 2026. Enterprise is custom. AI credits and larger compute cost extra.</text>
</svg>

## Responsible use

> **Note:** The Hex agent writes SQL against your real warehouse. Always review the generated query before you run it on a large table, and never let the agent write to production data without a human check.

Do not paste secrets, customer personal data or credentials into a notebook the agent can read. Check the numbers in any published app against a trusted source before you share the link, because an app that looks polished can still carry a wrong join. Keep sensitive projects restricted, and use the audit log on Enterprise to see who changed what.

## Hex vs alternatives

**Deepnote** is a collaborative notebook for data science, strong on Python, R and machine learning, with an open source core. It is better for research-style work and model building. Hex is better when the end goal is a published data app and self-serve questions for the business.

**Tableau Pulse** watches metrics you define and pushes digests to people who will never open a notebook. It is better for executives who need to be told when a number moves. Hex is better for the analysts doing the work behind those numbers.

**Rows** is an AI spreadsheet that pulls live business data into a grid. It is better for a small team that lives in spreadsheets and wants AI formulas. Hex is better for a data team working in SQL and Python on a warehouse.

### Compare at a glance

| | Hex | Deepnote | Tableau Pulse | Rows |
|---|---|---|---|---|
| Free plan | Yes, Community | Yes | No, trial only | Yes |
| Paid plans from | $36 per editor per month | $39 per editor per month, billed yearly | $15 per user per month, billed annually | $8 per user per month |
| Best for | Data teams in SQL and Python | Data science notebooks | Executives watching KPIs | Live data in spreadsheets |
| AI assistant | Hex agent | Deepnote AI agent | Tableau Agent | AI Analyst |
| Live data connections | Warehouses and files | Databases and warehouses | Tableau Cloud sources | 50 plus business tools |
| Publish and share | Published data apps | Shared notebooks and apps | Digests to Slack, email, mobile | Published dashboards |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Hex in action

Two videos, both checked 6 December 2026:

- **Hex Foundations: Course Overview** (YouTube, Hex). The official intro to the Hex Foundations course: what Hex is, how data teams use it, and what the video series covers. [Watch on YouTube](https://www.youtube.com/watch?v=Nbw8WqZ7woU)
- **It's Just Hex 4.0: Where did this metric come from in my vibe-coded Generative App?** (YouTube, Hex). A walkthrough of Hex 4.0: building a data app from a prompt, then inspecting the lineage behind any metric. [Watch on YouTube](https://www.youtube.com/watch?v=ThH06uHrNG8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the cost, the Hex agent, data apps, data sources, AI credits, the trial, business-user questions, Hex 4.0 and security.

## Source

Facts and prices checked 6 December 2026 against hex.tech/pricing and Hex documentation, with plan prices corroborated by independent reads of the official pricing page dated 20 November to 2 December 2026. Re-check on the official site before buying: https://hex.tech
