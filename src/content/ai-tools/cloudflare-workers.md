---
id: AIT-1516
title: Cloudflare Workers
slug: cloudflare-workers
description: "Cloudflare Workers runs serverless code on Cloudflare global network with a free plan and paid plans from 5 dollars a month for APIs and apps."
category: ai-coding-tools
subcategory: Serverless Platforms
topics: [serverless, edge computing, deployment, apis]
entities: [cloudflare-workers, cloudflare, wrangler]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Cloudflare Workers free?"
    a: "Yes. The Workers Free plan costs 0 dollars and includes 100000 requests a day with 10 milliseconds of CPU time per invocation, plus limited Workers KV and Hyperdrive usage."
  - q: "How much does Cloudflare Workers Paid cost?"
    a: "Workers Paid costs a minimum of 5 dollars a month for an account. It includes 10 million requests a month and 30 million CPU milliseconds a month, with extra usage billed after that."
  - q: "What is Cloudflare Workers used for?"
    a: "It runs serverless code close to visitors for APIs, websites, webhooks, scheduled jobs, redirects, authentication checks and other backend tasks without managing servers."
  - q: "Which languages can I use with Cloudflare Workers?"
    a: "JavaScript and TypeScript are the main choices in the official get started guide. Cloudflare also documents Python Workers and languages that compile to WebAssembly."
  - q: "What is Wrangler?"
    a: "Wrangler is the Cloudflare command line tool for Workers. You use it to create a project, run it locally, manage settings and deploy it to Cloudflare."
  - q: "Is Cloudflare Workers a generative AI tool?"
    a: "No. Workers itself is a serverless platform for running your own code and it has no prompt box. Workers AI is a separate Cloudflare product that can be connected to a Worker."
  - q: "What storage can a Worker use?"
    a: "A Worker can connect to Cloudflare services such as Workers KV for key value data, D1 for SQL data and R2 for files. Each service has its own limits and pricing."
  - q: "Can I use my own domain with Cloudflare Workers?"
    a: "Yes. You can deploy to a workers.dev subdomain or connect a custom domain through Cloudflare routing settings."
  - q: "What happens if I pass the free request limit?"
    a: "Free plan limits reset each day. If you need more requests or more CPU time than the free plan allows, move the account to Workers Paid."
  - q: "How is Cloudflare Workers different from Vercel or Netlify?"
    a: "Workers focuses on running code across the Cloudflare network with storage and database services beside it. Vercel and Netlify focus more on frontend hosting and site deployment workflows."
vendor: Cloudflare
officialUrl: https://developers.cloudflare.com/workers/
pricing:
  free: true
  from: 5
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [vercel, netlify, render]
kind: tool
---

## Summary

Cloudflare Workers is a serverless platform from Cloudflare. You write code, deploy it with Wrangler or the dashboard, and Cloudflare runs it on its global network when a request arrives. The free plan includes 100000 requests a day and paid plans start at 5 dollars a month. Workers is not generative AI and has no prompt box. Workers AI is a separate product for AI models.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Runs serverless code for APIs, sites and backend tasks |
| Vendor | Cloudflare |
| Free plan | Yes, 100000 requests a day and 10 milliseconds of CPU time per invocation |
| Paid plans from | 5 dollars a month minimum for an account |
| Main tools | Cloudflare dashboard and Wrangler command line tool |
| Platforms | Web dashboard, Windows, macOS and Linux for local development |
| Official site | https://developers.cloudflare.com/workers/ |
| Facts checked on | 12 December 2026 |

## What is Cloudflare Workers?

Cloudflare Workers lets a developer publish backend code without renting or managing a server. You deploy a Worker and Cloudflare runs it in response to events. The most common event is an HTTP request, such as a visitor opening a page, a form sending data, or another app calling an API.

A basic Worker has a fetch handler. It receives the request, reads the path and headers, and returns plain text, JSON data, a web page, a redirect, or the result of calling another service.

