---
id: AIT-1915
title: Directus
slug: directus
description: "Directus turns your SQL database into APIs and a content studio. Free self hosted under its grant, paid plans from $89 a month billed yearly."
category: ai-coding-tools
subcategory: "Headless CMS Platforms"
topics: [headless-cms, data-platform, api]
entities: [directus]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Directus free?"
    a: "It can be. Under the Open Innovation Grant, organisations under $5 million in revenue with fewer than 50 employees get full access free when self hosted, with no feature limits, in December 2026 readings."
  - q: "How much does Directus cost?"
    a: "Core is $89 a month billed yearly or $99 billed monthly in December 2026 readings. Cloud hosting adds $89 a month billed yearly or $99 billed monthly on Core and Team."
  - q: "Why do the Team prices disagree?"
    a: "The official page contradicted itself in December 2026 readings. The plan card showed $588 a month billed yearly or $698 monthly, while the FAQ showed $499 a month on an annual commitment or $599 monthly. Confirm the real price before you budget."
  - q: "What is Directus in plain words?"
    a: "It sits on top of your SQL database and turns your tables into REST and GraphQL APIs, plus a Studio app where your team can view and edit the data."
  - q: "Do I need my own database?"
    a: "For self hosting, yes. Directus works with a SQL database you provide and manage. Cloud hosting is the option where Directus runs the service for you."
  - q: "What are collections and Flows?"
    a: "Collections are the data tables Directus manages, such as products or articles. Flows are automations that run when data changes or on a schedule."
  - q: "What are the Core plan limits?"
    a: "Core covers 3 seats as a hard limit, 25 collections and 5 Flows in December 2026 readings, with an AI Assistant, advanced role based access control and community support."
  - q: "Is Directus open source?"
    a: "Not in the classic sense since version 12 in 2026 readings. It uses the Monospace Sustainable Core License, which readings say converts to GPLv3 after four years. Read the licence before you build a business on it."
  - q: "Who should not use Directus?"
    a: "Teams that want a hosted website builder with pages and themes included, and teams with no one willing to own a database, backups and updates when self hosting."
  - q: "What should I check before paying?"
    a: "Check whether you qualify for the grant, count seats, collections and Flows, decide between self hosting and Cloud, and confirm the Team price in writing because the official page disagreed with itself."
vendor: Directus
officialUrl: https://directus.com
pricing:
  free: true
  from: 89
  currency: USD
platforms: [web, linux]
factsCheckedOn: 2026-12-13
alternatives: [supabase, ghost, wordpress]
kind: tool
---
## Summary

Directus is a data platform and headless CMS. It turns your SQL database into REST and GraphQL APIs, and gives your team a Studio app to view and edit the data. Small organisations can self host it free under its Open Innovation Grant. Paid plans start at $89 a month billed yearly in December 2026 readings.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Headless CMS Platforms |
| Vendor | Directus |
| Free plan | Full access free self hosted under the Open Innovation Grant for organisations under $5 million revenue and fewer than 50 employees, with no feature limits. |
| Paid plans from | $89 a month in December 2026 readings |
| Platforms | web, linux |
| Official site | https://directus.com |
| Facts checked on | 13 December 2026 |

## What is Directus?

Most headless CMS tools ask you to move your content into their database and their way of working. Directus takes the other path. It connects to a SQL database, reads your tables, and builds two things on top of them: APIs your apps and websites can call, and a Studio where editors and staff can work with the records through forms instead of raw tables.

That shape suits teams that already have data. A product catalogue, a member list, a bookings table or a content library can stay where it is. Your website reads it through the API. Your staff edit it in the Studio. Developers keep control of the database itself, which is the part many hosted tools take away.

It also helps when one set of records must appear in several places at once. The same product data can feed a public website, a mobile app and an internal dashboard, with no copying between systems and no stale duplicates. Editors update a record once in the Studio, and every front end reads the fresh version through the API. That single source of truth is the main reason teams pick a data platform over a page builder.

The honest limits are seats, collections and the licence. Core stops at 3 seats as a hard limit, with 25 collections and 5 Flows. Team raises those numbers but the official page contradicted itself on the Team price in December 2026 readings, which we state plainly in the pricing section below. And since version 12 in 2026 readings, Directus is not classic open source. It uses the Monospace Sustainable Core License. Small organisations get a generous free grant, but larger ones should read the licence and the plan limits with care before they commit.

## Features

1. **APIs from your database.** Your SQL tables become REST and GraphQL endpoints your apps can call.
2. **Studio for your team.** Editors manage records through a clean admin app instead of touching tables directly.
3. **Collections you define.** Model products, articles, members or any records your project needs.
4. **Flows for automation.** Run actions when data changes, such as sending a notice or updating a related record.
5. **Role based access control.** Advanced controls on Core and granular controls on Team decide who sees and edits what.
6. **AI Assistant.** Included on Core in December 2026 readings, to help with work inside the Studio.

## Use cases

1. A publisher runs articles and authors in Directus and feeds a fast website through the API.
2. A shop keeps its product catalogue in one database and shows it on web and mobile apps.
3. A membership group manages members, events and payments records in the Studio.
4. A startup builds an internal admin panel on its existing database instead of writing one.
5. An agency gives clients a simple editing Studio while keeping full control of the data.
6. A school office tracks courses, rooms and staff records with role based access.
7. A property team manages listings and enquiries, with Flows sending alerts on new leads.
8. A charity under the grant limits self hosts for free and spends its budget on the website itself.

## Best for

