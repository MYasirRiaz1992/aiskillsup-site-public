---
id: AIT-2292
title: NocoDB
slug: nocodb
description: "NocoDB turns databases into spreadsheets with grid, kanban and form views. Free cloud and self hosted plans, paid cloud from $12 a seat a month."
category: ai-productivity-tools
subcategory: Database and Spreadsheet Tools
topics: [database, spreadsheet, no code, automation, self hosting]
entities: [nocodb, nocoai]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is NocoDB free?"
    a: "Yes. NocoDB Cloud has a free plan with 3 editor seats, 10 commenter seats, 1,000 records and 1 GB of storage. The self hosted Community edition is also free, with unlimited records, storage and seats, but you run and maintain the server yourself."
  - q: "How much does NocoDB cost?"
    a: "Paid NocoDB Cloud plans start at $12 per seat a month billed annually for Plus, or $15 billed monthly. Business is $24 per seat a month billed annually, and Scale is $45 per seat a month billed annually. Prices were checked on 13 December 2026."
  - q: "What is NocoDB used for?"
    a: "NocoDB is used to build online databases with a spreadsheet style interface. Teams use it for customer records, inventory, project tracking, operations lists and internal tools, with grid, kanban, gallery, form, calendar and map views over the same data."
  - q: "Can NocoDB connect to my own database?"
    a: "Yes. NocoDB can work with an existing Postgres or MySQL database, and it can also use its own hosted database. On NocoDB Cloud, external database connections need the Business plan or above. The Plus plan does not support them."
  - q: "Does NocoDB have AI features?"
    a: "Yes, but they are limited by plan. NocoAI, the built in assistant, is available on NocoDB Cloud Plus and above and uses monthly credits. On self hosted plans it needs Business or above and your own AI provider setup. The free self hosted Community edition does not include NocoAI."
  - q: "What can NocoAI do?"
    a: "NocoAI can build tables, fields, links and views from a plain language request, answer questions about records, update records in bulk, import files and help build dashboards and workflows. It asks for approval before destructive actions and follows your project role."
  - q: "Is NocoDB open source?"
    a: "NocoDB describes itself as fair code. The free self hosted Community edition can be run on your own server with unlimited records and seats. Read the current licence before you offer NocoDB to other people as a hosted service, because that use may need a commercial licence."
  - q: "Do I need to code to use NocoDB?"
    a: "No. You can create tables, fields, views and forms without code. Coding skills help if you self host, connect external databases, use the API, write scripts or set up webhooks and automations for a team."
  - q: "What are the limits of the free cloud plan?"
    a: "The free cloud plan allows 3 editor seats, 10 commenter seats, 1,000 records, 1 GB of storage, 100 automation runs and 1,000 API calls a month, plus 1 extension and 1 interface of up to 3 pages. It is a trial sized plan for a small project, not a large team database."
  - q: "Is NocoDB a good Airtable alternative?"
    a: "For many teams, yes. NocoDB gives a similar spreadsheet and database way of working, with the extra choice of self hosting and keeping data on your own server. Airtable may still suit teams that want a fully hosted product with no server work. Check official site pricing before you decide."
vendor: NocoDB Inc.
officialUrl: https://nocodb.com
pricing:
  free: true
  from: 12
  currency: USD
platforms: [web, self hosted]
factsCheckedOn: 2026-12-13
alternatives: [notion-ai, monday-com, clickup-brain]
kind: tool
---

## Summary

NocoDB turns a database into a spreadsheet that a whole team can use. You build tables with rows and columns, then view the same records as a grid, a kanban board, a gallery, a form, a calendar or a map. You can use NocoDB Cloud, or you can run NocoDB on your own server and keep the data under your control.

There is a free cloud plan and a free self hosted Community edition. Paid cloud plans start at $12 per seat a month billed annually. The AI assistant, NocoAI, is a paid feature on cloud plans and is not part of the free self hosted edition, so read the pricing section carefully before you plan around it.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Builds online databases with a spreadsheet style interface |
| Vendor | NocoDB Inc. |
| Free plan | Yes, cloud free plan and free self hosted Community edition |
| Paid plans from | $12 per seat a month billed annually on NocoDB Cloud |
| AI assistant | NocoAI on cloud Plus and above, using monthly credits |
| Database options | Hosted database, or your own Postgres or MySQL database |
| Platforms | Web, self hosted |
| Official site | https://nocodb.com |
| Facts checked on | 13 December 2026 |

## What is NocoDB?

NocoDB is a no code database tool. A base holds tables. Each table holds records in rows, with fields for text, numbers, dates, attachments, links to other records and formulas. It feels close to a spreadsheet, but the data is stored as a real database, so links between tables stay consistent when records change.

You can start from scratch in NocoDB Cloud, or connect NocoDB to an existing Postgres or MySQL database and give your team a friendly screen for data that already exists. That second option is the main reason many teams choose it over a plain spreadsheet. The data can stay in a database your company controls, while non technical staff work in views they understand.

