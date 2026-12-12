---
id: AIT-1166
title: Clerk
slug: clerk
description: "Clerk adds sign up, sign in and user accounts to your app with ready made screens. Free plan available, paid plans from $20 a month."
category: ai-coding-tools
subcategory: Authentication
topics: [authentication, users, saas, login]
entities: [clerk]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Clerk free?"
    a: "Yes. Hobby is free up to 50,000 monthly retained users per app, with unlimited applications and no credit card."
  - q: "How much is Clerk Pro?"
    a: "Pro is $20 a month billed yearly or $25 billed monthly, in December 2026 readings of the official pricing page."
  - q: "What is a monthly retained user?"
    a: "A user who returns at least 24 hours after signing up. Users who never return do not count toward your bill."
  - q: "Does Clerk support social login?"
    a: "Yes. Users can sign in with providers such as Google and GitHub, within the limits of your plan."
  - q: "Does free Clerk include multi factor authentication?"
    a: "No. Multi factor authentication and passkeys are Pro features."
  - q: "Can Clerk handle teams and companies?"
    a: "Yes. Organizations give each company its own members, roles and invitations."
  - q: "Can I remove Clerk branding?"
    a: "Yes, on Pro and above. Hobby keeps Clerk branding on account screens."
  - q: "Does Clerk work with mobile apps?"
    a: "Yes. Clerk supports web and mobile frameworks, so users keep one account across platforms."
  - q: "What happens past 50,000 retained users on Hobby?"
    a: "You need to upgrade to a paid plan. On Pro, extra retained users are billed per user in volume bands."
  - q: "Is Clerk an AI tool?"
    a: "No. Clerk is account infrastructure for developers. It is useful inside AI apps, but it does not generate content."
vendor: Clerk
officialUrl: https://clerk.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, ios, android, api]
factsCheckedOn: 2026-12-12
alternatives: [firebase, supabase, mojoauth]
kind: tool
---

## Summary

Clerk is a user account service for web and mobile apps. Yes, Hobby free up to 50,000 monthly retained users per app, no card. Paid plans start at $20 a month Pro billed yearly, $25 monthly. This page explains what it does, who it fits, what the free plan really includes, and what to check before you pay. Facts were checked on 12 December 2026 against the official site and December 2026 readings of official pricing pages. Prices and limits change, so confirm current terms on the official site before you commit money or move important work.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Authentication |
| Vendor | Clerk |
| Free plan | Yes, Hobby free up to 50,000 monthly retained users per app, no card |
| Paid plans from | $20 a month Pro billed yearly, $25 monthly |
| Category | ai-coding-tools |
| Official site | https://clerk.com |
| Facts checked on | 12 December 2026 |

## What is Clerk?

Clerk is a user account service for web and mobile apps. Instead of building sign up forms, password resets, social login buttons and profile pages yourself, you add Clerk components to your app and let Clerk handle the account system. It covers sign up and sign in, user profiles, organizations for teams, and billing features for paid products. Clerk is not an AI chatbot. It is developer infrastructure that saves weeks of account work and reduces the risk of home made login code.

Clerk bills on monthly retained users. A user counts when they return at least 24 hours after signing up. People who sign up and never return do not count, which Clerk calls First Day Free. Read that definition before you compare prices with services that count monthly active users.

Like every tool in this directory, Clerk should be judged on the job in front of you, not on a feature list. Start with the free plan, run one real task from beginning to end, and note where you hit a limit. That short test tells you more than any review. If the free plan covers your normal week, there is no rush to pay. If you hit the same limit again and again, the paid plan may be worth it, and you will know exactly which limit you are paying to remove.

## Features

1. **Ready made account screens.** Sign up, sign in and user profile components that you drop into your app and style to match your brand.
2. **Social login.** Let users sign in with providers such as Google and GitHub without building each integration yourself.
3. **Organizations.** Team and company accounts with roles and invitations, useful for business software where one customer has many users.
4. **User management dashboard.** See users, sessions and organizations in one place, and help a locked out customer without touching your database.
5. **Security protections.** Brute force prevention and basic protections such as captcha challenges and device checks are included in all plans.
6. **APIs and webhooks.** Sync user changes to your own database and trigger actions when users sign up, join an organization or change plans.

## Use cases

1. **A new SaaS product.** Launch with working accounts on day one and spend your time on the product itself.
2. **A paid community or course.** Gate content behind sign in and paid plans without building membership logic.
3. **A business tool with teams.** Use organizations so each company manages its own members and roles.
4. **A mobile app.** Add the same account system to web and mobile so users keep one login.
5. **An AI app with credits.** Tie usage limits and paid tiers to a real user account from the start.
6. **A marketplace.** Separate buyer and seller accounts with roles and permissions.
7. **An internal tool.** Limit access to staff accounts and remove people quickly when they leave.
8. **A prototype for investors.** Show a real sign up flow instead of a fake demo login.

