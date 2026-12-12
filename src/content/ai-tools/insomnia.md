---
id: AIT-1340
title: Insomnia
slug: insomnia
description: "Insomnia is a free API client for REST, GraphQL and gRPC testing, with Git sync, mocks and MCP support. Paid plans from $12 a user a month."
category: ai-coding-tools
subcategory: "API Testing Tools"
topics: [api testing, rest, graphql, grpc, mcp]
entities: [insomnia, kong]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Insomnia free?"
    a: "Yes. The Essentials plan is free. It includes unlimited projects, unlimited collection runs, Git Sync for up to 3 users and 1,000 mock server requests a month. The local Scratch Pad needs no login and is free forever, according to the official pricing page."
  - q: "How much does Insomnia Pro cost?"
    a: "Pro is listed at $12 per user a month. Enterprise is listed at $45 per user a month. Check the billing period on the official pricing page before you pay, because annual billing terms can change the amount shown."
  - q: "Is Insomnia an AI tool?"
    a: "Not at its core. Insomnia is an API client for designing, debugging and testing APIs. It has AI features, such as generating mock servers from plain language and suggesting commit messages, and those features use a model you connect yourself or run locally."
  - q: "Which protocols does Insomnia support?"
    a: "The official site lists REST, GraphQL, gRPC, SOAP, WebSocket, Socket.IO and server sent events. It also has an MCP client for testing MCP servers."
  - q: "Do I need an account to use Insomnia?"
    a: "No account is needed for the local Scratch Pad. Team sync, cloud projects and paid plan features need an account."
  - q: "Can Insomnia store my work locally?"
    a: "Yes. You can keep collections on your own machine, store them in a Git repository, or sync them in the cloud. Cloud sync offers end to end encryption."
  - q: "Is Insomnia open source?"
    a: "Yes. The Insomnia app source code is published by Kong on GitHub under the Apache 2.0 licence. Paid plans add team, governance and enterprise features around the app."
  - q: "What is the Inso CLI?"
    a: "Inso is the command line companion to Insomnia. It can lint OpenAPI specs and run API tests in automated pipelines, so the same checks run on your machine and in continuous integration."
  - q: "Can Insomnia test MCP servers?"
    a: "Yes. The built in MCP client connects to an MCP server, lists its tools, resources and prompts, and lets you run tools with your own parameters to check the results."
  - q: "What is the difference between Insomnia and Postman?"
    a: "Both send and test API requests. Insomnia is a focused desktop client with local, Git or cloud storage and a free plan that includes Git Sync for 3 users. Postman is a broader platform with more services around the client. Check both official sites for current prices."
vendor: Kong
officialUrl: https://insomnia.rest
pricing:
  free: true
  from: 12
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [postman, bruno, hoppscotch]
kind: tool
---

## Summary

Insomnia is a desktop API client from Kong. You use it to design, send, debug and test API requests without writing throwaway code. It covers REST, GraphQL, gRPC, SOAP, WebSocket, Socket.IO and server sent events, and it can also test MCP servers. The Essentials plan is free, and paid plans start at $12 per user a month.

One point needs to be plain. Insomnia is not really an AI tool at its core. It is a mature API testing client with AI features on top, such as generating a mock server from plain language. Those features use a model you connect yourself or run locally.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | API client for designing, debugging, mocking and testing APIs |
| Vendor | Kong |
| Free plan | Yes, Essentials, plus a local Scratch Pad with no login |
| Paid plans from | $12 per user a month for Pro, Enterprise $45 per user a month |
| Protocols | REST, GraphQL, gRPC, SOAP, WebSocket, Socket.IO, server sent events, MCP |
| Storage | Local machine, Git repository, or cloud sync with end to end encryption |
| Platforms | macOS, Windows, Linux |
| Licence | App source code under Apache 2.0 |
| Official site | https://insomnia.rest |
| Facts checked on | 12 December 2026 |

## What is Insomnia?

