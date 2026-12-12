---
id: AIT-1341
title: Appwrite
slug: appwrite
description: "Appwrite is an open source backend platform with auth, databases, storage, functions and hosting. Free plan available, Pro from $25 a month."
category: ai-coding-tools
subcategory: Backend Platforms
topics: [backend, database, authentication, hosting, open-source]
entities: [appwrite]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Appwrite free?"
    a: "Yes. Appwrite Cloud has a permanent Free plan at $0 with 5 GB of bandwidth, 2 GB of storage, 750,000 function executions and 75,000 monthly active users. You can also self host the open source platform."
  - q: "How much does Appwrite Pro cost?"
    a: "Pro starts at $25 a month with 2 TB of bandwidth, 150 GB of storage, 3.5 million function executions and 200,000 monthly active users. Usage beyond the included amounts is charged as you go."
  - q: "What is Appwrite Start?"
    a: "Start is a paid plan between Free and Pro, from $10 a month. It is offered only in selected regions, so check the pricing page or Console to see if your organization qualifies."
  - q: "Is Appwrite an AI tool?"
    a: "Not at its core. Appwrite is a backend platform for building apps, including AI apps. Appwrite Reviews is its clear AI feature, with AI code review for pull requests."
  - q: "What does Appwrite include?"
    a: "One project can include Auth, Databases, Storage, Functions, Realtime, Messaging and Sites hosting. Login, data, files, server code, messages and the front end can live in one place."
  - q: "Can I host Appwrite myself?"
    a: "Yes. Appwrite is open source and runs on your own infrastructure with Docker. You gain control, but updates, backups and security become your job."
  - q: "Does the Free plan pause projects?"
    a: "Yes. Free projects with no development activity for 7 consecutive days pause automatically. Data is not deleted, and you can reactivate the project from the Console."
  - q: "What databases does Appwrite support?"
    a: "TablesDB for relational tables, DocumentsDB for documents and VectorsDB for embeddings and similarity search. Managed PostgreSQL and MySQL run on dedicated compute."
  - q: "How does Appwrite Reviews pricing work?"
    a: "Reviews use plan credits: 10 at Basic strength, 50 at Normal and 500 at Expert. Free includes 100 credits a month and Pro includes 2,000 a month for each project."
  - q: "Appwrite or Supabase, which should I choose?"
    a: "Choose Appwrite for auth, databases, storage, functions, messaging and hosting in one open source platform. Choose Supabase if your app is centred on PostgreSQL and its surrounding tools."
vendor: Appwrite
officialUrl: https://appwrite.io/
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [supabase, firebase, mongodb]
kind: tool
---

## Summary

Appwrite is an open source backend platform for web and mobile apps. It gives you user login, databases, file storage, server functions, realtime updates, messaging and site hosting in one project. Use Appwrite Cloud with a free plan, or run the same platform on your own servers.

Appwrite is not an AI tool at its core. Developers use it to build apps, including AI apps that need accounts, data, files and server code. Appwrite Reviews is the clear AI feature, reviewing pull requests with plan credits.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Backend platform with auth, databases, storage, functions, realtime, messaging and hosting |
| Vendor | Appwrite |
| Free plan | Yes, $0 on Appwrite Cloud, plus free self hosting |
| Paid plans | Start from $10 a month in selected regions, Pro from $25 a month |
| AI feature | Appwrite Reviews for AI code review, plus support for building AI apps |
| Platforms | Web Console and APIs, with self hosting on your own servers |
| Official site | https://appwrite.io/ |
| Facts checked on | 12 December 2026 |

## What is Appwrite?

Appwrite is the part of an app users do not see. It stores users, checks who can read each row, saves files, runs server code and sends messages. Without a backend like this, a developer must build and secure each part alone.

One project in one Console holds Auth for sign in, Databases for data, Storage for files, Functions for server code, Realtime for live updates, Messaging for email, SMS and push, and Sites for hosting.

Appwrite Cloud is managed, so Appwrite runs the infrastructure and you pay by plan and usage. Self hosting runs the open source platform on your own servers, usually with Docker. Cloud is simpler. Self hosting gives control, but updates, backups and security become your job.

