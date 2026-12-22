---
id: AIT-2390
title: Stytch
slug: stytch
description: "Stytch adds passwordless login, SSO, SCIM and roles to web and mobile apps. Free for 10,000 monthly active users, then pay as you go."
category: ai-coding-tools
subcategory: Authentication Platforms
topics: [authentication, passwordless, sso, scim, passkeys, developer-tools, identity]
entities: [stytch, twilio, kinde, auth0, clerk, oauth, saml, oidc, mcp]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
factsCheckedOn: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: Is Stytch free?
    a: "Yes, within limits. Pay as you go starts at $0 per month and includes 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections and 1,000 M2M tokens. Usage past those limits is billed."
  - q: What does Stytch do?
    a: "Stytch is an authentication and authorization platform for developers. It adds login, sessions, organizations, SSO, SCIM provisioning and role based access control to web and mobile apps through APIs and SDKs."
  - q: Which login methods does Stytch support?
    a: "Stytch supports magic links, one-time passcodes, OAuth social login, passkeys and WebAuthn, passwords and mobile biometrics. Business apps can also use SAML SSO and OIDC SSO."
  - q: Does Stytch support B2B apps with organizations?
    a: "Yes. Stytch has built-in multi-tenancy with unlimited organizations on the pricing page checked here. It also offers organization level auth policies, SCIM provisioning and just-in-time provisioning controls."
  - q: How much does Stytch cost past the free limits?
    a: "Extra SSO or SCIM connections cost $125 per connection and extra device fingerprints cost $0.005 each, checked on 13 December 2026. The official pricing page did not print a single per user overage rate in the text checked, so use its estimator before you budget."
  - q: What does the Enterprise plan add?
    a: "Enterprise has custom pricing. The official page lists discounted rates, unlimited SSO or SCIM connections, a 99.99% uptime SLA, HIPAA and BAA support, migration support and a private support Slack channel."
  - q: Can Stytch authenticate AI agents?
    a: "Yes. The free allowance counts monthly active users and AI agents together. Stytch Connected Apps also helps an app act as an OAuth provider for AI agents and MCP servers with scoped access."
  - q: Is Stytch part of Twilio?
    a: "Yes. Stytch says it is now part of Twilio. Its announcement said there were no immediate changes to contracts, pricing, SDKs, API keys or integrations."
  - q: Does Stytch help with fraud and bots?
    a: "Yes, as optional add-ons. The pricing page lists device fingerprinting, bot detection, an invisible CAPTCHA, intelligent rate limiting and customizable authorization verdicts. The first 10,000 fingerprints are included."
  - q: Do I need to build my own login screens?
    a: "Not always. Stytch offers prebuilt UI components and headless options through its SDKs. Customizable branding and email customization cost a $99 fixed fee on the pricing page checked here."
vendor: "Stytch, part of Twilio"
officialUrl: https://stytch.com
pricing:
  free: true
  currency: USD
platforms: [web, ios, android]
alternatives: [kinde, auth0, clerk]
kind: tool
---

## Summary

Stytch adds passwordless login, social login, passkeys, sessions, organizations, single sign-on and provisioning to web and mobile apps. It serves consumer apps and business apps where each customer is an organization. Pay as you go starts at $0 per month, with 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections and 1,000 M2M tokens free. Past those limits you pay for use. Enterprise is custom.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Authentication and authorization platform with APIs and SDKs |
| Vendor | Stytch, now part of Twilio |
| Price | Pay as you go from $0 per month. Enterprise is custom priced |
| Free allowance | 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections, 1,000 M2M tokens |
| Login methods | Magic links, one-time passcodes, OAuth, passkeys, passwords, mobile biometrics, SAML SSO and OIDC SSO |
| AI agent support | Connected Apps for OAuth access by AI agents and MCP servers |
| Platforms | Web, iOS and Android apps through SDKs and APIs |
| Official site | https://stytch.com |
| Facts checked on | 13 December 2026 |

## What is Stytch?

Authentication sounds simple until real users arrive. People forget passwords and expect social sign-in. Business customers ask for single sign-on and automatic provisioning, so leavers lose access without manual work. Together these requests become a large project beside your main product.

Stytch sells that project as a hosted platform. Your app calls its APIs and SDKs instead of storing passwords and sessions itself. Consumer authentication serves apps where people sign up as individuals. Multi-tenant authentication serves business software where users belong to organizations. Both share one platform, so a product can start simple and add organization features later.

The consumer side covers magic links, one-time passcodes, OAuth social login, passkeys, passwords and mobile biometrics. The business side adds SAML and OIDC single sign-on, SCIM provisioning, role based access control and organization level auth policies. Just-in-time provisioning can place a new user into the right organization by email domain or SSO connection.

AI agents now act inside apps for people. The pricing page counts monthly active users and AI agents in the same free allowance. Connected Apps lets your app become an OAuth provider, so agents and MCP servers connect with scoped permissions instead of a shared password or broad API key.

Stytch is now part of Twilio, with no immediate changes to contracts, pricing, SDKs or API keys announced. The trade is plain. A vendor holds identity data and sits in every sign-in path. In return you avoid securing passwords, sessions, SSO and provisioning yourself.

