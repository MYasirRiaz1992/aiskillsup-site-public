---
id: AIT-1390
title: Apidog
slug: apidog
description: "Apidog is an all in one API platform to design, debug, mock, test and document APIs from one OpenAPI spec. Free plan, paid from $9 a month."
category: ai-coding-tools
subcategory: API Testing Tools
topics: [api-testing, api-design, openapi]
entities: [apidog]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Apidog free?"
    a: "Yes. The Free plan costs $0 for up to 4 users and 5 projects, with unlimited collection runs in December 2026 readings of the official pages."
  - q: "How much does Apidog cost?"
    a: "Paid plans start at $9 per user per month for Basic when billed annually. Readings also showed $12 per user per month on monthly billing."
  - q: "What is Apidog used for?"
    a: "Apidog is used to design, debug, mock, test and document APIs from one OpenAPI specification, so a team works from a single shared source."
  - q: "Which protocols does Apidog support?"
    a: "Readings of the official pages listed HTTP and REST, GraphQL, gRPC, WebSocket, SOAP and SSE, so one tool can cover several kinds of API."
  - q: "Does Apidog include AI features?"
    a: "Yes. Readings listed an MCP server, an MCP client for debugging MCP servers, AI test case generation and AI functions that use your own provider key."
  - q: "Does Apidog provide its own AI model?"
    a: "No. For AI functions you bring your own provider key, no model is provided by Apidog, and provider charges apply on top of your Apidog plan."
  - q: "Can Apidog run in CI and CD pipelines?"
    a: "Yes. Apidog offers a command line tool for CI and CD use, so API tests can run as part of an automated build and release process."
  - q: "What are the limits of the Free plan?"
    a: "Readings showed up to 4 users, 5 projects and unlimited collection runs, with cloud mock calls at 10K calls per month in those readings."
  - q: "How does Apidog compare with Postman?"
    a: "Both tools help teams build and test APIs. Apidog puts design, debugging, mocking, testing and documentation around one OpenAPI spec in one platform."
  - q: "Where should I check current Apidog prices?"
    a: "Check the official site at https://apidog.com before you pay, because plan prices and limits can change and readings can differ by billing period."
vendor: Apidog
officialUrl: https://apidog.com
pricing:
  free: true
  from: 9
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [postman, insomnia, hoppscotch]
kind: tool
---

## Summary

Apidog is an all in one API platform to design, debug, mock, test and document APIs from one OpenAPI specification. The team works from a single shared source instead of separate design notes, test requests, mocks and documents that slowly stop matching.

December 2026 readings listed HTTP and REST, GraphQL, gRPC, WebSocket, SOAP and SSE. There is a free plan, paid plans from $9 per user per month billed annually, a command line tool for CI and CD, and AI features built around MCP and your own provider key.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | All in one API platform to design, debug, mock, test and document APIs |
| Vendor | Apidog |
| Core idea | One OpenAPI specification as the shared source for the whole workflow |
| Protocols in readings | HTTP and REST, GraphQL, gRPC, WebSocket, SOAP and SSE |
| Free plan | Yes, $0 for up to 4 users and 5 projects, unlimited collection runs |
| Paid plans from | $9 per user per month for Basic, billed annually |
| AI features | MCP server, MCP client, AI test case generation, AI functions with your own key |
| Automation | Command line tool for CI and CD pipelines |
| Official site | https://apidog.com |
| Facts checked on | 12 December 2026 |

## What is Apidog?

An API is the contract between two pieces of software. Both sides must agree on the shape of requests, answers and errors. When that contract is clear, front end work, back end work, testing and documentation move in parallel. When it is vague, every team guesses, and the guesses collide late.

Apidog keeps that contract in one place. You design around an OpenAPI specification, debug real requests against it, create mocks so others can build before the service is ready, run tests, and publish documentation from the same source. The value is one source of truth instead of five copies needing manual syncing. That suits growing teams, where test requests, docs and mock data often stop agreeing.

Apidog is not only for REST. Readings listed GraphQL, gRPC, WebSocket, SOAP and SSE alongside HTTP and REST, which matters for a mixed estate. On the AI side, an MCP server feeds specifications to AI editors, an MCP client helps debug MCP servers, and AI can generate test cases. AI functions use your own provider key, no model is provided, and provider charges apply.

## Features

1. **API design from one specification.** Design endpoints, requests and responses around an OpenAPI specification that everyone later debugs, tests and documents against.
2. **Debugging requests.** Send requests to a real service and inspect status codes, headers, bodies and error cases while you build or fix an integration.
3. **Mocking.** Create mock responses from the planned API so developers can build against the contract early. Readings showed cloud mock use at 10K calls per month on Free.
4. **Testing and collection runs.** Organise requests into collections and run them as tests. Readings showed unlimited collection runs on Free, and a command line tool runs tests in CI and CD.
5. **Documentation from the same source.** Publish docs generated from the specification the team works to, so readers see the current contract instead of an ageing separate document.
6. **AI help with MCP and your own key.** The MCP server feeds specifications to AI editors, the MCP client helps debug MCP servers, and AI can draft test cases. AI functions use your own provider key.

## Use cases

1. **Designing a new API together.** Back end and front end developers agree the specification before either side writes much code.
2. **Building the front end early.** The front end team works against mock responses that follow the agreed specification while the real service is still being built.
3. **Debugging a failing integration.** Send the exact request that failed, inspect the response, and compare it with the specification to see which side broke the contract.
4. **Checking an API after every change.** Run test collections in the CI pipeline so a breaking change is caught by the build, not by a customer.
5. **Publishing partner documentation.** Partners read documentation from the same specification, so they build against the current contract and support questions drop.
6. **Testing several protocol types in one place.** Check REST endpoints, GraphQL queries and a streaming connection in one platform instead of separate tools.
7. **Giving an AI editor real API knowledge.** Connect the MCP server so the editor reads the specification and writes client code with the correct endpoints and fields.
8. **Drafting test cases faster.** Use AI test case generation for a first draft, then keep the cases that cover real risks such as bad input and missing fields.

