---
id: AIT-2243
title: Knock
slug: knock
description: "Knock powers product notifications across email, in app, push, SMS and chat. Free plan covers 10,000 messages a month, paid plans start at $250."
category: ai-marketing-tools
subcategory: "Notification Platforms"
topics: [product notifications, notification infrastructure, transactional messaging, in app messaging]
entities: [knock]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Knock free?"
    a: "Yes. The Free plan costs $0 a month with no credit card required. It includes up to 10,000 messages sent, 500 guide recipients and 500 agent credits a month."
  - q: "How much does Knock cost?"
    a: "Starter costs $250 a month and includes 50,000 messages, then $0.005 per message. Enterprise pricing is custom on an annual agreement."
  - q: "What counts as one Knock message?"
    a: "One message delivered to one user on one channel counts as one. An in app message plus an email to the same user counts as two messages sent."
  - q: "Does Knock replace my email or SMS provider?"
    a: "No. You bring your own downstream providers, such as SendGrid, Postmark, Amazon SES or Twilio, and you still pay those providers directly."
  - q: "What channels can Knock send to?"
    a: "Official docs list email, SMS, push, chat tools such as Slack, Microsoft Teams, Discord and WhatsApp, and in app feeds and toasts, all from one workflow."
  - q: "Is Knock an AI tool at its core?"
    a: "No. Knock is notification and customer messaging infrastructure. Agent functions, agent credits and the Knock agent are AI features added to that core."
  - q: "What happens if I pass the free plan limit?"
    a: "Knock says it does not hard cap messages. If you go over, the team will contact you about putting a billing method in place for the next month."
  - q: "What are Knock guides?"
    a: "Guides power in app banners, modals, paywalls, announcements and onboarding flows using your own components. Guide recipients are metered separately from messages."
  - q: "Can users control their notifications in Knock?"
    a: "Yes. Each recipient can set preferences by channel, workflow, category and broadcast type, and Knock enforces those preferences on every send."
  - q: "Does Knock sign a HIPAA BAA?"
    a: "Yes, for Enterprise plan customers. The official pricing page says Knock is HIPAA compliant and will sign BAAs on the Enterprise plan."
vendor: Knock
officialUrl: https://knock.app
pricing:
  free: true
  from: 250
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-13
alternatives: [onesignal, novu, customer-io]
kind: tool
---

## Summary

Knock is notification infrastructure for product teams that need one system for email, in app, push, SMS and chat messages. Developers trigger workflows from their product, and product or growth teams manage copy, targeting and sends in a dashboard. The Free plan covers up to 10,000 messages a month at $0. Paid plans start at $250 a month, and you still pay your delivery providers. Honestly, Knock is not an AI tool at its core. It is messaging infrastructure with AI agent features added on top.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Product notifications, transactional and lifecycle messaging, broadcasts and in app guides |
| Vendor | Knock |
| AI role | Agent functions and agent credits on top of messaging infrastructure, not the core product |
| Free plan | Yes, $0 a month, no credit card, up to 10,000 messages, 500 guide recipients, 500 agent credits |
| Paid plans from | $250 a month for Starter, plus usage past the included amounts |
| Platforms | Web dashboard, API, SDKs and CLI |
| Official site | https://knock.app |
| Facts checked on | 13 December 2026 |

## What is Knock?

Knock sits between your product and the services that deliver your messages. When something happens in your app, such as a signup, a payment, a comment or a failed job, your code triggers a Knock workflow. Knock then decides who should get what, on which channel, at what time, and sends it through providers you connect.

The docs describe three core experiences. Workflows handle event driven transactional and lifecycle messages. Broadcasts send one time announcements. Guides power in app banners, modals and onboarding. All three share templates, audiences and preferences.

That shared base is the selling point. Knock models the logic once and reuses it across every channel, instead of separate email, push and preference code. The trade off is cost. You meter every message, and the first paid step is a steep $250 a month.

## Features

