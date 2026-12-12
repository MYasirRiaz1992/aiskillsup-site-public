---
id: AIT-1941
title: Payload CMS
slug: payload-cms
description: "Payload CMS is a free open source headless CMS for Next.js. Define content in TypeScript, self host it, and get an admin panel and APIs."
category: ai-coding-tools
subcategory: "Headless CMS Platforms"
topics: [headless-cms, nextjs, typescript, open-source]
entities: [payload-cms, payload, figma, nextjs]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Payload CMS free?"
    a: "Yes. The core software is open source under the MIT license and free to self host. You still pay for your own server, database, storage and developer time."
  - q: "Is Payload Cloud still open to new projects?"
    a: "No. Payload says deployment of new Payload Cloud projects is currently paused after the team joined Figma. Existing Cloud projects continue running, and Payload says they will need to migrate eventually."
  - q: "How much did Payload Cloud cost before?"
    a: "Older Payload Cloud prices listed Standard at 35 dollars a month and Pro at 199 dollars a month. Those are past prices. New projects cannot buy those plans today."
  - q: "Does Payload CMS need Next.js?"
    a: "Payload 3 is built to install inside a Next.js app, so a Next.js project is the normal path. Other front ends can still read content through the REST or GraphQL API."
  - q: "Which databases does Payload support?"
    a: "Payload works through database adapters, including Postgres, MongoDB and SQLite. You choose the database and run it yourself or through a hosting provider."
  - q: "What APIs does Payload give you?"
    a: "Payload generates a REST API and a GraphQL API from your content model. Inside a Next.js app you can also use the Local API to read and write data on the server without an HTTP request."
  - q: "Can non developers edit content in Payload?"
    a: "Yes. Editors use the admin panel to write, upload media and publish. A developer still defines the content structure in code, so editors cannot change the model on their own."
  - q: "Who owns Payload now?"
    a: "The Payload team joined Figma in June 2025. Payload and Figma said the open source core would continue, and the software remains free to self host."
  - q: "What does Payload Enterprise add?"
    a: "Payload lists Enterprise features such as SSO, publishing workflows, visual editing and AI features, with support from the Payload team. Pricing is by quote, with no public price list."
  - q: "Is Payload CMS good for a simple blog?"
    a: "It can run a blog well, but it is more tool than a simple blog needs. You must build and host the front end. A hosted blog service is easier if nobody on the team writes code."
vendor: Payload
officialUrl: https://payloadcms.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [strapi, directus, wordpress]
kind: tool
---

## Summary

Payload CMS is a free open source headless CMS and app framework for developers. You define your content model in TypeScript inside a Next.js app, and Payload gives you an admin panel plus REST, GraphQL and Local APIs from that model. The software costs nothing to license. You host it yourself, so your bill is server, database, storage and developer time.

Payload Cloud, the managed hosting service, is paused for new projects after the Payload team joined Figma in June 2025. Existing Cloud projects keep running. A new project should plan to self host, or talk to Payload about Enterprise.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Headless CMS and app framework that installs inside a Next.js app |
| Vendor | Payload, part of Figma since June 2025 |
| License | MIT, free to self host with no seat fees |
| Managed hosting | Payload Cloud paused for new projects, existing projects keep running |
| Enterprise | SSO, workflows and support by quote, no public price |
| Databases | Postgres, MongoDB and SQLite through adapters |
| APIs | REST, GraphQL and a server side Local API |
| Platforms | Web admin panel, runs anywhere a Next.js app runs |
| Official site | https://payloadcms.com |
| Facts checked on | 13 December 2026 |

## What is Payload CMS?

A traditional CMS gives you a finished website and a settings screen. A headless CMS gives you content storage, an editing screen and APIs, and you build the site or app that shows the content. Payload goes further. It installs inside your Next.js application, so the CMS, admin panel, API routes and public pages live in one codebase and deploy together.

You describe content in TypeScript. A collection is a repeatable type, such as posts or products. A global is a single record, such as site settings. From those definitions Payload builds the database structure, admin screens, API endpoints and TypeScript types. Change a field in code and the admin panel and types change with it.

That is the strength and the limit. Developers get control and type safety, and editors get a clean admin panel. But the model lives in code, so a marketing team cannot add a content type without a developer. Payload is not a website builder either. Someone must build the front end, set up hosting and keep the app updated.

