---
id: AIT-2293
title: Grist
slug: grist
description: "Grist is a relational spreadsheet and database with Python formulas, access rules and an AI Assistant. Free plan, paid from $8 per user a month."
category: ai-productivity-tools
subcategory: Spreadsheet and Database Tools
topics: [spreadsheet, database, productivity, collaboration]
entities: [grist, grist-labs]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Grist free?"
    a: "Yes. The Free plan costs $0 and includes unlimited documents, up to 5,000 records per document, up to 10 team members and 30 days of snapshot history. The open source Community edition is also free to host on your own server."
  - q: "How much does Grist cost?"
    a: "Pro costs $8 per user a month billed annually or $10 billed monthly. Business costs $24 per user a month billed annually or $30 billed monthly, with a minimum of 5 users. Enterprise pricing is custom."
  - q: "What are the AI limits on the free plan?"
    a: "Free includes 100 AI Assistant credits granted one time, not every month. Pro starts at 100 credits a month and Business starts at 2,000 credits a month. Paid plans can add 500 credits a month for $10 or 2,000 for $29."
  - q: "What is a record in Grist?"
    a: "A record is a row in a table. The record limit counts all rows across all tables in one document, so a Free document can hold 5,000 rows in total."
  - q: "Does Grist support Python formulas?"
    a: "Yes. Grist supports Excel style spreadsheet functions and full Python formulas, including the Python standard library. The AI Assistant can write a formula from a plain English description."
  - q: "Can I host Grist myself?"
    a: "Yes. The Community edition is free and open source and runs on your own server. Paid self hosted options add features such as the AI Assistant, automations, custom single sign on and audit log streaming."
  - q: "How does Grist control who sees what?"
    a: "Granular access rules can control who can see or edit tables, columns and records, down to individual cells. This lets one document serve people who should each see only part of the data."
  - q: "Can Grist import my spreadsheet?"
    a: "Yes. Grist imports Excel and CSV files, and the AI Assistant can help restructure flat spreadsheet data into connected tables."
  - q: "What can the Grist AI Assistant do?"
    a: "It can answer questions about your document, write and explain formulas, create or modify tables and pages, build summaries and help clean data. Check its changes before you rely on them."
  - q: "Is Grist good for a small team?"
    a: "Yes, if your work is structured data that has outgrown a plain spreadsheet. The Free plan covers small projects, and Pro is priced below several rivals, but check the record limit before you commit."
vendor: Grist Labs
officialUrl: https://www.getgrist.com
pricing:
  free: true
  from: 8
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [notion-ai, airtable, coda]
kind: tool
---

## Summary

Grist is a relational spreadsheet and database for teams whose data has outgrown a plain spreadsheet. Tables link to each other, access rules can hide data down to a single cell, and formulas can use full Python. A built in AI Assistant can answer questions, write formulas and help build tables and pages. The Free plan is generous for small projects, with unlimited documents and up to 5,000 records in each, although its 100 AI credits are granted one time only. Paid plans start at $8 per user a month billed annually, and a free open source edition can be self hosted.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Relational spreadsheet and database with pages, forms, charts and an AI Assistant |
| Vendor | Grist Labs |
| Free plan | Yes, unlimited documents, up to 5,000 records per document, up to 10 team members |
| AI on Free | 100 AI Assistant credits, granted one time |
| Paid plans from | $8 per user a month billed annually for Pro, or $10 billed monthly |
| Self hosting | Free open source Community edition, plus paid self hosted options |
| Platforms | Web, plus self hosted installations |
| Official site | https://www.getgrist.com |
| Facts checked on | 13 December 2026 |

## What is Grist?

Grist sits between a spreadsheet and a database. A Grist document holds several tables, and a column in one table can reference records in another table, so a customer name, a product or a project is stored once and reused everywhere it is needed. That structure is the main difference from Excel or Google Sheets, where the same fact is often copied into many rows and then drifts out of date in some of them.

On top of the tables you build pages. A page can combine tables, card views, charts and summary tables, so one document can act as a small internal app. Forms collect new records from people who never open the document, and custom widgets can show data on a map or a calendar.

Formulas come in two flavours. Most Excel style functions are supported, and Grist also allows full Python formulas, including the standard library. If you do not write Python, the AI Assistant can draft the formula from a plain English request for you to read and test.

Sharing is unusually strong. Access rules decide who may see or edit a table, column or record, down to each cell, so a manager can see every row while each member sees only their own. Grist is also open source: the Community edition runs on your own server at no licence cost, and documents export as a single file with data, formulas, views and access rules.