Workers sits inside the wider Cloudflare developer platform. A Worker can connect to Workers KV for key value data, D1 for SQL tables, R2 for files, Queues for background messages, and Hyperdrive for an existing database. These connections are called bindings.

Workers is not a chatbot and it does not write code for you. Workers AI is a separate Cloudflare product for AI models. You can bind it to a Worker, but the Worker itself remains your own program.

## Features

1. **Serverless requests.** Your code runs when a request arrives and stops when the response is sent. You do not patch servers, choose machine sizes, or keep an idle server online.
2. **Wrangler command line tool.** Wrangler creates projects, runs a local server, manages configuration and deploys with one command.
3. **Bindings to Cloudflare services.** Connect KV, D1, R2, Queues, Hyperdrive and other services through configuration. Your code then reads data or stores files through a named binding.
4. **Static assets.** A Worker project can serve HTML, CSS, JavaScript and images. Cloudflare says static asset requests are free and unlimited.
5. **Cron Triggers.** A Worker can run on a schedule instead of waiting for a visitor. This suits reports, cleanup jobs, data checks and regular calls to other APIs.
6. **Custom domains and routes.** Deploy first to a workers.dev address for testing, then attach a custom domain or route traffic for one path, such as an API path, to a Worker.

## Use cases

1. **A small API.** A mobile app needs a simple endpoint that returns product data as JSON. A Worker can answer those calls without a separate server.
2. **A contact form backend.** A static website sends form data to a Worker. The Worker checks the fields, stores the message or forwards it to an email service.
3. **Redirects and link tools.** A short link service reads a code from the URL, looks it up in KV, and sends the visitor to the full address.
4. **Authentication checks.** A Worker can check a token or cookie before a request reaches a protected page or API, and return a clear error when access is not allowed.
5. **Webhooks.** Payment, chat and form services send events to a public URL. A Worker receives each event, verifies it, and passes the work to a queue or database.
6. **Scheduled jobs.** A daily Worker can fetch fresh data, build a summary, clear old records, or remind a team about a task that is due.
7. **A full stack web app.** A frontend framework serves pages as static assets while Worker code handles login, database reads and form actions in the same project.
8. **An AI app backend.** A Worker can receive a user request, call Workers AI or another model service, store the result, and return it to the browser while keeping keys on the server side.

## Best for

1. **Developers with small to medium APIs.** The free plan is generous for testing and light production use, and paid pricing grows with requests and CPU time.
2. **Static site owners who need a backend.** Add forms, search, login checks or dynamic pages without moving the whole site to a traditional server.
3. **Teams already using Cloudflare.** DNS, domains, KV, D1 and R2 sit in one account, so there are fewer separate services to connect and pay for.
4. **Builders who want global reach by default.** Code runs on the Cloudflare network rather than in one chosen city, which helps when visitors are spread across countries.

## How to use Cloudflare Workers

1. **Create a Cloudflare account.** Sign up on the official site. By default, an account has access to the Workers Free plan, so you can start without paying.
2. **Install Node.js and create a project.** The official CLI guide uses the create cloudflare tool to make a starter Worker with a Wrangler configuration file and a source file.
3. **Write the fetch handler.** Edit the source file so it reads the request and returns the response you want. Start with one route, then add paths, methods and error handling.
4. **Test locally with Wrangler.** Run the local development command, open the local address, and check normal requests, bad input and error cases before you publish.
5. **Deploy and connect a domain.** Deploy with Wrangler to a workers.dev address, test the live URL, then attach a custom domain or route when the Worker is ready for real visitors.

## How to get the best results

1. **Keep each Worker focused.** One Worker for the public API and another for scheduled jobs is easier to test, price and fix than one large program that does everything.
2. **Watch CPU time, not only requests.** The free plan allows 10 milliseconds of CPU time per invocation. Heavy parsing, image work or long loops can pass that limit even at low traffic.
3. **Use bindings for data and secrets.** Store settings in configuration and secrets through Cloudflare tools. Never place private keys in source code or in a public repository.
4. **Cache what rarely changes.** Public data, configuration and repeated API answers often belong in cache or KV. Fewer database reads means faster answers and lower usage.
5. **Set cost alerts early.** On the paid plan, extra requests and CPU time are billed after the included amounts. Cloudflare documents spending limits and email alerts, so set them before a launch or a traffic spike.