## Best for

1. **Small API teams starting out.** Free covers up to 4 users and 5 projects in readings, enough to design, mock and test your first APIs without paying.
2. **Teams tired of drifting documents.** If docs, mocks and tests keep disagreeing, one shared specification attacks the root cause.
3. **Teams with mixed protocols.** REST plus GraphQL, gRPC, WebSocket, SOAP or SSE in one estate is a strong reason to use a single platform.
4. **Developers who use AI editors.** The MCP server can feed specifications to an editor, and AI test case generation speeds up a first test suite.

## How to use Apidog

1. **Start at the official site.** Go to https://apidog.com, create an account, and begin on Free so you can judge the workflow with your own API first.
2. **Create a project and define the specification.** Add endpoints and request and response shapes, or start from an existing OpenAPI specification. Keep names consistent from day one.
3. **Debug against a real service.** Send requests to your running API and compare answers with the specification. Fix the side that is wrong, and update the specification when the contract changes.
4. **Add mocks and tests.** Create mocks for work not built yet, turn important requests into test collections, then add the command line tool to your CI and CD pipeline.
5. **Publish documentation and review the plan.** Share docs from the same specification. If you outgrow the Free limits, compare paid plans on the official site before upgrading.

## How to get the best results

1. **Treat the specification as the contract.** Change it in the same piece of work as the API. A specification that lags behind the code becomes decoration, and drift returns.
2. **Design the error cases.** Define bad input, missing fields and failed permissions, then test those cases as seriously as the success cases.
3. **Use mocks early.** Mocks help most at the start, when front end and back end teams would otherwise block each other. Agree shapes first, then build both sides.
4. **Put tests in the pipeline.** Manual runs depend on memory. The command line tool in CI and CD means every change faces the same checks.
5. **Review AI output like any draft.** Generated tests and client code can miss edge cases or invent fields. Check them against the specification, and remember provider charges apply.

## Prompts to try

Replace the bracketed parts with your own details.

1. **Draft client code.** "Using the specification for [project], write a small client function that calls [endpoint] and handles the documented errors." Good for a draft with correct field names.
2. **Find missing tests.** "Read the specification for [endpoint] and list test cases for bad input, missing fields and permission failures." Good for widening coverage before release.
3. **Explain an endpoint.** "Explain what [endpoint] does, what it needs and what it returns, in plain English for a new team member." Good for onboarding and sense checking.
4. **Review a contract change.** "Compare the old and new versions of this specification and list every change that could break existing clients." Good before publishing a new API version.

## Pros and cons

**Pros:** design, debugging, mocking, testing and documentation share one specification, which attacks drift at the root. Protocol coverage in readings is wide, Free suits a small team, the command line tool fits CI and CD, and the MCP server gives AI editors real API knowledge.

**Cons:** an all in one platform asks your team to commit to one way of working. AI functions need your own provider key and add provider charges. Free limits will pinch a growing team, prices differ by billing period in readings, and the benefit depends on keeping the specification updated.

## Pricing

December 2026 readings showed a free plan and three paid tiers, in US dollars per user per month. Conflicting readings are both stated.

- **Free, $0.** Up to 4 users and 5 projects, unlimited collection runs, and cloud mock use at 10K calls per month in readings.
- **Basic, $9 billed annually.** Readings also showed $12 on monthly billing.
- **Professional, $18 billed annually.** Readings also showed $24 on monthly billing.
- **Enterprise, $27 billed annually.** Check the official site for what this tier includes and for any monthly figure.

Annual billing commits you for the year, so prove the workflow on Free or monthly billing first. AI functions add provider charges on top. Confirm current prices at https://apidog.com before you pay.

## Responsible use

Keep API keys, tokens and passwords out of shared collections, documents and screenshots, and rotate any secret pasted into the wrong place. Test against staging where you can, and take care with runs that change production records. Mock data should not copy real customer details. Specifications and request data may go to your AI provider, so check company rules before connecting a private API, and review AI generated tests and code before trusting them.

## Apidog vs alternatives

**Postman** is the best known name in API testing, and many teams already have collections and habits built around it. Apidog answers with a tighter loop around one specification, so design, mocks, tests and docs stay together.

**Insomnia** is a focused API client for sending requests and inspecting responses. Apidog aims wider, covering design, mocking, testing and documentation. A focused client may be enough for everyday requests.

**Hoppscotch** is a lightweight option for quick requests with little setup. Apidog is the heavier, team centred choice, with projects, shared specifications and pipeline testing.

### Compare at a glance

| Feature | Apidog | Postman | Insomnia | Hoppscotch |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $9 per user per month billed annually | Check official site | Check official site | Check official site |
| Best for | Design, debug, mock, test and document from one spec | Established API testing workflows | Focused API client work | Lightweight quick requests |
| Protocols in readings | HTTP and REST, GraphQL, gRPC, WebSocket, SOAP, SSE | Check official site | Check official site | Check official site |
| CI and CD testing | Command line tool | Check official site | Check official site | Check official site |

Apidog prices checked 12 December 2026. For rival prices, check the official site of each tool before you decide.

## Watch: Apidog in action

No verified video is listed on this page. For demos and current feature details, use the official site at https://apidog.com and follow the links there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers on the free plan, pricing, protocols, AI features and CI and CD use.

## Source

Facts and prices checked 12 December 2026 against readings of the official Apidog pages, with conflicting price readings both stated. Re-check before paying: https://apidog.com