## Features

1. **Relational tables.** Link tables with reference columns so each fact is stored once. Summary tables group and total records in the style of a pivot table.
2. **Python and spreadsheet formulas.** Use familiar Excel style functions, or write Python with the full standard library for calculations a normal formula cannot express.
3. **AI Assistant.** Ask questions about the document in plain language, get formulas written for you, and have the Assistant create or modify tables, pages and summaries. Credits apply, and the Free allowance is one time only.
4. **Granular access rules.** Control who can see or edit data down to a single cell, so one document can safely serve a whole team and outside guests.
5. **Pages, forms and widgets.** Build dashboards from tables, cards and charts, collect data with forms and surveys, and add custom widgets such as maps and calendars.
6. **Collaboration and integrations.** Work in real time with comments and mentions, share by link, and connect other tools through the API, MCP calls, webhooks and third party integrators.

## Use cases

1. **A customer list that stays clean.** A small business keeps customers in one table and orders in another, linked by reference, so a changed phone number updates everywhere at once.
2. **Project tracking with private rows.** A team lead sees every task, while each member sees and edits only the tasks assigned to them, all in one document.
3. **Stock and inventory.** Products, suppliers and movements live in connected tables, with summary views showing what is running low.
4. **Collecting responses.** A form gathers sign ups, feedback or applications straight into a table, ready to sort, filter and summarise.
5. **Replacing a fragile spreadsheet.** A finance or operations sheet with copied values and long formulas is rebuilt as linked tables with Python formulas that are easier to check.
6. **A simple internal database.** A club, school or charity tracks members, payments and events without buying a full database product.
7. **Reporting for managers.** Charts and summary tables on one page show totals by month, team or category, and update as records change.
8. **Data cleaning.** Import a messy CSV, then use formulas or the AI Assistant to standardise names, spot duplicates and fix formats in a repeatable way.

## Best for

1. **Small teams outgrowing spreadsheets.** The Free plan covers real work, and Pro adds room at a modest per user price.
2. **People who think in tables.** If your work is lists that connect to other lists, the relational model fits better than a document tool.
3. **Technical users who want Python.** Full Python formulas and an API give more power than formula only rivals.
4. **Organisations that want control of data.** The open source edition and single file export reduce lock in and allow self hosting.

## How to use Grist

1. **Create an account and a document.** Start at the official site, or install the Community edition on your own server if you prefer to self host.
2. **Import or build your tables.** Bring in an Excel or CSV file, or create tables from scratch and set a type for each column, such as text, number, date, choice or reference.
3. **Link the tables.** Add reference columns where one table points at another, then check that summaries and lookups show the values you expect.
4. **Build a page for daily work.** Arrange the tables, cards and charts people need most, and add a form if others should submit records.
5. **Set access rules and share.** Invite team members or guests, write rules for who can see and edit what, and test the rules with a second account before sharing widely.

## How to get the best results

1. **Design tables before importing everything.** Decide what each table represents, such as customers, orders and products, so references replace copied values from the start.
2. **Use column types and choices.** Typed columns and fixed choice lists catch bad entries early and make summaries and charts reliable.
3. **Ask the AI Assistant for one job at a time.** A clear request, such as a formula that flags overdue invoices, gets a better result than a long mixed instruction, and it is easier to check.
4. **Read every AI change.** The Assistant can modify data and structure, so review its formulas and edits, and use snapshot history to roll back if something looks wrong.
5. **Watch the record count.** Records are counted across all tables in a document, so plan for the 5,000 Free limit or move to Pro before a busy document hits the ceiling.

## Prompts to try

These four prompts are written for the Grist AI Assistant inside a document. Replace the bracketed parts with your own table and column names, and check the result before you keep it.

1. **Write a formula.** "Write a formula for the Status column that shows Overdue when the Due Date is before today and Paid is not ticked, and OK otherwise." Good for a first Python or spreadsheet formula you can then read and test.
2. **Summarise the data.** "Create a summary table that totals Amount by Month and by Category, and add a chart of the monthly totals." Good for turning raw records into a report page.
3. **Clean a column.** "Standardise the City column so names use title case with no extra spaces, and list any values you are unsure about before changing them." Good for tidy data without silent damage.
4. **Explain the document.** "Explain how the tables in this document are linked, and tell me which columns look duplicated or unused." Good for understanding a document someone else built.

## Pros and cons