## Prompts to try

Workers has no prompt box, so use these planning prompts in a separate AI assistant.

1. **Plan the routes.** "Plan a Cloudflare Worker API for [app idea]. List each route, method, input, output and error case in a table." Good for turning an idea into a build list.
2. **Choose storage.** "My app stores [data types] and reads them [how often]. Compare Workers KV, D1 and R2 for this job and explain the trade offs." Good for picking the right binding.
3. **Estimate cost.** "Estimate Cloudflare Workers cost for [requests a month] with [average CPU milliseconds] per request on the free and paid plans. Show the maths." Good for checking the budget before launch.
4. **Review security.** "Review this Worker plan for security risks. Check secrets, input validation, authentication, rate limits and error messages: [paste plan]." Good for catching weak spots early.

## Pros and cons

**Pros:** a real free plan rather than a short trial, paid plans from 5 dollars a month, no data transfer charge on the Workers pricing page, free static asset requests, and close links to KV, D1 and R2.

**Cons:** the free CPU limit of 10 milliseconds per invocation is tight for heavy work. Some Node.js packages and long running tasks need changes or a different host. Paid costs depend on requests and CPU time, and connected services add their own charges.

## Pricing

Prices checked 12 December 2026 on the official Cloudflare Workers pricing page. Amounts are in US dollars.

- **Workers Free, 0 dollars.** 100000 requests a day, 10 milliseconds of CPU time per invocation, and no charge for duration. The free plan includes limited Workers KV and Hyperdrive usage.
- **Workers Paid, from 5 dollars a month.** The minimum charge is 5 dollars a month for an account. It includes 10 million requests a month, then 0.30 dollars per additional million requests.
- **CPU time on Paid.** 30 million CPU milliseconds a month are included, then 0.02 dollars per additional million CPU milliseconds.
- **Static assets.** Requests to static assets are free and unlimited, according to the official pricing page.
- **Data transfer.** Cloudflare states there are no additional charges for data transfer or throughput on the Workers Paid plan.
- **Connected services.** KV, D1, R2, Queues and Workers AI have separate charges.

## Responsible use

Treat a Worker like public server code, because anyone can call a public route. Validate input, limit request size, and return safe errors that do not reveal secrets. Keep keys in Cloudflare secrets and review logs for abuse.

Do not use Workers to scrape sites against their rules, send spam, or bypass access controls. If a Worker calls an AI model, tell users when content is generated and check output before publishing.

## Cloudflare Workers vs alternatives

**Vercel** is built around frontend frameworks and preview deployments. It is often smoother for a Next.js site. Workers is stronger when you want code and data services inside the Cloudflare network.

**Netlify** is known for static sites and simple deployment from Git. Workers gives more direct control over routes, bindings and scheduled code, but you manage more yourself.

**Render** runs full services in a traditional server model, which suits long running processes. Workers suits short request based code close to visitors.

### Compare at a glance

| Feature | Cloudflare Workers | Vercel | Netlify | Render |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | 5 dollars a month | Check official site | Check official site | Check official site |
| Best for | APIs and edge code | Frontend apps | Static sites | Full services |
| Main model | Serverless code on Cloudflare network | Frontend hosting with functions | Site hosting with functions | Hosted services and workers |
| Built in data options | KV, D1 and R2 bindings | Add on services | Add on services | Databases and disks |

Prices and limits change. Check each official site before you pay or move a production app.

## Watch

No video is listed here because no video length was verified for this page. Start with the official Cloudflare Workers documentation and get started guide at https://developers.cloudflare.com/workers/ and follow the Wrangler steps there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, paid pricing, languages, Wrangler, storage, domains, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the official Cloudflare Workers documentation and pricing page: https://developers.cloudflare.com/workers/ and https://developers.cloudflare.com/workers/platform/pricing/
