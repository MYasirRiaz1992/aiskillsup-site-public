---
id: AIT-1346
title: mitmproxy
slug: mitmproxy
description: "mitmproxy is a free open source intercepting proxy for HTTP and HTTPS. Inspect, modify, save and replay traffic you own or may test."
category: ai-security-tools
subcategory: Intercepting Proxy Tools
topics: [intercepting proxy, https inspection, web security testing, open source]
entities: [mitmproxy, mitmweb, mitmdump]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is mitmproxy free?"
    a: "Yes. The official site describes mitmproxy as a free and open source interactive HTTPS proxy. No paid plan was found on the official pages checked for this page."
  - q: "Is mitmproxy an AI tool?"
    a: "No, not in the generative AI sense. mitmproxy is an intercepting proxy for inspecting and modifying HTTP and HTTPS traffic. It has no prompt box and it does not chat or write text for you."
  - q: "What does mitmproxy do?"
    a: "It sits between a client and a server as an interactive proxy. You can intercept HTTP and HTTPS requests and responses, inspect them, modify them, save complete conversations, and replay them later."
  - q: "What are the three core tools?"
    a: "The project has three front ends over the same core proxy. mitmproxy is the console interface, mitmweb is the web based interface, and mitmdump is the command line version."
  - q: "Which protocols does mitmproxy support?"
    a: "The official documentation describes it as an SSL and TLS capable intercepting proxy for HTTP/1, HTTP/2, and WebSockets. Check the official documentation for current protocol details before a test."
  - q: "Can mitmproxy inspect HTTPS traffic?"
    a: "Yes, when the client trusts the mitmproxy certificate authority. The documentation says SSL and TLS certificates for interception are generated on the fly. Expect certificate warnings until trust is set up correctly."
  - q: "Can I script mitmproxy with Python?"
    a: "Yes. The official feature list includes making scripted changes to HTTP traffic using Python. That helps when you need repeatable changes across many requests."
  - q: "What is mitmdump?"
    a: "mitmdump is the command line companion to mitmproxy. The documentation compares it with tcpdump for HTTP. It can view, record, and transform HTTP traffic from scripts and saved files."
  - q: "Is mitmweb finished?"
    a: "The documentation says mitmweb is currently in beta. It is considered stable for features exposed in the interface, but it still misses many mitmproxy features."
  - q: "Which systems can run mitmproxy?"
    a: "The installation guide covers macOS, Linux, and Windows. It also notes support under WSL, the Windows Subsystem for Linux, using the Linux instructions."
vendor: mitmproxy project
officialUrl: https://mitmproxy.org/
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [owasp-zap, nuclei, nmap]
kind: tool
---

## Summary

mitmproxy is a free open source intercepting proxy for HTTP and HTTPS traffic. It sits between a client and a server so you can see requests and responses, change them while they pass through, save complete conversations, and replay them later for analysis. That live view is useful when logs hide the real request, when a mobile app calls an unexpected endpoint, or when a server response needs a controlled change before the client sees it.

mitmproxy is not generative AI. It has no prompt box and does not chat or write text. Its value is direct control over web traffic during security testing, debugging, and learning.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Interactive intercepting proxy for HTTP and HTTPS traffic |
| Vendor | mitmproxy project |
| Free offer | Free and open source |
| Paid option | None found on the official pages checked |
| Prompt box | None. mitmproxy is not a chatbot |
| Core tools | mitmproxy console, mitmweb web interface, mitmdump command line |
| Protocols | HTTP/1, HTTP/2, and WebSockets, with SSL and TLS interception |
| Platforms | Linux, macOS, and Windows |
| Official site | https://mitmproxy.org/ |
| Facts checked on | 12 December 2026 |

## What is mitmproxy?

mitmproxy is a set of tools that provide an interactive, SSL and TLS capable intercepting proxy for HTTP/1, HTTP/2, and WebSockets. A browser, mobile app, or other client sends traffic through mitmproxy instead of straight to the server. You watch each request and response as it passes.

