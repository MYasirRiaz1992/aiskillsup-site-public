---
id: AIT-2365
title: Yaak
slug: yaak
description: "Yaak is a local-first API client for REST, GraphQL, gRPC and WebSocket work. Free for personal use, with Git friendly files and no account needed."
category: ai-coding-tools
subcategory: API Clients
topics: [api-client, rest, graphql, grpc, websocket, developer-tools, local-first]
entities: [yaak, gregory-schier, insomnia, postman, bruno, openapi, curl, git]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
factsCheckedOn: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: Is Yaak free?
    a: "Yaak is free for personal use. Using it at work requires a commercial licence after a 30-day trial, so free does not mean free for every job."
  - q: Is Yaak an AI tool?
    a: "No. Yaak has no built-in AI and no AI sidebar. It can connect to AI coding agents through its CLI and an MCP server plugin."
  - q: Do I need an account to use Yaak?
    a: "No. The desktop app works without an account and stores workspaces on your machine. Nothing syncs to a cloud service by default."
  - q: Which kinds of API can Yaak call?
    a: "Yaak supports HTTP and REST, GraphQL, gRPC, WebSocket and Server-Sent Events. That covers most day to day API testing in one desktop app."
  - q: Which systems does Yaak run on?
    a: "Yaak is a desktop app for macOS, Windows and Linux. The official site lists it as available for Mac, Windows and Linux."
  - q: Can I import my old collections into Yaak?
    a: "Yes. Yaak imports Postman collections and environments, Insomnia exports, Bruno collections, OpenAPI and Swagger specs, and curl commands."
  - q: How does Yaak share requests with a team?
    a: "Yaak stores one YAML file per request, folder and environment. You commit, branch and diff those files through the Git workflow your team already uses."
  - q: Where does Yaak keep my secrets?
    a: "Secrets can be encrypted, with keys held in your operating system keychain. The official site also says the desktop app sends zero telemetry."
  - q: How much does Yaak cost for work use?
    a: "Checked on 13 December 2026, Individual costs $79 per user per year and Business costs $149 per user per year. An Individual Lifetime licence costs $349 per user as a one-time payment."
  - q: Is Yaak open source?
    a: "Yes. The official site says all of Yaak source code is on GitHub under the MIT licence. The free personal use and paid work licence rules still apply to using the app at work."
vendor: Gregory Schier
officialUrl: https://yaak.app
pricing:
  free: true
  from: 6.58
  currency: USD
platforms: [macos, windows, linux]
alternatives: [postman, insomnia, bruno]
kind: tool
---

## Summary

Yaak is a local-first API client for testing and exploring APIs. It sends HTTP and REST, GraphQL, gRPC, WebSocket and Server-Sent Events requests from one desktop app on macOS, Windows and Linux. Requests stay on your machine, in files you can version with Git. No account is required and nothing syncs to a cloud service by default. Yaak is free for personal use. Work use requires a paid licence after a 30-day trial. It has no built-in AI, but it can work beside AI coding agents through a CLI and an MCP plugin.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Desktop API client for HTTP, REST, GraphQL, gRPC, WebSocket and Server-Sent Events |
| Vendor | Gregory Schier, the creator of Insomnia |
| Price | Free for personal use. Work use from $79 per user per year after a 30-day trial |
| Licence | MIT licensed source code, with a commercial licence required for work use of the app |
| AI features | None built in. CLI and MCP plugin connect external AI coding agents |
| Platforms | macOS, Windows and Linux |
| Official site | https://yaak.app |
| Facts checked on | 13 December 2026 |

## What is Yaak?

An API client is the tool you use to call an API by hand. You set the address, headers and body, send the request, and read the response. You do this to test your own backend, learn a third party API, or debug a failing call.

Yaak was built by Gregory Schier, who created Insomnia and sold it in 2019. On the official site he says sending a request came with more accounts, more cloud services and more bloat over time. Yaak is his answer. It aims to open fast, work offline, keep requests on your machine, and fit workflows you already have. The app is built with Rust and Tauri, which the official site links to its speed.

The local-first part matters. The app stores work locally and sends requests directly to your servers. Sharing happens through Git or a synced folder you choose, so access control comes from your Git provider.

Be plain about the AI point. Yaak is not AI at its core. The official site says so clearly, with no cloud platform, no dashboard and no AI sidebar. It does let AI agents work in the same workspace. A CLI lets agents such as Claude Code, Codex and Cursor create and send the same requests you see in the app, and an MCP server plugin connects MCP clients to your workspaces. The intelligence comes from the agent you bring.

## Features

