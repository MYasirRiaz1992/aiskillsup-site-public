---
id: AIT-0994
title: Netlify
slug: netlify
description: "Netlify hosts websites and web apps on a global CDN, with deploy previews, functions and AI agent tools. Free plan available, paid plans from $9 a month."
category: ai-coding-tools
subcategory: Web Hosting
topics: [web hosting, deployment, cdn, ai agents]
entities: [netlify]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Netlify free?"
    a: "Yes. The Free plan costs $0 forever and gives 300 credits a month for one member. It is a hard limit, so projects pause when the credits run out, and you cannot buy a recharge on Free."
  - q: "How much does Netlify cost?"
    a: "Personal costs $9 a month with 1,000 credits. Pro costs $20 a month from 3,000 credits with unlimited members. Enterprise pricing is custom. Prices were checked on 12 December 2026."
  - q: "What are Netlify credits?"
    a: "Credits are the unit Netlify uses to charge for work on new accounts. A production deploy costs 15 credits, 1 GB of bandwidth costs 20 credits, and compute costs 10 credits per GB hour."
  - q: "What is a Netlify Agent Runner?"
    a: "An Agent Runner lets an AI coding agent build or edit your project from a prompt in the Netlify dashboard. You get a preview to check before anything goes live."
  - q: "Can one AI prompt use up my free credits?"
    a: "Yes, it can. AI inference costs 180 credits per $1 of model usage, so one agent prompt can use most of the 300 free credits in a month. Read the cost before you run large prompts."
  - q: "Does Netlify support custom domains and SSL?"
    a: "Yes. You can connect a custom domain to your site, and Netlify provides SSL so the site loads over a secure connection."
  - q: "What is a deploy preview?"
    a: "A deploy preview is a live copy of your site built from a change you have not published yet. Netlify gives unlimited deploy previews, so you can check every change before it reaches visitors."
  - q: "Can Netlify run server code?"
    a: "Yes. Netlify functions let you run server code for tasks like handling form submissions, calling other services, or protecting secret keys from the browser."
  - q: "Does Netlify have a database and file storage?"
    a: "Yes. Netlify offers a database and blob storage, so a project can store records and files alongside the site itself."
  - q: "Who should use Netlify?"
    a: "Netlify suits people who build websites and web apps and want hosting, previews, functions and AI agent help in one place. Heavy traffic sites should model credit use first."
vendor: Netlify
officialUrl: https://www.netlify.com
pricing:
  free: true
  from: 9
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [replit, supabase, webflow]
kind: tool
---

## Summary

Netlify is a hosting platform for websites and web apps. You connect a project, Netlify builds it, and the finished site is served to visitors around the world through a global CDN. Around that core it adds custom domains with SSL, unlimited deploy previews, functions for server code, forms, a database and blob storage.

Agent Runners let an AI coding agent build or edit a project from a prompt in the dashboard, with a preview before the change goes live. An AI Gateway gives apps access to AI models, and connectors link projects to other services. Pricing for new accounts is credit based, and one agent prompt can use most of the free monthly credits.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Hosts websites and web apps with a global CDN, deploy previews, functions and AI agent tools |
| Vendor | Netlify |
| Official site | https://www.netlify.com |
| Free plan | Yes, $0 forever, 300 credits a month, one member, hard limit |
| Paid plans | Personal $9 a month, Pro $20 a month, Enterprise custom |
| Platforms | Web |
| Facts checked | 12 December 2026 |

## What is Netlify?

Netlify started as a home for modern websites. Instead of renting a server and looking after it yourself, you give Netlify your project files or connect your code, and Netlify builds the site and publishes it. Visitors then load the site from a global CDN, which means copies of your pages sit close to them in many places, so pages open fast wherever the visitor is.

You can attach a custom domain with SSL, and every change can produce a deploy preview, a live copy of the site to check before the public version changes. Previews are unlimited. Functions run server code, forms collect submissions, a database stores records, and blob storage holds files. Connectors link a project to other services.

The AI features are the newest layer. Agent Runners put an AI coding agent inside the dashboard: you prompt, the agent builds or edits, and you review a preview before anything goes live. The AI Gateway gives apps a route to AI models. New accounts use credit based plans, where credits pay for deploys, bandwidth, compute and AI use, so a busy site or a heavy prompt can spend credits faster than a new user expects.

## Features

### Global CDN hosting

