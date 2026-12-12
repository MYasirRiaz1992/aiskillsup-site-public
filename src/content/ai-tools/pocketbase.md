---
id: AIT-1440
title: PocketBase
slug: pocketbase
description: "PocketBase is a free open source backend in one file, with realtime data, auth, file storage and an admin dashboard. You host it yourself."
category: ai-coding-tools
subcategory: Backend Platforms
topics: [backend, database, authentication, open-source, self-hosted]
entities: [pocketbase, sqlite]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is PocketBase free?"
    a: "Yes. PocketBase is free and open source under the MIT licence. There is no paid tier and no hosting offered, so you pay for your own server."
  - q: "Is PocketBase an AI tool?"
    a: "No. PocketBase is a backend platform for apps. It is not generative AI and it has no prompt box."
  - q: "What does PocketBase include?"
    a: "A realtime database, authentication, file storage and an admin dashboard in one file, with embedded SQLite, a REST style API and JavaScript and Dart SDKs."
  - q: "Where do I download PocketBase now?"
    a: "Use ganigeorgiev.com/pocketbase. The GitHub repository was archived in October 2026, and old GitHub paths are stuck at version v0.40.6."
  - q: "What is the current PocketBase version?"
    a: "Version v0.42.3 appeared in mid November 2026 at the new project home. Check there for the newest release."
  - q: "Does PocketBase offer cloud hosting?"
    a: "No. PocketBase is self hosted only. You run, secure, back up and update it on your own server."
  - q: "Is PocketBase ready for production?"
    a: "Use care. The docs have cautioned against production critical use. It is a personal volunteer project with no paid team."
  - q: "How well does PocketBase scale?"
    a: "It runs on a single server and scales up, not out. Embedded SQLite also has single writer limits under heavy write load."
  - q: "Who should use PocketBase?"
    a: "Indie developers, prototypes, small apps and internal tools. It is a weaker fit where managed hosting and support are needed."
  - q: "What are the main alternatives to PocketBase?"
    a: "Supabase, Firebase and Appwrite. They offer hosted options, while PocketBase stays small, free and self hosted."
vendor: PocketBase
officialUrl: https://pocketbase.io/
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [supabase, firebase, appwrite]
kind: tool
---

## Summary

PocketBase is a free open source backend in one file. It gives your app a realtime database, user authentication, file storage and an admin dashboard without a large stack of separate services. You download it, run it on your own server and connect your app to it.

Two warnings belong at the top. PocketBase is not generative AI and it has no prompt box. The project also moved in late 2026, and its docs have cautioned against production critical use.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Open source backend in one file for web and mobile apps |
| Vendor | PocketBase |
| Includes | Realtime database, authentication, file storage, admin dashboard |
| Database | Embedded SQLite |
| API and SDKs | REST style API, JavaScript SDK, Dart SDK |
| Free plan | Yes, free and open source under the MIT licence |
| Paid plans | None, and no hosting is offered |
| Hosting model | Self hosted only, on your own server |
| Project home | ganigeorgiev.com/pocketbase since the move in 2026 |
| Official site | https://pocketbase.io/ |
| Facts checked on | 12 December 2026 |

## What is PocketBase?

Most apps need the same basic parts: stored records, user sign up and sign in, uploaded files and a screen to inspect data. PocketBase puts those parts in one file that you run yourself.

The database inside is embedded SQLite, so there is no separate database server to install and tune. Your app uses a REST style API or the JavaScript and Dart SDKs. The admin dashboard lets you create collections, view records, manage users and set access rules.

PocketBase is not an AI product. It does not write text or answer questions. Developers pair it with a coding assistant: the assistant helps write the app, and PocketBase stores the data. The prompts on this page are for a separate chatbot or coding assistant, not for PocketBase.

The project changed home in 2026. The GitHub repository was archived in October 2026 because the project moved to ganigeorgiev.com/pocketbase. New releases are published there, and version v0.42.3 appeared in mid November 2026. Old GitHub download and update paths are stuck at version v0.40.6, so old guides can leave you on an old release.

