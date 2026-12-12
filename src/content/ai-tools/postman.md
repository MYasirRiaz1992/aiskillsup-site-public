---
id: AIT-1015
title: Postman
slug: postman
description: "Postman is an API development platform for building, testing and documenting APIs, with AI help. Free plan available, paid plans from $9 a month."
category: ai-coding-tools
subcategory: "API Development Tools"
topics: [api, testing, development]
entities: [postman]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Postman free?"
    a: "Yes. The Free plan costs $0 and covers a single user. It includes the API client and core tools, specs and mock servers, native Git, Collection Runner and performance testing runs, and manual Flows. AI credits are limited on Free."
  - q: "How much does Postman Solo cost?"
    a: "Solo costs $9 a month when billed annually, or $12 a month when billed monthly. It includes 400 AI credits a month."
  - q: "How much does Postman Team cost?"
    a: "Team costs $19 per user a month when billed annually, or $23 per user a month when billed monthly."
  - q: "How much does Postman Enterprise cost?"
    a: "Enterprise is priced by quote. Readings in December 2026 report 800 AI credits per user, pooled across the team. Confirm the current figure on the official pricing page."
  - q: "What is Postman AI?"
    a: "Postman AI is also called Postbot. It generates requests, writes tests, updates documentation and executes workflow steps."
  - q: "How many AI credits does the Free plan include?"
    a: "Figures differ in December 2026 readings. One official page snippet says 100 AI credits, while other readings say 50 a month. Check the official pricing page for the current number before you rely on it."
  - q: "What changed in Postman pricing in March 2026?"
    a: "A plan change in March 2026 retired the Basic and Professional plans. At the same time, the Free plan became a single user plan."
  - q: "Can a team share the Free plan?"
    a: "No. Since the March 2026 plan change, Free covers a single user. Teams that need shared work should look at the Team plan or Enterprise."
  - q: "Which platforms does Postman run on?"
    a: "Postman is available on the web and as apps for macOS, Windows and Linux."
  - q: "What is Postman used for?"
    a: "Postman is used to build, test and document APIs. You can send requests, organise them in collections, run tests, work from specs, use mock servers and keep documentation close to the work."
vendor: Postman
officialUrl: https://www.postman.com/pricing/
pricing:
  free: true
  from: 9
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [pipedream, sentry, netlify]
kind: tool
---

## Summary

Postman is a platform for building, testing and documenting APIs. You send requests, save them in collections, run tests and share clear documentation with your team. Postman AI, also called Postbot, can generate requests, write tests, update documentation and execute workflow steps. A free plan covers a single user. Paid plans start at $9 a month.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Build, test and document APIs |
| Vendor | Postman |
| Free plan | Yes, $0 for a single user |
| Paid plans from | $9 a month billed annually |
| AI help | Postman AI, also called Postbot |
| Platforms | Web, macOS, Windows, Linux |
| Official site | https://www.postman.com/pricing/ |
| Facts checked on | 12 December 2026 |

## What is Postman?

Postman gives developers one place to work with APIs. An API lets one piece of software talk to another. Postman helps you send a request to an API, see the response, and check that the response is correct. You can save related requests in a collection so the same checks can be run again later.

The platform covers more than single requests. It includes specs and mock servers, native Git, Collection Runner and performance testing runs, and manual Flows. A spec describes how an API should behave. A mock server stands in for a real API while the real one is still being built. Collection Runner runs a saved set of requests together.

Postman AI sits inside this workflow. It can generate a request from your description, write a test for a response, update documentation and execute workflow steps. The AI help is useful, but it does not replace judgement. You still need to read the request, check the test and confirm the result before you trust it in real work.

## Features

1. **API client.** Send requests to an API and read the response in one place. Save the requests you use often so you do not rebuild them each time.
2. **Collections and Collection Runner.** Group related requests in a collection. Run the whole collection together to check a full flow in one pass.
3. **Specs and mock servers.** Work from a spec that describes the API. Use a mock server to test against a stand in response before the real API is ready.
4. **Native Git.** Keep API work in Git with native support, so changes can be reviewed and tracked with the rest of your project history.
5. **Performance testing runs and manual Flows.** Run performance tests against your API and build manual Flows that step through a sequence of work.
6. **Postman AI.** Postbot generates requests, writes tests, updates documentation and executes workflow steps. AI credits are limited on Free and rise on paid plans.

## Use cases

1. **Checking a new endpoint.** A developer sends a request to a new endpoint and confirms the status, headers and body look right.
2. **Testing a login flow.** A tester runs a collection that signs in, calls a protected endpoint and checks each response in order.
3. **Building against an unfinished API.** A front end developer uses a mock server so page work can continue while the back end is still in progress.
4. **Writing tests faster.** A developer asks Postbot to write a test for a response, then reads it closely and adjusts it before saving.
5. **Keeping documentation current.** A team updates API documentation as endpoints change, with AI help for the first draft of each update.
6. **Checking performance.** An engineer runs a performance testing run to see how an endpoint behaves under load before release.
7. **Reviewing API changes.** A team keeps specs and collections in Git, so a change can be reviewed before it reaches other developers.
8. **Learning how an API works.** A new team member opens a saved collection and runs real examples instead of guessing from a document alone.

## Best for

