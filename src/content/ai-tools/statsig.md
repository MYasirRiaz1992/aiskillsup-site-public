---
id: AIT-2441
title: Statsig
slug: statsig
description: "Statsig is an experimentation platform for A/B tests, feature flags and product analytics. Free Developer plan, Pro from $150 a month for teams."
category: ai-coding-tools
subcategory: Experimentation Platforms
topics: [experimentation, feature flags, product analytics, session replay]
entities: [statsig, amplitude]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: Is Statsig free?
    a: Yes. The Developer plan is free and needs no card. It includes 2 million metered events a month, unlimited flag and config checks, and 50,000 session replays a month.
  - q: How much does Statsig cost?
    a: Pro starts at $150 a month with 5 million metered events included. Extra events cost $0.05 per 1,000. Enterprise pricing is custom.
  - q: Is Statsig an AI tool?
    a: No. Statsig is an experimentation, analytics and feature flag platform. Its core job is testing changes and measuring results. It is not an AI chatbot or coding model.
  - q: Who owns Statsig now?
    a: Statsig has been part of Amplitude since 5 May 2026. That followed an earlier agreement with OpenAI in September 2025. Recheck prices and terms at renewal.
  - q: What counts toward the event limit?
    a: Metered events count toward the monthly allowance. Flag and config checks are unlimited on the plans checked, so checking a switch does not use the event allowance.
  - q: How many seats does the free plan allow?
    a: The Developer plan allows unlimited seats. It also keeps analytics data for 1 year and includes A/B tests plus product and web analytics.
  - q: What happens if I pass the free allowance?
    a: Crossing the free allowance prompts an upgrade. Metric lift reporting may stop, so watch usage before a large test or launch pushes you over the limit.
  - q: What does Pro add?
    a: Pro adds a larger event allowance, 100,000 session replays a month, unlimited analytics retention, CUPED, holdouts, bandits and approvals.
  - q: Can I use Statsig for feature flags alone?
    a: Yes. You can use flags and configs to control rollouts, then add experiments and analytics when you need to measure the effect of a change.
  - q: How is Statsig different from Amplitude?
    a: Statsig is now part of Amplitude, so the two are no longer fully separate rivals. Compare current plans on each official site before you choose or renew.
vendor: Statsig
officialUrl: https://statsig.com
pricing:
  free: true
  from: 150
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [amplitude, posthog, growthbook]
kind: tool
---

## Summary

Statsig is an experimentation platform for product teams. It combines A/B tests, feature flags, product analytics, web analytics and session replay in one place. The Developer plan is free with no card required. Pro starts at $150 a month. Statsig is not an AI tool at its core. It helps teams test changes, including AI features, and judge the result with data.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | A/B tests, feature flags, configs, analytics and session replay |
| Vendor | Statsig, part of Amplitude since 5 May 2026 |
| Free plan | Yes, Developer plan, no card required |
| Free limits | 2 million metered events a month, 50,000 session replays a month |
| Paid plans from | $150 a month for Pro |
| Seats | Unlimited seats on the Developer plan |
| Platforms | Web |
| Official site | https://statsig.com |
| Facts checked on | 13 December 2026 |

## What is Statsig?

Statsig helps a team answer a simple question before a full launch. Did this change help, hurt, or make no real difference? You split users into groups, show each group a different version, and compare agreed metrics such as sign ups, purchases, retention or errors.

The same platform also controls release. Feature flags and configs let you turn a feature on for staff or a small share of users, then widen or stop the rollout without a new release. Flag and config checks are unlimited on the plans checked. Metered events are the counted unit, so event volume is the number to watch.

Product and web analytics sit beside the tests, so you can see funnels and usage in the same tool. Session replay adds a visual record of real visits, which can explain why a metric moved.

Ownership needs stating plainly. Statsig is part of Amplitude since 5 May 2026, after an earlier agreement with OpenAI in September 2025. Prices in the November and December 2026 readings of the official pricing were unchanged. That is not a promise for the future. Recheck price, limits and terms at renewal, especially if you sign a longer contract.

