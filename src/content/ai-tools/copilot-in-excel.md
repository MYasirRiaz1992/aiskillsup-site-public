---
id: AIT-0176
title: Copilot in Excel
slug: copilot-in-excel
description: "Copilot in Excel is Microsoft's AI assistant inside Excel. It writes formulas, builds charts and PivotTables and answers questions about your data."
category: ai-productivity-tools
topics: [spreadsheets, formulas, microsoft-365]
entities: [copilot-in-excel, microsoft-copilot]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Microsoft
officialUrl: https://www.microsoft.com/en-us/microsoft-365/copilot
pricing:
  free: false
  from: 9.99
  currency: USD
platforms: [web, windows, macos, ios, android]
factsCheckedOn: 2026-12-06
alternatives: [gemini-in-google-sheets, formula-bot, chatgpt]
kind: tool
faq:
  - q: "Is Copilot in Excel free?"
    a: "No. There is no free plan. It comes with a paid Microsoft 365 plan: Personal from $9.99 a month with limited AI credits, Premium at $19.99 a month, or a business or enterprise Copilot license."
  - q: "How much does Copilot in Excel cost?"
    a: "For individuals, Premium at $19.99 a month gives the full experience. For businesses, the Copilot add-on is $30 a user a month for enterprise, or $21 a user a month for Business, with a $18 first-year promo through 31 December 2026."
  - q: "Does Copilot in Excel need OneDrive?"
    a: "Yes. The file must be saved to OneDrive with AutoSave on, because Copilot edits the live file. Local-only files do not work with Copilot in Excel."
  - q: "What is Agent Mode in Excel?"
    a: "Agent Mode is Copilot's multi-step mode, generally available since January 2026. It plans a job, then carries it out across the workbook, for example building a PivotTable and a chart from one request."
  - q: "Can Copilot in Excel run Python?"
    a: "Yes. Copilot runs Python under the hood for deeper analysis, so it can do statistical work and advanced calculations that plain formulas cannot."
  - q: "Can Copilot in Excel write formulas?"
    a: "Yes. It generates formulas from plain English, explains existing formulas, and can create new formula columns across multiple sheets. It also has a =COPILOT() function for in-cell AI."
  - q: "Does Copilot in Excel work on mobile?"
    a: "Yes, on iOS 26 or Android 13 or later, with a qualifying Microsoft 365 plan. The full experience is on Excel for the web and desktop."
  - q: "Which model does Copilot in Excel use?"
    a: "Copilot lets you choose between OpenAI and Anthropic reasoning models in the interface, and an Auto setting weighs accuracy, speed and cost to pick a model per request."
  - q: "Can Copilot in Excel change my data without asking?"
    a: "In Edit mode it changes the workbook directly, and you watch its reasoning in the pane while cells update live. Plan mode writes out the approach first so you confirm before anything moves, and Chat mode never touches the sheet."
  - q: "Is my data used to train Copilot?"
    a: "No. Microsoft says Copilot in Microsoft 365 does not train on your work data. Your files stay inside your Microsoft 365 tenant and its enterprise controls."
---

## Summary

Copilot in Excel is Microsoft's AI assistant built into Excel. It writes formulas, explains the ones you already have, builds charts, PivotTables and dashboards, and answers questions about your data. It lives in the ribbon, edits the workbook directly, and runs Python under the hood. It is not sold on its own: it comes with a Microsoft 365 plan.

## Key facts

| | |
|---|---|
| What it does | AI assistant inside Excel for formulas, charts and analysis |
| Vendor | Microsoft |
| Free plan | No, a paid Microsoft 365 plan is required |
| Paid plans from | $9.99 a month (Personal, limited AI credits) |
| Full experience from | $19.99 a month (Premium) or $30 a user a month (enterprise add-on) |
| Needs | File saved to OneDrive with AutoSave on |
| Platforms | Excel for the web, Windows, macOS, iOS, Android |
| Official site | https://www.microsoft.com/en-us/microsoft-365/copilot |
| Facts checked on | 6 December 2026 |

## What is Copilot in Excel?

Copilot in Excel is the Excel half of Microsoft 365 Copilot. You open a workbook, click the Copilot button, and describe the job in plain words. Copilot can add a formula column, build a PivotTable, format a range, highlight outliers, or explain why a number moved. It works in three modes: Edit changes the workbook itself, Plan writes out the approach first so you confirm before anything moves, and Chat keeps answers in the pane and never touches the sheet.

The 2026 version is more capable than the first release. Agent Mode, generally available since January 2026, handles multi-step jobs through conversation, and Copilot runs Python under the hood for analysis that plain formulas cannot do. It can also search the web with citations to ground a response, and it lets you switch between OpenAI and Anthropic reasoning models.

Copilot in Excel is not a standalone product and it is not a free add-in. It is a feature of a Microsoft 365 subscription, and the license you hold decides how much of it you get. It is also not magic: it needs your file in OneDrive with AutoSave on, and it can still misread a messy sheet, so you check its work before you trust it.

> **Tip:** Use Plan mode for anything that changes a lot of cells. Copilot writes out its approach first, you confirm it, and only then does it touch the workbook.

