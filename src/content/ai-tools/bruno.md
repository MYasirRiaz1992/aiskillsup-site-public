---
id: AIT-1290
title: Bruno
slug: bruno
description: "Bruno is an open source API client that stores collections as plain text files in Git. Free core, paid plans from $6 a user a month."
category: ai-coding-tools
subcategory: "API Testing Tools"
topics: [api-testing, api-client, git, developer-tools]
entities: [bruno, usebruno]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Bruno free?
    a: "Yes. The Open Source plan costs $0 and covers the core API client. Paid plans add deeper Git tools, more workspaces, support and admin controls."
  - q: How much does Bruno cost?
    a: "Pro costs $6 a user a month billed annually. Ultimate costs $11 and Enterprise costs $18 a user a month billed annually, checked 12 December 2026."
  - q: Does Bruno need an account?
    a: "No. Bruno works locally with no account and no login for the core client. Your collections stay as files on your own machine."
  - q: Does Bruno sync collections to the cloud?
    a: "No. Bruno has no cloud sync for your work. Teams share collections through Git, using the same review flow as their code."
  - q: What kinds of APIs can Bruno test?
    a: "The official pricing page lists HTTP, REST, GraphQL and gRPC in the API client. It also lists testing, scripting, documentation and code generation."
  - q: Can Bruno import Postman collections?
    a: "Yes. Bruno docs describe importing Postman collections and environments in the app or with the command line tool, plus OpenAPI files."
  - q: Does Bruno have an AI assistant?
    a: "Yes, from version 4. It is optional and off by default. You connect your own provider key, and requests go to that provider, not through Bruno servers."
  - q: Which systems does Bruno run on?
    a: "Bruno runs on macOS, Windows and Linux. The official site also offers a command line tool and an editor extension."
  - q: Where are Bruno collections stored?
    a: "As plain text files in a folder you choose, often inside your project repo. New collections use OpenCollection YAML by default."
  - q: Is Bruno good for teams?
    a: "Yes, if your team already uses Git. Collections can be branched, reviewed and merged like code. Paid plans add admin and security controls."
vendor: Bruno
officialUrl: https://www.usebruno.com
pricing:
  free: true
  from: 6
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [postman, hoppscotch, visual-studio-code]
kind: tool
---

## Summary

Bruno is an open source API client for developers and testers. You build requests, send them to an API, and check the replies. Its big idea is simple. Collections are plain text files in a folder, so they can live in Git beside your code. There is no account, no login and no cloud sync for the core client. The free core is generous, and paid plans start at $6 a user a month billed annually.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | API client for building, sending and testing API requests |
| Vendor | Bruno |
| Free plan | Yes, Open Source plan at $0 with the core client |
| Paid plans from | $6 a user a month billed annually for Pro |
| API types listed | HTTP, REST, GraphQL and gRPC |
| Storage | Plain text collection files on your own machine |
| AI assistant | Optional in version 4, using your own provider key |
| Platforms | macOS, Windows and Linux |
| Official site | https://www.usebruno.com |
| Facts checked on | 12 December 2026 |

## What is Bruno?

Bruno is a desktop tool for working with APIs. An API is the way one program talks to another. Bruno lets you write a request, add headers and a body, send it, and read the response. You save requests into collections and run them again later.

The difference from older API clients is where the work lives. A Bruno collection is a set of text files on your disk. New collections use OpenCollection YAML, a plain format people and tools can read. Git can track every change, so a teammate can review a new request in a pull request, just like code.

Bruno is local by design. The official site says there is no cloud sync, no account and no login. You share work only when you choose, through Git. That suits teams with private APIs or strict security rules.

Bruno also has an optional AI assistant in version 4. It is off by default. You connect your own provider key, for example OpenAI, Anthropic, or a local model endpoint. It can draft scripts, tests and docs for the open request. Bruno says AI requests go to your provider, not through Bruno servers.

## Features

