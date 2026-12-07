---
id: AIT-0060
title: Pipedream
slug: pipedream
description: "Pipedream Connect lets developers embed 3,000 plus app integrations and MCP tools into their own apps and AI agents. Free to build and test."
category: ai-productivity-tools
subcategory: ""
topics: [automation, integrations, mcp]
entities: [pipedream]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Pipedream free?"
    a: "Yes, to build and test. The Free plan costs $0 with no credit card and includes every feature in development. Serving real users in production needs the paid Startup plan."
  - q: "What is Pipedream Connect?"
    a: "Connect is Pipedream's toolkit for adding integrations to your own app or AI agent. Your users connect their accounts through Pipedream, and your app calls those apps through the API, SDK or MCP."
  - q: "What is happening to Pipedream Workflows?"
    a: "Pipedream is shutting down its Workflows product on 31 March 2027 and no longer accepts new signups or subscriptions for it. Connect is not affected and is now the company's focus."
  - q: "What is an external user?"
    a: "An external user is one user of your app who connects at least one account through Connect. One user with five connected apps counts once. Startup includes 100 external users."
  - q: "What is a usage credit?"
    a: "A credit measures Connect API usage. Running an action, calling a tool through MCP, sending a request through the Connect proxy, or emitting an event from a deployed trigger uses 1 credit per 30 seconds of compute."
  - q: "How do I add Pipedream to my app?"
    a: "Create a free account, create a Connect project, make an OAuth client, and connect a test app. Then call the API or SDK from your backend, and use the Connect UI so your users link their accounts."
  - q: "Does Pipedream work with AI agents?"
    a: "Yes. Pipedream publishes MCP servers, so agents in Claude, Cursor and other MCP clients can call its 10,000 plus prebuilt tools with managed authentication."
  - q: "Who owns Pipedream?"
    a: "Workday acquired Pipedream. Workday signed the agreement in November 2025 and closed the acquisition in February 2026. Pipedream still runs as its own product."
  - q: "Can I self-host Pipedream?"
    a: "No, not for Connect. Connect runs only on Pipedream's managed cloud. The old Workflows product had a self-hosted option, but it shuts down on 31 March 2027."
  - q: "What does production use require?"
    a: "The Startup plan. It costs $99 a month billed annually or $150 a month billed monthly, and it includes 100 external users and 10,000 usage credits a month."
vendor: Pipedream
officialUrl: https://pipedream.com
pricing:
  free: true
  from: 99
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [zapier, make, n8n]
kind: tool
---

## Summary

Pipedream Connect lets developers add integrations to their own apps and AI agents without building OAuth, API clients and webhooks from scratch. It covers more than 3,000 apps with managed authentication, 10,000 plus prebuilt tools and triggers, and MCP servers that AI agents can call directly. Building and testing is free. Serving real users in production needs the paid Startup plan.

## Key facts

| | |
|---|---|
| What it does | Developer toolkit for embedding app integrations and MCP tools into your product |
| Vendor | Pipedream |
| Free plan | Yes, $0 for development, no credit card needed |
| Paid plans from | $99 a month billed annually (Startup) |
| Platforms | Web, API |
| Official site | https://pipedream.com |
| Facts checked on | 6 December 2026 |

## What is Pipedream?

Pipedream is a developer-first integration platform, founded in 2018 by Tod Sacerdoti in San Francisco. Its current product is Connect: a toolkit that lets your app or AI agent use your users' accounts on other apps, without you writing OAuth flows or API clients.

Here is how it works. Your user connects their Gmail, Slack or Salesforce account through Pipedream's hosted flow. Pipedream stores the tokens, refreshes them, and gives your app a connection ID. Your backend then calls the app through Pipedream's API proxy or SDK, and Pipedream adds the token for you. Tokens never live in your code or database.

Pipedream also publishes MCP servers, so an AI agent in Claude, Cursor or another MCP client can call its prebuilt tools as its own tools. That is why Pipedream now describes itself as an integration layer for AI agents.

One big change: Pipedream is shutting down its Workflows product on 31 March 2027, and it no longer accepts new signups or subscriptions for it. Workflows was the old automation builder with code steps. Connect is not affected and is now the company's focus.

> **Tip:** Build everything on the Free plan first. It includes every feature in development, with no credit card. Move to Startup only when real users need to connect accounts in production.