## Best for

1. **Solo founders.** The free Hobby plan covers up to 50,000 retained users per app, which is far beyond most early products.
2. **Small development teams.** Ready made screens and a dashboard remove a whole class of login bugs.
3. **Business software builders.** Organizations, roles and enterprise connections are built in rather than bolted on.
4. **AI app makers.** Accounts, billing and usage limits pair well with credit based AI features.

## How to use Clerk

1. **Create a free account.** Sign up on the official site. Hobby needs no credit card.
2. **Create an application.** Name your app in the Clerk dashboard and choose the sign in methods you want to offer.
3. **Add the keys to your project.** Copy the publishable and secret keys into environment variables. Keep the secret key on the server only.
4. **Add the components.** Install the Clerk package for your framework and place the sign in, sign up and user button components.
5. **Protect your pages.** Mark private routes as signed in only, then test sign up, sign in, sign out and password reset as a real user.

## How to get the best results

1. **Test the full account journey.** Sign up, verify email, reset password, invite a teammate and delete an account before launch. Login bugs lose users fast.
2. **Plan organizations early.** If customers will have teams, model organizations from the start. Adding them later is harder.
3. **Keep your own user record in sync.** Use webhooks to copy user changes into your database so your app data stays correct.
4. **Read the retained user definition.** Your bill depends on users who return after the first day, not raw sign ups. Model costs with that rule.
5. **Turn on stronger security for paid plans.** Multi factor authentication and passkeys sit on Pro. Offer them when your users hold sensitive data.

## Prompts to try

These four prompts are ready to paste into an AI assistant to plan your setup. Replace the bracketed parts with your own details, and check the answer against the official documentation before you act on it.

1. **Plan account roles.** "My app has owners, admins and members in each company. Design the roles and permissions and list what each role can do."
2. **Write onboarding copy.** "Write short sign up page copy for a invoicing tool for freelancers. Friendly tone, under 60 words."
3. **Debug a login flow.** "Users sign in but get sent back to the login page. List the most common causes in a Next.js app using an auth provider."
4. **Model auth costs.** "Explain how monthly retained user pricing works and estimate the bill at 60,000 retained users if the first 50,000 are included."

## Pros and cons

**Pros:** a very generous free plan, polished ready made screens, organizations built in, and pricing that ignores users who never return.

**Cons:** multi factor authentication, passkeys and removing Clerk branding need Pro. Costs can grow with retained users and add ons such as enhanced B2B authentication. You also depend on a third party for a core part of your product, so plan how you would export users if you ever move.

## Pricing

Prices in US dollars, checked 12 December 2026. Confirm current prices on the official site before you pay, because vendors change plans and promotions change displayed figures.

- **Hobby, free.** Up to 50,000 monthly retained users per app, unlimited applications, up to 3 dashboard seats, custom domain, fixed 7 day session lifetime, no credit card required.
- **Pro, $20 a month billed yearly or $25 monthly.** Everything in Hobby plus multi factor authentication, passkeys, remove Clerk branding, custom session length and one enterprise connection. Extra retained users cost $0.02 each in the first band past 50,000.
- **Business, $250 a month billed yearly or $300 monthly.** More dashboard seats, compliance features and priority support. Enterprise is custom and billed annually. Add ons such as enhanced B2B authentication cost extra.

## Responsible use

Never put your Clerk secret key in browser code or public repositories. Tell users plainly what account data you collect and why. Offer account deletion and honor it. If your app holds sensitive data, turn on multi factor authentication and review who on your team can see user records in the dashboard.

## Clerk vs alternatives

**Firebase.** Firebase Authentication is part of Google Firebase, with a broad backend platform around it. Clerk focuses only on accounts and gives more polished ready made screens and organizations.

**Supabase.** Supabase Auth comes with a Postgres database and storage. Choose Supabase for an all in one backend. Choose Clerk if accounts are the main problem you want solved.

**MojoAuth.** MojoAuth focuses on passwordless login such as magic links and one time codes. Clerk covers a wider account system with organizations and billing.

### Compare at a glance

| Feature | Clerk | Firebase | Supabase | MojoAuth |
|---|---|---|---|---|
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $20 a month Pro billed yearly, $25 monthly | Check official site | Check official site | Check official site |
| Best for | Solo founders | See comparison above | See comparison above | See comparison above |

Prices checked 12 December 2026. Rival prices are marked check official site rather than guessed, because they change often.

## Watch: Clerk in action

No verified video is listed here, because a video length could not be verified for this page. Start with the official site and documentation at https://clerk.com, and use the free plan for a hands on test. That is a better guide than an old tutorial, because plans and screens change.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, paid pricing, limits, and how Clerk compares with alternatives.

## Source

Facts and prices checked 12 December 2026 against the official site and December 2026 readings of official pricing pages. Re-check before publishing or paying: https://clerk.com