PocketBase is a personal volunteer project with no paid team. Its docs have cautioned that it is not yet recommended for production critical apps. Keep good backups and a recovery plan if you use it for real users.

## Features

1. **Realtime database.** Store records in collections and subscribe to changes, so feeds, comments and dashboards update live.
2. **Authentication.** Built in accounts handle sign up and sign in. Set access rules with care, because a wrong rule can expose records.
3. **File storage.** Avatars, attachments and documents are stored and served by the same backend.
4. **Admin dashboard.** Create fields, edit data and check rules in the browser, without SQL for routine work.
5. **Embedded SQLite in one file.** No separate database server to install for a small app.
6. **REST style API and SDKs.** Call the API directly or use the JavaScript and Dart SDKs for reads, writes and sign in.

## Use cases

1. **Fast prototype.** Build a working app with real sign in and data, then show it to users before spending on a larger platform.
2. **Indie app backend.** A solo maker runs a small app on one modest server at low cost.
3. **Mobile app data.** A Flutter app uses the Dart SDK, and a web app uses the JavaScript SDK, against the same backend.
4. **Internal tool.** A small team tracks stock, bookings or support notes, with the dashboard for managers.
5. **Realtime comments or feed.** New posts and comments appear as they arrive, with no manual refresh.
6. **Personal project.** A hobby app stores notes, photos or lists on a server the owner controls.
7. **Learning backend basics.** Learn collections, auth rules and APIs in one small program.
8. **Small content site.** Store articles, authors and images in collections and render them through the API.

## Best for

1. **Indie developers.** One file and no licence cost suit a person shipping alone, who also owns updates and backups.
2. **Prototype builders.** Real auth and data arrive fast, so feedback comes from a working product.
3. **Small internal tools.** Modest data and traffic get a clean dashboard and API. Heavy writes weaken the fit.
4. **Learners.** Small enough to understand end to end before meeting a large cloud platform.

## How to use PocketBase

1. **Download from the new home.** Get the current release from ganigeorgiev.com/pocketbase. Do not rely on old GitHub download or update paths, which are stuck at version v0.40.6.
2. **Run the file.** Start PocketBase on your computer, open the admin dashboard and create the admin account with a strong password.
3. **Create collections and rules.** Add a collection for each record type. Set who can list, view, create, update and delete before users arrive.
4. **Connect your app.** Use the JavaScript or Dart SDK, or the API directly. Test sign in, records and uploads as a normal user.
5. **Deploy on your own server.** Move the file and data there, add HTTPS and backups, and test a restore before inviting users.

## How to get the best results

1. **Model your data first.** List each collection, its fields and who may touch it, before real records exist.
2. **Lock the rules, then test as a stranger.** Keep access narrow and test signed out, not only as admin.
3. **Plan backups before launch.** Keep scheduled copies away from the server and test restoring them.
4. **Respect the single server design.** It scales up, not out, and SQLite has single writer limits. Test heavy writes early.
5. **Follow the new project home.** Read release notes at ganigeorgiev.com/pocketbase and test updates on a data copy first.

## Prompts to try

PocketBase has no prompt box, so these prompts are for a separate chatbot or coding assistant. Replace the bracketed parts with your own details.

1. **Plan the collections.** "I am building [describe your app] with PocketBase. Suggest the collections, fields and relations I need, and explain each choice in plain words." Good for a first data model.
2. **Write access rules.** "For a PocketBase collection called [name] with fields [list fields], write access rules so users can only read and edit their own records. Explain each rule." Good for a safer start.
3. **Connect the front end.** "Show me JavaScript code using the PocketBase SDK to sign a user in and list records from [collection], with simple error handling." Good for a first working screen.
4. **Check the risk.** "My app expects [number] users and [describe write load]. Is a single server PocketBase setup with embedded SQLite a sensible choice, and what should I test first?" Good for an honest limits check.

