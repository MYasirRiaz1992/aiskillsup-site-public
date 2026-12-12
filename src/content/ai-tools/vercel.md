---
id: AIT-1090
title: Vercel
slug: vercel
description: "Vercel hosts and deploys web apps with preview links, serverless functions and an edge network. Free Hobby plan, Pro from $20 a month."
category: ai-coding-tools
subcategory: Cloud Hosting
topics: [cloud hosting, web deployment, serverless, nextjs]
entities: [vercel, nextjs]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Vercel free?"
    a: "Yes. The Hobby plan costs $0 for personal use that is not commercial. Fixed allowances pause rather than billing you when they run out."
  - q: "How much does Vercel Pro cost?"
    a: "Pro costs $20 a month as a platform fee. It includes one deploying seat and $20 of usage credit. Extra deploying seats cost $20 each. Viewer seats are free."
  - q: "What does Vercel do?"
    a: "Vercel builds, deploys and hosts web apps. It gives preview links, runs serverless functions, serves pages from an edge network and shows analytics."
  - q: "Is Vercel only for Next.js?"
    a: "No. Vercel makes Next.js and supports it closely, but it also hosts many other web frameworks and plain static sites. Check the official docs for the framework you plan to use."
  - q: "Can I use the Hobby plan for a business site?"
    a: "No. Hobby is for personal use that is not commercial. A business site or a client project belongs on Pro or Enterprise, so read the plan terms before you launch."
  - q: "What happens if I pass a Hobby allowance?"
    a: "Hobby has fixed allowances. When you reach one, the related use pauses instead of billing you. You can wait for the next cycle or move to Pro if the site needs more room."
  - q: "How does Pro usage billing work?"
    a: "Pro includes $20 of usage credit each month. Usage beyond that credit is billed. Watch the usage screens in your dashboard so a busy month does not surprise you."
  - q: "Does Vercel include AI models in the hosting price?"
    a: "No. This page covers the hosting platform. Vercel AI Gateway and the AI SDK are separate products, and model costs are separate from hosting costs. Read their own pricing before you budget."
  - q: "What is v0 and is it the same as Vercel hosting?"
    a: "v0 is a separate Vercel product for building interfaces with AI. It is not the same thing as hosting a finished app on Vercel, and it has its own page and its own pricing."
  - q: "Who should choose Enterprise?"
    a: "Enterprise is for larger teams and companies with custom needs. Its price is custom, so you talk to Vercel sales and agree terms for your scale, support and controls."
vendor: Vercel
officialUrl: https://vercel.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [netlify, render, supabase]
kind: tool
---

## Summary

Vercel deploys and hosts web apps. You connect your code, Vercel builds it, and your site goes live on a global edge network. Each change can get a preview link, so your team checks the real page before the public sees it. Hobby is free for personal use that is not commercial. Pro starts at $20 a month. Vercel also makes Next.js, so the two work together with little setup. This page covers hosting only. AI products and model costs are separate.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Deploys and hosts web apps with preview links, serverless functions and an edge network |
| Vendor | Vercel |
| Free plan | Yes, Hobby at $0 for personal use that is not commercial |
| Hobby allowances | 100 GB transfer, 1M CDN requests and 1M function invocations a month |
| Paid plans from | Pro at $20 a month, with one deploying seat and $20 of usage credit |
| Extra seats | Extra deploying seats $20 each, viewer seats free |
| Enterprise | Custom price |
| Platforms | Web |
| Official site | https://vercel.com |
| Facts checked on | 12 December 2026 |

## What is Vercel?

Vercel is a cloud platform for websites and web apps. Putting a site online once meant renting and patching a server. Vercel takes that work away. You bring the code. Vercel builds it and serves it to visitors around the world.

You connect a project once. Each push of new code can then trigger a fresh build and deployment. Work on a branch gets a preview link. Send it to a teammate or client, and they open the exact page you built. When ready, the change becomes the live site.

