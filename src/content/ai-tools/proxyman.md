---
id: AIT-2066
title: Proxyman
slug: proxyman
description: "Proxyman captures and edits HTTP and HTTPS traffic from apps and devices. The trial is limited, and paid licences start at $89 for one seat."
category: ai-coding-tools
subcategory: API Debugging Tools
topics: [proxyman, ai tools]
entities: [proxyman]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Proxyman free?"
    a: "No. Proxyman is free to download and try, but the trial is limited and a paid licence unlocks every PRO feature. Personal trial use has no time limit in official docs, while business evaluation lasts two weeks."
  - q: "How much does Proxyman cost?"
    a: "Standard costs $89 for one seat and Personal costs $99 for two seats in December 2026 readings. Both are perpetual licences with one year of updates, and prices are in USD before any VAT."
  - q: "What are the trial limits?"
    a: "Official docs say the trial allows 2 pinned domains, 2 rules for each debugging tool and no new tabs. A PRO licence removes those limits and adds tab view and split view on macOS."
  - q: "Which platforms does Proxyman run on?"
    a: "Proxyman runs on macOS, Windows and Linux, with standalone apps for iOS, iPadOS and Android. One desktop licence works across macOS, Windows and Linux."
  - q: "Is the licence a subscription?"
    a: "Standard, Personal and Team licences are perpetual one time purchases with one year of updates and no auto renewal. Teams can instead choose a subscription at $12 a seat a month billed yearly."
  - q: "What happens after one year of updates?"
    a: "You keep using the last version you received. Renewal costs $49 for individuals or $79 a seat for teams in December 2026 readings, and it adds another year of updates and support."
  - q: "Can Proxyman read HTTPS traffic?"
    a: "Yes, after you install and trust its root certificate and enable SSL Proxying for the hosts you choose. It then shows those requests and responses in plain text on your device."
  - q: "Does Proxyman work with AI assistants?"
    a: "Yes. A built in MCP server lets tools such as Claude Code, Codex, Cursor, ChatGPT and Gemini CLI read captured traffic, explain requests and create debugging rules."
  - q: "Is Proxyman an AI tool?"
    a: "No. Proxyman is an HTTP debugging proxy for developers. Its MCP server connects AI assistants to a debugging session, but the proxy itself does not generate content or run models."
  - q: "Proxyman or mitmproxy?"
    a: "Proxyman suits developers who want a native app with visual tools for breakpoints, mock responses and scripting. mitmproxy suits developers who prefer a free command line proxy they can script and automate. Compare current details on each official site."
vendor: Proxyman LLC
officialUrl: https://proxyman.com
pricing:
  free: false
  from: 89
  currency: USD
platforms: [macos, windows, linux, ios, android]
factsCheckedOn: 2026-12-13
alternatives: [mitmproxy, burp-suite, wireshark]
kind: tool
---

## Summary

Proxyman is a native HTTP debugging proxy for macOS, Windows, Linux, iOS and Android. It captures traffic between an app and a server, decrypts the HTTPS hosts you enable, and lets you inspect, mock and modify requests and responses. It is free to download and try with limits, and paid licences start at $89 for one seat in December 2026 readings.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Captures, decrypts, inspects, mocks and modifies HTTP and HTTPS traffic |
| Vendor | Proxyman LLC |
| Free plan | No, a limited trial only |
| Paid licences from | $89 for one seat, one time purchase |
| Best known for | Native apps and visual API debugging tools |
| Platforms | macOS, Windows, Linux, iOS, iPadOS and Android |
| Official site | https://proxyman.com |
| Facts checked on | 13 December 2026 |

## What is Proxyman?

Proxyman sits between your app and the server it talks to. When the app sends a request, the request passes through Proxyman first. You see the address, method, headers, cookies and body. When the server replies, you see the status code and the response body in the same window. That view answers daily questions about tokens, errors and data shape.

HTTPS traffic is encrypted, so a proxy cannot read it by default. Proxyman works as a man in the middle proxy. You install its root certificate on your computer or device and mark it as trusted. You then enable SSL Proxying for the hosts you want to read. For those hosts, Proxyman shows requests and responses in plain text. Other hosts stay encrypted. Treat the certificate and captured logs with care.

