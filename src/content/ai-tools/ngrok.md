---
id: AIT-1815
title: ngrok
slug: ngrok
description: "ngrok exposes a local server to the internet through a secure tunnel for webhooks and demos. Free plan available, paid from $8 a month."
category: ai-coding-tools
subcategory: "Developer Tunnelling Tools"
topics: [tunnelling, webhooks, local-development]
entities: [ngrok]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is ngrok free?"
    a: "Yes. The free plan costs $0 and includes a $5 usage credit that is valid for one year, 3 online endpoints, 1 GB of data out and 20,000 HTTP or HTTPS requests a month."
  - q: "How much does ngrok cost?"
    a: "Hobbyist costs $10 a month, or $96 a year which works out at $8 a month. Pay-as-you-go starts at a $20 monthly base. Enterprise is by contract."
  - q: "Is ngrok an AI tool?"
    a: "No. ngrok is a developer tool. It gives a local server a public address, which is useful when you build AI apps, chatbots and webhook handlers on your own machine."
  - q: "What is the warning page on free tunnels?"
    a: "Free HTTP and HTTPS tunnels show a browser warning page before visitors reach your local server. Paid plans remove that page."
  - q: "Do I need a card for TCP tunnels?"
    a: "On the free plan, TCP tunnels need a verified card. The card is checked to prove identity and is not charged for that check."
  - q: "What happens when my credit runs out?"
    a: "On Hobbyist, usage stops when the monthly credit runs out, and there is no overage charge. On Pay-as-you-go, extra use is billed at the published rates."
  - q: "Can I use my own domain with ngrok?"
    a: "Yes, on Pay-as-you-go and above. Hobbyist gives you ngrok branded domains, and the free plan gives you an assigned dev domain."
  - q: "What is an endpoint in ngrok?"
    a: "An endpoint is one public address that forwards traffic to your machine or service. The free plan allows 3 online at once, and Pay-as-you-go allows unlimited endpoints."
  - q: "Can ngrok replace hosting?"
    a: "No. A tunnel only works while your machine is on and the agent is running. For a public site that must stay up, deploy to a host instead."
  - q: "What should I check before paying?"
    a: "Estimate your monthly data out and request count, then compare Hobbyist with Pay-as-you-go. Also check whether you need your own domain or more than one user."
vendor: ngrok
officialUrl: https://ngrok.com
pricing:
  free: true
  from: 8
  currency: USD
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-13
alternatives: [render, railway, fly-io]
kind: tool
---

## Summary

ngrok gives a server on your own computer a public internet address. You start your app locally, run one command, and get a secure link anyone can open, even though nothing is deployed. ngrok is not an AI tool itself. It sits beside AI coding tools and AI apps, because chatbots, agents and payment flows all send webhooks that need a public address. The free plan is genuinely useful, and paid plans start at $8 a month billed yearly.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Secure tunnels from the internet to a local server |
| Vendor | ngrok |
| Free plan | Yes, with a $5 credit valid for one year |
| Paid plans from | $8 a month billed yearly, $10 monthly |
| Platforms | web, macos, windows, linux |
| Official site | https://ngrok.com |
| Facts checked on | 13 December 2026 |

## What is ngrok?

When you build a website or an API, it usually runs on your laptop at an address like localhost. Only your machine can reach it. That breaks the moment another service needs to call you. A payment provider sends a webhook when a payment succeeds. A chat platform sends each message to your bot. A client wants to click through your site. None of them can reach localhost.

ngrok solves this with a tunnel. A small agent on your machine connects out to the ngrok cloud. Every request to your public address travels back through the tunnel to your local server. Your firewall and router need no changes, because the connection starts from inside your network. The address uses HTTPS, so traffic is encrypted.

ngrok now also offers an API gateway and a Kubernetes ingress for services in a cluster. For most individual developers, though, the tunnel is still the point. One command makes a local project reachable, and closing it takes the project offline again.

Two limits deserve plain words. Free HTTP and HTTPS tunnels show a browser warning page that visitors must click through. That is fine for your own testing and awkward for a client demo. Also, the free $5 credit is a one time grant that expires after a year.

## Features

1. **Secure tunnels.** One command exposes a local HTTP, HTTPS or TCP service at a public address with encryption handled for you.
2. **Stable domains.** Paid plans let you keep the same address between sessions, and higher plans let you bring your own domain.
3. **Webhook testing.** Receive real callbacks from payment, chat and AI services on your laptop while you build the handler.
4. **Traffic inspection.** See each request and response, which makes debugging far faster.
5. **Access controls.** Restrict who can reach a tunnel, so a demo link does not become an open door to your machine.
6. **API gateway and ingress.** The platform can also front APIs and Kubernetes services.

## Use cases

1. **Payment webhooks.** Test checkout success and failure events against local code.
2. **Chatbot building.** Chat messages reach a bot under development for full testing.
3. **Client demos.** A freelancer sends one link and the client clicks through the real site, not screenshots.
4. **Mobile testing.** A phone on the same project opens the tunnel address and tests the layout on a real device.
5. **AI agent tools.** An agent that calls your local API gets a public address it can reach during development.
6. **Team review.** A colleague opens your branch and checks it before merge.
7. **Third party callbacks.** Point any service that needs a public URL at your machine.
8. **Classroom teaching.** A teacher shows a local project through one shared link.

## Best for

1. **Developers who test webhooks.** The fastest way to let outside services call your code.
2. **Freelancers and agencies.** A stable paid domain makes client demos look professional, with no warning page.
3. **AI app builders.** Chatbots and agents need public endpoints long before the app is ready to deploy.
4. **Small teams sharing work.** One tunnel per person beats a throwaway server per review.