**Pros:** a genuinely useful Free plan with unlimited documents, access rules and Python formulas. Pro is cheaper per user than Airtable or Notion Business. The open source edition and single file export limit lock in, and cell level access rules are stronger than most rivals.

**Cons:** Free AI is 100 credits once, so regular AI use means a paid plan or credit packs. Record limits count every table in a document. Business needs at least 5 users. It is a data tool first, so it suits long writing less than document rivals, and self hosting means running your own server.

## Pricing

Prices are in US dollars and were checked on the official pricing page on 13 December 2026. Annual billing saves 20 percent on the paid cloud plans. Nonprofit organisations can get 50 percent off Pro.

| Plan | Price | Records per document | AI Assistant credits | Snapshot history |
| --- | --- | --- | --- | --- |
| Free | $0 | Up to 5,000 | 100, one time | 30 days |
| Pro | $8 per user a month billed annually, $10 monthly | Up to 100,000 | Starting at 100 a month | 3 years |
| Business | $24 per user a month billed annually, $30 monthly, minimum 5 users | Up to 150,000 | Starting at 2,000 a month | 5 years |
| Enterprise | Custom | Custom | Custom | Custom |
| Community edition | $0, self hosted | Set by your server | Legacy AI Formula Assistant | Set by your server |

Free includes up to 10 team members, 2 free guests per document, 1 GB of attachments per document and 3,000 API and MCP calls a month for the team, and the pricing page notes Free is for the US region, with an EU region in early access. Pro raises storage to 3 GB per document and API access to 40,000 calls per document a day. Business raises those to 20 GB and 60,000 calls, and adds automations and priority email support. Extra AI credits cost $10 a month for 500 or $29 for 2,000. Paid self hosted Grist is $24 per user a month billed annually or $30 monthly, and organisations under $1 million in total annual income may request a free activation key.

## Responsible use

Test access rules before sharing. A slightly wrong rule can expose private rows, so check the view from a guest or member account first. Keep exports of important documents, and remember Free snapshot history goes back only 30 days.

Be careful with the AI Assistant. Grist says data is sent to OpenAI only when you submit a request, but still keep passwords and sensitive records out of AI requests unless your organisation has approved that use. Read AI formulas and edits before trusting totals that affect money or decisions.

## Grist vs alternatives

**Notion AI** is the better home for writing, notes and team knowledge. Plus is $10 per member a month billed annually, but full Notion AI sits on Business at $20. Choose Grist when the data itself is the product and you need references, Python and strict access rules.

**Airtable** is the closest well known rival, with a polished interface and a large ecosystem. Team is $20 per seat a month billed annually, and Free allows 1,000 records per base. Grist Pro is cheaper and allows more records, while Airtable may feel easier for beginners.

**Coda**, now sold as Superhuman Docs, blends documents, tables and automations, and charges per Doc Maker. Pro is $12 per Doc Maker a month billed annually, with editors and viewers free. Grist is stronger when you want a true relational structure, Python and self hosting.

### Compare at a glance

| Feature | Grist | Notion AI | Airtable | Coda |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 5,000 records per document | Yes, limited AI trial | Yes, 1,000 records per base | Yes, with shared doc limits |
| Paid plans from | $8 per user a month billed annually | $10 per member a month billed annually, full AI on Business at $20 | $20 per seat a month billed annually | $12 per Doc Maker a month billed annually |
| Best for | Relational data, access rules, Python | Notes, docs and team knowledge | Polished database apps | Docs with tables and automations |
| Python formulas | Yes, full Python | No | No | No |
| Self hosting | Yes, free Community edition | No | No | No |
| AI limits | 100 credits one time on Free, monthly credits on paid plans | Trial on Free and Plus, credits on Business | AI credits per seat by plan | AI included by plan, editors free |

Rival prices were checked against official pricing information in December 2026. Prices and limits change, so check each official site before you pay.

## Watch: Grist in action

Two plain video links, checked 13 December 2026:

- **Grist overview** (YouTube). A short high level tour of what Grist does, linked from the official Grist site. [Watch on YouTube](https://www.youtube.com/watch?v=XyVPJ-7bDpY)
- **Build Your Document with AI** (Grist webinar). The team builds a document from a blank page with the AI Assistant, including what the AI can and cannot do. [Watch on YouTube](https://www.youtube.com/watch?v=QSCUvjO62FY)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, AI credit limits, records, Python formulas, self hosting, access rules, imports, the AI Assistant and small team use.

## Source

Facts, limits and prices checked 13 December 2026 against the official Grist pricing page and product pages. Re-check on the official site before publishing: https://www.getgrist.com