NocoDB is not a general AI chatbot. Its AI features sit inside the database work. NocoAI helps build and change tables, views, dashboards and workflows, and answers questions about records. An MCP server lets supported AI clients work with a project through controlled tools. These features have plan limits. NocoAI is not on the free cloud plan, and the free self hosted Community edition does not include it. On self hosted Business and above, you configure your own AI provider.

The licence needs care too. NocoDB calls itself fair code. Running the free Community edition for your own internal work is the normal path. Offering NocoDB to other people as a hosted service may need a commercial licence, so read the current licence on the official site if that is your plan.

## Features

1. **Spreadsheet style tables.** Create tables and fields in a familiar grid. Add text, number, date, select, attachment, link, lookup, rollup and formula fields, then filter, sort and group records for each team.
2. **Six views over one set of data.** Grid, kanban, gallery, form, calendar and map views. Sales can work in kanban stages while a manager reads the same records in a grid and customers submit records through a form.
3. **Bring your own database.** Connect an existing Postgres or MySQL database, or use the hosted database in NocoDB Cloud. On cloud, external database connections start on Business. Plus does not support them.
4. **Forms, sharing and roles.** Share a form to collect records, and give people owner, creator, editor, commenter or viewer roles. Record comments keep discussion next to the data.
5. **API, webhooks and automations.** Projects can be reached through an API, and webhooks and workflows can react when records change. Automation runs and API calls are limited by cloud plan.
6. **NocoAI and MCP access.** On cloud Plus and above, NocoAI builds tables, fields, links and views from plain language, answers questions about records and updates records in bulk. The MCP server lets supported AI clients query and edit records, with wider tools on cloud and licensed self hosted deployments. Community edition MCP access is limited to record tools.

## Use cases

1. **Customer records.** Companies, contacts and deals in linked tables, with deals as a kanban board by stage.
2. **Inventory.** Products, stock counts, suppliers and reorder dates, with gallery view for photos.
3. **Projects.** Tasks, owners, due dates and status in a grid, with calendar view for deadlines.
4. **Operations.** Equipment, maintenance dates, locations and responsible staff, with map view for sites.
5. **Content planning.** Articles, authors, categories and publish dates, filtered to drafts needing review.
6. **Internal requests.** Staff submit IT, leave or purchase requests by form. Managers approve from a filtered view.
7. **Existing database screen.** Support staff search and update Postgres or MySQL records without writing SQL.
8. **Field data.** Teams collect survey answers, photos and locations by form for office reporting.

## Best for

1. **Teams that outgrew spreadsheets.** Structure, links and roles, with a familiar grid.
2. **Companies that want data control.** Self host on your own server, and take on updates, backups and security.
3. **Builders of internal tools.** Forms, views, interfaces, workflows and an API for small internal apps.
4. **Database owners.** A usable screen over Postgres or MySQL for people who should not use a database console.

## How to use NocoDB

1. **Choose cloud or self hosted.** Cloud needs no server work. Self hosted suits data control if your team can run updates and backups.
2. **Create a base and first table.** Name it for the job. Use clear field names and correct types for dates, numbers and status.
3. **Link related tables.** Link contacts to companies so names are not typed five different ways.
4. **Add views for each job.** Grid for entry, kanban for stages, calendar for dates, form for new requests.
5. **Invite with the smallest role needed.** Editors only where records must change. Test shared forms before sending them out.

## How to get the best results

1. **Plan tables first.** One row should mean one customer, one order or one task.
2. **Use field types properly.** Dates as dates and money as numbers, or sorting and reports will break.
3. **Fix status values.** A small select list keeps kanban boards and counts clean.
4. **Check AI changes.** Review new fields, formulas and bulk updates on a small set of records first.
5. **Watch plan limits.** Records, storage, automation runs and API calls can fill a free plan fast.

## Prompts to try

For NocoAI on a paid cloud plan, or a self hosted plan with AI configured. Replace the bracketed parts.

1. **Build a base.** "Build a project to manage [our sales pipeline], with linked companies, contacts and deals, plus a kanban view by stage."
2. **Clean a view.** "Show deals that close this month, group them by owner, and hide fields not needed for the sales meeting."
3. **Answer from records.** "How many open tasks are overdue, and which owners have the most? List the records you counted."
4. **Bulk update.** "Find inventory below [5] in stock and set status to reorder. Show the list before changing anything."

## Pros and cons

**Pros:** familiar spreadsheet feel with real database structure, six views, free cloud testing, free self hosted Community edition with unlimited records and seats, your own Postgres or MySQL database, and an API. Plus and Business cap billed editor seats at nine.

**Cons:** free cloud is small at 1,000 records and 1 GB. Cloud external database connections need Business, not Plus. NocoAI needs paid cloud, or paid self hosted with your own AI provider. Self hosting adds server, backup and security work, and the fair code licence needs reading if you host for others.

## Pricing

Prices are in US dollars, checked on the official pricing page on 13 December 2026. Cloud and self hosted limits differ, so compare the right option for your setup.