Insomnia is an application for working with APIs by hand and in teams. An API is how one piece of software asks another for data or actions. You need to send requests, read responses, check error codes and repeat the same checks after every change. Insomnia gives you a clear screen for that work instead of a pile of terminal commands.

You build a request by choosing a method and address, adding headers, authentication and a body, then sending it. Insomnia shows the response with formatting, timing and headers. You save requests into collections and reuse values through environments. An environment holds values such as a base address and a token, so one collection can point at a test server today and a live server tomorrow.

It also works before an API exists. Write an OpenAPI specification in the editor, preview it, lint it for mistakes and generate a mock server from it. A mock pretends to be the real API, so front end work can continue while the back end is built.

Storage is flexible. Work can stay on your machine, live in your Git repository, or sync through Kong cloud storage with end to end encryption. The local Scratch Pad needs no login. That suits teams that cannot send API details to a third party cloud.

The AI parts are newer. Insomnia can generate mocks from plain language, suggest commit messages, and test MCP servers. MCP is a standard way for AI agents to call tools, so testing those tools first is sensible. For model powered features you bring your own provider, such as Claude, OpenAI or Gemini, use a custom address, or run a local model.

## Features

1. **Many protocols in one app.** REST, GraphQL, gRPC, SOAP, WebSocket, Socket.IO and server sent events in one workspace.
2. **Collections and environments.** Save and reuse requests, swap addresses and tokens through environments, and run scripts before requests and after responses.
3. **OpenAPI design and linting.** Write specifications, preview them as you type, and lint them against team rules.
4. **Mock servers.** Create a mock from a collection, specification, saved responses or plain language. Free plan includes 1,000 mock requests a month.
5. **Collection runner and Inso CLI.** Run collections as test suites with unlimited runs, and run the same checks in automated pipelines.
6. **MCP client and AI help.** Inspect MCP tools, resources and prompts, run tools with your inputs, and use AI with a model you supply.

## Use cases

1. **Debugging a failing request.** Send the request a mobile app sends, read the exact error, and fix the header that caused it.
2. **Checking a third party API.** Test a payment or weather API with a test key before writing integration code.
3. **Testing login flows.** Chain requests so a login token is reused in later requests.
4. **Building against an unfinished API.** Generate a mock from the agreed specification and build screens against it.
5. **Comparing servers.** Run one collection against test and live environments and spot where answers differ.
6. **Automating pipeline checks.** Run the Inso CLI on every merge, so a broken endpoint fails the build.
7. **Testing an MCP server.** List its tools and run each one with sample inputs before an agent depends on it.
8. **Sharing API knowledge.** Keep collections in Git, so new joiners get working requests on day one.

## Best for

1. **Individual developers.** The free plan covers daily work, and the Scratch Pad needs no account.
2. **Small teams.** Git Sync is free for up to 3 users through your own repository.
3. **Teams that need local data.** Local and Git storage keep collections off third party servers.
4. **Kong users.** Enterprise Konnect integration keeps the API catalog and client in step.

## How to use Insomnia

1. **Download the app.** Get it for macOS, Windows or Linux from https://insomnia.rest. Start with the Scratch Pad to try it.
2. **Choose where work lives.** Pick local storage, Git, or cloud sync. This decides who can see your collections.
3. **Create a collection and request.** Set the method and address, then add headers, authentication and a body.
4. **Set up environments.** Put base addresses and tokens in environment values. Never paste a live secret into a shared collection.
5. **Send, read and save.** Check the status code, timing and body, then save the request with a clear name.

## How to get the best results

1. **Name requests by purpose.** "Create order with valid card" tells the next reader more than "POST test 3".
2. **Keep secrets in environments.** Tokens belong in local values, not in bodies committed to Git. Check before every commit.
3. **Write after response tests.** Small checks on status codes and key fields turn clicking into a suite you can rerun.
4. **Lint the specification early.** Fix warnings while the design is small. Style problems grow across a large API.
5. **Use mocks to unblock others.** Share a mock address so teammates do not wait for your back end.