Because the proxy is interactive, you can pause traffic, inspect headers and bodies, modify a request or response, and let it continue. That helps you learn what an application sends, test how a server reacts to changed input, or reproduce a fault.

The project provides three front ends over the same core proxy. mitmproxy is the console interface, mitmweb is the web based interface, and mitmdump is the command line version, described as tcpdump for HTTP. mitmdump suits recording, filtering, replay, and scripted transformation.

HTTPS needs one extra step. Encrypted traffic can only be inspected when the client trusts the mitmproxy certificate authority. Certificates are generated on the fly. Until trust is installed on a test device or browser profile, expect certificate warnings. Those warnings are a safety signal, not a nuisance to click past.

mitmproxy also supports reverse proxy mode to forward traffic to a specified server and transparent proxy mode on macOS and Linux. It can save complete conversations for replay and analysis, replay client requests, and replay recorded server responses. Python scripting makes changes repeatable.

## Features

1. **Intercept and modify traffic.** Pause HTTP and HTTPS requests and responses, inspect them, change them, and forward them on.
2. **Three core tools.** Use the mitmproxy console, the mitmweb web interface, or mitmdump on the command line over one shared proxy core.
3. **Save and replay conversations.** Save complete HTTP conversations for later analysis, then replay client requests or recorded server responses.
4. **Python scripting.** Make scripted changes to HTTP traffic using Python when a test needs the same change many times.
5. **Certificates generated on the fly.** SSL and TLS certificates for interception are created as needed once the client trusts the mitmproxy certificate authority.
6. **Reverse and transparent modes.** Forward traffic to a specified server in reverse proxy mode, or use transparent proxy mode on macOS and Linux.

## Use cases

1. **Debugging your own web app.** Route a test browser through mitmproxy and check the headers, cookies, and request bodies the app sends.
2. **Testing an API you own.** Change one field at a time and record how the server responds.
3. **Checking a mobile app build.** Point a test phone at the proxy and confirm which endpoints the build calls.
4. **Reproducing a bug.** Save a failing conversation, replay it later, and compare the result after a fix.
5. **Learning HTTP in a lab.** Watch requests and responses from a practice site to learn headers, status codes, and bodies.
6. **Mocking a server response.** Replay recorded responses so client work can continue while a backend is unavailable.
7. **Automating repeat checks.** Write a Python script that applies the same change to many requests.
8. **Reviewing traffic after a test.** Filter saved flows with mitmdump and keep only requests that matter for a report.

## Best for

1. **Security testers with permission.** Direct inspection and modification of web traffic suits authorised testing of sites and apps.
2. **Developers debugging HTTP.** Seeing real requests and responses is faster than guessing from application logs alone.
3. **Learners in a safe lab.** The free tools and clear flow view make HTTP and HTTPS behaviour visible.
4. **Teams that script their tests.** Python changes, saved flows, and replay support repeatable work beyond manual clicking.

## How to use mitmproxy

1. **Install from the official guide.** The guide covers Homebrew on macOS, standalone binaries on Linux, and an installer or Microsoft Store option on Windows.
2. **Start one of the three tools.** Run mitmproxy for the console, mitmweb for the web interface, or mitmdump for recording and scripts.
3. **Point a test client at the proxy.** Configure a test browser profile or device you control to send traffic through mitmproxy.
4. **Install trust only where appropriate.** Add the certificate authority to the test client so HTTPS can be inspected, and note where you installed it.
5. **Inspect, modify, and save with care.** Change one thing at a time, save useful conversations, and remove proxy settings and trust when the test ends.

## How to get the best results

1. **Start with a small sample.** The console and web tools keep flows in memory, so filter early and keep sessions focused.
2. **Change one variable at a time.** Edit a single header or field, forward the flow, and record the result.
3. **Use mitmdump for larger records.** Command line recording and filtering suit longer captures better than a live console.
4. **Script repeat work in Python.** A small script beats manual edits across many requests.
5. **Clean up trust and settings.** Remove the certificate authority and proxy settings when you finish, then confirm normal browsing works.