Vercel also makes Next.js, a popular framework for web apps built with React. Because the same company makes both, Next.js features work on Vercel with very little friction. That does not lock you to one framework. Vercel hosts many other frameworks and plain static sites too. Still, a Next.js team will find Vercel the most natural home.

Two parts deserve plain words. Serverless functions run small pieces of backend code without a server you manage. A function runs when a request comes in, does its job, and stops. The edge network serves pages from locations close to each visitor, so pages load faster in more places.

Vercel also sells AI products, and it helps to keep them apart. The AI Gateway and the AI SDK help apps call AI models, and they have their own page on this site. v0 helps people build interfaces with AI, and it is separate as well. This page is about hosting. If your app calls a model, model cost sits on top of hosting cost. Budget for both.

## Features

1. **Preview deployments.** Every change can get a live preview link. Reviewers see the real page in a browser, not a screenshot, so problems show up before launch.
2. **Automatic builds and deploys.** Connect a project once and new code builds and deploys on its own. Each deployment is a clean build of your code.
3. **Serverless functions.** Run backend code for forms and APIs without managing a server. Functions run when called, so no idle machine sits awake all day.
4. **Edge network.** Pages are served from locations near your visitors. Shorter distance means faster loads, even on slow connections.
5. **Analytics.** Built in views show traffic and speed where you deploy, so you do not need a separate tool on day one.
6. **Close Next.js support.** Vercel makes Next.js, so framework and platform features fit together. Next.js teams get the smoothest path to a live site.

## Use cases

1. **A personal portfolio or blog.** A developer runs a portfolio on Hobby for free and shares preview links while redesigning.
2. **A startup site and app.** A small team ships on Pro, reviews each change by preview link, and scales as signups grow.
3. **Client work at an agency.** Clients open a preview link for each round and approve the real page, not a screenshot.
4. **A Next.js product.** The team deploys to the platform from the same company, with no manual server setup.
5. **Forms and small APIs.** Contact forms and payment callbacks run as serverless functions. There is no backend server to patch.
6. **A global audience.** Readers on several continents get pages from the edge, so distance does not slow the site.
7. **Testing a redesign safely.** A new homepage lives on a branch preview until the team has used it and approved it.
8. **An AI app front end.** The app is hosted on Vercel while model calls run through separate AI products with separate costs.

## Best for

1. **Next.js teams.** Framework and platform come from the same company. That fit saves setup time and removes hosting surprises.
2. **Teams that review by link.** Preview deployments turn review into clicking a link, so fewer mistakes reach production.
3. **Personal projects on a budget.** Hobby is free with clear fixed allowances for a portfolio, side project or learning site.
4. **Founders who want to ship fast.** No server to set up or maintain. Code becomes a live, fast site in one sitting.

## How to use Vercel

