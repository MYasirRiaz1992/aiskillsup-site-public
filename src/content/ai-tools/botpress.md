---
id: AIT-0204
title: Botpress
slug: botpress
description: "Botpress is a cloud platform for building AI agents with a visual Studio and code. Free plan covers 100 conversations a month."
category: ai-productivity-tools
topics: [chatbot, ai-agent, customer-support]
entities: [botpress]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Botpress free?
    a: "Yes. The free plan costs $0 and covers 100 conversations a month, with 3 seats and 3 AI agents. It is a hard cap, so the bot stops when the month's conversations run out."
  - q: How much does Botpress cost?
    a: "Paid plans start at $150 a month for Plus when billed annually, or $189 billed monthly. Team costs $750 a month billed annually, or $939 billed monthly. Enterprise is custom priced."
  - q: What changed in Botpress pricing in 2026?
    a: "On 14 May 2026 Botpress moved from charging per message to charging per conversation. Free covers 100 conversations, Plus covers 250 a month and Team covers 1,500 a month."
  - q: Is Botpress still open source?
    a: "No, not for new builds. The open source v12 version was sunset and Botpress Cloud is the only option for new projects. Older self hosted installs still exist, but new users build on the cloud."
  - q: What is Botpress Studio?
    a: "Botpress Studio is the visual drag and drop canvas where you design an agent's flows. You can add code through the Agent Development Kit for parts a card cannot do."
  - q: Which channels can a Botpress agent use?
    a: "Web chat, WhatsApp, Slack, Telegram, Facebook Messenger and Microsoft Teams, plus an API for custom connections. A voice channel is available on Enterprise only."
  - q: Does Botpress charge for AI usage separately?
    a: "Partly. Each plan includes some AI usage, $0.10 of AI usage per conversation plus a monthly allowance of $25 on Plus and $150 on Team. Extra AI spend is billed at cost."
  - q: Can Botpress answer from my documents?
    a: "Yes. Knowledge bases index your website pages, PDFs and other documents, and the agent answers from that material. Tables store structured data the agent can read and write mid conversation."
  - q: What happens when I pass my conversation limit?
    a: "On paid plans, extra conversation packs are added automatically once you pass 95 percent of your quota, at $65 per 100 on Plus and $50 per 100 on Team. On Free there are no top ups, so the bot stops."
  - q: Is Botpress good for a small business?
    a: "It can be, but the price is high for a small team. Free works for testing, while a live support bot usually needs Plus at $150 a month. Simpler tools like Chatbase cost less for a basic website bot."
vendor: Botpress
officialUrl: https://botpress.com
pricing:
  free: true
  from: 150
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [voiceflow, chatbase, landbot]
kind: tool
---

## Summary

Botpress is a cloud platform for building AI agents that answer customers, qualify leads and carry out tasks in chat. You design the agent in a visual Studio, connect it to your own documents, and publish it to your website, WhatsApp, Slack or Telegram. The free plan covers 100 conversations a month, and paid plans start at $150 a month.

## Key facts

| | |
|---|---|
| What it does | Cloud platform for building and running AI agents and chatbots |
| Vendor | Botpress, founded 2017 in Quebec City, Canada |
| Free plan | Yes, 100 conversations a month, 3 seats, 3 AI agents |
| Paid plans from | $150 a month (Plus, billed annually) |
| Current pricing model | Per conversation, changed 14 May 2026 |
| Platforms | Web, plus web chat, WhatsApp, Slack, Telegram, Messenger, Teams |
| Official site | https://botpress.com |
| Facts checked on | 6 December 2026 |

## What is Botpress?

Botpress is a builder platform for AI agents. You design what the agent does step by step in Botpress Studio, a visual canvas, and an Autonomous Engine calls a language model to reason, retrieve answers and respond inside that flow. You can switch the model with one click between GPT-4o, Claude and Gemini, and compare cost and quality on the same agent without a rebuild.

It started as an open source framework that developers installed on their own servers, and many older guides still describe it that way. That is no longer true for new builds. The open source v12 version was sunset, and Botpress Cloud is the only option for new projects. If you want a self hosted chatbot in 2026, Botpress is not the tool for it.

Botpress is a builder, not a simple question answering bot. A content trained chatbot only answers from your documents. Botpress lets you script the whole conversation: ask for an email, check a booking, look up an order, hand over to a human, and log the result. That control is the reason teams pick it, and it is also the reason it takes longer to learn than a tool like Chatbase.

> **Tip:** Start with one job for your agent, such as answering delivery questions, and get that working before you add lead capture or bookings. A narrow agent that works beats a wide agent that confuses visitors.

## Features