Desktop apps run on macOS 14 or newer, Windows 10 and 11, and Linux through an AppImage for Ubuntu 20 or newer. Standalone iPhone, iPad and Android apps capture traffic through a local VPN on the device. Desktop capture also covers browsers, simulators, emulators, physical devices and backend code.

Proxyman is not an AI tool itself. Its link to AI is a built in MCP server, a protocol that lets an AI assistant use tools in another app. Assistants such as Claude Code, Codex, Cursor, ChatGPT and Gemini CLI can read captured traffic, explain a failing request and create debugging rules.

If you build apps or APIs, a visual proxy saves hours of guesswork on bugs that only appear in live requests. If you rarely look at network traffic, the trial may be enough. Try it on a real bug first.

## Features

1. **SSL Proxying and capture.** Decrypt HTTPS for hosts you enable, with previews for JSON, forms, JWT values, cookies and GraphQL.
2. **Breakpoint, Map Local and Map Remote.** Edit traffic live, mock a server from a local file, or redirect requests to another endpoint.
3. **Scripting with JavaScript.** Modify traffic with your own logic, using built in snippets, addons and shared state.
4. **GraphQL, WebSocket and HTTP/2 views.** Debug GraphQL by operation name, preview WebSocket messages, inspect Protobuf data and capture HTTP/2 traffic on macOS as separate request rows.
5. **Filters, Diff and network conditions.** Filter by address, method, header or body, compare traffic side by side, and test slow connections.
6. **MCP server and command line.** Connect AI assistants, control capture from a terminal, and import or export HAR, Charles, CSV and Postman files.

## Use cases

1. **Mobile app debugging.** Capture traffic from an iPhone or Android app and see exactly what the app sent and what the server returned.
2. **API bug hunting.** Find whether a fault sits in the client request, the server response or the data between them, without adding logging code.
3. **Mocking a backend.** Use Map Local to return saved responses, error codes and edge case data while the real backend is unfinished or down.
4. **Testing error states.** Edit a response with a breakpoint to send a 500 status, a missing field or a slow reply, and watch how the app copes.
5. **Checking auth flows.** Inspect tokens, cookies and headers during login to see why a session expires or a request returns 401.
6. **GraphQL and WebSocket work.** Follow operations by name and read live socket messages while you build chat, feeds or realtime updates.
7. **Slow network tests.** Apply network conditions to see how screens behave on a weak connection, and fix loading states before users find them.
8. **Sharing a bug report.** Export a session so another developer sees the same requests.

## Best for

1. **Mobile developers.** Native capture for iOS and Android, simulators and emulators covers the daily work of app teams.
2. **API and web developers.** Visual tools for breakpoints, mocks and scripts speed up work against REST and GraphQL services.
3. **QA testers.** Mock responses and edited status codes let testers check error paths that are hard to trigger on a real server.
4. **Teams that share logs.** Team plans add workspaces, shared logs and licence management.

## How to use Proxyman

1. **Download and install.** Get the app for macOS, Windows or Linux from the official site, or install the iOS or Android app on your device.
2. **Install the certificate.** Follow the setup guide to install the Proxyman root certificate and mark it as trusted on the computer or device.
3. **Enable SSL Proxying.** Turn on SSL Proxying for the hosts you need to read, and leave other hosts encrypted.
4. **Capture traffic.** Start capture, use your app or browser, and select a request to read its headers, body and response.
5. **Add a debugging rule.** Use a breakpoint, Map Local, Map Remote or a script to change traffic and test how your app responds.

## How to get the best results

1. **Decrypt only what you need.** Enable SSL Proxying for your own app hosts first. A short list keeps the view clean and limits what you expose.
2. **Pin your main domains.** Pinning keeps your app traffic easy to find in a long list of system and browser requests.
3. **Save mock responses.** Keep Map Local files for success, empty and error replies so edge cases take seconds to repeat.
4. **Use filters before scrolling.** Filter by host, method or status code to reach the failing request at once.
5. **Clear rules after testing.** Turn off breakpoints and scripts when you finish, so old rules do not confuse the next session or a teammate.

## Prompts to try

These prompts work in an AI assistant connected to Proxyman through MCP, or in any assistant beside it. Replace the bracketed parts with your own details, remove secrets first, and check the output before you use it.

