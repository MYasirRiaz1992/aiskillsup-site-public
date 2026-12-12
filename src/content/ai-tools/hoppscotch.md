---
id: AIT-1241
title: Hoppscotch
slug: hoppscotch
description: "Hoppscotch is an API testing tool for REST, GraphQL and realtime APIs. Free cloud plan, paid plans from $6 per user a month."
category: ai-coding-tools
subcategory: API Testing Tools
topics: [api testing, rest, graphql, realtime]
entities: [hoppscotch]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Hoppscotch free?"
    a: "Yes. The free Cloud plan costs $0 forever and gives you a personal workspace with collections, environments, pre request scripts and tests, a collection runner and code snippets."
  - q: "How much does Hoppscotch Business cost?"
    a: "Business costs $6 per user a month billed annually, which is $72 a year, or $8 per user a month billed monthly."
  - q: "Does the free plan include an AI assistant?"
    a: "No. The free plan is API testing without an AI assistant. AI agent features sit on the Enterprise Cloud plan."
  - q: "What kinds of APIs can Hoppscotch test?"
    a: "Hoppscotch tests REST APIs, GraphQL APIs and realtime APIs such as WebSocket connections."
  - q: "What does the Business plan add?"
    a: "Business adds team workspaces, real time collaboration, shared collections, docs publishing, API mocking, MCP server support and an admin dashboard."
  - q: "What does Enterprise Cloud add?"
    a: "Enterprise Cloud adds SSO with SAML and OIDC, SCIM, audit logs, role based access, AI agent features and priority support."
  - q: "How much is Enterprise Cloud?"
    a: "Enterprise Cloud costs $11 per user a month billed annually or $14 per user a month billed monthly."
  - q: "Can I self host Hoppscotch?"
    a: "Yes. The Community Edition is free and open source. Self Host Enterprise costs $19 per user a month or $190 a year."
  - q: "What is a collection in Hoppscotch?"
    a: "A collection is a saved group of related API requests. You can run a whole collection with the collection runner and share it on paid team plans."
  - q: "Who is Hoppscotch best for?"
    a: "It suits developers and small teams who test APIs often and want a free start, with paid plans for shared workspaces and company controls."
vendor: Hoppscotch
officialUrl: https://hoppscotch.com/pricing
pricing:
  free: true
  from: 6
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [postman, github, gitlab]
kind: tool
---

## Summary

Hoppscotch is a tool for testing APIs. You build a request, send it to an API, and read the response in one place. It covers REST APIs, GraphQL APIs and realtime APIs such as WebSocket connections. The free Cloud plan costs $0 forever for a personal workspace, and paid plans start at $6 per user a month. One point needs to be plain at the start. AI agent features sit on the Enterprise Cloud plan. The free plan is API testing without an AI assistant, and the Business plan is about team work rather than AI help.

## Key facts

| Fact | Detail |
|---|---|
| What it does | API testing for REST, GraphQL and realtime APIs |
| Vendor | Hoppscotch |
| Free plan | Yes, Cloud at $0 forever for a personal workspace |
| Paid plans from | $6 per user a month billed annually |
| AI features | AI agent features on Enterprise Cloud only |
| Self hosting | Community Edition free and open source |
| Platforms | Web |
| Official site | https://hoppscotch.com/pricing |
| Facts checked on | 12 December 2026 |

## What is Hoppscotch?

An API is the way one piece of software talks to another. Someone has to check that the answers come back right. Hoppscotch is built for that checking work. You build the request, send it, and study the status code and data that return.

Hoppscotch covers three kinds of API work. REST is the most common style, built around web addresses and methods such as GET and POST. GraphQL lets you ask for exactly the fields you need in one query. Realtime APIs, such as WebSocket connections, keep a line open so messages flow both ways as events happen. Having all three in one tool means no swapping tools when a project mixes styles.

The tool also helps you organise the work. Collections group related requests together, so the requests for one product or one service stay in one place. Environments hold values that change between settings, such as server addresses. Pre request scripts run code before a request goes out, tests check the response, the collection runner runs a whole collection in order, and code snippets turn a request into code for your project.

There are two ways to run Hoppscotch. The cloud version runs in your browser and stores your workspace online. The self hosted version runs on your own servers, with a free open source Community Edition and a paid Enterprise edition.

## Features