1. **Botpress Studio.** A drag and drop canvas for conversation flows, with code access for anything a card cannot do. You sketch the flow visually, then write code for the hard parts.
2. **Autonomous Engine.** The language model reasons over your flow, your knowledge base and your tools, and picks the next step itself instead of following a rigid script.
3. **Knowledge bases.** Uploaded documents, website pages and files are indexed into vector embeddings, so the agent answers from your own material rather than guessing.
4. **Tables.** A structured data layer the agent can read and write mid conversation, useful for orders, bookings and lead records.
5. **50 plus integrations.** One agent deploys to web chat, WhatsApp, Slack, Telegram, Messenger and Microsoft Teams, plus an API for custom connections.
6. **Agent Development Kit.** Code based development with automated evaluation suites and regression testing, so teams can test an agent before it goes live.

## Use cases

1. **Customer support deflection.** A shop answers delivery, returns and warranty questions from its help centre, and only hard cases reach a human.
2. **Lead qualification.** A B2B site asks visitors about budget, timeline and team size, then books a call for the ones that fit.
3. **WhatsApp support.** A business runs the same agent on WhatsApp, where many customers already message, instead of forcing them onto a website.
4. **Internal helpdesk.** A company trains an agent on its IT and HR documents so staff get password resets and policy answers without a ticket.
5. **Booking and reservations.** A clinic or salon collects a name, a date and a service, checks availability and confirms the slot in chat.
6. **Product recommendations.** An ecommerce store asks a few questions, then suggests products from its catalogue with links.
7. **Multilingual support.** A team serves customers in several languages from one agent, since the model handles translation itself.
8. **Agency delivery.** An agency builds and runs agents for clients on one platform, with separate workspaces and usage tracked per client.

## Best for

1. **Technical teams.** Developers who want visual building plus full code access, model choice and testing tools in one place.
2. **Support teams with volume.** Companies that handle hundreds of conversations a month and want the cost tied to conversations, not seats.
3. **Agencies.** Firms that build chatbots for clients and need separate workspaces, whitelabel webchat and per client usage.
4. **Businesses on WhatsApp.** Teams whose customers already message on WhatsApp and want the same agent there as on the website.

## How to use Botpress

1. **Create a free workspace.** Sign up at botpress.com with an email or Google account. No card is needed for the free plan.
2. **Pick a template or start blank.** Templates cover support, lead generation and FAQ bots. A template is the fastest way to see how a flow works.
3. **Add your knowledge.** Upload PDFs and documents or point Botpress at your website, so the agent answers from your own content.
4. **Design the flow in Studio.** Drag cards onto the canvas for greetings, questions, AI answers and handoffs. Test each step in the built in emulator.
5. **Publish to a channel.** Connect web chat, WhatsApp or Slack, paste the embed code on your site, and watch the first real conversations in the analytics view.

## How to get the best results

1. **Write the agent's job in one sentence.** "Answer delivery questions and hand over anything else to support" gives the model a clear scope. A vague job gives vague answers.
2. **Feed it clean source material.** Short, current help articles work far better than a 200 page PDF dump. Split long documents into focused pages before you upload them.
3. **Set a fallback for unknown questions.** Tell the agent to say it does not know and offer a human, instead of inventing an answer. That one instruction prevents most bad replies.
4. **Test with real customer questions.** Paste the last 20 questions your support team received into the emulator and fix every weak answer before you publish.
5. **Watch the conversation limit.** Free stops at 100 conversations with no top ups, so track usage in the first week and move to Plus before a busy period, not during it.

## Prompts to try

These three prompts are ready to paste into Botpress Studio when you set up an agent. Replace the bracketed parts with your own details.

1. **Support agent instructions.** "You are the support assistant for [company]. Answer only from the knowledge base. If the answer is not in the knowledge base, say you do not know and offer to connect the visitor with a human. Be friendly and keep answers under 80 words." Good for a first support agent.
2. **Lead qualifier.** "Ask the visitor three questions, one at a time: their company size, their budget range, and when they want to start. If the budget is above [amount] and the start date is within [weeks], offer to book a call. Otherwise offer our free guide." Good for B2B lead capture.
3. **Order lookup flow.** "When a visitor asks about an order, ask for the order number, look it up in the Orders table, and reply with the status and the expected delivery date. If the order is not found, ask them to check the number and try again." Good for ecommerce support.

## Pros and cons

**Pros:** a genuinely powerful builder with visual flows plus code, one click model switching, knowledge bases and Tables, 50 plus integrations, and a free plan that lets you build a real agent before paying.

**Cons:** Plus at $150 a month is expensive for a small business, and the per conversation meter means a busy month costs more. There is no self hosting for new builds any more, the free plan stops dead at 100 conversations with no top ups, and the platform takes real time to learn.

## Pricing