1. **Many protocols in one app.** Send REST, GraphQL, WebSocket, gRPC and Server-Sent Events requests without switching tools.
2. **Request chaining without scripts.** Chain requests and reuse values from earlier responses, so a login call can feed a token into the next call.
3. **Deep request inspection.** Inspect every redirect, header and detail of a request, so you see what was sent and what came back.
4. **Git friendly files.** One YAML file per request, folder and environment. Branch, commit and diff from the built-in Git UI.
5. **Local data and encrypted secrets.** Workspaces live on your machine, secrets can be encrypted with keys in the operating system keychain, and the desktop app sends zero telemetry.
6. **Plugins and agent access.** Plugins extend auth, importers and template functions. The CLI and MCP plugin let AI coding agents work in your existing workspace.

## Use cases

1. **Testing your own backend.** Call a new endpoint before the frontend exists and check status codes, headers and response shape.
2. **Learning a third party API.** Import an OpenAPI spec or paste a curl command, then change one field at a time.
3. **Debugging a failing call.** Follow redirects and headers in detail. Many bugs are a missing header or an expired token.
4. **Testing a login flow.** Chain a sign-in request into calls that need its token instead of pasting values by hand.
5. **Checking live features.** Open a WebSocket or Server-Sent Events connection and watch messages arrive.
6. **Sharing requests with a team.** Commit the YAML files to Git, so pull requests show exactly which call changed.
7. **Moving from another client.** Import Postman, Insomnia or Bruno collections and test Yaak on real work.
8. **Working with a coding agent.** Let an agent create and send requests through the CLI or MCP plugin in the same workspace you see.

## Best for

1. **Developers who dislike cloud accounts.** An API client that opens fast, works offline and asks for no sign-in.
2. **Teams that already live in Git.** Requests as plain YAML files suit code review, branching and existing access rules.
3. **Privacy careful work.** Local storage, encrypted secrets, keychain held keys and zero telemetry matter when requests carry tokens.
4. **People testing many protocols.** REST, GraphQL, gRPC, WebSocket and Server-Sent Events in one app saves tool switching.

## How to use Yaak

1. **Download it from the official site.** Get the app for macOS, Windows or Linux from https://yaak.app. No account is needed to start.
2. **Create a workspace and a first request.** Set the method and address, send it, and read the status, headers and body.
3. **Bring in existing work.** Import a Postman collection, Insomnia export, Bruno collection, OpenAPI or Swagger spec, or curl command.
4. **Set up environments and chaining.** Keep base addresses and tokens in environments and reuse values from earlier responses.
5. **Save the workspace into Git.** Commit the YAML files and review changes with diffs. Keep secrets encrypted, not plain in files.

## How to get the best results

1. **Treat requests like code.** Name them clearly, group them in folders, and commit them with the project they test.
2. **Keep secrets out of plain files.** Use encrypted secrets for tokens and keys. A committed token is still a leaked token.
3. **Chain flows, not copies.** Reuse returned values instead of copying tokens that go stale.
4. **Read the full request when stuck.** Check redirects, headers and the sent body before you blame the server.
5. **Respect the licence line.** Personal use is free, but work use needs a paid licence after the 30-day trial.

## Prompts to try

Yaak has no chat box, so these are briefs for an AI coding agent connected through the Yaak CLI or MCP plugin, or tasks to work through by hand.

1. **Build a first collection.** "In Yaak, create requests for the [resource] endpoints of [base URL]. Use environment variables for the base address and auth token. Send each request once and report the status codes."
2. **Debug a failing call.** "This request to [endpoint] returns [status code]. Inspect the sent headers, body and redirects in Yaak and name the most likely cause before changing anything."
3. **Chain a login flow.** "Create a sign-in request for [service], reuse the returned token in a [profile endpoint] request, and show both responses. Do not print the full token."
4. **Review a shared collection.** "Read the Yaak YAML files in [folder]. List hard coded secrets, unclear names and missing environments. Suggest fixes without editing files yet."

## Pros and cons

| Pros | Cons |
| --- | --- |
| Local-first, with no account and no automatic cloud sync | Free use covers personal work only, so teams must pay after the trial |
| REST, GraphQL, gRPC, WebSocket and Server-Sent Events in one app | No built-in AI, so agent help depends on tools you connect |
| YAML files that fit Git review and branching | Git sharing asks more of teammates who prefer a hosted workspace |
| Encrypted secrets, keychain held keys and zero telemetry | A younger tool, so the plugin pool may be smaller |
| Imports from Postman, Insomnia, Bruno, OpenAPI, Swagger and curl | SSO and provisioning sit on the higher priced Business plan |
| CLI and MCP plugin let coding agents share your workspace | You manage updates, files and access yourself |

## Pricing

Yaak is free for personal use. Work use requires a commercial licence after a 30-day trial. Free here means free for learning and personal projects. It does not mean free for your job. Prices were checked on the official site on 13 December 2026.