## Prompts to try

mitmproxy has no prompt box. The four prompts below are for a separate chatbot. Use them to plan a test, then do the real work in mitmproxy. Replace the bracketed parts with your details.

1. **Plan a first capture.** "I want to inspect traffic from my own [app or site] with mitmproxy. Help me plan the setup, certificate trust steps, and cleanup checks."
2. **Explain a flow.** "Explain this HTTP request and response in plain words and list what I should check next: [paste flow text with secrets and private data removed]."
3. **Design a modification test.** "Help me design safe mitmproxy tests for my own API at [test address], changing one field at a time and recording each result."
4. **Draft a Python addon idea.** "Outline a mitmproxy Python script that [describe the change] for traffic to [your test host], and list risks to check in the official docs."

## Pros and cons

**Pros:** mitmproxy is free and open source, with no paid plan found on the official pages checked. It gives direct control over requests and responses. Three front ends cover console work, a web interface, and command line recording. Saving, filtering, replay, and Python scripting make results easier to repeat. Installation guidance covers Linux, macOS, Windows, and WSL.

**Cons:** mitmproxy asks for networking and certificate knowledge, and setup mistakes can break browsing on a test device. HTTPS inspection only works when the client trusts the certificate authority, and some apps may still refuse interception. The console and web tools keep flows in memory, so they suit small samples. mitmweb is still in beta and misses many features. Captured traffic can contain passwords and private data, so storage needs care.

## Pricing

mitmproxy is free and open source. The official site describes it as a free and open source interactive HTTPS proxy, and the documentation points users to distribution packages on the mitmproxy website.

No paid edition was found on the official pages checked, so no pricing from value is stated. Your real costs are time, a test device, and care with captured data. Check the official site for current downloads and licence terms.

## Responsible use

Only intercept traffic you own or have clear written permission to test. Routing another person through your proxy, or installing your certificate authority on a device you do not control, can expose passwords and private data. That is a privacy harm and may break the law.

Treat certificate warnings seriously. Only install trust on test browsers and devices you control, record where you installed it, and remove it when work ends. Never train users to ignore warnings on real devices or accounts.

Protect captured flows like secrets. Saved conversations may hold cookies, tokens, and personal data. Limit who can read them, store them safely, redact secrets before sharing, and delete captures when no longer needed. Use test accounts and keep production data out of practice sessions.

## mitmproxy vs alternatives

**OWASP ZAP** is a well known web application security testing tool with broader scanning and testing features. mitmproxy is the lighter, script friendly proxy for close inspection and modification. Check the official site for current details and pricing.

**Nuclei** focuses on template based vulnerability scanning and repeatable checks across targets. mitmproxy is better when you must see and change one request or response at a time. Check the official site for current details and pricing.

**Nmap** focuses on network discovery and port scanning. It answers which hosts and services are reachable, while mitmproxy shows what a client and server say over HTTP and HTTPS. Many testers use both. Check the official site for current details and pricing.

### Compare at a glance

| Feature | mitmproxy | OWASP ZAP | Nuclei | Nmap |
| --- | --- | --- | --- | --- |
| Main job | Intercept, inspect, and modify HTTP traffic | Web application security testing | Template based vulnerability scanning | Network discovery and port scanning |
| Free offer | Free and open source | Check official site | Check official site | Check official site |
| Paid option | None found on official pages checked | Check official site | Check official site | Check official site |
| Prompt box | None | None | None | None |
| Best for | Close control of single flows | Broader web app testing | Repeatable vulnerability checks | Finding hosts and open ports |

Prices for alternatives are not stated here. Check each official site before you pay, because offers change.

## Watch

No video is listed here, because no video was verified for this page. Start with the official site and its documentation instead. Official site: https://mitmproxy.org/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering cost, the three core tools, HTTPS trust, scripting, and supported systems.

## Source

Facts checked 12 December 2026 on the official mitmproxy site and documentation, including the introduction, installation guide, and release pages. Official URL: https://mitmproxy.org/
