---
id: AIT-0893
title: PostHog
slug: posthog
description: "PostHog is product analytics, replay, flags and experiments with AI help and generous free allowances. Usage pricing after 1 million events."
category: ai-marketing-tools
subcategory: Product Analytics
topics: [analytics, session replay, experiments]
entities: [posthog]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is PostHog free?"
    a: "Yes. Free monthly allowances include 1 million events, 5,000 recordings, 1 million flag requests and 500 AI credits, with no card required."
  - q: "How does PostHog pricing work?"
    a: "There are no seat fees. Paid usage starts after free allowances, with a $0 base price and per unit rates that fall at volume."
  - q: "What is PostHog AI?"
    a: "It is the built in assistant that writes queries, builds insights and explains metric changes from plain questions."
  - q: "How many AI credits are free?"
    a: "500 PostHog AI credits a month are free. Extra credits cost one cent each."
  - q: "What are identified events?"
    a: "Events tied to a person profile. They cost more than anonymous events, so model them before scaling capture."
  - q: "Can PostHog replace other tools?"
    a: "For many teams yes. Analytics, replay, flags, experiments, surveys and errors share one platform and bill."
  - q: "Is PostHog open source?"
    a: "PostHog has open source roots and a self host option, though most small teams use the cloud version."
  - q: "What happens at free limits?"
    a: "On the free plan collection stops at the limit, so you cannot be billed by surprise."
  - q: "What are Boost and Scale?"
    a: "Optional packages at $250 and $750 a month adding projects, SSO, compliance and retention features."
  - q: "How is PostHog different from Amplitude?"
    a: "Amplitude focuses on analytics depth. PostHog adds replay, flags, experiments and errors around analytics."
vendor: PostHog
officialUrl: https://posthog.com
pricing:
  free: true
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-12
alternatives: [amplitude, mixpanel, mailchimp]
kind: tool
---

## Summary

PostHog is an all in one product analytics platform with session replay, feature flags, experiments, surveys and error tracking. PostHog AI answers questions about your data in plain words. Generous monthly free allowances mean many small products pay nothing.

## Key facts

| Fact | Detail |
|---|---|
| What it does | PostHog is an all in one product analytics platform with session replay, feature flags, experiments, surveys and error tracking |
| Vendor | PostHog |
| Free plan | Yes, 1 million events, 5,000 recordings and 500 AI credits a month |
| Paid plans | Usage based with $0 base, Boost package $250 a month |
| Platforms | web |
| Official site | https://posthog.com |
| Facts checked on | 12 December 2026 |

## What is PostHog?

PostHog replaces a stack of separate tools. Product analytics shows what users do, session replay shows how they did it, feature flags control who sees what, experiments test changes properly, and surveys ask users directly. Because everything shares one event store, you can move from a funnel drop to the actual recordings of people who dropped.

PostHog AI is the assistant layer. It writes HogQL and SQL queries from plain questions, builds insights, explains why a metric moved and helps debug flags. Every organisation gets 500 free AI credits a month, then credits cost one cent each. An MCP server lets external AI agents query PostHog too, and AI observability tracks your own LLM features with cost and quality data.

Pricing is usage based with no seat fees and no base price on the paid plan. Each product has a monthly free allowance, then a per unit rate that falls as volume grows. The catch to understand is identified events: events tied to a person profile cost more than anonymous events, so logged in products should model their bill before scaling capture.

## Features

1. **Product analytics.** Trends, funnels, retention and paths over your events, with HogQL for custom questions.
2. **Session replay.** Watch real sessions with console and network context, plus AI summaries of what went wrong.
3. **Feature flags and experiments.** Roll out features safely and run A B tests with statistical checks built in.
4. **PostHog AI.** Ask questions in plain words and get queries, charts and explanations, with 500 free credits a month.
5. **Surveys and feedback.** In product surveys and feedback widgets, with responses tied to user behaviour.
6. **Error tracking and logs.** Exceptions and logs beside analytics, so a metric dip and its cause sit together.

## Use cases

1. **Finding funnel leaks.** A signup funnel shows the exact step where new users vanish, with replays to prove why.
2. **Testing a pricing page.** An experiment splits traffic and measures conversion, not opinions.
3. **Rolling out safely.** A flag releases a feature to 5 percent of users first, then widens when errors stay flat.
4. **Answering board questions.** AI drafts the query for weekly active users by plan, and an analyst checks it.
5. **Debugging a complaint.** Replay shows the frozen button a customer described, with the console error attached.
6. **Measuring AI features.** AI observability tracks model cost, latency and quality per user cohort.
7. **Asking users directly.** A survey after checkout asks what nearly stopped the purchase.
8. **Watching activation.** Retention cohorts show whether a new onboarding flow actually helped.

