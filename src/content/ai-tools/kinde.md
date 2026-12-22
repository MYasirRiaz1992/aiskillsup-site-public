---
id: AIT-2266
title: Kinde
slug: kinde
description: "Kinde is an authentication and user management platform for SaaS apps, with organizations, SSO, billing and feature flags. Free, paid from $25 a month."
category: ai-coding-tools
subcategory: Authentication Platforms
topics: [authentication, user management, sso, billing, feature flags]
entities: [kinde, clerk, auth0, workos]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Kinde free to use?"
    a: "Yes. The Free plan costs $0 and includes 10,500 monthly active users, 5 organizations, 10 feature flags, a custom domain and 10 SMS messages, based on pricing checked on 13 December 2026."
  - q: "How much does Kinde cost?"
    a: "Paid plans start with Pro at $25 a month plus $0.0175 for each extra monthly active user. Plus is $75 a month and Scale is $250 a month, before usage charges, SMS costs and billing fees."
  - q: "Is Kinde an AI tool?"
    a: "No. Kinde is not built around AI. It is an authentication and user management platform that developers add to web apps and SaaS products, with billing and feature flags included."
  - q: "What sign in methods does Kinde support?"
    a: "Kinde supports email and password, passwordless sign in, phone, social sign in and multi factor authentication. Passkeys are available on paid plans, not on the Free plan."
  - q: "Does Kinde support organizations for B2B apps?"
    a: "Yes. Organizations let one user belong to a company or team workspace inside your product. The Free plan includes 5 organizations, and higher plans suit products with more business customers."
  - q: "Does Kinde support enterprise SSO?"
    a: "Yes. Kinde supports enterprise single sign on with SAML. Free and Pro include 1 SSO connection, while Plus and Scale include unlimited SSO connections."
  - q: "Does Kinde include billing and feature flags?"
    a: "Yes. Billing and feature flags are bundled with authentication. Kinde charges a billing platform fee on customer transactions made through Kinde billing, from 0.7 percent on Free and Pro down to 0.5 percent on Scale."
  - q: "What extra costs should I expect with Kinde?"
    a: "Expect charges beyond the base price. Extra monthly active users cost extra, SMS messages cost 7 cents each on paid plans, and Kinde billing adds a platform fee to customer transactions."
  - q: "Which Kinde plan includes SCIM?"
    a: "SCIM is only on the Scale plan, which costs $250 a month plus usage. Scale includes 3 SCIM directories, so teams that need directory sync should budget for that tier."
  - q: "Can I move away from Kinde later?"
    a: "Plan carefully before you commit. User identities, passwords, organizations and sign in settings create migration lock in, so moving to another provider later can take real engineering time."
vendor: Kinde
officialUrl: https://kinde.com
pricing:
  free: true
  from: 25
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [clerk, auth0, workos]
kind: tool
---

## Summary

Kinde is an authentication and user management platform for SaaS products and web apps. It handles sign up, sign in, organizations, enterprise SSO, billing and feature flags in one service, so a small team does not have to build those parts from scratch. It is not an AI product at its core. Developers building AI apps still need safe user accounts, which is why it sits here. The Free plan includes 10,500 monthly active users. Paid plans start at $25 a month, plus usage, SMS and billing fees.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Authentication, user management, organizations, billing and feature flags |
| Vendor | Kinde |
| Free plan | Yes, $0 with 10,500 monthly active users included |
| Paid plans from | $25 a month for Pro, plus usage charges |
| Sign in methods | Email and password, passwordless, phone, social, passkeys on paid plans, MFA |
| Enterprise SSO | SAML, 1 connection on Free and Pro, unlimited on Plus and Scale |
| Platforms | Web |
| Official site | https://kinde.com |
| Facts checked on | 13 December 2026 |

## What is Kinde?

Kinde is a hosted identity service. Instead of storing passwords, building password reset emails, adding social sign in and wiring up company workspaces yourself, you connect your app to Kinde and let it manage users for you. Your product keeps its own features and data. Kinde looks after who can sign in, which organization they belong to, and what they are allowed to access.

That matters most for SaaS products. A business product often needs teams, roles, invites and enterprise sign in through a customer identity provider. Kinde builds those pieces in through organizations and SAML SSO. It also bundles billing and feature flags, two parts many SaaS teams need soon after launch. One vendor can mean fewer integrations to maintain.