## How to use ngrok

1. **Create an account at ngrok.com.** The free plan needs no payment. Add the auth token from your dashboard.
2. **Install the agent.** Download it for macOS, Windows or Linux.
3. **Start your local server.** Note its port, such as 3000 or 8000.
4. **Open the tunnel.** Run the ngrok command for that port and open the public HTTPS address it prints.
5. **Use the address.** Paste it into webhook settings, or send it to whoever needs the demo. Stop the command when done.

## How to get the best results

1. **Reserve a stable domain on a paid plan.** A link that never changes saves you from updating webhook settings every session.
2. **Watch your usage early.** Data out and requests decide your bill. Check the dashboard in your first busy week.
3. **Protect every tunnel.** Use access controls beyond a quick test. Your laptop is at the other end.
4. **Keep the free warning page in mind.** Use the free plan for your own testing. Move to Hobbyist before showing work to clients.
5. **Close tunnels you no longer need.** A forgotten tunnel is a public door into your machine.

## Prompts to try

Paste these into a separate chatbot. Replace the bracketed parts with your details.

1. **Debug a webhook.** "My [service] webhook reaches ngrok but my [framework] app returns [status code]. List the most likely causes and how to check each one." Good when callbacks fail silently.
2. **Plan the setup.** "I am building a [type of app] that receives webhooks from [service]. Explain how to test it locally with a tunnel, step by step, for a beginner." Good for a first integration.
3. **Estimate the bill.** "My app will receive about [number] webhook requests a month and send about [amount] of data. Which ngrok plan fits, and what would overage cost?" Good before you pay.
4. **Secure the tunnel.** "Give me a checklist for securing a public tunnel to my laptop during a client demo, including what to switch off afterwards." Good before you share a link.

## Pros and cons

**Pros:** set up takes minutes, the free plan covers real testing, HTTPS is handled for you, and traffic inspection makes webhook debugging much easier.

**Cons:** free tunnels show a warning page, the free $5 credit expires after a year, free TCP needs a verified card, and a tunnel dies when your machine sleeps. It is not hosting.

## Pricing

Each plan includes usage credit, and data out and requests draw against it. Prices checked 13 December 2026.

- **Free, $0.** A $5 one time usage credit valid for one year, 3 online endpoints, 1 GB of data out, 20,000 HTTP or HTTPS requests a month, 1 user and an assigned dev domain. HTTP and HTTPS tunnels show a browser warning page. TCP tunnels need a verified card, which is not charged for the check.
- **Hobbyist, $10 a month or $96 a year.** The yearly price works out at $8 a month. Includes $10 of monthly credit, 5 GB of data out, 100,000 requests a month and 10 ngrok branded domains, with no warning page. When the credit runs out, usage stops. There is no overage charge, so the bill cannot surprise you.
- **Pay-as-you-go, $20 a month base.** Includes $20 of monthly credit, unlimited endpoints and your own domains. Covers 3 users, with extra users at $5 each. Use beyond the credit is billed at $0.10 per GB of data out and $1 per 100,000 requests.
- **Enterprise, by contract.** For larger organisations that need custom terms and support. December 2026 readings report a minimum around $10,000 a year. Ask ngrok for a quote in writing.

Hobbyist suits one developer who demos work and tests webhooks daily, because the bill is fixed. Pay-as-you-go suits teams and heavier traffic, but the meter keeps running.

### Price at a glance

| Plan | Price | Credit | Data out | Requests a month |
|---|---|---|---|---|
| Free | $0 | $5 one time, valid one year | 1 GB | 20,000 |
| Hobbyist | $10 monthly or $96 yearly | $10 a month | 5 GB | 100,000 |
| Pay-as-you-go | $20 a month base | $20 a month | Metered after credit | Metered after credit |
| Enterprise | Contract | Custom | Custom | Custom |

## Responsible use

A tunnel makes your machine reachable from the whole internet. Treat it that way. Never expose an admin panel, a database or private files. Use access controls, share links only with people who need them, and stop the tunnel when the test ends. Use test keys from payment and AI services while you develop. If a link leaks, close the tunnel first.

## ngrok vs alternatives

**Render** deploys your app to the cloud so it stays online. ngrok keeps the app on your machine and only lends it a public address. Many developers use both, tunnelling while they build and deploying when ready.

**Railway** hosts apps and databases with a simple deploy flow. Choose it when the project must be live for real users. Choose ngrok when code is still on your laptop and only needs testing.

**Fly.io** runs your app close to users around the world, a production home for finished work. ngrok is a temporary bridge for unfinished work.

### Compare at a glance

| Feature | ngrok | Render | Railway | Fly.io |
|---|---|---|---|---|
| Main job | Tunnel to a local server | Cloud hosting | Cloud hosting | Global app hosting |
| Free plan | Yes | Yes | Check official site | Check official site |
| Paid from | $8 a month billed yearly | Check official site | Check official site | Check official site |
| Stays up when your laptop closes | No | Yes | Yes | Yes |
| Best for | Webhooks and demos | Deployed web apps | Deployed apps and databases | Apps near global users |

Prices checked 13 December 2026. Check the official site before you pay.

## Watch: ngrok in action

The official site has tours, documentation and setup guides. Start there: https://ngrok.com

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts and prices checked 13 December 2026 against the official site and its pricing page readings. Check again before you pay: https://ngrok.com
