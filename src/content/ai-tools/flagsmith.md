---
id: AIT-2166
title: Flagsmith
slug: flagsmith
description: "Flagsmith is open source feature flags and remote config you can host yourself or use in the cloud. Free plan available, paid plans from $40 a month."
category: ai-coding-tools
subcategory: Feature Flag Platforms
topics: [feature flags, remote config, feature management, ab testing]
entities: [flagsmith, openfeature]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Flagsmith free?"
    a: "Yes. The cloud Free plan costs $0 with 1 team member and up to 50,000 requests a month. The open source build can also be self hosted for free."
  - q: "How much does Flagsmith cost?"
    a: "Start-Up costs $40 a month billed yearly or $45 a month billed monthly. Scale-Up costs $250 a month billed yearly or $300 a month billed monthly."
  - q: "What does Flagsmith do?"
    a: "Flagsmith lets you turn features on or off and change config values without deploying new code. You control flags by environment, user, or segment."
  - q: "Can I self host Flagsmith?"
    a: "Yes. Flagsmith is open source and offers self hosted, private cloud, and cloud options. Self hosting gives you control of your data and your servers."
  - q: "What is a feature flag?"
    a: "A feature flag is a switch in your code. You wrap a feature in the switch, then turn it on or off from a dashboard without a new release."
  - q: "What is remote config?"
    a: "Remote config is a flag that carries a value, such as text, a number, or JSON. Your app reads the value while it runs, so you can change it live."
  - q: "Does Flagsmith support A/B testing?"
    a: "Flagsmith supports A/B and multivariate testing. Official pages conflict on whether cloud testing starts on Free or Start-Up, so confirm before you rely on it."
  - q: "What happens if I pass my request limit?"
    a: "Readings of the pricing page report a grace period, then overage charges. Two overage rates appear in readings, so confirm the rate that applies to your plan."
  - q: "Which languages does Flagsmith support?"
    a: "Flagsmith offers SDKs for more than 15 languages and frameworks, including TypeScript, Java, .NET, Python, React, and Next.js, for web, mobile, and server apps."
  - q: "Should I confirm Flagsmith prices before I pay?"
    a: "Yes. Official pages conflict on A/B testing on the Free plan, and readings show two overage rates. Confirm plan features and overage at signup."
vendor: Flagsmith
officialUrl: https://www.flagsmith.com
pricing:
  free: true
  from: 40
  currency: USD
platforms: [web, self-hosted]
factsCheckedOn: 2026-12-13
alternatives: [launchdarkly, growthbook, posthog]
kind: tool
---

## Summary

Flagsmith is an open source feature flag and remote config platform. You wrap new code in a flag, then turn that feature on or off from a dashboard without deploying again. You can use the hosted cloud, run it in a private cloud, or self host the open source build on your own servers. A free cloud plan exists for one person, and paid cloud plans start at $40 a month billed yearly.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Feature flags, remote config, segments, and A/B and multivariate testing |
| Vendor | Flagsmith |
| Free plan | Yes, $0 cloud plan with 1 team member and 50,000 requests a month |
| Free limits | One team member on cloud; self hosted open source build is free to run |
| Paid plans from | $40 a month billed yearly, or $45 a month billed monthly |
| Platforms | Web dashboard, self hosted option, SDKs for web, mobile, and server apps |
| Official site | https://www.flagsmith.com |
| Facts checked on | 13 December 2026 |

## What is Flagsmith?

Flagsmith separates releasing code from turning a feature on. Your team can deploy code to production while the new feature stays hidden behind a flag. When you are ready, you flip the flag in the dashboard. If something breaks, you flip it back. No new deploy is needed, and no emergency release has to go out at a bad hour.

A flag can also carry a value, such as text, a number, or JSON, that your app reads while it runs. That is remote config. It lets you change wording, limits, or settings live, which helps mobile apps where store review can delay a fix for days.

You control who sees what. Flags can differ by environment and target single users or segments, such as beta testers. That makes gradual rollouts simple: show a feature to a small group first, watch results, then widen it step by step.

The open source core is a big part of the appeal. You can run Flagsmith as hosted cloud, private cloud, or self hosted on your own servers. Regulated teams often need that choice so flag data and user traits stay inside their own systems. Flagsmith is also a founding member of OpenFeature, which helps teams switch providers without rewriting all their code.

## Features