Your site is served from a global CDN, so pages load near each visitor. You publish once and Netlify handles distribution.

### Custom domains with SSL

Connect your own domain and Netlify provides SSL for a secure connection.

### Unlimited deploy previews

Every change can be checked as a live preview before it reaches the public site. Previews are unlimited, and the preview is where agent work is checked.

### Functions, forms, database and blob storage

Functions run server code, forms collect submissions, the database stores records, and blob storage holds files. Together they let a site grow into a working app.

### Agent Runners

Agent Runners let AI coding agents build or edit a project from a prompt in the dashboard, with a preview before the change goes live.

### AI Gateway and connectors

The AI Gateway gives your app access to AI models through Netlify, and connectors link your project to other services.

## Use cases

1. Publish a business website. Build the pages, connect a custom domain, and let the CDN serve visitors around the world.
2. Launch a landing page fast. Use an Agent Runner prompt to draft the page, check the preview, then publish when it reads well.
3. Review changes before they go live. Share a deploy preview with a client or teammate so feedback comes on the real site.
4. Add a contact form. Use Netlify forms to collect enquiries without building and hosting your own form handler.
5. Build a small web app. Combine hosting with functions, a database and blob storage in one project.
6. Add AI features to a site. Route model calls through the AI Gateway instead of wiring up providers one by one.
7. Fix and edit an existing project with prompts. Ask an agent for a small change, review the preview, and publish only when it is right.
8. Connect a site to other services. Use connectors so content, data or notifications move between Netlify and your other tools.

## Best for

### Solo builders and small teams

The Free plan and the $9 Personal plan make it cheap to start, and previews plus agent help shorten the path from idea to live page. One member on Free is the main limit to note.

### Teams that review every change

Unlimited deploy previews suit teams that check design and content on a live build before publishing. Pro adds unlimited members, which fits growing teams.

### Apps that mix hosting with AI

Projects that need hosting, functions, data and model access in one place get value from the AI Gateway and connectors sitting beside the site itself.

### People who want hosting without server care

If you do not want to patch servers or manage certificates, Netlify handles the serving layer, the CDN and SSL for you.

## How to use Netlify

1. Create an account at https://www.netlify.com and start a new project. The Free plan needs no payment and gives 300 credits a month.
2. Add your site. Connect your code or start from a prompt with an Agent Runner in the dashboard.
3. Check the deploy preview. Open the preview link, read every page, test forms and links, and fix anything that looks wrong.
4. Connect your custom domain and confirm SSL is active, so the site loads securely on your own address.
5. Publish to production, then watch your credit use in the dashboard so deploys, bandwidth and AI work stay inside your plan.

## How to get the best results

1. Model your credits before you grow. A production deploy costs 15 credits and 1 GB of bandwidth costs 20 credits, so a busy month adds up. Do the maths for your expected traffic first.
2. Treat agent prompts as paid work. AI inference costs 180 credits per $1 of model usage. One large prompt can use most of the 300 free credits, so start with small, clear requests.
3. Always review the preview. Agent output can look right and still contain wrong text, broken links or weak layout. The preview exists so you catch that before visitors do.
4. Keep secrets in functions, not in the browser. Keys for other services belong in server code where visitors cannot read them.
5. Watch the hard limit on Free. Projects pause when credits run out and there is no recharge on the Free plan, so move to Personal before a launch you cannot afford to pause.

## Prompts to try

These prompts are written for Agent Runners in the Netlify dashboard. Keep each one small, then check the preview before you publish.

1. "Build a one page site for a local bakery with a hero section, opening hours, a menu list and a contact form. Keep the text short and plain."
2. "Add a pricing section to the home page with three plans. Mark the middle plan as most popular and link each button to the contact form."
3. "Fix the mobile layout. The heading overlaps the menu on small screens. Make the text wrap cleanly and show me the preview."
4. "Add a simple FAQ section with five questions about delivery, payment and returns. Use short answers and no invented prices."

## Pros and cons

### Pros

- Hosting, CDN, SSL, previews, functions, forms and storage sit in one platform.
- Unlimited deploy previews make review easy before anything goes live.
- Agent Runners can build or edit a project from a prompt, with a preview step.
- The Free plan costs $0 forever, so starting carries no payment risk.
- Pro allows unlimited members, which suits teams that keep growing.

### Cons