## Prompts to try

Replace the bracketed parts with your details, and read every result before you use it.

1. **Mock a simple API.** "Create a mock server for a bookshop API to list books, get one book by id, and create an order, with realistic data and a 404 for a missing book."
2. **Mock error cases.** "Add errors to this mock. A missing token returns 401 and a bad body returns 400 with a clear message."
3. **Describe a test plan.** "For login, profile and password reset endpoints, list the requests to save and the checks each response needs."
4. **Explain a response.** "Explain this API error in plain words and give the three most likely causes: [paste response with secrets removed]."

## Pros and cons

**Pros:** generous free plan, unlimited projects and collection runs, local, Git and cloud storage, no login for the Scratch Pad, wide protocol support including MCP, open source app code, and a CLI for pipelines.

**Cons:** not an AI coding tool, and AI features need your own model. Free Git Sync stops at 3 users. Mock requests are capped below Enterprise. Single sign on, SCIM and vaults need Enterprise at $45 per user a month.

## Pricing

Insomnia has a free plan and two paid plans, priced per user a month in US dollars. Prices checked on the official site on 12 December 2026. Confirm the billing period on the pricing page before you pay, because annual and monthly views can show different amounts.

Essentials is free. It includes unlimited projects, unlimited collection runs, Git Sync for up to 3 users, the Inso CLI, end to end encryption, custom linting and 1,000 mock server requests a month. The local Scratch Pad is free forever and needs no login.

Pro is $12 per user a month. It adds unlimited users with Git Sync, unlimited organizations, role based access control and 10,000 mock requests a month.

Enterprise is $45 per user a month. It adds Kong Konnect integration, single sign on, SCIM, storage controls, vault integrations, enterprise support and unlimited mock requests. It is self serve up to 50 users. Larger teams contact sales. A free 14 day Enterprise trial needs no credit card.

## Responsible use

Treat collections as sensitive. They often hold addresses, test data and tokens. Keep live secrets out of Git, rotate any shared key, and use test accounts instead of real customer data. Only test APIs you own or have clear permission to test.

Check AI output before you rely on it. A generated mock can look right and still teach your app the wrong behaviour. Compare it with the real specification. If you connect a model provider, prompts and pasted responses go to that provider, so remove secrets first.

## Insomnia vs alternatives

**Postman** is the best known rival, with a broad platform around the client. Insomnia is more focused, keeps storage choices open, and its free plan includes Git Sync for 3 users.

**Bruno** stores collections as plain files, which suits teams that want everything in Git with no account. Insomnia covers more protocols and adds design, mocking and MCP testing.

**Hoppscotch** runs in the browser and is quick for a one off request. Insomnia is a desktop app with deeper design, testing and team features.

### Compare at a glance

| Feature | Insomnia | Postman | Bruno | Hoppscotch |
| --- | --- | --- | --- | --- |
| Free plan | Yes, Essentials | Yes | Yes | Yes |
| Paid plans from | $12 per user a month | Check official site | Check official site | Check official site |
| Best for | Focused API design and testing | Broad API platform | File based collections in Git | Quick browser requests |
| Storage | Local, Git or cloud | Check official site | Local files | Check official site |
| MCP client | Yes | Check official site | Check official site | Check official site |
| Platforms | macOS, Windows, Linux | Check official site | Check official site | Web |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Insomnia in action

No verified video is listed here, because a video title and length could not be confirmed from an official source during checking. See the product at https://insomnia.rest and plans at https://insomnia.rest/pricing, then try the free Scratch Pad yourself.

## Frequently asked questions

The ten questions and answers are in the frontmatter and are rendered by the template.

## Source

Facts and prices checked 12 December 2026 against the official Insomnia site, its pricing page and its AI features page, with the app licence checked against the Kong Insomnia repository on GitHub. Re-check on the official site before publishing: https://insomnia.rest