1. **Feature flags.** Wrap a section of code in a named flag and toggle it per environment, user, or segment. You can release dark code safely and turn it on when ready.
2. **Remote config.** Flags can hold text, number, or JSON values that your app reads at runtime. Change a limit or a message live, with no deploy and no app store wait.
3. **Segments and targeting.** Group users by traits and release features to beta testers, internal staff, or a slice of your user base before everyone else sees them.
4. **A/B and multivariate testing.** Use segments and flag variations to test two or more versions of a feature. Note the plan conflict below before you count on testing on the free cloud plan.
5. **Self hosting and private cloud.** Run the open source build yourself, use a private cloud, or use the hosted cloud. Self hosting keeps data under your control and removes cloud request limits.
6. **SDKs and integrations.** SDKs cover more than 15 languages and frameworks, including TypeScript, Java, .NET, and Python, plus React and Next.js. Flagsmith also integrates with analytics tools rather than forcing its own.

## Use cases

1. **Gradual feature rollouts.** Ship a new checkout to 5 percent of users first. If errors rise, turn it off at once. If all looks well, widen the rollout in steps.
2. **Kill switches.** Put risky or costly features behind a flag. When a third party service fails or costs spike, you can disable the feature in seconds.
3. **Beta programmes.** Give early users a segment and turn new features on for them only. You get real feedback before the wider launch, with a clean way back.
4. **Mobile app control.** Change text, limits, or feature access in a shipped app without waiting for store review. A bad setting can be fixed from the dashboard.
5. **Testing two designs.** Run an A/B test on a signup page or a pricing block. Compare results in your analytics tool, then keep the winner and remove the flag.
6. **Environment control.** Keep a feature on in development and staging while it stays off in production. The same code runs everywhere, and only the flag state differs.
7. **Plan based features.** Turn premium features on for paying users and off for free users. Segments based on user traits make this easy to manage as plans change.
8. **Safer database or service changes.** Gate a new code path behind a flag while you migrate. If the new path misbehaves, flip back to the old path while you investigate.

## Best for

1. **Teams that want open source.** The core platform is open source, so you can read the code, self host it, and avoid being locked in to one vendor.
2. **Regulated or data sensitive teams.** Self hosting and private cloud options suit banks, health, and insurance teams that must control where flag and user data lives.
3. **Small teams watching cost.** Cloud pricing is based on requests, with clear plan prices. Start-Up covers 1,000,000 requests a month for 3 team members.
4. **Solo developers starting out.** The free cloud plan covers 50,000 requests a month for one person, with unlimited flags and environments, so you can learn the workflow for real.

## How to use Flagsmith

1. **Choose how to run it.** Start with the hosted cloud for speed, or self host the open source build with Docker if data control matters from day one.
2. **Create a project and environments.** Set up environments such as development, staging, and production. Each environment gets its own keys and flag states.
3. **Create your first flag.** Name it clearly for the feature it controls. Set its default state per environment, usually off in production.
4. **Add the SDK to your app.** Install the SDK for your language or framework and initialise it with the right environment key. Keep server side keys secret and out of browser code.
5. **Wrap the feature and test both states.** Check the flag in code, then flip it in the dashboard and confirm your app responds. Test the off state as carefully as the on state.

## How to get the best results

1. **Name flags for the feature, not the ticket.** A clear name helps the next person decide if the flag can be removed. Add an owner and a removal date in your own notes.
2. **Remove old flags.** Flags that live forever make code hard to read and test. Once a feature is fully live and stable, delete the flag and the old code path.
3. **Roll out in steps and watch metrics.** Start with staff, then a small segment, then everyone. Watch errors and key numbers at each step, and be ready to flip back.
4. **Keep secrets secret.** Server side keys must never appear in browser or mobile code that users can inspect. Use the client side key where the docs say to.
5. **Watch your request count.** Cloud plans meter API requests. Check usage before a launch or a marketing push, so a traffic spike does not surprise you with overage.

## Prompts to try

Flagsmith is a flag platform, not a chatbot. These prompts work in your AI assistant while you plan flags and rollouts. Remove private data and keys first.