Be clear about what Kinde is not. It will not write code or generate content. If your app uses AI, Kinde protects access to it and can help you charge for plans and release features to selected users. Judge it as developer infrastructure, on security, pricing and how hard it would be to leave.

## Features

1. **Many sign in methods.** Kinde supports email and password, passwordless sign in, phone sign in and social sign in. Passkeys are supported on paid plans.
2. **Multi factor authentication.** MFA adds a second check beyond a password, which lowers the damage if a password leaks.
3. **Organizations for B2B products.** Organizations model companies, teams and workspaces inside one product. Your app can scope data, roles and billing to that group. The Free plan includes 5 organizations.
4. **Enterprise SSO with SAML.** Business customers can sign in through their own identity provider. Free and Pro include 1 SSO connection. Plus and Scale include unlimited SSO connections.
5. **Billing built in.** Kinde billing lets you charge customers through the same platform that manages their accounts. The platform fee is 0.7 percent on Free and Pro, 0.6 percent on Plus and 0.5 percent on Scale, charged on customer transactions through Kinde billing.
6. **Feature flags.** Flags let you release a feature to some users before everyone else, or turn a broken feature off fast. The Free plan includes 10 flags. API keys arrive on Pro for backend automation.

## Use cases

1. **Launching a SaaS product fast.** A solo founder adds sign up, sign in, password reset and a custom domain without building an identity system first.
2. **Adding team workspaces.** A project tool lets each customer company have its own organization, members and shared data.
3. **Selling to enterprise customers.** A vendor offers SAML SSO so a large customer can enforce its own sign in rules and offboarding process.
4. **Charging for plans.** A small AI app uses Kinde billing to sell monthly plans and tie paid access to the user account.
5. **Releasing features in stages.** A team shows a new dashboard to a few organizations first, watches for problems, then opens it to everyone.
6. **Offering passwordless sign in.** A consumer app lets users sign in by email or phone code instead of remembering another password.
7. **Securing admin access.** A company turns on MFA for staff and customer admins, so one leaked password is not enough to get in.
8. **Replacing home grown auth.** A growing product moves away from its own password tables and reset flows to a managed service with clearer controls.

## Best for

1. **SaaS founders and small teams.** The Free plan covers 10,500 monthly active users, which is enough to launch and learn before auth becomes a monthly bill.
2. **B2B products.** Organizations, SAML SSO and, on Scale, SCIM directory sync match how business customers expect accounts to work.
3. **Teams that want fewer vendors.** Auth, billing and feature flags in one platform can cut integration work for a lean team.
4. **Developers who value speed.** Hosted sign in pages and managed user records save weeks compared with building and securing auth alone.

## How to use Kinde

1. **Create a Kinde account and an application.** Start on the Free plan. Set your custom domain and note the keys Kinde gives you.
2. **Choose your sign in methods.** Enable only what users need at launch, such as email and password plus one social option. Add other methods later.
3. **Connect your app.** Follow the official guide for your framework, add the redirect addresses, and test sign up, sign in, sign out and password reset.
4. **Set up organizations and roles.** Create the organization flow, invite rules and permission checks. Test with two organizations so data never crosses between them.
5. **Add billing and flags when ready.** Create plans, connect payments, and use flags to release risky features to a small group first. Watch usage and fees weekly.

## How to get the best results

1. **Model organizations before you code.** Decide whether users can join many organizations, who can invite members, and what each role may do.
2. **Test the full account life cycle.** Test invites, removed members, expired sessions, password resets, SSO failures and account deletion before launch.
3. **Watch monthly active users early.** Paid plans charge for each extra user beyond the included amount. Check usage monthly so growth does not surprise you.
4. **Keep sign in choices simple.** Every extra method is another path to test and secure. Add only methods users ask for.
5. **Plan your exit on day one.** Keep your own record of user and organization IDs, and document how identities would move to another provider.

## Prompts to try

Kinde has no chat box, so use these with your coding assistant. Replace the bracketed parts with your details.