## Pros and cons

**Pros:** PocketBase is free under the MIT licence, with no paid tier to outgrow. One file keeps setup small, and the dashboard, auth, file storage and realtime database arrive together. Embedded SQLite removes a separate database server. Self hosting keeps your data on a server you control, and the JavaScript and Dart SDKs cover common app stacks.

**Cons:** There is no hosted option and no paid support team, because it is a personal volunteer project. The docs have cautioned against production critical use. It runs on a single server and scales up rather than out, and SQLite single writer limits can bite under heavy write load. The 2026 move also means old GitHub paths are stale, so you must follow the new home for updates. Security, backups and uptime are your job.

## Pricing

PocketBase is free. It is open source under the MIT licence, there is no paid tier and the project offers no hosting. Prices checked 12 December 2026.

Your real costs are the ones around it. You pay for your own server, a domain name if you want one and backup storage. Those costs depend on the provider you choose, so check current prices with that provider. A small app can run on a modest server, but the bill is still yours each month.

There is no upgrade button that buys support or a managed service. If you need a vendor who answers for uptime, backups and scaling, a hosted alternative fits better. If you are happy running one server yourself, the software cost is zero.

## Responsible use

Treat PocketBase data as real user data from day one. Use strong admin passwords, serve the dashboard and API over HTTPS and keep access rules as narrow as your app allows. Test rules as a signed out visitor, because one loose rule can expose every record in a collection.

Keep backups away from the live server and test restoring them. Follow the new project home for security fixes, since old GitHub update paths no longer move. Tell your users plainly where their data is stored and how they can ask for it to be deleted.

Respect the production caution. For an app where downtime or data loss would cause serious harm, use a platform with managed hosting and support, or build a tested recovery plan first. A free tool is only cheap if it does not cost you your users' trust.

## PocketBase vs alternatives

**Supabase** is a hosted backend built around Postgres, with auth, storage and realtime features. It suits teams that want a managed service and a full SQL database. PocketBase is smaller and fully self hosted, with no bill from the project and no managed safety net.

**Firebase** is Google hosted app platform, with its own database, auth and hosting services. It suits apps that want a large managed platform and deep Google tooling. PocketBase keeps data on your server in SQLite and stays far simpler to run and to leave.

**Appwrite** is an open source backend with auth, databases, storage and functions, and it offers a cloud option. It is broader than PocketBase and closer to a full platform. PocketBase wins on simplicity, while Appwrite wins when you want more built in services and a hosted path.

### Compare at a glance

| Feature | PocketBase | Supabase | Firebase | Appwrite |
|---|---|---|---|---|
| Hosting | Self hosted only | Hosted, with self host option | Hosted by Google | Cloud and self host options |
| Free option | Yes, fully free | Yes | Yes | Yes |
| Paid plans from | None | Check official site | Check official site | Check official site |
| Database core | Embedded SQLite | Postgres | Google managed databases | Managed databases |
| Best for | Small apps run by one developer | Teams wanting hosted Postgres | Apps inside Google services | Broader open source backend needs |
| Main limit | Single server, volunteer project | Hosted costs grow with use | Platform lock in | More parts to learn and run |

Check the official site of each rival before you pay, because prices and plan limits change.

## Watch: PocketBase in action

No video is embedded on this page. Start with the official site at https://pocketbase.io/ for the overview and docs, and use ganigeorgiev.com/pocketbase for current downloads and release notes after the 2026 move.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, whether PocketBase is AI, what it includes, the 2026 move, hosting, production readiness, scaling, who it suits and the main alternatives.

## Source

Facts checked 12 December 2026 against the PocketBase official site and the new project home. The GitHub repository was archived in October 2026, new releases appear at ganigeorgiev.com/pocketbase, and old GitHub paths remain at version v0.40.6. Re-check before publishing: https://pocketbase.io/