## Features

1. **Formulas in plain English.** Describe the calculation and Copilot writes the formula, or paste a formula and ask what it does. The =COPILOT() function brings AI into a cell.
2. **Edit, Plan and Chat modes.** Edit changes the sheet directly, Plan shows the approach first for approval, and Chat answers questions without touching any cell.
3. **Agent Mode.** Multi-step jobs through conversation: build a PivotTable and a chart, clean a range and format it, all from one request.
4. **Charts, PivotTables and dashboards.** Copilot creates charts and PivotTables with editable links to the source data, and builds dashboards and templates from scratch.
5. **Python-powered analysis.** Copilot runs Python under the hood, so it can do statistical analysis, deeper calculations and advanced charts.
6. **Web search with citations.** Copilot can search the web to ground a response, with sources shown, so an answer about a current figure is not just a guess.

## Use cases

1. **Monthly close.** A finance analyst asks Copilot to reconcile the month, flag the accounts that moved most, and build a summary table for the review meeting.
2. **Sales dashboard.** A sales manager asks for a dashboard with revenue by region, top products and a trend chart, built from the raw orders sheet.
3. **Budget forecast.** A planner asks Copilot to forecast next quarter from historical spend, with the assumptions stated in the sheet.
4. **Clean a messy export.** An operations lead asks Copilot to fix date formats, remove blanks and standardize product names across 10,000 rows.
5. **Explain an inherited workbook.** A new hire asks what a complex workbook does, which formulas drive the totals, and where the fragile parts are.
6. **Build a PivotTable.** A marketer asks for a PivotTable of campaign spend by channel and week, with a chart, without building it by hand.
7. **Find outliers.** An auditor asks Copilot to highlight the rows that break the pattern, then sort and filter to the exceptions worth checking.
8. **Prepare a board report.** A director asks for a one-page summary of the quarter with the key numbers, the trends and three questions to ask.

## Best for

1. **Finance teams.** Month-end close, forecasting, variance analysis and board reports, all inside the workbook the team already uses.
2. **Excel-heavy businesses.** Companies that already live in Excel and want AI without a new tool, a new login or a new workflow.
3. **Analysts in Microsoft 365 shops.** Analysts who work across Word, Excel, PowerPoint and Outlook and want one assistant everywhere.
4. **Managers who live in spreadsheets.** Managers who need answers from a sheet without learning formulas or waiting for the data team.

## How to use Copilot in Excel

1. **Save the file to OneDrive and turn on AutoSave.** This is a requirement. Copilot does not work on local-only files.
2. **Open the Copilot pane.** Click the Copilot icon in the top right of Excel, on the web or desktop.
3. **Pick a mode.** Use Edit for direct changes, Plan for big jobs you want to approve first, and Chat for questions that should not touch the sheet.
4. **Describe the task in plain words.** Name the range or table if it matters. "Build a PivotTable of revenue by region and month, then add a bar chart" beats "analyze this".
5. **Review the changes and accept them.** Watch the reasoning in the pane, check the cells it changed, and undo anything that looks wrong before you save.

## How to get the best results

1. **Put your data in a table.** Select the range and press Ctrl+T. Tables give Copilot clean headers and a clear range to work with.
2. **Name the range in your prompt.** "In the Sales table" is safer than "in this sheet", because Copilot knows exactly which cells you mean.
3. **Ask for the reasoning.** Add "Explain what you changed and why" after a big edit. The explanation is often where a mistake shows up.
4. **Do one job per message.** A long list of unrelated tasks in one message gets a weaker answer. Break the work into steps and check each one.
5. **Use Chat mode to explore.** When you are not sure what you want, ask questions in Chat mode first. It costs nothing in the sheet and never changes a cell.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Build a summary.** "Summarize this sales table: total revenue by month, top 5 products, and the three biggest changes from last month. Put the summary in a new sheet called Summary." Good for a recurring monthly report.
2. **Explain a formula.** "Explain what this formula does, step by step, and tell me what breaks if the lookup value is missing: [paste formula]." Good for inherited workbooks.
3. **Find the outliers.** "In the Expenses table, highlight any row where the amount is more than twice the average for its category, and list those rows with their dates." Good for a quick audit.

## Pros and cons

**Pros:** built into Excel with nothing to install, Agent Mode handles multi-step jobs, Python under the hood, model choice between OpenAI and Anthropic, works across all Microsoft 365 apps, your data is not used for training.

**Cons:** no free plan, and the licensing is confusing, with six different SKUs that decide what you get. It needs OneDrive and AutoSave, so local files do not work. Usage limits vary by plan and are not published as fixed numbers. Enterprises with 2,000 or more seats lost free Copilot Chat access inside Office apps in April 2026.

## Pricing

Copilot in Excel is not sold on its own. It comes with a Microsoft 365 plan, and the plan decides how much Copilot you get. Prices checked 6 December 2026 from Microsoft's own pages and independent reads dated September to November 2026.