Cloud Free costs $0, with 3 editor seats, 10 commenter seats, 1,000 records, 1 GB of storage, 100 automation runs, 1,000 API calls a month, 1 extension and 1 interface of up to 3 pages. Cloud Plus costs $12 per seat a month billed annually, or $15 billed monthly, capped at 9 paid editor seats, so unlimited editor seats cost $108 a month billed annually. It allows 50,000 records, 20 GB of storage, 30,000 automation runs and 100,000 API calls a month. External database connections are not supported on Plus.

Cloud Business costs $24 per seat a month billed annually, or $30 billed monthly, also capped at 9 paid editor seats. It allows 300,000 records, 100 GB of storage, 120,000 automation runs, 1,000,000 API calls a month and 10 external database connections, plus private bases and SAML single sign on. Cloud Scale costs $45 per seat a month billed annually, or $54 billed monthly, with a minimum of 3 seats, 1 million records, 150 GB of storage, 240,000 automation runs, 5 million API calls a month, row level security and audit logs. Enterprise is priced by the sales team.

The self hosted Community edition costs $0, with unlimited records, storage and seats, all roles, six views, comments and webhooks, up to 2 workflows per base and up to 2 interfaces per workspace. Self hosted Business costs $24 per seat a month billed annually and adds single sign on, table and field permissions, teams, unlimited interfaces and single provider AI using your own key. Self hosted Scale costs $45 per seat a month billed annually, minimum 3 seats, and adds audit logs, row level security, unlimited workspaces and multi provider AI.

AI use on cloud draws on monthly credits. Official docs list 1,000 credits a month per workspace on Free, 3,000 per billed editor seat on Plus, 6,000 on Business, 11,250 on Scale and 15,000 on Enterprise, with extra packs from $10 for 10,000 credits. NocoAI itself is listed for cloud Plus and above, so do not assume free plan credits give you the full assistant.

| Plan | Price | Records | Storage | Key limit to note |
|---|---|---|---|---|
| Cloud Free | $0 | 1,000 | 1 GB | 3 editor seats, 100 automation runs |
| Cloud Plus | $12 per seat a month billed annually | 50,000 | 20 GB | No external database connections |
| Cloud Business | $24 per seat a month billed annually | 300,000 | 100 GB | 10 external database connections |
| Cloud Scale | $45 per seat a month billed annually | 1 million | 150 GB | Minimum 3 seats |
| Self hosted Community | $0 | Unlimited | Unlimited | 2 workflows per base, no NocoAI |
| Self hosted Business | $24 per seat a month billed annually | Unlimited | Unlimited | AI uses your own provider key |

## Responsible use

Give each person the smallest role that lets them do their job, and remove access when people leave. Test shared forms and views with a logged out browser before you publish them, because a link can expose fields you meant to keep private.

If you self host, you own the security work. Keep the server updated, use strong passwords, back up the database and test that a restore works. A free licence does not remove the cost of running a safe server.

Check AI output before you act on it. NocoAI can update records in bulk, so a wrong instruction can change many rows at once. Ask for a preview list, keep backups, and verify counts and formulas in the grid.

## NocoDB vs alternatives

**Notion AI** suits teams that want documents, notes and databases in one workspace, with AI help for writing and searching pages. NocoDB is stronger when the database itself is the product, when your own Postgres or MySQL data must sit behind the screens, or when self hosting matters. Check official site pricing for Notion AI.

**Monday.com** suits teams that want ready made work management boards and reporting with little setup. NocoDB gives more database control and a self hosted option, but your team designs more of the structure itself. Check official site pricing for Monday.com.

**ClickUp Brain** suits teams already running tasks in ClickUp who want AI help inside that system. NocoDB fits record based work such as inventory, customer lists and operations data, especially where an existing database must stay in place. Check official site pricing for ClickUp Brain.

### Compare at a glance

| Feature | NocoDB | Notion AI | Monday.com | ClickUp Brain |
|---|---|---|---|---|
| Free plan | Yes, cloud and self hosted | Check official site | Check official site | Check official site |
| Paid plans from | $12 per seat a month billed annually | Check official site | Check official site | Check official site |
| Best for | Databases with spreadsheet views | Docs, notes and light databases | Work management boards | Tasks and projects with AI help |
| Self hosting | Yes, free Community edition | Check official site | Check official site | Check official site |
| Own database | Postgres or MySQL on suitable plans | Check official site | Check official site | Check official site |
| AI limits | NocoAI on paid plans, credit based on cloud | Check official site | Check official site | Check official site |

Prices checked 13 December 2026. Check the official site before you pay, because prices and limits change.

## Watch: NocoDB in action

No verified video is linked here. Search the official NocoDB YouTube channel for current release videos and feature walkthroughs, and check the upload date before you follow setup steps, because NocoDB changes often. The official documentation at nocodb.com is the safer source for install steps, plan limits and AI availability.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, cloud and self hosted pricing, database connections, NocoAI limits, the fair code licence, coding needs and the Airtable comparison.

## Source

Facts and prices checked 13 December 2026 against the official NocoDB site and pricing page: https://nocodb.com and https://nocodb.com/pricing
