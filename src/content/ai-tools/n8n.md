---
id: AIT-0051
title: n8n
slug: n8n
description: "n8n is a visual workflow automation tool that connects apps and AI models. Self-host it free or use cloud plans from 20 euros a month."
category: ai-productivity-tools
subcategory: ""
topics: [automation, workflows, ai-agents]
entities: [n8n]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: n8n GmbH
officialUrl: https://n8n.io
pricing:
  free: true
  from: 20
  currency: EUR
platforms: [web, macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [chatgpt, claude, gemini]
kind: tool
faq:
  - q: "Is n8n free?"
    a: "Yes, the Community Edition is free to self-host on your own server, with no limit on executions. n8n Cloud is paid, with a free trial that needs no credit card."
  - q: "How much does n8n cost?"
    a: "n8n Cloud starts at 20 euros a month for Starter on annual billing, or 24 euros month to month. Pro is 50 euros a month on annual billing, and Business is 667 euros a month."
  - q: "What is an execution in n8n?"
    a: "One execution is one run of a workflow from start to finish. n8n charges by executions, not by steps, so a workflow with 50 nodes still counts as one execution."
  - q: "Can n8n work with AI models?"
    a: "Yes. The AI Agent node connects to OpenAI, Anthropic, Google and other model providers. You bring your own API key and pay the model provider for tokens."
  - q: "Do I need to code to use n8n?"
    a: "No. Most workflows are built by dragging nodes onto a canvas and connecting them. Code nodes in JavaScript or Python are there if you want them, not required."
  - q: "What is the difference between n8n Cloud and self-hosted?"
    a: "Cloud is hosted by n8n and you pay a monthly subscription. The Community Edition runs on your own server for free, and you handle updates, backups and uptime."
  - q: "Does n8n have a free trial?"
    a: "Yes. n8n Cloud offers a free trial with no credit card required, so you can build real workflows before you pay."
  - q: "Can n8n replace Zapier?"
    a: "For many teams, yes. n8n charges per workflow run instead of per step, and the self-hosted edition is free. Zapier is simpler to start with and has more polished templates."
  - q: "Is n8n open source?"
    a: "n8n is source-available under a fair-code license, and the code is on GitHub with more than 200,000 stars. Some team features are only in paid plans."
  - q: "Does n8n run on my computer?"
    a: "Yes. Run it with Docker or npm on macOS, Windows or Linux, or use n8n Cloud in the browser with nothing to install."
---

## Summary

n8n is a workflow automation tool with a visual canvas. You connect apps, APIs and AI models by dragging nodes and linking them, and n8n runs the workflow for you. It is free to self-host, and cloud plans start at 20 euros a month.

## Key facts

| | |
|---|---|
| What it does | Visual workflow automation that connects apps, APIs and AI models |
| Vendor | n8n GmbH |
| Free plan | Yes, Community Edition is free to self-host |
| Paid plans from | 20 euros a month (Starter, annual billing) |
| Executions | Starter 2,500 a month, Pro 25,000 a month |
| Platforms | Web, macOS, Windows, Linux |
| Official site | https://n8n.io |
| Facts checked on | 6 December 2026 |

## What is n8n?

n8n (pronounced "n-eight-n") is a tool for automating work between apps. Instead of copying data by hand or writing scripts, you build a workflow on a canvas: a trigger starts it, nodes do the work, and the result lands where it should. A trigger can be a new email, a form submission, a schedule, or a webhook from another app.

Each workflow is a chain of nodes. There are nodes for Gmail, Slack, Google Sheets, Notion, HubSpot and hundreds of other apps, plus HTTP nodes for any API, code nodes for JavaScript and Python, and AI nodes that call a language model. The AI Agent node turns a workflow into an agent that can reason, pick tools and act on its own.

n8n charges by executions, not by steps. One run of a workflow counts as one execution, even if it has 50 nodes. That is different from tools that charge per task or per step, and it makes long workflows cheap to run.

The Community Edition is the same core product, free to run on your own server. It has no execution limit from n8n. You pay for the server and your own time to maintain it.

> **Tip:** Start with the free Cloud trial or a local install, and build one real workflow end to end before you pay. A small workflow that saves you 30 minutes a week teaches you more about n8n than a week of reading docs.

## Features

1. **Visual canvas.** Drag nodes onto a canvas and connect them. You can see the whole workflow at a glance, and test it step by step.
2. **400 plus integrations.** Built-in nodes cover email, chat, CRM, spreadsheets, databases, social media and more, plus an HTTP node for any API.
3. **AI Agent node.** Give an agent a goal, tools and a model, and it works through the task itself, calling tools as needed.
4. **Code nodes.** Write JavaScript or Python inside a workflow when a built-in node cannot do what you need.
5. **Webhooks and triggers.** Start workflows from a form, an email, a schedule, a chat message or any app that can call a URL.
6. **Self-hosting.** Run n8n on your own server with Docker or npm, keep your data on your own machines, and pay nothing for the licence.

## Use cases

1. **Routing new leads.** A sales team sends every new form lead to the CRM, scores it with AI, and alerts the right rep in Slack.
2. **Sending a daily newsletter.** A creator pulls trending topics each morning, asks AI to draft a summary, and emails it to subscribers.
3. **Triaging support email.** A support inbox is read by AI, tagged by topic and urgency, and answered with a draft for a human to approve.
4. **Syncing data between apps.** A shop keeps orders, inventory and accounting in sync without manual exports.
5. **Posting to social media.** A marketer writes one idea, AI turns it into posts for LinkedIn, Facebook and Instagram, and n8n schedules them.
6. **Processing invoices.** An accounts team extracts data from emailed invoices and adds it to a spreadsheet automatically.
7. **Summarising meetings.** After a call, n8n pulls the transcript, asks AI for a summary and action items, and posts them to the team channel.
8. **Answering questions in Slack.** An AI agent in Slack answers team questions from company docs, and hands off to a human when it is unsure.

## Best for

1. **Technical teams.** Developers and operators who want full control, custom logic and self-hosting.
2. **Small businesses.** Teams that want serious automation without paying per step or per user.
3. **AI builders.** People building AI agents and AI powered workflows on top of real business data.
4. **Privacy conscious teams.** Organisations that want their automation data on their own servers.

## How to use n8n

1. **Start free.** Try n8n Cloud with the free trial, or install it locally with one Docker command. No card is needed for the trial.
2. **Create your first workflow.** Click New workflow, add a trigger such as a form or a schedule, and give the workflow a clear name.
3. **Add nodes.** Pick the apps you need, connect them in order, and fill in each node. Add an AI node if the workflow needs to read, write or decide.
4. **Connect your accounts.** Add credentials for each app once. n8n stores them encrypted and reuses them across workflows.
5. **Test, then activate.** Run the workflow by hand, fix the errors, and switch it to Active. Check the executions list to see each run.

## Prompts to try

These three prompts are ready to paste into n8n's AI Assistant when you build a workflow. Replace the bracketed parts with your own details.

1. **Lead router.** "Build a workflow that watches [form] for new leads, adds each lead to [CRM], scores it from 1 to 10 with AI based on company size and budget, and sends a Slack message to [channel] for any lead scored 8 or higher." Good for sales teams that want fast follow-up on hot leads.
2. **Daily digest.** "Build a workflow that runs every morning at 8am, fetches the top 5 trending topics in [topic] from [source], asks AI to write a 3 sentence summary of each, and emails the digest to [email]." Good for a newsletter or a morning briefing.
3. **Support triage.** "Build a workflow that reads new emails in [inbox], asks AI to tag each one as billing, technical or general, drafts a short reply in a friendly tone, and saves the draft for a human to approve." Good for a support inbox that needs fast first replies.

## Pros and cons

**Pros:** the self-hosted edition is free with no execution limit, pricing is per run instead of per step, the visual canvas makes complex logic easy to follow, AI agents are built in, and your data can stay on your own server.

**Cons:** the interface has a learning curve, and beginners can get stuck on JSON and expressions. Cloud plans are billed in euros, which surprises some buyers. The Community Edition has no vendor support and no team features like SSO. AI model costs are extra, since you bring your own API key.

## Pricing

n8n prices are in euros. Prices checked 6 December 2026 on n8n.io/pricing.

- **Community Edition, 0 euros.** Free to self-host on your own server, with unlimited executions. You pay for the server and your own maintenance time.
- **Starter, 20 euros a month billed annually, 24 euros month to month.** 2,500 executions a month, 1 shared project, unlimited users, forum support. A free Cloud trial is included with no card.
- **Pro, 50 euros a month billed annually, 60 euros month to month.** 25,000 executions a month, 3 shared projects, admin roles, 7-day insights.
- **Business, 667 euros a month billed annually.** 40,000 executions a month, 6 shared projects, SSO, Git version control and environments. Self-hosted only. Startups with under 20 staff can get 50 percent off Business.
- **Enterprise, custom price.** Custom volume, unlimited projects, 365-day insights, SLA and invoice billing.

n8n only charges when a workflow runs from start to finish. Failed runs that never start do not count. AI model usage is billed separately by the model provider.

## Responsible use

> **Note:** n8n stores credentials for your apps, so treat your n8n account like a password vault. Use a strong password, turn on two-factor authentication, and never share an n8n login or an API key in a chat message or a screenshot.

Do not put passwords, customer data or trade secrets into a workflow log or an AI prompt without thinking it through. AI models can be wrong, so check AI output before it sends an email or updates a customer record. If you self-host, keep n8n updated and back up your workflows, because you are the support team. For health, legal or financial decisions, treat AI output as a starting point and check it with a qualified person.

## n8n vs alternatives

**ChatGPT** is a chatbot, not a workflow tool. It is better for open-ended chat, drafting and quick answers. n8n is better when work must run on its own, on a schedule, across many apps, without you in the loop.

**Claude** is also a chat assistant, strongest for long documents and careful writing. It cannot run scheduled workflows across your apps the way n8n can, though Claude Code can help you write the code nodes n8n runs.

**Gemini** is Google's assistant, strongest inside Gmail, Docs and Drive. n8n can connect to those same Google apps and automate across them, plus hundreds of other tools Gemini cannot reach.

### Compare at a glance

| | n8n | ChatGPT | Claude | Gemini |
|---|---|---|---|---|
| Free plan | Yes, self-hosted Community Edition | Yes | Yes | Yes |
| Paid plans from | 20 euros a month (Starter) | $8 a month (Go) | $20 a month (Pro) | $4.99 a month (AI Plus) |
| Best for | Automating work across apps | Everyday work, drafting, coding | Long documents, careful writing | Google apps users |
| Coding agent | None | Codex | Claude Code | Antigravity (was Code Assist) |
| Image creation | Yes, through connected AI models | Yes | No | Yes |
| Web search | Yes, through nodes and APIs | Yes | Yes | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of n8n monthly prices: Community 0 euros, Starter 20 euros, Pro 50 euros, Business 667 euros">
<title>n8n monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Community</text>
<rect x="90" y="10" width="4" height="18" fill="#2563eb" />
<text x="100" y="22" font-size="14" fill="#0f1e3d">0 euros</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Starter</text>
<rect x="90" y="50" width="9" height="18" fill="#2563eb" />
<text x="105" y="62" font-size="14" fill="#0f1e3d">20 euros</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="90" y="90" width="22" height="18" fill="#2563eb" />
<text x="118" y="102" font-size="14" fill="#0f1e3d">50 euros</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Business</text>
<rect x="90" y="130" width="300" height="18" fill="#7c3aed" />
<text x="396" y="142" font-size="14" fill="#0f1e3d">667 euros</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in euros, billed annually, checked 6 December 2026. Monthly billing costs more.</text>
</svg>

## How to get the best results

1. **Start with one painful task.** Pick a job you repeat every week, automate that first, and let the win pay for the learning time.
2. **Build small, then connect.** Test each node on its own before you link ten of them together. A workflow that fails in the middle is hard to debug.
3. **Use the execution log.** When a run fails, the log shows exactly which node broke and what data it received. Read it before you change anything.
4. **Keep AI steps narrow.** Give the AI Agent node one clear job and the tools it needs. A vague goal gives a vague result.
5. **Name everything clearly.** Good names for workflows, nodes and credentials save hours when you return to a workflow months later.

## Watch: n8n in action

Two videos, both checked 6 December 2026:

- **n8n Full Course 2026: Zero to Hero (Automate Social Media with AI)** (YouTube, Janek Zarin). A full beginner course that builds a live social media autopilot, from setup to scheduled posting. [Watch on YouTube](https://www.youtube.com/watch?v=LH43hLplVog)
- **n8n Automation Tutorial 2026: Complete Beginner's Guide** (YouTube, Thetips4you). Install n8n with Docker, tour the editor, and build an AI newsletter and a Slack Q and A bot. [Watch on YouTube](https://www.youtube.com/watch?v=jCWPqTDgplk)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, prices, executions, AI models, coding, Cloud versus self-hosted, the trial, Zapier, open source and running n8n locally.

## Source

Facts and prices checked 6 December 2026 against the official n8n pricing page (n8n.io/pricing) and n8n documentation. Re-check on the official site before publishing: https://n8n.io