- **Microsoft 365 Personal, $9.99 a month.** Copilot in the apps through AI credits, with limited usage. $99.99 a year. 1 TB of OneDrive storage.
- **Microsoft 365 Family, $12.99 a month.** Up to 6 people, but Copilot AI features are for the subscription owner only. $129.99 a year.
- **Microsoft 365 Premium, $19.99 a month.** The full experience for individuals: extensive usage limits plus Researcher, Analyst, Cowork and AI Restyle in OneDrive. $199.99 a year.
- **Microsoft 365 Pro, $99.99 a month.** Monthly billing only, 5 TB of storage and the highest usage limits.
- **Microsoft 365 Copilot Business add-on, $21 a user a month.** Paid yearly, with a $18 promo for the first year on purchases through 31 December 2026. Up to 300 users. $25.20 billed monthly.
- **Business Standard with Copilot, $23.50 a user a month.** Paid yearly. A bundle of the base plan plus Copilot.
- **Business Premium with Copilot, $32 a user a month.** Paid yearly.
- **Microsoft 365 Copilot enterprise add-on, $30 a user a month.** Paid yearly, or $31.50 paid monthly on an annual commitment.

Business subscriptions without the add-on get a standard-access version labeled M365 Copilot (Basic). The cheapest route to the full Excel experience for one person is Premium at $19.99 a month.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Copilot in Excel monthly prices: Personal 9.99 dollars, Premium 19.99 dollars, Business 23.50 dollars, Enterprise 30 dollars">
<title>Copilot in Excel monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Personal</text>
<rect x="70" y="10" width="30" height="18" fill="#2563eb" />
<text x="106" y="22" font-size="14" fill="#0f1e3d">$9.99</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Premium</text>
<rect x="70" y="50" width="60" height="18" fill="#2563eb" />
<text x="136" y="62" font-size="14" fill="#0f1e3d">$19.99</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Business</text>
<rect x="70" y="90" width="71" height="18" fill="#2563eb" />
<text x="147" y="102" font-size="14" fill="#0f1e3d">$23.50</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Enterprise</text>
<rect x="70" y="130" width="90" height="18" fill="#7c3aed" />
<text x="166" y="142" font-size="14" fill="#0f1e3d">$30</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Business is Business Standard with Copilot.</text>
</svg>

## Responsible use

> **Note:** Copilot edits your live workbook in Edit mode. Use Plan mode for big changes, and keep a copy of the file before you let it restructure a sheet you cannot rebuild.

Do not paste passwords, private customer data or trade secrets into any AI tool, and remember that a Copilot answer about numbers can be confidently wrong. Check totals, formulas and claims before they go into a report or a decision. For regulated or audited work, keep a human in the loop and keep version history on, so a bad edit can be undone.

## Copilot in Excel vs alternatives

**Gemini in Google Sheets** is the Google equivalent. It writes formulas, builds charts and fills columns with the =AI() function, and it starts cheaper at $14 a user a month on Workspace Business Standard. Copilot wins if your team already lives in Microsoft 365.

**Formula Bot** is the independent option. It generates and explains formulas inside Excel and Google Sheets, connects to 30 data sources, and builds dashboards that refresh themselves, from $20 a month with a free plan. Copilot wins on native integration and Agent Mode.

**ChatGPT** is the broader generalist. It writes formulas, explains code and analyzes uploaded files, from $8 a month, and it now has its own Excel add-in. Copilot wins on working inside the workbook itself, with no add-in and no copy-paste.

### Compare at a glance

| | Copilot in Excel | Gemini in Google Sheets | Formula Bot | ChatGPT |
|---|---|---|---|---|
| Free plan | No | No | Yes | Yes |
| Paid plans from | $9.99 a month (Personal) | $14 a user a month (Business Standard) | $20 a month (Pro) | $8 a month (Go) |
| Best for | Excel users in Microsoft 365 | Sheets users in Google Workspace | Excel formulas and dashboards | Everyday work, drafting, coding |
| Lives inside the app | Yes | Yes | Add-in | Add-in |
| Needs cloud save | OneDrive | Google Drive | No | No |
| Multi-step agent mode | Yes | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Copilot in Excel in action

Two videos, both checked 6 December 2026:

- **Copilot in Excel** (YouTube, Microsoft). Microsoft's own walkthrough: clean up data, build formulas, and turn numbers into visual charts and graphs. [Watch on YouTube](https://www.youtube.com/watch?v=vsSqsl3j-dA)
- **How to Use Copilot Inside of Excel** (YouTube, Pragmatic Works). Amelia Roberts shows how to get started, enable AutoSave, and use Copilot to analyze and visualize data. [Watch on YouTube](https://www.youtube.com/watch?v=7z-MKRI3Lpk)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, OneDrive, Agent Mode, Python, formulas, mobile, models, unwanted changes and data training.

## Source

Facts and prices checked 6 December 2026 on Microsoft's official Copilot page at https://www.microsoft.com/en-us/microsoft-365/copilot, with plan prices corroborated by independent reads of Microsoft's pricing pages dated September to November 2026. Re-check on the official site before publishing: https://www.microsoft.com/en-us/microsoft-365/copilot