1. **REST, GraphQL and realtime testing.** One workspace handles the three main API styles, including WebSocket connections for realtime work.
2. **Collections and environments.** Save requests in collections grouped by project or service. Use environments to swap server addresses and keys between test and live settings.
3. **Pre request scripts and tests.** Run small scripts before a request is sent, for example to prepare a value the request needs. Add tests that check the response, so a broken answer is flagged at once.
4. **Collection runner.** Run every request in a collection in order. This gives a repeatable check after each change to your API.
5. **Code snippets.** Turn a request you built into ready code for your own project.
6. **Team workspaces and company controls.** Paid plans add team workspaces with real time collaboration and shared collections, plus docs publishing, API mocking and MCP server support on Business. Enterprise Cloud adds SSO with SAML and OIDC, SCIM, audit logs, role based access, AI agent features and priority support.

## Use cases

1. **Checking a new endpoint.** A developer builds a new route on a server and sends test requests to confirm it returns the right data and the right status code.
2. **Debugging a failing request.** When an app shows an error, a developer repeats the same request in Hoppscotch to see the raw response.
3. **Testing a GraphQL query.** A frontend developer shapes a query to fetch only the fields a screen needs.
4. **Watching a realtime feed.** A team building live updates opens a WebSocket connection and watches messages arrive.
5. **Running a regression check.** After a release, a tester runs a saved collection with the collection runner.
6. **Switching between test and live servers.** With environments, the same collection can point at a test server in the morning and the live server in the afternoon.
7. **Sharing API knowledge with a team.** On the Business plan, shared collections and published docs let new team members try real requests.
8. **Mocking an API that is not ready.** API mocking on the Business plan lets frontend work start against a stand in response while the real backend is still being built.

## Best for

1. **Solo developers.** The free Cloud plan gives a personal workspace with collections, environments, scripts, tests and the collection runner at $0 forever.
2. **Small teams.** Business at $6 per user a month billed annually adds team workspaces, real time collaboration and shared collections.
3. **Companies with strict access rules.** Enterprise Cloud adds SSO, SCIM, audit logs and role based access, and it is also where the AI agent features live.
4. **Teams that must host their own tools.** The free open source Community Edition can run on your own servers, with Self Host Enterprise for companies that need the paid level of control.

## How to use Hoppscotch

1. **Open the official site and start with the free plan.** Go to the Hoppscotch pricing page, choose the free Cloud plan, and create your personal workspace.
2. **Build your first request.** Pick REST, GraphQL or a realtime connection. Enter the address, choose the method, and add any headers or body your API expects.
3. **Send the request and read the response.** Check the status code first, then the data, and change one thing at a time if the answer is wrong.
4. **Save the request in a collection.** Group requests by project or service as you go. Add an environment for values that change, such as the server address.
5. **Add tests and run the collection.** Write small tests that check the response, then use the collection runner to run the whole set after each change. When a request is ready for your app, copy it out as a code snippet.

## How to get the best results

1. **Name collections by product or service.** A collection named by its service is easy to find months afterwards.
2. **Keep changing values in environments.** Server addresses and keys belong in environments, not typed into every request. One change then updates the whole collection.
3. **Write a test for every important request.** A test that checks the status code and one or two key fields turns a manual glance into a real check.
4. **Test the failure cases too.** Send a request with missing data, a wrong key or a bad address, and confirm the API answers with a clear error.
5. **Share through the workspace, not screenshots.** On a paid team plan, shared collections keep everyone on the same requests.

## Prompts to try

Hoppscotch itself does not include an AI assistant on the free or Business plans, so these prompts are for use with a separate chatbot when you want help drafting test cases. Build the suggested requests in Hoppscotch and check every result yourself.

1. **Draft test cases for an endpoint.** "Here is an API endpoint that creates a user with a name and an email. List test cases for good input, missing fields, a bad email and a duplicate email, with the status code each should return."
2. **Explain a response.** "This API returned the following response. Explain each field in plain words and tell me which fields I should check in a test: [paste response]."
3. **Plan a collection.** "I am testing a shop API with products, carts and orders. Suggest how to organise my request collections and environments."
4. **Review my test list.** "Here are the tests I wrote for a payment API. What important cases are missing, and which of my tests could pass even when the API is broken? [paste tests]."

## Pros and cons

**Pros:** a free Cloud plan that costs $0 forever and still includes collections, environments, pre request scripts and tests, the collection runner and code snippets. It covers REST, GraphQL and realtime APIs in one place. Paid plans are priced per user and start low, at $6 per user a month billed annually. There is a free open source Community Edition for self hosting, which suits teams with strict data rules. Business adds real time collaboration, shared collections, docs publishing, API mocking and MCP server support.

