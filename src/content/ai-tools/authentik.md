---
id: AIT-1245
title: authentik
slug: authentik
description: "authentik is an open source identity provider you self host for single sign on, MFA and access policies. Free core, Enterprise from $5 a user."
category: ai-security-tools
subcategory: Identity and Access Management
topics: [identity, single-sign-on, mfa, access-management]
entities: [authentik, authentik-security]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is authentik free?"
    a: "Yes. The Open Source edition is free forever. It covers core identity and access management with no user limits."
  - q: "Is authentik hosted for you?"
    a: "No. There is no hosted version. You self host authentik on your own infrastructure, including on the paid editions."
  - q: "Is authentik an AI chatbot?"
    a: "No. authentik is an identity provider for sign in and access control. It is not an AI chatbot and it does not chat with users."
  - q: "What sign in standards does authentik support?"
    a: "The core edition supports OIDC, SAML, SCIM, LDAP and RADIUS. That covers modern web sign in and older directory and network setups."
  - q: "Does authentik support multi factor authentication?"
    a: "Yes. Adaptive MFA is part of the core edition, along with access policies you can apply to sign in flows."
  - q: "How much is authentik Enterprise?"
    a: "Enterprise is $5 per internal user per month plus $0.02 per external user per month, billed annually. It is still self hosted."
  - q: "What does Enterprise add?"
    a: "Enterprise adds extra integrations and compliance features. Ticket support is included on subscriptions over $1000 a year."
  - q: "What is Enterprise Plus?"
    a: "Enterprise Plus is priced by invoice. It adds an SLA and volume discounts for larger deployments."
  - q: "What licence does authentik use?"
    a: "The core is MIT licensed. The enterprise directory is under a separate licence, so check the terms before you rely on those parts."
  - q: "Can machines and services use authentik?"
    a: "Yes. Machine to machine service accounts and a full API are part of the core edition, so services can authenticate too."
vendor: Authentik Security
officialUrl: https://goauthentik.io/pricing/
pricing:
  free: true
  from: 5
  currency: USD
platforms: [self-hosted]
factsCheckedOn: 2026-12-12
alternatives: [keycloak, clerk, gauth]
kind: tool
---

## Summary

authentik is an open source identity provider. You run it yourself, on your own servers. It handles sign in, multi factor authentication and access policies for your apps and services. The Open Source edition is free forever, with no user limits. Paid editions add integrations, compliance features and support, but they are still self hosted. There is no hosted version. authentik is not an AI chatbot. It does not answer questions or write text. It controls who can sign in, and under what conditions.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Identity provider for sign in, MFA and access policies |
| Vendor | Authentik Security |
| Hosting | Self hosted only, no hosted version |
| Free plan | Yes, Open Source edition free forever, no user limits |
| Paid plans from | $5 per internal user per month, billed annually |
| Standards | OIDC, SAML, SCIM, LDAP, RADIUS |
| Licence | Core MIT, enterprise directory under a separate licence |
| Official site | https://goauthentik.io/pricing/ |
| Facts checked on | 12 December 2026 |

## What is authentik?

authentik is identity and access management software, often shortened to IAM. An identity provider sits between your users and your applications. Instead of every app holding its own passwords and sign in rules, users sign in once through the identity provider. The provider checks who they are, applies your policies, and then lets them into the apps they are allowed to use.

One account can open many tools. One policy change can tighten sign in everywhere. One disabled account can cut access at once.

authentik does this with open standards. OIDC and SAML cover modern web single sign on. SCIM covers provisioning, which means creating and updating user accounts in connected apps. LDAP and RADIUS cover older directory and network sign in needs. Adaptive MFA adds a second check at sign in, and policies decide when that check applies.

The whole system is self hosted. Your identity data stays on infrastructure you control, and the upkeep is yours. There is no vendor cloud version.

## Features