1. **Workflows across channels.** One workflow can send to email, SMS, push, chat and in app feeds. Step conditions can sequence delivery, for example sending an email only if the user has not seen the in app message.
2. **Function steps for control.** Workflows can batch activity into digests, delay sends, throttle volume, branch on data, wait for an event, fetch outside data, or run an agent function. These steps stop a burst of events becoming a burst of pings.
3. **Broadcasts and audiences.** Broadcasts send announcements, campaigns and newsletters to an audience, to all users, or to a CSV upload. Audiences can be static lists or dynamic rules on user properties that update in real time.
4. **Guides and in app feeds.** Guides power banners, modals, paywalls and onboarding with your own components and design system. In app feeds and toasts can use ready made components with badge counts and mark as read, or your own interface.
5. **Recipient preferences.** Users choose which messages they get and on which channels, by workflow, category or broadcast type. Knock enforces those choices on every workflow run and broadcast, with a hosted or custom preference centre.
6. **Analytics, goals and experiments.** Analytics shows volume, delivery and engagement by workflow, guide and channel. Goals credit business outcomes to recent messages, and experiment steps split recipients for A/B and holdout tests.

## Use cases

1. **Transactional product messages.** Order confirmations, password resets, receipts and account updates run as event driven workflows. Preferences and channel fallbacks apply the same way every time.
2. **Onboarding sequences.** New users get a planned series of in app guides and emails that react to what they do. Wait for event steps pause the flow until the user takes the next action.
3. **Activity digests.** A busy workspace can batch comments, mentions and updates into one daily digest instead of twenty separate emails. Batching protects attention and cuts message volume.
4. **Product announcements.** A feature launch goes out as a broadcast to a chosen audience, with an in app guide for active users and an email follow up for people who did not engage.
5. **Billing and account alerts.** Payment failures, plan limits and security notices need fast, reliable delivery. A workflow can try in app first, then email, then SMS for urgent cases.
6. **Re engagement campaigns.** Lifecycle workflows target users who went quiet, with holdout groups so you can prove the messages caused the return visits rather than just claiming credit.
7. **Multi tenant B2B products.** Built in multi tenancy supports per customer branding and preferences. Each client workspace can look and behave like its own product.
8. **Team chat alerts.** Product events can land in Slack, Microsoft Teams or Discord channels for customers who work there. The same workflow logic covers chat and email together.

## Best for

1. **Product teams outgrowing home built notifications.** If your team keeps patching email, push and in app logic in separate places, one workflow engine with shared preferences removes a whole class of bugs.
2. **B2B software with many message types.** Transactional mail, onboarding, announcements and guides in one platform suits products where every customer workspace needs its own branding and rules.
3. **Small products under 10,000 messages a month.** The Free plan is genuinely usable, with unlimited workflows, channels and team members. A small product can run real alerts at $0.
4. **Teams that respect user preferences.** Preference enforcement on every send is built in, not bolted on. That matters for trust, retention and spam law at the same time.

## How to use Knock

1. **Create a free account.** Sign up on the official site with no credit card. The Free plan gives you 10,000 messages, 500 guide recipients and 500 agent credits a month to learn with.
2. **Connect your delivery providers.** Add channels for the services you already use, such as SendGrid or Postmark for email and Twilio for SMS. Remember you keep paying those providers directly.
3. **Build your first workflow.** Pick one real event, such as a welcome message. Add channel steps, a delay or batch step if needed, and write templates in the drag and drop editor.
4. **Send user data and trigger from code.** Use the API or an SDK to identify users and trigger the workflow when the event happens. Test in a development environment before production.
5. **Set preferences and measure.** Give users a preference centre, then watch delivery and engagement in analytics. Check message counts weekly so the bill never surprises you.

## How to get the best results

1. **Count messages the Knock way.** One user on one channel is one message. A workflow that sends in app plus email to 5,000 users burns 10,000 messages, your whole free allowance, in one run.
2. **Batch and throttle by default.** Digests and send windows protect users from noise and protect your budget at the same time. Reserve instant multi channel sends for truly urgent events.
3. **Plan for the $250 step.** There is no small paid tier between Free and Starter. Model your growth early so passing 10,000 messages a month is a planned cost, not a shock.
4. **Add provider costs to the math.** Knock does not manage billing for downstream providers. Your true cost is Knock plus email, SMS and push delivery charges.
5. **Test preferences before launch.** Send test messages to accounts with different preference settings and confirm opted out channels stay silent. Preference bugs destroy trust fast.

## Prompts to try

Knock has agent features, and its MCP server connects it to AI tools your team uses. These prompts also work in your own AI assistant. Remove personal data before you paste anything.