| Plan | Price | What you get | Main limits |
| --- | --- | --- | --- |
| Personal use | $0 | The full desktop app for macOS, Windows and Linux, with local workspaces and no account | Personal use only. Work use needs a paid licence after a 30-day trial |
| Individual | $79 per user per year | A commercial licence for one person using Yaak professionally | Priced per user, billed yearly. Team administration features sit on Business |
| Individual Lifetime | $349 per user, one-time | A lifetime licence for one person, paid once instead of yearly | One-time payment per user. Check the official site for what updates it covers before you buy |
| Business | $149 per user per year | Per-seat team licences managed in one place, with seat reassignment, OpenID Connect sign-in and SCIM provisioning | Priced per user, billed yearly. The highest cost option, aimed at organisations |

A solo developer using Yaak at work pays $79 a year, or $349 once for the lifetime licence. A company pays $149 per user per year for seat management, SSO and provisioning. Some third party listings show a different lifetime figure, so trust the official $349 checked here and check again before you pay. The source code is MIT licensed, but work use of the app still needs a commercial licence.

## Responsible use

An API client sends real requests to real servers, and some change or delete data. Check the environment before you send anything that writes. Keep production tokens in encrypted secrets, never in plain committed files, and rotate any token that lands in Git history. When an AI agent works through the CLI or MCP plugin, review its requests before they run against live systems. It acts with your access, so its mistakes carry your name.

## Yaak vs alternatives

**Postman** is the best known API platform, built around hosted collaboration. Yaak takes the opposite path, with local Git friendly files and no account. Choose Postman if hosted team features matter most. Choose Yaak if local control matters most.

**Insomnia** is the API client Gregory Schier created before Yaak. Yaak is his fresh start, built around local files and Git workflows. Yaak can import Insomnia exports, so a trial on real collections costs little effort.

**Bruno** also stores collections as files, so it is the closest rival in spirit. Yaak answers with more protocols in one app, encrypted secrets, and agent access through its CLI and MCP plugin. Bruno collections import into Yaak, which makes a side by side test easy.

### Compare at a glance

| Feature | Yaak | Postman | Insomnia | Bruno |
| --- | --- | --- | --- | --- |
| Main job | Local-first desktop API client | API platform with hosted collaboration | Desktop API client | File based API client |
| Price | Free for personal use, work use from $79 per user per year | Check official site | Check official site | Check official site |
| Account needed | No | Check official site | Check official site | Check official site |
| Sharing model | YAML files through Git | Check official site | Check official site | Check official site |
| Protocols | HTTP, REST, GraphQL, gRPC, WebSocket, Server-Sent Events | Check official site | Check official site | Check official site |
| Built-in AI | None, connects external agents by CLI and MCP | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you buy.

## Watch

No video is linked here, because no current official video was verified for this page. Start with the official site instead: [Yaak official site](https://yaak.app)

## Frequently asked questions

### Is Yaak free?

Yaak is free for personal use. Using it at work requires a commercial licence after a 30-day trial, so free does not mean free for every job.

### Is Yaak an AI tool?

No. Yaak has no built-in AI and no AI sidebar. It can connect to AI coding agents through its CLI and an MCP server plugin.

### Do I need an account to use Yaak?

No. The desktop app works without an account and stores workspaces on your machine. Nothing syncs to a cloud service by default.

### Which kinds of API can Yaak call?

Yaak supports HTTP and REST, GraphQL, gRPC, WebSocket and Server-Sent Events. That covers most day to day API testing in one desktop app.

### Which systems does Yaak run on?

Yaak is a desktop app for macOS, Windows and Linux. The official site lists it as available for Mac, Windows and Linux.

### Can I import my old collections into Yaak?

Yes. Yaak imports Postman collections and environments, Insomnia exports, Bruno collections, OpenAPI and Swagger specs, and curl commands.

### How does Yaak share requests with a team?

Yaak stores one YAML file per request, folder and environment. You commit, branch and diff those files through the Git workflow your team already uses.

### Where does Yaak keep my secrets?

Secrets can be encrypted, with keys held in your operating system keychain. The official site also says the desktop app sends zero telemetry.

### How much does Yaak cost for work use?

Checked on 13 December 2026, Individual costs $79 per user per year and Business costs $149 per user per year. An Individual Lifetime licence costs $349 per user as a one-time payment.

### Is Yaak open source?

Yes. The official site says all of Yaak source code is on GitHub under the MIT licence. The free personal use and paid work licence rules still apply to using the app at work.

## Source

Facts checked 13 December 2026 against the official Yaak site. Official site: https://yaak.app Check it again for current prices before you install or buy.