## Features

1. **Passwordless login.** Magic links, one-time passcodes, passkeys and mobile biometrics remove passwords to forget or reuse.
2. **Social login and passwords.** OAuth providers sit beside passwords, so users pick what they trust.
3. **Organizations.** Unlimited organizations, organization level auth policies and built-in multi-tenancy for business apps.
4. **SSO and SCIM.** SAML and OIDC single sign-on plus SCIM provisioning, deprovisioning and automatic role management.
5. **Roles and tokens.** Role based access control, sessions and M2M tokens control what users, services and agents may do.
6. **Fraud and agent tools.** Optional fingerprinting, bot detection and rate limiting, plus Connected Apps for scoped agent OAuth access.

## Use cases

1. **Launching a consumer app.** Add magic links, passkeys and social login in days instead of building password reset flows and session security yourself.
2. **Selling software to businesses.** Give each customer an organization with its own members, roles and allowed login methods from the start.
3. **Passing an enterprise security review.** Offer SAML or OIDC SSO and SCIM provisioning when a large customer makes them a condition of purchase.
4. **Removing leavers fast.** SCIM deprovisioning cuts access when a customer removes a staff member from their identity provider.
5. **Cutting password support tickets.** Passwordless methods remove most forgotten password emails and the reset flow abuse that comes with them.
6. **Protecting sign-up from bots.** Device fingerprints, bot detection and rate limiting help spot fake account creation before it pollutes your data.
7. **Letting services talk safely.** Machine to machine tokens give backend jobs and integrations their own scoped credentials instead of a shared secret.
8. **Opening your app to AI agents.** Connected Apps lets agents connect through OAuth with limited permissions that users can review and revoke.

## Best for

1. **Developers who want auth off their plate.** APIs, SDKs and prebuilt UI components cover login, sessions and organizations without a home grown system.
2. **Business software with enterprise buyers.** SSO, SCIM, roles and organization policies answer the questions large customers ask early.
3. **Apps moving away from passwords.** Passkeys, magic links and one-time passcodes give users modern options while passwords remain available.
4. **Products adding AI agent access.** Agent ready OAuth and MCP support fit apps that expect agents to act for users with scoped permission.

## How to use Stytch

1. **Create a project.** Start at https://stytch.com and choose the consumer or multi-tenant shape.
2. **Pick login methods.** Turn on only what users need. Fewer methods means less to test.
3. **Add the SDK or API.** Use prebuilt components for speed or headless options for control. Keep secret keys server side.
4. **Model organizations early.** Decide customer organizations and roles before real users arrive.
5. **Test hard paths.** Try recovery, SSO, SCIM changes and session expiry before launch.

## How to get the best results

1. **Measure free usage.** Watch monthly active users so overage never surprises you.
2. **Use the estimator.** Model users, connections and tokens before you promise a budget.
3. **Add a passkey fallback.** Keep a one-time passcode path for device changes and recovery.
4. **Scope tokens tightly.** Grant the least access that works for roles, services and agents.
5. **Plan the exit.** Ask about data export and migration help before you commit.

## Prompts to try

Stytch has no chat box for end users, so these are briefs for an AI coding assistant helping you integrate it. Review every suggestion against the official docs before you ship.

1. **Plan the integration.** "We are adding Stytch to a [framework] app for [consumer or business] users. List the login methods we need, the SDK pieces involved and the server side checks for each session. Flag anything that must never run in the browser."
2. **Design organizations and roles.** "Design an organization and role model for [product] where customers have [admin, member and viewer] style roles. Show how SSO and SCIM provisioning should create, update and remove members."
3. **Review token scope.** "Read this Stytch integration code for [feature]. List every token and permission it uses, name any scope wider than the feature needs and suggest the narrowest fix."
4. **Prepare an agent access flow.** "Plan a Connected Apps flow so an AI agent can [task] for a signed-in user of [product]. Define the scopes, the consent screen wording and how the user revokes access."

## Pros and cons

| Pros | Cons |
| --- | --- |
| Generous free allowance with 10,000 monthly active users and AI agents | Per user overage pricing was not printed as one clear rate on the page checked |
| Consumer and business auth in one platform, including organizations | A hosted vendor sits in every sign-in path and holds identity data |
| 5 SSO or SCIM connections included before you pay | Extra SSO or SCIM connections cost $125 each, which adds up across many enterprise customers |
| Passkeys, magic links, one-time passcodes and social login together | Fraud and risk tools are optional add-ons, so protection can cost extra |
| Agent ready OAuth and MCP support through Connected Apps | Branding and email customization cost a $99 fixed fee |
| No feature gating claim on the pricing page, with pay as you go growth | Enterprise needs such as HIPAA support and the top SLA sit behind custom pricing |

## Pricing

Pay as you go starts at $0 per month with no feature gating claimed. The free allowance covers 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections, 1,000 M2M tokens and 10,000 fingerprints. Past those limits you pay for use. Prices checked 13 December 2026.