1. **Plan a rollout.** "Plan a gradual rollout for [feature] using feature flags. Include segment sizes, checks at each step, and when to roll back." Good for a launch checklist.
2. **Name and document a flag.** "Suggest a clear flag name and a short description for a flag that controls [feature], including an owner and a removal condition." Good for tidy flag hygiene.
3. **Write flag check code.** "Show how to check a feature flag called [flag name] in [language], with a safe default if the flag service cannot be reached." Good for a first integration.
4. **Audit old flags.** "Given this list of flags with ages and owners, suggest which to remove first and what to check before removal: [paste list]." Good for cleaning up flag debt.

## Pros and cons

**Pros:** Open source and self hosting give real control over data and costs. Cloud pricing is simple and request based, with unlimited flags and environments even on Free. SDK coverage is broad, and OpenFeature support lowers switching costs later. Scheduled flags arrive on Start-Up; governance arrives on Scale-Up.

**Cons:** Free cloud allows only 1 team member, so a team must pay or self host. A busy app can outgrow request limits fast, and overage rates in readings conflict. Official pages also conflict on A/B testing on Free. Analytics need your own tool, and self hosting makes your team own updates, backups, and uptime.

## Pricing

Prices below come from official Flagsmith pages, checked on 13 December 2026. Yearly billing is cheaper than monthly billing. Two conflicts need care. Some official pages say A/B and multivariate testing is included on the Free plan, while the official comparison page lists testing under Start-Up. Readings of the pricing page also show two overage rates, $50 per million extra requests and $7 per 100,000 requests on Start-Up. Confirm testing access and your overage rate at signup before you budget around either.

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0 | 1 team member, 50,000 requests a month, up to 100,000 users in experiments, unlimited flags, environments, identities, and segments |
| Start-Up | $40 a month billed yearly, or $45 monthly | 1,000,000 requests a month, 3 team members, unlimited projects, scheduled flags, two factor authentication, A/B and multivariate testing |
| Scale-Up | $250 a month billed yearly, or $300 monthly | 5,000,000 or more requests a month, 5 team members included and up to 20, SAML and SSO, roles, change requests, and audit logs |
| Enterprise | Custom quote | 20 or more team members, cloud to air gapped hosting, priority support, onboarding, training, and an enterprise SLA |
| Self hosted open source | Free to run | Run the open source build on your own servers; you pay for your own hosting and upkeep |

Pick by team size and request volume together. A solo developer can stay free for a long time, and a team of three will likely land on Start-Up. SSO, roles, or audit logs force the large jump to Scale-Up. If plain flags are all you need, self hosting can cost far less, if someone owns the deployment.

## Responsible use

Use flags to release safely, not to hide behaviour from users or regulators. If a flag changes pricing, data collection, or access, make sure the change is fair and documented. Collect only the user traits you need, keep server side keys secret, and review who can flip production flags. Test the off state of every important flag, so rollback is a real option.

## Flagsmith vs alternatives

**LaunchDarkly** is the best known feature flag platform and offers a deep hosted feature set with built in analytics. Flagsmith counters with open source, self hosting, and lower, request based cloud prices. If data control or price matters most, Flagsmith deserves a close look.

**GrowthBook** combines feature flags with experimentation and is also open source. It suits teams where running and analysing tests is the main job. Flagsmith suits teams whose main job is flag control, remote config, and flexible hosting.

**PostHog** is a product analytics platform that also offers feature flags. It suits teams that want analytics, session replay, and flags in one tool. Flagsmith is more focused on flags and config, with analytics left to tools you already use.

### Compare at a glance

| Feature | Flagsmith | LaunchDarkly | GrowthBook | PostHog |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 50,000 requests a month, 1 team member | Check official site | Check official site | Check official site |
| Paid plans from | $40 a month billed yearly | Check official site | Check official site | Check official site |
| Open source | Yes, core platform | Check official site | Check official site | Check official site |
| Self hosting | Yes, plus private cloud | Check official site | Check official site | Check official site |
| Best for | Flags and remote config with hosting choice | Deep hosted feature management | Flags plus experimentation | Analytics with flags included |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For tours and setup guides, use https://www.flagsmith.com and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, paid prices, self hosting, feature flags, remote config, A/B testing, request limits, SDK languages, and confirming prices before you pay.

## Source

Facts and prices checked on 13 December 2026 against official Flagsmith pages, including the Flagsmith comparison and blog pages, and the Flagsmith GitHub readme for self hosting and SDK details. Official pages conflict on A/B testing on the Free plan, and readings show two overage rates, so confirm both at signup. Official site: https://www.flagsmith.com