Appwrite also fits AI products. An AI chat app needs accounts, saved conversations, uploaded documents and a safe place to call a model API. Appwrite holds those parts while your model does the language work. VectorsDB stores embeddings for similarity search over your own documents.

## Features

1. **Auth.** Email and password login, OAuth providers, phone login, magic links, anonymous sessions, multi factor authentication, teams and roles.
2. **Databases.** TablesDB for relational tables with relationships, queries and indexes. DocumentsDB for flexible documents, VectorsDB for embeddings, and managed PostgreSQL or MySQL on dedicated compute.
3. **Storage.** Buckets hold images, documents and media. Permissions control each bucket and file, and image transformations serve the right size.
4. **Functions.** Custom server code with no server to manage for each task. Functions respond to HTTP requests, database events and schedules, which suits webhooks and calls to outside APIs.
5. **Realtime and Messaging.** Realtime pushes changes to connected clients, so chats and dashboards update at once. Messaging covers email, SMS and push notifications.
6. **Sites and Reviews.** Sites deploys and hosts front ends with custom domains and rollbacks. Reviews adds AI code review on pull requests, with findings on the lines they concern.

## Use cases

1. **A first app with real users.** A solo developer adds login, a database and uploads in days instead of building a custom backend first.
2. **An AI chat product.** Users, conversations and files live in Appwrite, and a Function calls the AI model so the API key stays secret.
3. **A document search tool.** Files go into Storage and embeddings into VectorsDB, so the app finds matching passages before a model answers.
4. **A mobile app backend.** One project serves mobile and web apps with the same users, data and permissions.
5. **A client project.** A freelancer ships a small business app on Free, then moves the client to a paid plan as traffic grows.
6. **A realtime dashboard.** Rows change in the database and connected screens update through Realtime, with no manual refresh.
7. **A team tool with roles.** Teams and permissions separate admins, editors and viewers, so each person sees only their data.
8. **A portable product.** A team starts on Cloud for speed, knowing the open source platform can move to its own servers later.

## Best for

1. **Indie developers and founders.** The free plan can build and test a real product, and one Console replaces several services.
2. **Developers building AI apps.** Appwrite handles accounts, data, files and secret keys while a model provider handles generation.
3. **Teams that want open source.** Self hosting is a real option with the same platform, not a cut down edition.
4. **Small product teams.** Paid plans add backups, email support and larger limits, so a growing app can stay put.

## How to use Appwrite

1. **Create an account and a project.** Sign up on Appwrite Cloud, create an organization and a project, and open the Console.
2. **Turn on Auth.** Choose email and password or an OAuth provider. Create a test user and confirm the session works in your app.
3. **Model your data.** Create tables for records such as profiles, posts or orders. Set permissions before you add real user data.
4. **Add storage and functions.** Create a bucket for uploads. Write a Function for server tasks such as welcome emails or AI model calls.
5. **Connect and deploy.** Use an Appwrite SDK in your web or mobile app, test with a real account, then deploy the front end with Sites or your current host.

## How to get the best results

1. **Set permissions early.** Decide who can read, create, update and delete each table and bucket before launch. Fixing loose permissions later is risky.
2. **Keep secrets in Functions.** API keys for AI models and payment services belong on the server, never inside a web or mobile app.
3. **Watch the free limits.** Free projects pause after 7 days with no development activity. Plan a paid move before customers depend on the app.
4. **Model data for your queries.** Add the columns and indexes your lists and searches need. Good structure beats clever fixes later.
5. **Use Reviews with a budget.** Start at Normal strength and save Expert for risky changes. Set a budget cap so extra credits cannot surprise you.

## Prompts to try

Paste these into an AI coding assistant. Replace the bracketed parts and check answers against the docs.

1. **Plan the data model.** "Design Appwrite tables for [app idea] with users, [main record] and [second record]. List columns, relationships, indexes and permissions." Good before you create anything.
2. **Write the auth flow.** "Write code for [framework] that signs a user in with Appwrite email and password, loads the session and logs the user out. Explain each step." Good for a first integration.
3. **Build a safe AI function.** "Write an Appwrite Function in [language] that checks the user session, calls [AI provider] with a secret key from an environment variable and returns the answer." Good for keeping keys off the client.
4. **Review my permissions.** "Here are my Appwrite table permissions: [paste permissions]. List who can read and write each table and flag anything too open." Good before launch.