1. **Plan a workflow.** "Design a notification workflow for [event] in a [type] product. Suggest channels, delays, batching rules and preference categories, and flag spam risks." Good before you build.
2. **Estimate message volume.** "We have [number] users and each gets [events] a month across [channels]. Estimate monthly messages if each channel counts separately, and compare with a 10,000 free limit and a 50,000 paid allowance." Good for honest budgeting.
3. **Write calmer copy.** "Rewrite this notification so it is clear, short and easy to act on, with an obvious way to turn it off: [paste message]." Good for every template.
4. **Audit notification noise.** "Here is our list of product notifications with frequency: [paste list]. Group them into instant, digest and off by default, and explain each choice." Good before users start muting everything.

## Pros and cons

**Pros:** One workflow engine covers email, SMS, push, chat and in app messages with shared templates and preferences. The Free plan is generous for small products, with 10,000 messages and unlimited workflows, channels and team members. Batching, delays, throttling and preference enforcement are built in. Guides use your own components, so in app messages match your design. Analytics, goals and experiments help prove messages work.

**Cons:** The jump from Free to $250 a month Starter is steep, with no middle tier for growing products. Every channel to every user counts as a separate message, so volume grows fast. You still pay downstream providers on top of Knock. Enterprise needs such as SAML single sign on, SCIM, translations and a HIPAA BAA sit on custom annual pricing. Setup needs engineering work, so it is not a no code tool for a solo marketer. The AI features are an add on, so do not buy it expecting an AI product.

## Pricing

Prices below come from the official Knock pricing page checked on 13 December 2026. Prices exclude tax and exclude your downstream provider charges, which you pay separately.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0 a month, no credit card | Up to 10,000 messages sent, 500 guide recipients and 500 agent credits a month, unlimited profiles, workflows, broadcasts, guides, channels and team members, built in multi tenancy |
| Starter | $250 a month plus usage | 50,000 messages included, then $0.005 per message, 2,500 guide recipients then $0.05 each, 2,000 agent credits then $0.01 each, Knock branding removal and email client previews |
| Enterprise | Custom, annual agreement | Volume based or per notified user pricing, translations, per tenant branding and preferences, SAML single sign on, SCIM, audit logs, longer log retention and a HIPAA BAA |

The message meter deserves respect. At 250,000 messages a month on Starter, the first 50,000 sit inside the $250 fee and the other 200,000 cost $0.005 each, which is $1,000 more, for $1,250 a month before provider charges. Guide recipients and agent credits meter on top of that.

Two softeners help. Bounced or failed messages do not count, and a trigger that sends nothing due to preferences costs nothing. Knock also does not hard cap the free plan. It contacts you about billing for the next month.

## Responsible use

Notifications reach people who trusted you with their attention, so treat that trust as a budget. Get clear consent for marketing messages, separate them from essential transactional mail, and honour opt outs at once. Follow spam law in every country you send to, including one click unsubscribe on commercial email, which Knock supports. Respect quiet hours and time zones, especially for SMS and push, and batch low value updates into digests. Never use dark patterns to hide preference controls. Store user data securely, send only the fields each provider needs, and delete profiles you no longer have a reason to keep.

## Knock vs alternatives

**OneSignal** is known for push notifications and customer engagement messaging. It suits teams whose main need is push reach. Knock focuses on product notification logic across every channel, with preferences and workflows at the centre.

**Novu** is an open source notification infrastructure option. It suits teams that want to self host and control their stack. Knock is a hosted platform, so you trade control for less operational work.

**Customer.io** focuses on lifecycle marketing campaigns driven by customer data. It suits growth teams running segmented campaigns. Knock leans more toward product and transactional messaging owned with engineering.

### Compare at a glance

| Feature | Knock | OneSignal | Novu | Customer.io |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 10,000 messages a month | Check official site | Check official site | Check official site |
| Paid plans from | $250 a month plus usage | Check official site | Check official site | Check official site |
| Best for | Product notification infrastructure | Push led engagement | Open source notification infrastructure | Lifecycle marketing campaigns |
| In app guides | Yes, with your own components | Check official site | Check official site | Check official site |
| Bring your own providers | Yes, paid separately | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours and setup guides, use the official site at https://knock.app and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter. Ten questions cover pricing, message counting, providers, channels, AI, guides, preferences and HIPAA.

## Source

Facts and prices checked on 13 December 2026 against the official Knock pricing page and official Knock docs. Starter and Enterprise details come from official pricing readings, and the pricing page fetch showed the Free plan and billing rules in full. Confirm current prices, included amounts and overage rates on the official site before you buy. Official site: https://knock.app