Payload joined Figma in June 2025. Both said the open source core would continue. For buyers, the visible change is hosting. New Payload Cloud deployments are paused, existing projects will migrate to a future replacement, and no date has been published.

## Features

1. **Content model in TypeScript.** Collections, globals and fields live in code under version control. One definition drives the database, admin panel, APIs and generated types.
2. **Admin panel for editors.** Payload generates a React admin panel from your model. Editors write, upload media, save drafts and publish without touching code. Developers can customise fields and views.
3. **Three APIs.** Every collection gets REST and GraphQL endpoints. Inside Next.js, the Local API reads and writes data on the server with no HTTP round trip, under the same access rules.
4. **Authentication and access control.** Accounts and login are built in. Access rules are functions, so you control who can read, create, update or delete each document and field.
5. **Drafts, versions and publishing.** Save drafts, preview before publishing and roll back through version history. This suits teams that review work before it goes live.
6. **Your choice of database and storage.** Adapters connect to Postgres, MongoDB or SQLite, and media can live on disk or in cloud storage. Your content sits in infrastructure you control.

## Use cases

1. **A company website with a blog.** Marketing pages and a blog in Next.js, edited by the marketing team in the admin panel.
2. **Headless commerce.** Products, prices and media in collections, shown in a custom storefront with checkout from a payment provider.
3. **A product backend.** Collections for users, plans and content, with access rules deciding what each customer sees.
4. **Documentation and help centres.** Guides and release notes as structured content feeding the website and in app help through the API.
5. **Digital asset management.** Images, videos and documents with fields for rights, tags and campaigns, shared with other tools.
6. **Multi site content.** One app for several client sites or brands, with access control keeping each team in its own content.
7. **An internal tool.** An admin panel over orders, bookings or inventory, without building every screen from scratch.
8. **A mobile app backend.** The app reads content through REST or GraphQL while editors update it in the admin panel.

## Best for

1. **Next.js developers.** It fits their stack, and the Local API plus generated types remove much glue code.
2. **Agencies building client sites.** One repeatable setup covers many sites at no license cost per client.
3. **Teams that want to own their data.** Content lives in your database, with no seat or API call fees from Payload.
4. **Products where content is part of the app.** When the CMS must share users, permissions and logic with the product, one app helps.

## How to use Payload CMS

1. **Start a project.** Create a new app with the official create tool, or add Payload to an existing Next.js app. The website template shows a working site fastest.
2. **Pick a database.** Choose Postgres, MongoDB or SQLite through its adapter. SQLite suits a first test. Postgres or MongoDB suits most production sites.
3. **Define your collections.** Write the model in TypeScript with fields for titles, body text, images and relationships. Payload generates the admin screens and types.
4. **Create an admin user and add content.** Register the first user and enter real content. Check drafts, preview and uploads with the editors who will use it daily.
5. **Build the front end and deploy.** Read content through the Local API in Next.js, or REST and GraphQL elsewhere. Deploy to a host that runs Next.js, with database and storage attached.

## How to get the best results

1. **Model content before you build pages.** Decide collections, fields and relationships first. A clean model keeps the admin panel and front end simple.
2. **Write access rules early.** Decide who can read, edit and publish each collection. Test with real editor accounts before launch.
3. **Keep the model in version control.** Treat schema changes like code changes, with review and a planned database migration.
4. **Plan hosting and backups from day one.** Free software still needs a server, database, storage, updates and backups. Test restoring a backup early.
5. **Give editors a short guide.** Show editors drafts, preview and publishing with screenshots of your own admin panel.

## Prompts to try

Payload is a framework, not a chatbot, so use these with an AI coding assistant. Replace the bracketed parts.

1. **Plan a content model.** "I am building a website in Next.js with Payload CMS for [a local bakery]. Suggest collections, globals and fields for pages, products and news posts, and explain each choice in plain words."
2. **Write a collection.** "Write a Payload collection config in TypeScript for blog posts with a title, slug, excerpt, rich text body, cover image, author relationship and publish date. Add a short comment for each field." Review the code before use.
3. **Design access rules.** "In Payload CMS, editors should edit drafts, only admins should publish, and the public should read published posts only. Explain the access functions I need and show example code."
4. **Compare your options.** "Compare Payload CMS, Strapi and WordPress for [a 5 person agency building client websites]. Cover cost, hosting effort, editor experience and lock in. Use a table and say what you are unsure about."