Botpress charges by monthly conversations, a model it adopted on 14 May 2026. Prices checked 6 December 2026.

- **Free, $0.** 100 conversations a month, 3 seats, 3 AI agents, AI usage included, Botpress Desk, Studio and the Agent Development Kit, and a public help centre. No top ups and no overages: the bot stops when the cap is hit.
- **Plus, $150 a month billed annually, or $189 billed monthly.** 250 conversations a month, unlimited AI agents, $25 of AI usage included, WhatsApp, whitelabel webchat, a custom domain help centre and 3 seats. Extra conversations cost $65 per 100 and are added automatically past 95 percent of the quota.
- **Team, $750 a month billed annually, or $939 billed monthly.** 1,500 conversations a month, unlimited seats, $150 of AI usage included, team routing, role based access, real time collaboration and team analytics. Extra conversations cost $50 per 100.
- **Enterprise, custom.** Dedicated support, an uptime SLA, a security review, custom storage and the voice channel, which is Enterprise only.

AI usage is partly built into the price: $0.10 of AI usage is covered per conversation, on top of the monthly allowance. A $10 credit is auto purchased at 95 percent of the AI spend limit on paid plans.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Botpress monthly prices: Free 0 dollars, Plus 150 dollars, Team 750 dollars">
<title>Botpress monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Plus</text>
<rect x="70" y="50" width="60" height="18" fill="#2563eb" />
<text x="136" y="62" font-size="14" fill="#0f1e3d">$150</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Team</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$750</text>
<text x="0" y="140" font-size="12" fill="#64748b">Monthly price in US dollars, billed annually, checked 6 December 2026. Enterprise is custom.</text>
</svg>

## Responsible use

> **Note:** Botpress agents answer from your knowledge base, but the language model can still invent details when the source material is thin. Keep the fallback instruction in place, review the conversations the agent could not answer, and never let the agent handle refunds, medical advice or legal advice without a human check.

Do not connect an agent to live customer data without access controls, and do not let it promise prices, dates or delivery times it cannot verify. Check the answers it gives in its first week, fix the weak sources, and keep a human handoff visible in every flow. Tell visitors they are talking to an AI agent, not a person.

## Botpress vs alternatives

**Voiceflow** is the closest rival for design led teams. It has a stronger visual canvas and better voice agent support, and its per editor pricing suits small teams. Botpress wins on deployment breadth, Tables, and the Agent Development Kit for developers.

**Chatbase** is far simpler and cheaper. It trains a bot on your website in minutes for $40 a month, but it cannot script multi step flows, run Tables or deploy to as many channels. Pick Chatbase for a basic support bot and Botpress when the bot has to do real work.

**Landbot** leads on visual lead capture flows and WhatsApp, with a free plan and paid plans from $45 a month. It is weaker for open ended AI conversations and knowledge base answers, where Botpress is stronger.

### Compare at a glance

| | Botpress | Voiceflow | Chatbase | Landbot |
|---|---|---|---|---|
| Free plan | Yes, 100 conversations | Yes, one time credit grant | Yes, 50 message credits | Yes, 100 chats |
| Paid plans from | $150 a month (Plus) | $60 a month (Pro) | $40 a month (Hobby) | $45 a month (Starter) |
| Best for | Technical teams, multi channel agents | Design led teams, voice agents | Fast website support bots | Lead capture, WhatsApp flows |
| Visual flow builder | Yes, Studio | Yes, canvas | No, instructions based | Yes, drag and drop |
| Knowledge base | Yes | Yes | Yes | Yes, AI Agent block |
| Voice channel | Enterprise only | Yes | Yes, Standard and up | No |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Botpress in action

Two videos, both checked 6 December 2026:

- **How to Build AI Agent with ChatGPT (Beginner Tutorial)** (YouTube). Builds a production ready AI agent from scratch on Botpress, covering knowledge base setup, model choice, testing and deployment to WhatsApp and web chat. [Watch on YouTube](https://www.youtube.com/watch?v=zE2MJ3_muNQ)
- **Using Botpress To Build Custom Trained AI ChatBots (2023 Full Tutorial)** (YouTube). A full walkthrough of creating a chatbot in Botpress Studio, training it on a knowledge base and publishing it on a website. The interface has changed since 2023, but the flow concepts still apply. [Watch on YouTube](https://www.youtube.com/watch?v=tH3oBYzArfw)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Plus and Team pricing, the May 2026 pricing change, open source status, Studio, channels, AI usage charges, knowledge bases, conversation limits and small business fit.

## Source

Facts and prices checked 6 December 2026 against the Botpress pricing page as reported by independent roundups dated 30 November to 3 December 2026. Re-check on the official site before publishing: https://botpress.com