1. **Plain text collections.** Requests, folders and environments are readable files. Open them in any editor, search them, and commit them to Git with the code they test.
2. **Requests for common API types.** The pricing page lists HTTP, REST, GraphQL and gRPC. Set methods, headers, bodies, variables and authentication in one place.
3. **Testing and scripting.** Bruno supports assertions and JavaScript tests, plus scripts before or after a request. A login request can save a token for later requests.
4. **Environments and variables.** Keep separate values for local, staging and production. Switch environment and the same collection points at a different server.
5. **Import tools.** Bruno imports Postman collections and environments, and OpenAPI files. The CLI can convert collections in bulk when a team moves.
6. **CLI runner and optional AI help.** The Bruno CLI runs collections from a terminal for automated checks. The optional AI assistant drafts tests, scripts and docs with your own provider key.

## Use cases

1. **Checking a new endpoint.** A developer sends a request to a local server and fixes the response before the frontend team starts.
2. **Testing a login flow.** A tester saves the token from a login reply and uses it in later requests without copying it by hand.
3. **Keeping tests with the code.** The collection sits in the service repo. When an endpoint changes, its tests change in the same pull request.
4. **Running checks in a pipeline.** A build job runs the Bruno CLI against staging. A failed key request is caught before release.
5. **Comparing environments.** A support engineer runs one request against staging and production to explain a customer report.
6. **Moving from a cloud client.** A team imports Postman collections into Bruno and reviews the files in Git before switching.
7. **Writing tests faster.** A developer asks the AI assistant to draft assertions, then edits the draft before saving.
8. **Documenting an API.** Notes on requests help a new joiner see what each endpoint does and try it safely.

## Best for

1. **Developers who live in Git.** If your code review already happens in pull requests, API collections in the same flow will feel natural.
2. **Teams with private or sensitive APIs.** Local files and no cloud sync mean requests and responses stay inside your own systems and rules.
3. **Testers who want repeatable checks.** Saved collections, environments and the CLI make the same checks easy to run again and again.
4. **Solo builders and small teams.** The free core covers everyday API work with no account and no card, so you can start in minutes.

## How to use Bruno

1. **Download and install Bruno.** Get the app for macOS, Windows or Linux from the official site. No account is needed.
2. **Create or open a collection.** Make one in a folder, ideally inside your project repo, or open one shared through Git.
3. **Add your first request.** Choose the method, paste the URL, and add headers, body or authentication. Give it a clear name.
4. **Set up an environment.** Add variables such as the base URL, so you can switch servers in one click.
5. **Send, check and save.** Read the status, time and body. Add a simple test, then commit the files to Git.

## How to get the best results

1. **Store collections beside the code.** Tests then move, branch and release with the service they check.
2. **Use variables for anything that changes.** Base URLs, user ids and tokens belong in environments, not in every request.
3. **Keep secrets out of Git.** Use secret variables for keys and passwords, and review files before every commit.
4. **Write small, clear tests.** Check the status and the few fields that matter. Clear failures get fixed fast.
5. **Review AI drafts like code.** Read every script and assertion, and run the request yourself before trusting it.

## Prompts

Bruno has an optional AI assistant in version 4. It works only after you turn it on and connect your own provider key, and it is not a general chatbot. These prompts suit that assistant, or a separate chatbot for planning. Never paste real secrets into any prompt.

1. **Draft response tests.** "Write Bruno tests for this response. Check the status is 200, the id field exists, and the total is a number. Explain each test in one short line."
2. **Plan edge cases.** "List edge cases to test for a [create order] endpoint, covering missing fields, wrong types, and a user without permission. Keep each case to one line."
3. **Explain an error.** "This API returned status [422] with this body: [paste body with secrets removed]. Explain the likely cause and what I should check first."
4. **Document an endpoint.** "Write short docs for this request for a new teammate. Say what it does, what each field means, and show one example response."

## Pros and cons

### Pros