**Cons:** AI agent features sit only on Enterprise Cloud, so anyone who came looking for an AI assistant on the free plan will not find one. Team features such as shared collections need a paid plan. Company controls such as SSO, SCIM and audit logs also sit on the top cloud plan. Self hosting the free edition means your team runs and updates the servers itself. Prices are per user, so costs grow with team size and should be counted before a large rollout.

## Pricing

Prices below are in US dollars and were checked on 12 December 2026 on the official pricing page.

Cloud plans:

1. **Free Cloud, $0 forever.** A personal workspace with collections, environments, pre request scripts and tests, the collection runner, code snippets and community support. This is API testing without an AI assistant.
2. **Business, $6 per user a month billed annually, which is $72 a year, or $8 per user a month billed monthly.** Team workspaces, real time collaboration, shared collections, docs publishing, API mocking, MCP server support and an admin dashboard.
3. **Enterprise Cloud, $11 per user a month billed annually or $14 per user a month billed monthly.** SSO with SAML and OIDC, SCIM, audit logs, role based access, AI agent features and priority support.

Self hosted plans:

1. **Community Edition, free.** Open source and run on your own servers.
2. **Self Host Enterprise, $19 per user a month or $190 a year.** The paid self hosted edition for companies that need enterprise control on their own infrastructure.

Monthly price at a glance, in US dollars per user: Free Cloud $0, Business $6 billed annually or $8 billed monthly, Enterprise Cloud $11 billed annually or $14 billed monthly, Self Host Enterprise $19. Check the official site before you pay, because prices can change.

## Responsible use

API testing touches real systems, so treat it with care. Only test APIs you own or have clear permission to test. Heavy requests to a service you do not own can harm it and break its rules. Keep API keys and tokens out of shared collections unless your team has agreed how secrets are handled, and never publish a collection that contains live keys. Use test data rather than real customer data where you can, and be careful when an environment points at a live server, because a test request can create, change or delete real records. Check chatbot suggestions before running them, and never paste private keys or customer records into a chatbot.

## Hoppscotch vs alternatives

**Postman** is the name most developers know first for API testing. It is a mature and widely used tool, and many teams already have collections built in it. Hoppscotch answers with a free cloud plan that is generous for one person, lower starting prices for teams, and a free open source edition you can host yourself. If your team is settled in Postman, moving has a cost. If you are starting fresh or watching budget, Hoppscotch is worth a serious trial.

**GitHub** is where many teams keep their code and run their checks. It is not an API testing tool in the same sense, but it sits next to Hoppscotch in a normal workflow, because the API you test usually lives in a repository and changes arrive through pull requests. The two tools work together rather than compete. You test requests in Hoppscotch, then the code that answers those requests is reviewed and shipped through GitHub.

**GitLab** plays a similar role to GitHub for teams that prefer it, holding code and automation in one place. Like GitHub, it is a companion to an API testing tool rather than a replacement for one. A team on GitLab can still use Hoppscotch for day to day API testing and keep its code and pipelines where they already are. The real choice is Hoppscotch against other API testing tools, with your code host staying as it is.

### Compare at a glance

| Feature | Hoppscotch | Postman | GitHub | GitLab |
|---|---|---|---|---|
| Main job | API testing | API testing | Code hosting and review | Code hosting and automation |
| Free plan | Yes, $0 forever | Check official site | Check official site | Check official site |
| Paid plans from | $6 per user a month | Check official site | Check official site | Check official site |
| REST and GraphQL testing | Yes | Check official site | No, not its main job | No, not its main job |
| Self hosting | Yes, free Community Edition | Check official site | Check official site | Check official site |
| AI features | AI agent features on Enterprise Cloud | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each rival before you decide.

## Watch

No verified video is listed here, because we only link videos we have checked. For product details, demos and the latest release notes, use the official site: https://hoppscotch.com/pricing

## Frequently asked questions

The ten questions and answers in the frontmatter cover the free plan, Business and Enterprise pricing, where the AI agent features sit, the kinds of APIs supported, self hosting, collections and who the tool suits best.

## Source

Facts and prices checked on 12 December 2026 against the official Hoppscotch pricing page and release notes from November 2026. Official URL: https://hoppscotch.com/pricing