## Features

1. **A/B testing.** Split users between versions and compare the metrics you chose in advance. Clear rules before launch stop teams from picking the happiest number afterwards.
2. **Feature flags and configs.** Roll a feature out in steps, target chosen groups, or switch it off fast when something breaks. Checks are unlimited on the plans checked.
3. **Product and web analytics.** Track events, funnels and usage beside your tests. The free plan keeps analytics data for 1 year, while Pro retention is unlimited.
4. **Session replay.** Watch recorded sessions to see where users hesitate, click the wrong thing, or hit an error. The free plan includes 50,000 replays a month.
5. **Advanced test methods on Pro.** CUPED can sharpen results by using past behaviour, holdouts protect a long term comparison group, and bandits shift traffic toward better performing versions.
6. **Approvals and team access.** Pro adds approvals for changes, which suits larger teams. The free plan already allows unlimited seats, so small teams can invite everyone who needs access.

## Use cases

1. **Testing a new signup flow.** Show half of new visitors a shorter form and compare completed sign ups, not just clicks on the first button.
2. **Rolling out an AI feature safely.** Enable an AI reply draft for one support queue first, measure edits and resolution time, then widen only if quality holds.
3. **Checking a pricing page.** Test clearer plan wording against the current page and watch paid starts, refunds and support questions together.
4. **Finding funnel drop off.** Use product analytics to see the step where users leave, then replay sessions from that step to learn why.
5. **Releasing to a beta group.** Give early customers a new dashboard through a flag while everyone else keeps the stable version.
6. **Stopping a bad release fast.** Switch a faulty feature off from the flag screen while engineers fix the code, instead of rushing a rollback.
7. **Measuring a long term change.** Use a holdout on Pro so a small group keeps the old experience and long term effects stay visible.
8. **Comparing search ranking ideas.** Test a new ranking on a share of traffic and judge clicks, purchases and empty result rates as one set.

## Best for

1. **Product teams that test often.** Tests, flags, analytics and replay in one tool reduce the work of joining data across separate services.
2. **Startups watching cost.** The free plan is generous for early traffic, with unlimited seats and no card required to start.
3. **Teams shipping AI features.** Flags give a quick off switch, and experiments show whether the AI feature improves the metric that matters.
4. **Growing teams that need controls.** Pro approvals, holdouts and unlimited retention fit larger teams.

## How to use Statsig

1. **Create a free account.** Start on the Developer plan with no card. Invite your team, since seats are unlimited.
2. **Add the software kit for your stack.** Follow the official setup guide for your language or platform, and keep keys in a secret store rather than public code.
3. **Define events and metrics.** Name the few actions that prove value, such as signup completed or order paid, before you launch any test.
4. **Create a flag or experiment.** Pick a small audience first, set a safe default, and write down the metric and stopping rule.
5. **Watch results and usage.** Check metric lift, errors and event volume together. Decide, ship or stop, then remove old flags and tests.

## How to get the best results

1. **Choose one main metric.** A test with ten equal goals invites cherry picking. Name the main metric and a small set of guardrail metrics.
2. **Give tests enough traffic.** Small samples swing wildly. Wait for a sensible sample size and a full weekly cycle where behaviour varies by day.
3. **Keep groups steady.** A user should stay in the same group through the test. Switching versions mid visit muddies the result and annoys users.
4. **Watch event volume early.** Crossing the free allowance prompts an upgrade and metric lift may stop. Track usage during launches and campaigns.
5. **Clean up after each test.** Record the decision, remove losing code and stale flags, and share the result where the next team can find it.

## Prompts to try

Statsig itself is not an AI chat tool, so these prompts are for planning with an AI assistant or a team review before you launch a test. Replace the bracketed parts with your own details.