- Free open source core with no account, no login and no cloud sync.
- Collections are plain text files, so Git review and history work as they do for code.
- Runs on macOS, Windows and Linux, with a CLI for automated runs.
- Imports Postman collections and OpenAPI files, which eases a move from other tools.
- Optional AI help uses your own provider key, so you choose the provider and the cost.

### Cons

- Teams that want hosted workspaces and cloud sharing will not find them here. Sharing means Git.
- Some Git features inside the app, such as commit and push, sit on paid plans.
- The free plan allows two workspaces and five OpenAPI syncs a month, per the pricing page.
- The AI assistant needs your own provider key and setup. It is not ready to use with no setup.
- New users must learn a little Git to get the full benefit for team work.

## Pricing

Bruno has a free plan and three paid plans, checked 12 December 2026. Paid prices are per user a month, billed annually.

- **Open Source, $0.** Core client with HTTP, REST, GraphQL and gRPC, testing, scripting and docs. Two workspaces, public Git providers, five OpenAPI syncs a month, community support.
- **Pro, $6 a user a month billed annually.** Unlimited workspaces, public and private Git providers, unlimited OpenAPI syncs, deeper Git tools, email and chat support.
- **Ultimate, $11 a user a month billed annually.** More admin control, such as unlimited licence admins, audit logs and AI governance.
- **Enterprise, $18 a user a month billed annually.** SSO, SCIM, 24 hour support SLA, purchase order invoicing and custom terms.

There is a free 14 day Ultimate trial with no credit card required. Your AI provider may charge for model use under its own pricing. Check the pricing page before you buy.

## Responsible use

Treat API requests like real actions. A delete or payment request sent to production can change real data. Check the environment before you send, and prefer staging or local servers for experiments.

Keep secrets out of collections you commit. Tokens, passwords and customer data do not belong in Git history. Use secret variables, review diffs, and rotate any key shared by mistake.

If you use the AI assistant, request context goes to your chosen provider. Bruno says it redacts sensitive headers and fields by default, but still check what you send. Read AI written tests before you trust them.

## Bruno vs alternatives

**Postman** is the best known API platform, with hosted workspaces and cloud sync. Bruno takes the opposite path: local files, sharing through Git, no account for the core client. Choose Postman for a hosted platform, Bruno for collections reviewed like code.

**Hoppscotch** is a light browser based client for quick checks. Bruno is a desktop app built around collections on disk, Git review and repeatable runs, so it suits larger collections better.

**Visual Studio Code** is a code editor, not an API client. Pair it with Bruno: edit files in the editor, send requests in Bruno. Bruno also offers an editor extension.

### Compare at a glance

| Feature | Bruno | Postman | Hoppscotch | Visual Studio Code |
| --- | --- | --- | --- | --- |
| Main job | API client and testing | API platform | Light API client | Code editor |
| Collection storage | Plain text files in Git | Hosted workspaces | Browser based work | Project files |
| Account for core use | No | Yes for platform features | No for quick checks | No |
| Cloud sync | No | Yes | Limited | No |
| Free option | Yes, open source core | Yes, limited free plan | Yes | Yes |
| Best for | Git based API testing | Hosted team platform | Quick request checks | Writing and editing code |

Check each official site for current features and prices before you decide.

## Watch

No video is embedded here. For a guided start, read the official docs and downloads at [usebruno.com](https://www.usebruno.com), where the team publishes setup guides for the app, the CLI and the AI assistant.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, pricing, accounts, cloud sync, API types, Postman import, the AI assistant, platforms, storage and team use.

## Source

Facts and prices checked 12 December 2026 against the official Bruno site and pricing page: [https://www.usebruno.com](https://www.usebruno.com) and [https://www.usebruno.com/pricing](https://www.usebruno.com/pricing). AI assistant details checked against the official Bruno docs at [docs.usebruno.com](https://docs.usebruno.com/ai/bruno-ai/configuration).