## Pros and cons

**Pros:** one platform covers auth, data, files, functions, messaging and hosting. The free plan is generous for building and testing. Open source code keeps self hosting possible. Database choices cover tables, documents, vectors and managed PostgreSQL or MySQL. Reviews adds AI code review without a seat based bill.

**Cons:** Appwrite is a backend, not an AI assistant, so it will not write your app for you. Free projects pause after 7 days without development activity, so Free suits building more than a quiet live product. Paid pricing has several parts, including plan fees, usage charges and dedicated database compute. Self hosting adds real operations work.

## Pricing

Prices checked 12 December 2026. The lowest paid price depends on region, so no single starting price is presented as universal. Start begins at $10 a month in selected regions only. Pro begins at $25 a month.

- **Free, $0 a month.** 5 GB of bandwidth, 2 GB of storage, 750,000 function executions and 75,000 monthly active users. Community support. Projects pause after 7 days with no development activity and freeze past their limits.
- **Appwrite Start, from $10 a month in selected regions.** 80 GB of bandwidth, 40 GB of storage, 1.5 million executions and 100,000 monthly active users per project, with daily backups kept for 7 days and email support.
- **Pro, from $25 a month.** 2 TB of bandwidth, 150 GB of storage, 3.5 million executions and 200,000 monthly active users, with daily backups, email support, organization roles and pay as you go usage beyond included amounts.
- **Enterprise, custom price.** For larger teams with custom needs. Ask Appwrite for a quote.
- **Dedicated databases, from $10 a month per database.** Serverless TablesDB has no fixed compute fee. Dedicated tiers for DocumentsDB, VectorsDB, PostgreSQL, MySQL or upgraded TablesDB start at 1 core and 1 GB of memory. Pro includes $10 of database compute credits each month.
- **Reviews credits.** Free includes 100 credits a month, Start 500 and Pro 2,000 for each project. Reviews cost 10, 50 or 500 credits by strength. Extra credits on paid plans cost $1 per 100, up to your budget cap.

Check official pricing before you commit, as limits and regional plans can change.

## Responsible use

Collect only the data your app needs, set tight permissions and test each role before launch. Keep API keys in server functions, never in client code or public repositories. Move live products to daily backups, set a budget cap and review AI generated code with human judgement before you merge.

## Appwrite vs alternatives

**Supabase** centres on PostgreSQL with auth, storage and functions around it. Appwrite covers more of the stack in one project, including messaging and hosting.

**Firebase** is Google's mature app platform, but closed source and tied to Google cloud. Appwrite offers a similar shape as open source you can self host.

**MongoDB** is a document database, not a full backend. It suits flexible document data when you add auth, storage and hosting elsewhere. Appwrite includes databases plus the services around them.

### Compare at a glance

| Feature | Appwrite | Supabase | Firebase | MongoDB |
| --- | --- | --- | --- | --- |
| Main job | Full backend platform | PostgreSQL platform | Full app platform | Document database |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | Start from $10 in selected regions, Pro from $25 | Check official site | Check official site | Check official site |
| Open source | Yes, self hosting supported | Check official site | No | Check official site |
| Built in auth | Yes | Yes | Yes | No, add another service |
| Site hosting | Yes, with Sites | Check official site | Yes | No |
| AI feature | Reviews and VectorsDB | Check official site | Check official site | Check official site |

Appwrite prices checked 12 December 2026. For rival prices, check the official site before you pay.

## Watch: Appwrite in action

No video is listed here, because none was verified for this page. For an official overview of the platform and pricing, start at the Appwrite site: [Appwrite official site](https://appwrite.io/)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions on pricing, AI features, self hosting, databases and Reviews.

## Source

Checked 12 December 2026 against https://appwrite.io/pricing, https://appwrite.io/blog/post/introducing-appwrite-cloud-start-plan and https://appwrite.io/blog/post/introducing-appwrite-reviews.