1. **Small organisations that qualify for the grant.** Full access free self hosted is hard to beat.
2. **Teams that already own a database.** Your data stays yours, in tables you control.
3. **Developers building several front ends.** One API can feed a website, an app and a partner feed.
4. **Editors who need a clean Studio.** Staff get forms and lists, not raw database access.

## How to use Directus

1. **Check the grant first at directus.com.** If your organisation is under $5 million in revenue and under 50 employees, self hosting may be free.
2. Set up a SQL database, or choose Cloud hosting if you would rather Directus runs it.
3. Create your collections, such as articles, products or members, with the fields each one needs.
4. Set roles and permissions so each person sees and edits only what their job requires.
5. **Connect your front end to the API.** Test with real records, then invite your editors into the Studio.

## How to get the best results

1. Model your collections on paper first. Clean tables make every later step easier.
2. Count seats, collections and Flows before you choose a plan, because Core limits are firm.
3. Keep permissions tight from day one. It is easier than cleaning up wide access later.
4. If you self host, schedule database backups and test the restore before you need it.
5. Confirm the Team price in writing before you budget, because the official page disagreed with itself.

## Prompts to try

Paste these into a separate chatbot. Replace the bracketed parts with your details.

1. **Plan my collections.** "I run [project] and want to manage it in Directus. List the collections, fields and relationships I should create first." Good before setup.
2. **Permission plan.** "My Directus Studio will have [roles]. Who should view, create, edit and delete each collection? Give a simple table." Good before rollout.
3. **Grant check.** "My organisation has [revenue] revenue and [staff] employees. Explain whether the Directus Open Innovation Grant likely covers us and what to confirm." Good before you commit.
4. **Estimate the bill.** "I need [seats] seats, [collections] collections and [flows] Flows, with [hosting choice]. Which Directus plan fits and what should I confirm on price?" Good before you pay.

## Pros and cons

**Pros:** your own SQL database stays at the centre, one API feeds every front end, the Studio is friendly for editors, and the grant gives small organisations full access free when self hosted.

**Cons:** Core stops hard at 3 seats, Cloud hosting adds a second monthly fee, self hosting means you own updates and backups, the licence is not classic open source since version 12, and the Team price contradicted itself on the official page.

## Pricing

Directus can be free under its grant, and paid plans are priced by plan rather than by record. Prices are December 2026 readings of the official pricing page.

- **Open Innovation Grant, $0 self hosted.** Organisations under $5 million in revenue with fewer than 50 employees get full access with no feature limits. Cloud hosting under the grant is $99 a month in the readings.
- **Core, $89 a month billed yearly or $99 billed monthly.** Three seats as a hard limit, 25 collections, 5 Flows, AI Assistant, advanced role based access control and community support. A 14-day trial is offered.
- **Team, price unclear.** The official page contradicted itself. The plan card showed $588 a month billed yearly or $698 billed monthly. The FAQ on the same page showed $499 a month on an annual commitment or $599 billed monthly. The gap matches the Cloud hosting add on of $89 billed yearly or $99 monthly, which may explain it, but that is our reading, not a promise. Team covers 10 single sign on seats with extra seats at $50 per seat a month, 50 collections, 20 Flows, granular role based access control and basic support. Confirm the real Team price before you budget.
- **Enterprise, by quote.** Custom terms with SAML and OIDC single sign on, unlimited Flows and an offline mode in the readings.

Cloud hosting adds $89 a month billed yearly or $99 billed monthly on Core and Team. Self hosting avoids that fee but puts servers, updates and backups on your team. The licence also matters: since version 12 in 2026 readings, Directus uses the Monospace Sustainable Core License, not a classic open source licence, and readings say it converts to GPLv3 after four years.

### Price at a glance

| Plan | Price | Best for |
|---|---|---|
| Open Innovation Grant | $0 self hosted, Cloud $99 a month | Small organisations |
| Core | $89 a month billed yearly | Small teams, 3 seats |
| Team | Confirm before budgeting, page disagreed | Growing teams, 10 seats |
| Enterprise | By quote | SSO and unlimited Flows |

## Responsible use

Directus puts real business data behind APIs, so permissions and keys deserve care. Give each role the smallest access that works, keep API tokens out of public code, and review who can export records. If you self host, patching, backups and database security are your job. Read the licence terms before you build a product on top of it, especially if your organisation may grow past the grant limits.

## Directus vs alternatives

**Supabase.** Supabase is a hosted backend built on Postgres, with APIs, auth and storage. Directus is closer to a CMS Studio on a database you already own, with a free grant for small organisations.

**Ghost.** Ghost is a publishing platform with themes and newsletters built in. Choose Ghost to run a publication. Choose Directus when the data model is yours and several front ends read the same records.

**WordPress.** WordPress is the classic website CMS with pages, themes and plugins. Directus skips the website layer and gives you APIs plus a data Studio instead, which suits custom builds better.

### Compare at a glance

| Feature | Directus | Supabase | Ghost | WordPress |
|---|---|---|---|---|
| Main job | Headless CMS and data platform | Hosted backend and database | Publishing platform | Website CMS |
| Free plan | Yes, grant for small organisations self hosted | Check official site | Check official site | Check official site |
| Paid from | $89 a month billed yearly | Check official site | Check official site | Check official site |
| Best for | APIs and Studio on your SQL database | App backends on Postgres | Blogs and newsletters | Full websites with themes |

Prices checked 13 December 2026. Check the official site before you pay.

## Watch: Directus in action

We found no verified video to recommend here. The official site has product tours, documentation and setup guides. Start there: https://directus.com

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of its pricing page, including the Team price conflict noted above. Check again before you pay: https://directus.com