- Credit based pricing needs watching. Deploys, bandwidth, compute and AI all draw from the same pool.
- The Free plan is a hard limit with no recharge, and projects pause when credits run out.
- AI work is expensive in credits. One agent prompt can use most of the free monthly credits.
- Free allows only one member, so team work needs a paid plan.

## Pricing

Prices below are for new accounts on credit based plans, checked on 12 December 2026. Always confirm current prices on the official site before you buy.

| Plan | Price | Credits | Notes |
| --- | --- | --- | --- |
| Free | $0 forever | 300 a month | One member. Hard limit, projects pause when credits run out, no recharge |
| Personal | $9 a month | 1,000 a month | For solo builders who need more room |
| Pro | $20 a month | From 3,000 a month | Unlimited members |
| Enterprise | Custom | Custom | For large organisations with special needs |

Credit rates explain how fast a plan is spent. A production deploy costs 15 credits. Bandwidth costs 20 credits per 1 GB. Compute costs 10 credits per GB hour. AI inference costs 180 credits per $1 of model usage.

Put plainly, Free suits a small site but is tight for AI work. One agent prompt can take most of the 300 free credits. Frequent Agent Runner use means budgeting for Personal or Pro.

## Responsible use

Review every agent change in the preview before it goes live. Agents can write confident text that is wrong or invent details. Read the pages, test the forms, and check prices and claims against your own records.

Keep private data out of prompts. Do not paste passwords, customer records or secret keys into a prompt. Put keys in server side settings and call other services from functions.

Watch costs like any metered bill. The Free plan pauses projects at the limit with no recharge, so upgrade before a launch that must stay online. Only publish text, images and code you have the right to use.

## Netlify vs alternatives

Replit is a place to write and run code in the browser. Choose it when the coding environment is the main need. Netlify is stronger when the finished site, previews and CDN delivery matter most.

Supabase is a back end platform built around a database. Choose it when data is the heart of the app. Netlify covers hosting first and adds a database and blob storage beside the site.

Webflow is a visual website builder with hosting included. Choose it to design pages on a canvas. Netlify suits people who build with code or prompts.

### Compare at a glance

| Tool | Best for | Starting price |
| --- | --- | --- |
| Netlify | Hosting with previews, functions and AI agent tools | Free, paid from $9 a month |
| Replit | Writing and running code in the browser | Check official site |
| Supabase | Database led app back ends | Check official site |
| Webflow | Visual website building with hosting | Check official site |

## Watch

Netlify publishes product tours and demos on its official site. Start at https://www.netlify.com and look for the product and AI pages to see Agent Runners and deploy previews in action before you sign up.

## Frequently asked questions

### Is Netlify free?

Yes. The Free plan costs $0 forever and gives 300 credits a month for one member. It is a hard limit, so projects pause when the credits run out, and you cannot buy a recharge on Free.

### How much does Netlify cost?

Personal costs $9 a month with 1,000 credits. Pro costs $20 a month from 3,000 credits with unlimited members. Enterprise pricing is custom. Prices were checked on 12 December 2026.

### What are Netlify credits?

Credits are the unit Netlify uses to charge for work on new accounts. A production deploy costs 15 credits, 1 GB of bandwidth costs 20 credits, and compute costs 10 credits per GB hour.

### What is a Netlify Agent Runner?

An Agent Runner lets an AI coding agent build or edit your project from a prompt in the Netlify dashboard. You get a preview to check before anything goes live.

### Can one AI prompt use up my free credits?

Yes, it can. AI inference costs 180 credits per $1 of model usage, so one agent prompt can use most of the 300 free credits in a month. Read the cost before you run large prompts.

### Does Netlify support custom domains and SSL?

Yes. You can connect a custom domain to your site, and Netlify provides SSL so the site loads over a secure connection.

### What is a deploy preview?

A deploy preview is a live copy of your site built from a change you have not published yet. Netlify gives unlimited deploy previews, so you can check every change before it reaches visitors.

### Can Netlify run server code?

Yes. Netlify functions let you run server code for tasks like handling form submissions, calling other services, or protecting secret keys from the browser.

### Does Netlify have a database and file storage?

Yes. Netlify offers a database and blob storage, so a project can store records and files alongside the site itself.

### Who should use Netlify?

Netlify suits people who build websites and web apps and want hosting, previews, functions and AI agent help in one place. Heavy traffic sites should model credit use first.

## Source

Facts and prices on this page were checked against the official Netlify site and its pricing and documentation pages on 12 December 2026: https://www.netlify.com