1. "Read the captured traffic for [host] and explain why the request to [path] returned [status code]."
2. "Write a Proxyman JavaScript script that adds the header [name] with the value [value] to requests for [host]."
3. "Draft a Map Local response body for [endpoint] that returns an empty list, then one that returns a server error."
4. "Turn this captured request into a cURL command I can run in a terminal, with the token replaced by a placeholder."

## Pros and cons

**Pros:** Proxyman is a native app with a clear visual layout, so common tasks take clicks instead of config files. One licence works across macOS, Windows and Linux, and Personal and Team licences add mobile seats. The tool set is deep, licences are perpetual with no auto renewal, and the MCP server fits AI coding workflows. Official material notes SOC 2 Type II compliance.

**Cons:** There is no real free plan, and the trial limits mean serious work needs a licence. Updates run for one year, after which new versions need a paid renewal. Prices are in USD and VAT may apply. Certificate setup takes time on each device, and some apps refuse custom certificates, so a few hosts stay unreadable.

## Pricing

Prices below are December 2026 readings of official pricing. Confirm the current figure on the official site before you pay, because plans and limits change.

The trial is free to download. Official docs say it allows 2 pinned domains, 2 rules for each debugging tool and no new tabs. Personal trial use has no time limit, while business evaluation lasts two weeks. That makes the trial good for learning the app and poor for daily team work.

Standard costs $89 for one seat across macOS, Windows and Linux. Personal costs $99 for two seats and includes two mobile seats. Both are perpetual licences with one year of updates and no auto renewal. Students and teachers can ask for 50 percent off, and official material mentions a 7 day money back guarantee.

Team costs $99 a seat, minimum five seats, perpetual with one year of updates and one mobile device a seat. Team Subscription costs $12 a seat a month billed yearly, minimum five seats, with shared logs, workspaces and 10GB of cloud storage. Renewal costs $49 for individuals and $79 a seat for teams. VAT may apply.

### Price at a glance

| Plan | Price |
|---|---|
| Trial | Free to download, with limits |
| Standard | $89 for 1 seat, one time purchase |
| Personal | $99 for 2 seats, one time purchase |
| Team | $99 a seat, minimum 5 seats, one time purchase |
| Team Subscription | $12 a seat a month, billed yearly, minimum 5 seats |
| Renewal | $49 for individuals, $79 a seat for teams |

## Responsible use

A debugging proxy can read private traffic, so use it only on your own devices, apps and accounts, or where you have clear permission to test. Never capture another person traffic without consent. Laws and workplace rules can treat that as interception, even when your intent is only to learn.

Captured logs often hold passwords, tokens and personal data. Treat exports like secrets, remove tokens before sharing, and delete captures you no longer need. Send AI assistants a cleaned request shape, not real credentials. When testing ends, remove the trusted root certificate from devices you no longer debug.

## Proxyman vs alternatives

**mitmproxy.** mitmproxy is a free command line proxy with strong scripting. It suits terminal users who want control in code. Proxyman suits developers who want a native visual app and mobile capture tools.

**Burp Suite.** Burp Suite is built for web security testing, with scanning and attack tools. It suits security testers. Proxyman suits app developers who inspect, mock and edit their own traffic.

**Wireshark.** Wireshark reads packets at a lower network level, far beyond HTTP. It suits deep network analysis. Proxyman suits application work with readable requests and mock data.

### Compare at a glance

| Feature | Proxyman | mitmproxy | Burp Suite | Wireshark |
|---|---|---|---|---|
| Free plan | No, limited trial only | Check official site | Check official site | Check official site |
| Paid licences from | $89 for 1 seat | Check official site | Check official site | Check official site |
| Main focus | App and API debugging | Scriptable proxy work | Web security testing | Packet analysis |
| Edit live traffic | Yes, breakpoint and scripting | Check official site | Check official site | Check official site |
| Mobile apps | Yes, iOS and Android | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: Proxyman in action

The official site has product tours, setup guides and short videos that show capture, breakpoints, Map Local and mobile debugging. Start there rather than with a random video, because features and pricing in older videos are often out of date. Official site: https://proxyman.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the trial limits, licence prices, platforms, HTTPS capture and the main alternatives.

## Source

Facts and prices checked 13 December 2026 against the official site, its pricing page and official documentation. Check again before you pay: https://proxyman.com