## Features

1. **Managed OAuth for 3,000 plus APIs.** Your users connect accounts through a hosted flow. Pipedream stores tokens, refreshes them, and tells you when a user must reconnect.
2. **10,000 plus prebuilt tools and triggers.** Ready-made actions and event sources for the apps your users already use, so you rarely write an API call by hand.
3. **MCP servers.** Publish Pipedream tools as MCP servers that AI agents can call directly, with per-user authentication built in.
4. **Connect proxy.** Call any connected API through one authenticated proxy endpoint, without storing tokens or writing refresh logic.
5. **SDKs and React components.** Use the SDK in any app, and drop in ready-made React components for the account connection flow and action configuration.
6. **Triggers and webhooks.** Deploy triggers that emit events when something happens in a connected app, and receive signed webhooks for connections and events.

## Use cases

1. **Add Gmail and Slack to your SaaS.** A startup lets its users connect Gmail and Slack in two clicks, instead of building two OAuth integrations.
2. **Give your AI agent tools.** A builder connects an agent to Google Calendar, Notion and GitHub through MCP, so the agent can read and act on real data.
3. **Sync data between apps.** A team keeps HubSpot, Stripe and a database in sync by calling Pipedream tools from its own backend.
4. **Send notifications.** An app sends a Slack message or an email when a payment fails or a new user signs up, through a prebuilt action.
5. **Build an integration marketplace.** A SaaS product offers 3,000 plus integrations on day one, without building each one.
6. **Automate onboarding.** A new user connects their tools once, and the app sets up their workspace, imports data and sends a welcome message.
7. **AI agent with live data.** An agent checks a live calendar, reads unread email and drafts replies, using the user's own connected accounts.
8. **Prototype integrations fast.** A developer tests an integration idea in development for free, before committing to a production plan.

## Best for

1. **SaaS developers.** Teams that need to add integrations to their product without hiring an integrations engineer.
2. **AI agent builders.** Developers who want their agents to use real user accounts through MCP, with safe per-user auth.
3. **Startups embedding integrations.** A small team can ship a full integration catalogue with one toolkit instead of building it app by app.
4. **Developers who hate OAuth.** Anyone who has written token refresh logic by hand will value never doing it again.

## How to use Pipedream

1. **Create a free account.** Sign up on pipedream.com. No credit card is needed for development.
2. **Create a Connect project.** Make a project for your app, with a development environment for testing.
3. **Create an OAuth client.** Make a client ID and secret, and copy the project ID. These identify your app to Pipedream.
4. **Connect a test app.** Use the Connect UI to link your own Gmail or Slack account, then run a prebuilt action to see it work.
5. **Ship to production.** Call the API or SDK from your backend, and upgrade to Startup so real users can connect accounts in production.

## How to get the best results

1. **Build in development first.** The Free plan has every feature. Finish the integration and test it with your own accounts before paying anything.
2. **Use the SDK, not raw HTTP.** The SDK handles tokens, retries and errors for you. Raw calls are fine for testing, not for production.
3. **Test with one app.** Get Gmail working end to end before adding Slack, Salesforce and the rest. Each app has its own quirks.
4. **Watch your credits.** One credit covers 30 seconds of compute. Long-running actions and frequent triggers add up, so check usage before the month ends.
5. **Plan for the 100-user limit.** Startup includes 100 external users, then $2 each. If you expect thousands of users, talk to Pipedream about volume pricing early.

## Prompts to try

These three prompts are ready to paste into an AI agent connected to your apps through Pipedream. Replace the bracketed parts with your own details.

1. **Inbox triage.** "Check my Gmail for unread emails from today. List the sender, subject and one-line summary for each, and flag any email that asks me to do something by Friday." Good for an agent with Gmail tools.
2. **Calendar check.** "Look at my calendar for tomorrow and list my meetings with times. Flag any two meetings that overlap, and draft a short message to reschedule the later one." Good for an agent with calendar tools.
3. **Slack summary.** "Summarise the last 20 messages in the [channel] Slack channel. List the decisions made, the open questions, and who owns each action." Good for an agent with Slack tools.

## Pros and cons

**Pros:** free to build and test with every feature, a huge library of 3,000 plus connectors, managed OAuth that removes token work, MCP servers built in, and no credit card to start.