1. **Individual developers.** The Free plan covers a single user, and Solo adds more AI credits for one person who uses Postman often.
2. **API teams.** Collections, specs and documentation keep shared API work in one place that the whole team can read.
3. **Testers.** Collection Runner and written tests make repeat checks fast and consistent from one release to the next.
4. **Teams with an API to publish.** Specs, mock servers and documentation help other developers understand and adopt the API.

## How to use Postman

1. **Open Postman on the web or install the app.** Postman runs on the web and on macOS, Windows and Linux. Sign in and start with the Free plan if you work alone.
2. **Create a request.** Enter the address of the API endpoint, choose the method and add any headers or body data the API expects.
3. **Send the request and read the response.** Check the status and the body. If something looks wrong, fix the request or report the problem with the exact response attached.
4. **Save requests in a collection.** Group the requests for one feature together. Add tests so each run checks the response for you.
5. **Run the collection and share the result.** Use Collection Runner for a full pass. Share the collection and documentation so teammates can repeat the same checks.

## How to get the best results

1. **Name requests clearly.** A name that says what the request proves saves time later. Future you should understand the collection at a glance.
2. **Write one test for each promise.** If the API promises a field, a status or a limit, add a test for it. Small clear tests fail in ways that are easy to read.
3. **Use mock servers early.** Do not wait for the finished API. A mock lets design and testing move while the real service is built.
4. **Review everything Postbot writes.** Generated requests and tests are drafts. Read them, run them and check the result before you keep them.
5. **Keep specs and documentation in step.** When an endpoint changes, update the spec and the documentation in the same piece of work. Stale docs mislead the next developer.

## Prompts to try

These prompts are for Postman AI. Replace the bracketed parts with your own details.

1. **Generate a request.** "Generate a request that [creates a new user] for the [users] endpoint, with example data in the body." Read every field before you send it.
2. **Write a test.** "Write a test that checks the response status is [200] and the body contains a field called [id]." Run the test once to confirm it passes for the right reason.
3. **Update documentation.** "Update the documentation for the [orders] endpoint to describe the new [status] field and its possible values." Compare the draft with the real response.
4. **Plan a workflow.** "Execute the steps to [sign in, fetch the profile, then sign out] and report the result of each step." Watch each step rather than trusting the summary alone.

## Pros and cons

**Pros:** one place for requests, collections, tests, specs, mock servers and documentation. Native Git keeps API work under review. Collection Runner makes repeat checks simple. Postbot can draft requests, tests and documentation. The Free plan is a real starting point for a single user.

**Cons:** Free now covers a single user, so small teams cannot share it as before. AI credits are limited, and published figures for the Free allowance differ. Enterprise pricing needs a quote. Generated tests and documentation still need a careful human review.

## Pricing

Prices were checked on 12 December 2026 against the official pricing page. All prices are in US dollars.

1. **Free, $0.** A single user plan with the API client and core tools, specs and mock servers, native Git, Collection Runner and performance testing runs, and manual Flows. AI credits are limited. One official page snippet says 100 AI credits, while other December 2026 readings say 50 a month, so check the official page for the current figure.
2. **Solo, $9 a month billed annually.** The monthly billing price is $12 a month. Solo includes 400 AI credits a month.
3. **Team, $19 per user a month billed annually.** The monthly billing price is $23 per user a month. This is the plan for shared team work.
4. **Enterprise, priced by quote.** December 2026 readings report 800 AI credits per user, pooled across the team. Confirm the current terms with Postman before you commit.

A plan change in March 2026 retired the Basic and Professional plans, and Free became a single user plan. If you used Postman before that change, check your current plan before you assume the old limits still apply.

## Responsible use

Treat API keys and tokens like passwords. Do not paste real secrets into shared collections, documentation or prompts. Use test data where you can, and keep production data out of examples. Check generated requests before you send them, because a wrong request can change or delete real records. Review generated tests with the same care, since a weak test can pass while the API is broken. When you share a collection, read it once for secrets and private data before you send it.

## Postman vs alternatives

**Pipedream** is aimed at connecting services and running automated workflows between APIs. Choose it when your main job is automation across tools. Choose Postman when your main job is building, testing and documenting an API itself, with collections and specs at the centre.

**Sentry** is aimed at watching a live application for errors. It helps you find and fix problems after release. Postman works earlier in the process, while the API is being built and tested. Many teams use both kinds of tool at different stages.

**Netlify** is aimed at building and hosting websites and web apps. It answers the question of where your site runs. Postman answers a different question: whether your API behaves as promised. If you ship a site that calls an API, the two tools sit side by side rather than in place of each other.

### Compare at a glance

| Feature | Postman | Pipedream | Sentry | Netlify |
|---|---|---|---|---|
| Main job | Build, test and document APIs | Connect services and automate workflows | Watch live apps for errors | Build and host websites |
| Free plan | Yes, single user | Check official site | Check official site | Check official site |
| Paid plans from | $9 a month billed annually | Check official site | Check official site | Check official site |
| Best for | API development and testing | Automation between tools | Error tracking after release | Website hosting and deploys |

Prices for Postman were checked on 12 December 2026. For the other tools, check the official site before you pay.

## Watch: Postman in action

No verified video is listed on this page yet. For current product material from Postman itself, use the official site: https://www.postman.com/pricing/

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts and prices checked on 12 December 2026 against the official Postman pricing page. Check the current plan details again and AI credit figures on the official site before you pay: https://www.postman.com/pricing/