1. **Single sign on with OIDC and SAML.** Users sign in once and reach connected web apps without a fresh password each time. These are the two main standards modern apps expect from an identity provider.
2. **Provisioning with SCIM.** Accounts can be created, updated and removed in connected apps in a structured way. That keeps app user lists in step with your central directory.
3. **LDAP and RADIUS support.** Older systems and network services that speak these protocols can still use authentik for authentication. You do not need a second system just for legacy tools.
4. **Adaptive MFA and policies.** Multi factor authentication adds a second proof of identity at sign in. Policies let you set the rules for when extra checks apply, so sign in can be stricter where the risk is higher.
5. **Machine to machine service accounts.** Services and automated jobs can authenticate as themselves, not as a person. That keeps automation accountable and separate from human accounts.
6. **Full API with no user limits.** The core edition includes a full API, so you can manage authentik through code. The Open Source edition has no user limits, so growth does not force an upgrade by itself.

## Use cases

1. **One login for internal tools.** A company connects its wiki, dashboard and project tools. Staff sign in once instead of juggling passwords.
2. **Tighter sign in for sensitive apps.** An admin team requires MFA for finance and server tools, while everyday apps stay quick to open. Policies hold that difference in one place.
3. **Fast offboarding.** When someone leaves, their central account is disabled and access to connected apps ends with it.
4. **Keeping user data in house.** A firm with strict data rules self hosts its identity provider. Sign in data never sits in a vendor cloud, because there is no hosted version to use.
5. **Connecting older systems.** A network service that only speaks RADIUS, or an older app that expects LDAP, can still check users against the same central directory.
6. **Automated account provisioning.** New starters get accounts through SCIM. Role changes and departures flow through the same path.
7. **Service authentication.** A backup job or internal service signs in with its own service account. Its access can be limited and reviewed apart from any person.
8. **Customer facing sign in at scale.** External users are priced separately on Enterprise, at a small per user rate. That suits products where many outside users sign in.

## Best for

1. **Teams that want to self host identity.** If running your own infrastructure is normal for you, authentik fits that habit. You keep control of the system and the data.
2. **Open source first organisations.** The core is MIT licensed and free forever. You can read the code, run it without user limits, and pay only if you need the extra edition features.
3. **Mixed estates of new and old apps.** OIDC and SAML cover modern web apps, while LDAP and RADIUS cover older systems. One provider can serve both sides.
4. **Admins who want policy in one place.** MFA rules and access policies live centrally. Changes apply across connected apps instead of being repeated tool by tool.

## How to use authentik

1. **Plan your identity setup first.** List your apps, user groups and which apps need MFA. Decide who is internal and who is external.
2. **Install authentik on your own infrastructure.** There is no hosted version, so you provide the servers and keep them running. Treat it like any critical internal service, with backups and monitoring.
3. **Create users, groups and policies.** Add your people, group them by role, and set sign in policies. Turn on MFA where the risk justifies it, starting with admin and finance access.
4. **Connect your applications.** Link each app with OIDC or SAML. Use SCIM for provisioning, and LDAP or RADIUS where needed. Test with a spare account first.
5. **Roll out in stages and review access.** Start with one low risk app, then add the rest. Review who has access on a regular cycle, and disable accounts promptly when people leave.

## How to get the best results

1. **Start with an inventory, not with settings.** Write down every app, every user group and every sign in rule you need today. A clear list prevents messy policies that nobody understands later.
2. **Use groups, not one off exceptions.** Attach policies to role based groups. Individual exceptions are hard to audit.
3. **Require MFA where it matters most.** Admin panels, finance tools and remote access deserve the extra check first. Adaptive MFA and policies let you be strict there without slowing every sign in.
4. **Test offboarding before you need it.** Disable a test account and confirm access ends in connected apps. Finding a gap during a real departure is too late.
5. **Keep the deployment maintained.** Self hosting means updates, backups and monitoring are your job. Schedule them like any other critical service, because sign in downtime locks everyone out.

## Prompts to try