## Pros and cons

**Pros:** free MIT core with no seat or API fees. It runs inside your Next.js app, so content, users and product logic share one codebase, with type safety from database to front end. You choose database and hosting, and editors get drafts and preview.

**Cons:** you need a developer to set it up, build the front end and maintain it. There is no finished website out of the box. Payload Cloud is paused for new projects, and Enterprise features such as SSO have no public price. Editors cannot change the model without code.

## Pricing

The software is free. Hosting and Enterprise are where money appears. Prices checked 13 December 2026.

| Option | Price | What you get | Status |
| --- | --- | --- | --- |
| Self hosted core | $0 | Full open source CMS under the MIT license, community support | Open to everyone |
| Your hosting | Varies | Server, database, storage and backups from providers you choose | You arrange and pay |
| Payload Cloud Standard | $35 a month, past price | Managed hosting for small production projects | Closed to new projects |
| Payload Cloud Pro | $199 a month, past price | Managed hosting with a larger dedicated database | Closed to new projects |
| Enterprise | By quote | SSO, publishing workflows, visual editing, AI features and support | Talk to Payload |

Older pages still list those Cloud prices, which is why 35 dollars is quoted as the starting price in many places. That figure is out of date for a new buyer. Payload says new Cloud deployments are paused, existing projects keep running, and no pricing changes are planned for existing customers. Budget for self hosting until Payload publishes a new offer.

## Responsible use

Self hosting means security is your job. Keep Payload, Next.js and your database updated, limit admin accounts, and back up the database and files on a tested schedule. Write access rules carefully, because a wrong rule can expose private content through the API. Keep database passwords and API keys out of your repository. If you store personal data, collect only what you need and tell people why.

## Payload CMS vs alternatives

**Strapi** is the closest open source rival. Its Community edition is free under the MIT license, content types can be modelled in a visual builder, and Strapi Cloud is open to new projects from $35 a month per project. Payload wins when your site is already Next.js and you want the CMS in the same app.

**Directus** puts an admin app and APIs on a SQL database you already have. Its free Core tier caps at 3 seats and 25 collections, small organisations can remove caps through a free grant, and Directus Cloud starts at $89 a month billed yearly. Payload has no such caps, but asks more of developers.

**WordPress** is the easy option for a normal site or blog. The software is free to self host, and WordPress.com has a free plan with paid plans from $4 a month billed yearly in the first year. Payload fits only when you are building a custom Next.js product.

### Compare at a glance

| Feature | Payload CMS | Strapi | Directus | WordPress |
| --- | --- | --- | --- | --- |
| Free option | Yes, MIT, self hosted | Yes, MIT, self hosted | Yes, Core with caps, grant for small organisations | Yes, software and hosted plan |
| Paid plans from | Enterprise by quote, Cloud closed | $35 a month per project, Cloud | $89 a month billed yearly, Cloud | $4 a month billed yearly, first year |
| Content model | Defined in TypeScript code | Visual builder and code | Built on your SQL database | Themes, posts and plugins |
| Best for | Next.js teams, one codebase | Headless sites, managed hosting | Teams with SQL data | Sites with no developer |
| Managed hosting for new projects | Paused | Yes | Yes | Yes, on WordPress.com |

Prices checked 13 December 2026. Check the official site before you pay, because prices and plan limits change.

## Watch: Payload CMS in action

One video, checked 13 December 2026:

- **Getting Started with Payload NextJS: A Comprehensive Setup Guide** (YouTube, All About Payload). A step by step setup walkthrough for a first Payload project in Next.js, with a written guide on the same site. [Watch on YouTube](https://www.youtube.com/watch?v=jCxmA4usUAw)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free license, the paused Cloud service and its past prices, Next.js, databases, APIs, editors, Figma, Enterprise and simple blogs.

## Source

Facts and prices checked 13 December 2026 against the official Payload site, including its Cloud update notice, and the alternatives named above. Older Cloud prices of $35 and $199 still appear in reviews, but Payload states new Cloud deployments are paused, so they are treated here as past prices. Re-check before you build or pay: https://payloadcms.com