1. **Plan an experiment.** "Plan an A/B test for [change] in [product]. Name the main metric, guardrail metrics, audience split, run length and the rule for shipping or stopping." Good for a first test plan.
2. **Check metric quality.** "Review these experiment metrics for [feature]: [paste list]. Flag vanity metrics, missing guardrails and any metric that could rise while users get a worse experience." Good for catching weak measures.
3. **Read results with care.** "Here are test results for [feature]: [paste numbers]. Explain what the result supports, what it does not prove, and what extra data would change the decision." Good before a launch call.
4. **Plan a safe rollout.** "Write a staged rollout plan for [AI feature] using feature flags. Include audience steps, quality checks, privacy checks and the condition for switching it off." Good for AI launches.

## Pros and cons

**Pros:** a strong free plan with no card, unlimited seats, unlimited flag and config checks, 50,000 session replays a month, and tests plus analytics in one place. Pro pricing is published rather than hidden behind a sales call.

**Cons:** event volume drives cost, so busy products can pass the free allowance quickly. Crossing it prompts an upgrade and metric lift may stop. Advanced methods and approvals sit on Pro. Ownership changed through the OpenAI agreement in September 2025 and then Amplitude from 5 May 2026, so renewal terms deserve a fresh check.

## Pricing

Prices below come from readings of the official pricing in November and December 2026, checked again on 13 December 2026. Prices were unchanged across those readings.

| Plan | Price | What you get |
| --- | --- | --- |
| Developer | $0, no card required | 2 million metered events a month, unlimited flag and config checks, 50,000 session replays a month, unlimited seats, 1 year analytics retention |
| Pro | $150 a month | 5 million metered events included, then $0.05 per 1,000 extra events, 100,000 session replays a month, unlimited retention, CUPED, holdouts, bandits, approvals |
| Enterprise | Custom quote | Quoted terms for larger needs. Ask for event rates, retention, support and contract length in writing |

The key cost driver is metered events, not seats and not flag checks. A busy app can pass 2 million events fast, especially if every click is tracked. Count your monthly events before you commit, and trim noisy events that nobody reads. On Pro, model the overage rate against real volume. Recheck figures at renewal.

## Responsible use

Experiments change what real people see, so treat them with care. Do not test deceptive pricing or changes that hide fees or consent choices. Keep personal data out of event names and replay screens, mask sensitive fields, and collect only what the test needs. Limit who can launch production experiments. For AI features, a flag is a control, not a guarantee of quality.

## Statsig vs alternatives

**Amplitude** is now the owner of Statsig, so this is no longer a simple rival comparison. Teams already on Amplitude should ask how the two products fit together before renewing either contract. Check the official site for current prices.

**PostHog** is a product analytics platform with experiments, flags and replay in one suite. It can suit teams that want analytics first. Check its official site for current prices and limits.

**GrowthBook** pairs feature flags with experiment analysis and has an open source option. It can suit teams that want more control over hosting. Check its official site for current prices.

### Compare at a glance

| Feature | Statsig | Amplitude | PostHog | GrowthBook |
| --- | --- | --- | --- | --- |
| Free option | Yes, Developer plan, no card | Check official site | Check official site | Check official site |
| Paid plans from | $150 a month for Pro | Check official site | Check official site | Check official site |
| Session replay | 50,000 a month free, 100,000 on Pro | Check official site | Check official site | Check official site |
| Best for | Tests, flags and analytics together | Amplitude customers planning ahead | Analytics first product teams | Flags with experiment analysis |

Prices checked 13 December 2026 for Statsig only. Rival prices change often, so check each official site before you pay.

## Watch Statsig in action

No video is embedded here because no video was verified for this page. Start from the official site, which links to current product and pricing details: https://statsig.com

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, Pro pricing, ownership, event limits, session replay and alternatives.

## Source

Facts and prices checked 13 December 2026 against the official Statsig site at https://statsig.com and its published pricing, read in November and December 2026. Re check before you buy or renew, because plans, limits and ownership terms can change.