**Cons:** the Free plan is development only, so production needs Startup. The Workflows product shuts down on 31 March 2027, which breaks old automations. Usage credits can add up on busy integrations. There is no self-hosted option for Connect.

## Pricing

Pipedream Connect prices are in US dollars. Prices checked 6 December 2026.

- **Free, $0.** No credit card needed. Every feature in development, 3,000 plus connectors, 10,000 plus prebuilt tools and triggers, unlimited team members, community support. External users and usage credits are development only.
- **Startup, $99 a month billed annually or $150 a month billed monthly.** Everything in Free, plus a production environment, 100 external users included then $2 each, 10,000 usage credits included then $0.012 each, and email support.
- **Business, custom, annual billing.** Volume pricing for users and usage, SSO, SCIM, HIPAA, dedicated static egress IPs, SLAs and dedicated Slack support.
- **Usage credits.** One credit covers 30 seconds of compute for an action, an MCP tool call, a proxy request or a deployed trigger event. Listing apps and accounts does not use credits.

### Monthly price at a glance

<svg width="100%" height="140" viewBox="0 0 480 140" role="img" aria-label="Bar chart of Pipedream Connect monthly prices: Free 0 dollars, Startup 99 dollars billed annually, Startup 150 dollars billed monthly">
<title>Pipedream Connect monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="140" y="10" width="4" height="18" fill="#2563eb" />
<text x="150" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Startup annual</text>
<rect x="140" y="50" width="185" height="18" fill="#2563eb" />
<text x="331" y="62" font-size="14" fill="#0f1e3d">$99</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Startup monthly</text>
<rect x="140" y="90" width="280" height="18" fill="#7c3aed" />
<text x="426" y="102" font-size="14" fill="#0f1e3d">$150</text>
<text x="0" y="130" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Business is custom priced.</text>
</svg>

## Responsible use

> **Note:** Pipedream stores your users' tokens, and each token is scoped to one user and one app. Never ask users for their passwords, and revoke a connection with one API call if an account is compromised. Your app never sees the raw tokens.

Do not use Pipedream to access accounts without the owner's consent, or to copy private data out of a user's connected apps. Keep your client secret private and rotate it if it leaks. If you still use Pipedream Workflows, migrate before 31 March 2027, when the product shuts down. Check usage credits before the month ends so a busy integration never stops mid-run.

## Pipedream vs alternatives

**Zapier** is the no-code default. It connects more than 7,000 apps through a visual builder anyone can learn in an afternoon. Pipedream suits developers who want code, APIs and MCP, while Zapier suits business users who want clicks, not code.

**Make** is the visual rival. Its scenario canvas handles branching and routing at a low price, from $9 a month. Pipedream is the better fit when the integration lives inside your own product and needs managed auth for each of your users.

**n8n** is the self-hosted option. Its Community Edition is free on your own server with unlimited executions. Pipedream is fully managed, so you never run a server, but you cannot self-host Connect.

### Compare at a glance

| | Pipedream | Zapier | Make | n8n |
|---|---|---|---|---|
| Free plan | Yes, development only | Yes, 100 tasks a month | Yes, 1,000 credits a month | Yes, self-hosted Community Edition |
| Paid plans from | $99 a month (Startup, billed annually) | $19.99 a month (Professional, billed annually) | $9 a month (Core, billed annually) | 20 euros a month (Starter, billed annually) |
| Best for | Developers embedding integrations | Business users automating apps | Visual automation with branching | Technical teams who self-host |
| Coding agent | None | None | None | None |
| Image creation | No | No | No | No |
| Web search | No | No | No | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Pipedream in action

One video, checked 6 December 2026:

- **Pipedream Demo - Integrate APIs, AI, databases and more** (YouTube, Pipedream). The official demo: build an integration fast, pull data with code, call OpenAI, query a database and send a Slack message. [Watch on YouTube](https://www.youtube.com/watch?v=Y-4byg2pXL0)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Connect, the Workflows shutdown, external users, usage credits, setup, AI agents, ownership, self-hosting and production.

## Source

Facts and prices checked 6 December 2026 against the official Pipedream pricing page at https://pipedream.com/pricing and the Pipedream docs at https://pipedream.com/docs