1. **Plan the auth model.** "Design an authentication model for a B2B SaaS app called [name]. Users belong to organizations with admin and member roles. List the data we must store ourselves and the checks every request needs." Good before writing code.
2. **Compare total cost.** "Estimate my monthly Kinde cost with [number] monthly active users, [number] SMS messages and [amount] in customer billing on the Pro, Plus and Scale plans. Show base price, usage, SMS and billing fees separately." Good for honest budgeting.
3. **Write a test checklist.** "Write a test checklist for sign up, sign in, password reset, organization invites, member removal, SAML SSO and MFA for a web app. Mark which tests must pass before launch." Good for quality checks.
4. **Plan a migration away.** "List the steps and risks of moving user identities, organizations and billing from Kinde to another provider later. Include password handling, user IDs, downtime and customer communication." Good for avoiding lock in surprises.

## Pros and cons

**Pros:** a large free allowance of 10,500 monthly active users, organizations and SAML SSO included from the start, billing and feature flags bundled in, a custom domain on Free, and passkeys plus API keys from the Pro plan.

**Cons:** Kinde is not an AI tool, so it adds no intelligence to your product. The base price is only part of the bill, because extra users, SMS messages at 7 cents each on paid plans and billing platform fees stack on top. Passkeys are not on the Free plan. SCIM directory sync needs the $250 Scale plan. Prices are described as indicative, so confirm them before you commit. Moving user identities to another provider later can be slow and risky, which is real migration lock in.

## Pricing

Prices below were checked on 13 December 2026 against the official Kinde pricing readings. Kinde describes its prices as indicative, so check the official site before you pay.

| Plan | Base price | Extra monthly active users | Key limits and extras |
| --- | --- | --- | --- |
| Free | $0 a month | Not stated here | 10,500 monthly active users, 5 organizations, 10 feature flags, custom domain, 10 SMS messages, 1 SSO connection |
| Pro | $25 a month | $0.0175 each | Passkeys, API keys, 1 SSO connection |
| Plus | $75 a month | $0.0163 each | Unlimited SSO connections |
| Scale | $250 a month | $0.0151 each | SCIM with 3 directories, unlimited SSO connections |

Two extra charges matter. SMS messages cost 7 cents each on paid plans. Kinde billing takes a platform fee on customer transactions: 0.7 percent on Free and Pro, 0.6 percent on Plus and 0.5 percent on Scale. Kinde can be cheap to start, and Free may carry a young product for a long time. As users, messages and revenue grow, model base price plus usage plus SMS plus billing fees before you choose a tier.

## Responsible use

Collect only the user data you need, explain why you collect it, and give users a clear way to delete their account. Turn on MFA for admins, review who can invite members, and remove access fast when people leave. Never store plain text passwords or share API keys in public code. Test SSO and organization permissions with care, because one wrong check can expose one customer data to another. If you use SMS sign in, offer another method for people who cannot receive texts.

## Kinde vs alternatives

**Clerk** is a close rival for authentication and user management, with a strong focus on developer experience. Compare its organization and billing story against Kinde.

**Auth0** is the long established enterprise identity platform for large companies with complex needs. Compare total cost and setup effort against Kinde.

**WorkOS** focuses on enterprise SSO and directory sync for B2B products, rather than consumer sign in plus billing.

### Compare at a glance

| Feature | Kinde | Clerk | Auth0 | WorkOS |
| --- | --- | --- | --- | --- |
| Main focus | Auth, organizations, billing and flags | Auth and user management | Enterprise identity | Enterprise SSO and directory sync |
| Free plan | Yes, 10,500 monthly active users | Check official site | Check official site | Check official site |
| Paid plans from | $25 a month plus usage | Check official site | Check official site | Check official site |
| Enterprise SSO | SAML, unlimited on Plus and Scale | Check official site | Check official site | Check official site |
| Billing bundled | Yes, with a platform fee | Check official site | Check official site | Check official site |
| Feature flags bundled | Yes | Check official site | Check official site | Check official site |

Check the official site for Clerk, Auth0 and WorkOS prices. Compare the full bill, including extra users, SMS, SSO and billing fees.

## Watch: Kinde in action

Start with the official Kinde site and its product and pricing pages, which show the current plans, sign in methods and setup paths: [Kinde official site](https://kinde.com)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, paid pricing, whether Kinde is an AI tool, sign in methods, organizations, enterprise SSO, billing and feature flags, extra costs, SCIM and migration lock in.

## Source

Facts and prices checked on 13 December 2026 against the official Kinde pricing readings. Kinde calls its prices indicative, so recheck the current plan details before you buy: https://kinde.com