## Best for

1. **Startups.** Free allowances cover many early products end to end, with no seat tax as the team grows.
2. **Technical teams.** Open source roots, HogQL, APIs and MCP suit builders who like control.
3. **Product managers.** Funnels, replay and experiments in one place shorten the path from question to evidence.
4. **AI product builders.** LLM observability and AI credits sit beside ordinary product data.

## How to use PostHog

1. **Create a free account.** No card is needed for the free plan. One project and one year of data are included.
2. **Install the snippet or SDK.** Add PostHog to your web or mobile app and confirm events arrive in the live view.
3. **Define your key events.** Name signup, activation and purchase events clearly. Good names now save painful queries later.
4. **Build your first funnel.** Chart the path from visit to activation and watch replays from the biggest drop.
5. **Ask PostHog AI.** Pose a plain question, check the generated query, and save the insight to a dashboard.

## How to get the best results

1. **Decide identified events on purpose.** Person profiles are powerful and pricier. Identify users when it matters, not on every anonymous page view.
2. **Set billing limits per product.** PostHog lets each product have its own cap. Use them before a traffic spike writes your bill.
3. **Name events like a contract.** A shared naming guide keeps analytics readable when the team grows.
4. **Watch replays weekly.** Ten recordings teach things a dashboard never will, especially around confusion and rage clicks.
5. **Check AI queries.** PostHog AI is fast, not infallible. Read the HogQL before you share a number with leadership.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the bracketed parts with your own details.

1. **Ask the data.** "Show weekly active users by plan for the last 12 weeks and explain any sharp change."
2. **Find the leak.** "Which step in our signup funnel loses the most mobile users, and what do replays suggest?"
3. **Plan an experiment.** "Design an A B test for the new pricing page. Name the metric, sample needs and risks."
4. **Explain a dip.** "Conversion fell on Tuesday. List likely causes in the data and how to verify each one."

## Pros and cons

**Pros:** huge free allowances, no seat fees, analytics replay flags and experiments together, transparent usage rates, and useful AI help with free monthly credits.

**Cons:** identified events cost more than the headline rate, the surface is large for beginners, self hosting takes real operations work, and Boost or Scale packages are expensive for small teams.

## Pricing

PostHog has no seat based plans. Prices below were read from the official pricing page in December 2026.

**Free, $0.** Monthly allowances include 1 million analytics events, 5,000 web session recordings, 1 million feature flag requests, 100,000 exceptions, 1,500 survey responses and 500 PostHog AI credits. One project, one year of data, community support, no card. Collection stops at limits, so there are no surprise bills.

**Pay as you go, $0 base.** The same free allowances, then per unit rates. Analytics events start at $0.00005 each, recordings at $0.005, AI credits at $0.01. Six projects and two years of data.

**Boost, $250 a month.** Unlimited projects, white labelling, HIPAA BAA, SSO enforcement and longer retention.

**Scale, $750 a month.** Everything in Boost plus priority support, SAML and five year retention.

Model your identified event share before scaling. Logged in products can pay several times the anonymous headline rate.

## Responsible use

Analytics data is personal data. Tell users what you collect, honour consent and deletion requests, mask sensitive fields in replay, and keep health, payment and password data out of events. AI answers about your data can be wrong, so verify queries before decisions. Set access controls so only the right teammates see recordings.

## PostHog vs alternatives

**Amplitude** Amplitude is a mature analytics platform with a free tier for 2 million events and strong cohort tools. PostHog adds replay, flags, experiments and error tracking in one usage priced product. Choose Amplitude for analytics depth, PostHog for breadth.

**Mixpanel** Mixpanel is event analytics with a clean interface and a free tier. PostHog covers more of the stack around analytics, which can replace several subscriptions for technical teams.

**Mailchimp** Mailchimp sends email campaigns. PostHog explains product behaviour. Marketing teams often use both: PostHog to learn what users do, Mailchimp to reach them.

### Compare at a glance

| Feature | PostHog | amplitude | mixpanel | mailchimp |
|---|---|---|---|---|
| Free plan | Yes, 1M events a month | Yes | Yes | Yes |
| Paid plans from | Usage based, $0 base | Check official site | Check official site | Check official site |
| Session replay | Yes, 5,000 free monthly | Check official site | Check official site | No |
| Feature flags | Yes | Check official site | Check official site | No |
| Best for | All in one product data | Analytics depth | Event analytics | Email campaigns |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: PostHog in action

No verified video is listed here, because video lengths could not be confirmed. Start with the official site and its documentation or product tour: https://posthog.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the PostHog official pricing page as read in December 2026. Rates change, so re-check: https://posthog.com