| Plan | Price | What you get | Main limits |
| --- | --- | --- | --- |
| Pay as you go | From $0 per month | Full auth and authorization features, unlimited organizations, 10,000 monthly active users and AI agents, 5 SSO or SCIM connections and 1,000 M2M tokens | Usage past the free allowance is billed. Extra connections cost $125 each and extra fingerprints cost $0.005 each |
| Branding add-on | $99 fixed fee | Full email customization and removal of Stytch branding | A separate fixed fee, not part of the $0 base price |
| Enterprise | Custom pricing | Discounted rates, unlimited SSO or SCIM connections, 99.99% uptime SLA, HIPAA and BAA support, migration support and a private support Slack channel | Price needs a sales conversation. Check the quote against your expected usage |

Two warnings belong here. The pricing page text checked did not state a single per user price past 10,000 monthly active users. It offers an estimator instead, so run your numbers and get the rate in writing if your budget depends on it. Connection costs also grow with enterprise customers, at $125 per extra connection. SMS and WhatsApp costs can apply to passcode flows too.

## Responsible use

Login data is highly sensitive. Collect only fields you need and never ship secret keys in browser or mobile code. Keep agent scopes narrow, show plain consent wording and make revocation easy. Test account recovery as carefully as sign-in. Confirm compliance needs such as HIPAA support in writing before launch, since the pricing page places it on Enterprise.

## Stytch vs alternatives

**Kinde** also targets developers who want hosted authentication with organizations and roles. Compare free allowances and SSO connection pricing before you choose.

**Auth0** is the long established name in hosted identity. Teams with Auth0 experience may value familiarity. New projects should compare total cost at their expected user count.

**Clerk** is known for polished prebuilt sign-in components. Test it beside Stytch if interface quality matters most. Choose Stytch for a close look when enterprise provisioning and agent access matter more.

### Compare at a glance

| Feature | Stytch | Kinde | Auth0 | Clerk |
| --- | --- | --- | --- | --- |
| Main job | Consumer and B2B authentication platform | Check official site | Check official site | Check official site |
| Price | Pay as you go from $0 per month, Enterprise custom | Check official site | Check official site | Check official site |
| Free allowance | 10,000 monthly active users and AI agents | Check official site | Check official site | Check official site |
| SSO and SCIM | 5 connections included, then $125 per connection | Check official site | Check official site | Check official site |
| Passwordless methods | Magic links, one-time passcodes, passkeys, biometrics | Check official site | Check official site | Check official site |
| AI agent access | Connected Apps with OAuth and MCP support | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you buy.

## Watch

No video is linked here, because no current official video was verified for this page. Start with the official site instead: [Stytch official site](https://stytch.com)

## Frequently asked questions

### Is Stytch free?

Yes, within limits. Pay as you go starts at $0 per month and includes 10,000 monthly active users and AI agents, unlimited organizations, 5 SSO or SCIM connections and 1,000 M2M tokens. Usage past those limits is billed.

### What does Stytch do?

Stytch is an authentication and authorization platform for developers. It adds login, sessions, organizations, SSO, SCIM provisioning and role based access control to web and mobile apps through APIs and SDKs.

### Which login methods does Stytch support?

Stytch supports magic links, one-time passcodes, OAuth social login, passkeys and WebAuthn, passwords and mobile biometrics. Business apps can also use SAML SSO and OIDC SSO.

### Does Stytch support B2B apps with organizations?

Yes. Stytch has built-in multi-tenancy with unlimited organizations on the pricing page checked here. It also offers organization level auth policies, SCIM provisioning and just-in-time provisioning controls.

### How much does Stytch cost past the free limits?

Extra SSO or SCIM connections cost $125 per connection and extra device fingerprints cost $0.005 each, checked on 13 December 2026. The official pricing page did not print a single per user overage rate in the text checked, so use its estimator before you budget.

### What does the Enterprise plan add?

Enterprise has custom pricing. The official page lists discounted rates, unlimited SSO or SCIM connections, a 99.99% uptime SLA, HIPAA and BAA support, migration support and a private support Slack channel.

### Can Stytch authenticate AI agents?

Yes. The free allowance counts monthly active users and AI agents together. Stytch Connected Apps also helps an app act as an OAuth provider for AI agents and MCP servers with scoped access.

### Is Stytch part of Twilio?

Yes. Stytch says it is now part of Twilio. Its announcement said there were no immediate changes to contracts, pricing, SDKs, API keys or integrations.

### Does Stytch help with fraud and bots?

Yes, as optional add-ons. The pricing page lists device fingerprinting, bot detection, an invisible CAPTCHA, intelligent rate limiting and customizable authorization verdicts. The first 10,000 fingerprints are included.

### Do I need to build my own login screens?

Not always. Stytch offers prebuilt UI components and headless options through its SDKs. Customizable branding and email customization cost a $99 fixed fee on the pricing page checked here.

## Source

Facts checked 13 December 2026 against the official Stytch site, including its pricing page at https://stytch.com/pricing and its authentication documentation. Official site: https://stytch.com Check it again for current prices before you build or buy.