authentik is not a chatbot, so these prompts are for a separate AI chatbot. Use them to plan your rollout, then check every answer against the official documentation before you act.

1. **Plan the rollout.** "I run a team of 40 people with 8 internal web apps. Draft a step by step plan to move sign in to a self hosted identity provider, with MFA for admin tools." Good for a first project outline.
2. **Write an access policy.** "Draft a plain English access policy for a small company. Cover MFA, admin access, leavers and regular access reviews. Keep it under one page." Good for a starting draft your team can edit.
3. **Compare your options.** "List the questions I should ask when comparing self hosted identity providers. Cover standards, MFA, provisioning, support and total running cost." Good for building a fair checklist.
4. **Prepare a leaver checklist.** "Write a checklist for removing a departing employee from all company apps when sign in is centralised. Include service accounts and shared tools." Good for closing gaps in offboarding.

## Pros and cons

**Pros:** the Open Source edition is free forever with no user limits, and the core is MIT licensed. It covers the main identity standards in one system, including OIDC, SAML, SCIM, LDAP and RADIUS. Adaptive MFA, policies, service accounts and a full API are in the core, not locked behind payment. Self hosting keeps identity data on your own infrastructure.

**Cons:** there is no hosted version, so you carry install, updates, backups and uptime. A failure locks people out of connected apps. Extra integrations and compliance features sit in Enterprise. Ticket support needs a subscription over $1000 a year.

## Pricing

Prices checked 12 December 2026 on the official pricing page. All editions are self hosted.

**Open Source, free forever.** Core identity and access management with OIDC, SAML, SCIM, LDAP, RADIUS, adaptive MFA, policies, machine to machine service accounts and a full API. No user limits.

**Enterprise, $5 per internal user per month plus $0.02 per external user per month, billed annually.** Still self hosted. Adds extra integrations and compliance features. Ticket support is included on subscriptions over $1000 a year.

**Enterprise Plus, priced by invoice.** Adds an SLA and volume discounts. Talk to Authentik Security for a quote based on your deployment size.

Count internal and external users before you estimate a bill. Check the official site before you commit.

## Responsible use

Identity data is sensitive. Protect the authentik deployment itself with strong admin accounts, MFA and careful access to the servers it runs on. Back it up, test restoring those backups, and keep the software updated.

Only collect the user data you need. Review access regularly, remove stale accounts, and never share admin credentials. Give service accounts narrow permissions.

If you use a chatbot to help plan policies or documentation, do not paste real passwords, tokens or private user data into it. Keep secrets in your own systems.

## authentik vs alternatives

**Keycloak** is the other well known open source identity provider. The right pick depends on your apps and which system your admins run well.

**Clerk** is aimed at developers adding sign in to a product. Compare hosting model, pricing shape and how much you want to own.

**GAuth** is a lighter option. If you need full identity management, check whether it covers your standards and policy needs.

### Compare at a glance

| Feature | authentik | Keycloak | Clerk | GAuth |
| --- | --- | --- | --- | --- |
| Hosting | Self hosted only | Check official site | Check official site | Check official site |
| Free edition | Yes, free forever | Check official site | Check official site | Check official site |
| Paid plans from | $5 per internal user per month | Check official site | Check official site | Check official site |
| Standards | OIDC, SAML, SCIM, LDAP, RADIUS | Check official site | Check official site | Check official site |
| MFA | Adaptive MFA in core | Check official site | Check official site | Check official site |

Rival prices change often, so check the official site for each tool before you decide.

## Watch

No verified video is listed for this page. Start with the official site and its documentation instead: [authentik official pricing page](https://goauthentik.io/pricing/).

## Frequently asked questions

The ten questions and answers for this page are rendered from the frontmatter by the template. They cover the free edition, self hosting, standards, MFA, Enterprise pricing, licensing and service accounts.

## Source

Facts and prices checked 12 December 2026 against the official authentik pricing page: https://goauthentik.io/pricing/