1. **Create an account.** Go to [vercel.com](https://vercel.com) and sign up. Start on Hobby for a personal project. Choose Pro if the site is commercial, because Hobby does not allow commercial use.
2. **Import your project.** Connect the code repository. Vercel detects the framework in most cases and proposes build settings for you to review.
3. **Check the first deployment.** Vercel builds the project and gives you a live link. Click through the main pages and confirm all works.
4. **Add your domain and settings.** Point your domain at the project when ready. Store secret keys in project settings, never in code.
5. **Ship through preview links.** Share the preview link for review. When approved, merge the change and production updates from the same flow.

## How to get the best results

1. **Respect the Hobby terms.** Hobby is personal and not commercial. If money or clients are involved, move to Pro early.
2. **Watch usage.** On Pro, usage beyond the $20 credit is billed. Check usage screens each week while traffic grows.
3. **Use preview links for review.** Send the link, not a screenshot. Reviewers catch broken buttons only by clicking the real page.
4. **Keep secrets out of code.** Store keys in project settings. Code gets shared and copied, and a key inside it can leak.
5. **Keep pages light.** Compress large images and drop heavy scripts you do not need. Fast pages cost less and please visitors more.

## Prompts to try

Hosting is a platform you configure, not a chatbot you prompt. These prompts help you plan with an AI assistant first. Replace the bracketed parts with your details.

1. **Plan the move.** "I have a [framework] site with [number] pages and a contact form. List the steps to deploy it on Vercel and flag what to check before launch."
2. **Pick a plan.** "My site is [personal or commercial] with about [number] visits a month. Compare Hobby and Pro using these limits: [paste limits]."
3. **Review a preview.** "This preview changed [describe changes]. Write a short checklist a client can follow to test the pages and report problems."
4. **Cut usage cost.** "My usage is growing because of [images, functions or traffic]. Suggest five changes that cut usage without hurting visitors, cheapest first."

## Pros and cons

**Pros:** fast automatic deployment, preview links that make review simple, an edge network close to visitors, serverless functions with no server care, and close Next.js support. Hobby is free for personal projects, and its fixed allowances pause instead of billing by surprise.

**Cons:** Hobby bans commercial use, so business sites pay from day one. Pro usage beyond the credit is billed, so a busy month can cost more than $20. Deploying seats add up as a team grows. AI model costs are separate.

## Pricing

Prices checked 12 December 2026 on the official pricing page. All prices are in US dollars.

- **Hobby, $0.** For personal use that is not commercial. Includes 100 GB of transfer, 1M CDN requests and 1M function invocations a month. Allowances are fixed. When you reach a limit, that use pauses instead of turning into a bill.
- **Pro, $20 a month.** A platform fee that includes one deploying seat and $20 of usage credit. Extra deploying seats cost $20 each. Viewer seats are free, so people who only look and comment do not add seat cost. Usage beyond the included credit is billed.
- **Enterprise, custom price.** For larger organisations with custom needs. You agree price and terms with Vercel sales.

Check the official pricing page before you pay, because allowances and prices can change.

## Responsible use

Host only content you have the right to publish, and respect the plan terms for your kind of use. Keep secret keys and customer data out of code and out of preview links you share widely. If your app collects personal data, tell visitors what you collect and why, and protect it with care. Watch Pro usage so cost stays a choice. If your app uses AI models, tell users when they read machine output and check that output first.

## Vercel vs alternatives

**Netlify** is the closest rival for static sites and web apps with preview links. Teams compare price, build speed and framework fit. Vercel tends to win for Next.js, since the same company makes both. Check official site for current Netlify pricing.

**Render** hosts web services, databases and background workers. It suits teams that want a long running server process. Vercel suits front end heavy apps that want preview links and edge serving. Check official site for current Render pricing.

**Supabase** is a backend platform built around a database, with auth and storage. Many apps pair it with a front end host, such as an app on Vercel with data in Supabase. Check official site for current Supabase pricing.

### Compare at a glance

| Feature | Vercel | Netlify | Render | Supabase |
|---|---|---|---|---|
| Free plan | Yes, Hobby for personal use | Check official site | Check official site | Check official site |
| Paid plans from | $20 a month (Pro) | Check official site | Check official site | Check official site |
| Best for | Next.js apps and preview review | Static sites and web apps | Servers, workers and databases | Database, auth and storage |
| Preview deployments | Yes | Check official site | Check official site | Not its main job |
| Serverless functions | Yes | Check official site | Check official site | Check official site |

Prices checked 12 December 2026. Rival prices change often, so check the official site of each product before you pay.

## Watch: Vercel in action

No verified video is listed yet, because we only link videos we have checked. For demos and guides, start at [vercel.com](https://vercel.com).

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on plans, pricing, commercial use, AI costs and v0.

## Source

Facts and prices checked 12 December 2026 against the official Vercel pricing page and site. Check again on the official site before you pay: [vercel.com](https://vercel.com)
