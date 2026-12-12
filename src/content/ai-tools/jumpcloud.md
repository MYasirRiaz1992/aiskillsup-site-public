---
id: AIT-2147
title: JumpCloud
slug: jumpcloud
description: "JumpCloud is a cloud directory that unifies identity, single sign on, MFA and device management. Packages start at 9 dollars per user each month."
category: ai-security-tools
subcategory: Identity and Device Management
topics: [cloud directory, identity management, device management]
entities: [jumpcloud, active directory, okta]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is JumpCloud free?"
    a: "Not for new accounts. Free use for up to 10 users and 10 devices is kept only for accounts created before 1 February 2024. New accounts get a 30 day trial, then a paid package or product."
  - q: "How much does JumpCloud cost?"
    a: "Packages start at 9 dollars per user per month billed annually for Device Management. The SSO package is 11 dollars and Device Identity Management is 13 dollars. Monthly billing adds 2 dollars per user."
  - q: "What is JumpCloud?"
    a: "JumpCloud is a cloud directory platform that manages user identities, single sign on, multi factor authentication and devices from one console."
  - q: "Can JumpCloud replace Active Directory?"
    a: "It is built to replace or sit beside a local directory such as Active Directory. It supports protocols such as LDAP, RADIUS, SAML and OIDC, and it can work with an existing Active Directory during a move."
  - q: "Which devices can JumpCloud manage?"
    a: "JumpCloud manages Windows, macOS and Linux computers, plus iOS and Android devices, from the same console used for identity and access."
  - q: "Does JumpCloud include single sign on and MFA?"
    a: "Yes, depending on the package or products you buy. The SSO package covers single sign on, MFA access to resources and a password manager."
  - q: "Who is JumpCloud best for?"
    a: "Small and mid size companies, remote teams and managed service providers that want identity and device management in one place instead of separate tools."
  - q: "What are the main limits?"
    a: "There is no free plan for new accounts, pricing is per user so costs grow with headcount, and the full stack of packages and add ons can cost much more than the 9 dollar starting package."
  - q: "How long is the trial?"
    a: "Readings checked on 13 December 2026 describe a 30 day trial of the platform for new accounts. Confirm the trial terms on the official site before you plan a rollout around them."
  - q: "What should I check before buying JumpCloud?"
    a: "Count your users, list the apps and devices you must cover, price the exact package mix, and test enrolment, sign on and offboarding with a small group first."
vendor: JumpCloud
officialUrl: https://jumpcloud.com
pricing:
  free: false
  from: 9
  currency: USD
platforms: [web, windows, macos, linux, ios, android]
factsCheckedOn: 2026-12-13
alternatives: [okta, duo-security, auth0]
kind: tool
---

## Summary

JumpCloud is a cloud directory platform that brings user identity, single sign on, multi factor authentication and device management into one console. It is aimed at companies that want to replace or reduce a local directory such as Active Directory, and at IT teams that are tired of running one tool for accounts, another for app access and a third for laptops. The honest pricing note matters here: there is no free plan for new accounts. Free use for up to 10 users and 10 devices survives only for accounts created before 1 February 2024. New accounts get a 30 day trial, and packages then start at 9 dollars per user per month billed annually.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Cloud directory with identity, access and device management |
| Vendor | JumpCloud |
| Free plan | No free plan for new accounts. Older accounts from before 1 February 2024 keep free use up to 10 users and 10 devices |
| Trial | 30 day trial for new accounts |
| Paid packages from | 9 dollars per user per month billed annually |
| Devices covered | Windows, macOS, Linux, iOS and Android |
| Protocols | SAML, OIDC, LDAP, RADIUS and SCIM |
| Official site | https://jumpcloud.com |
| Facts checked on | 13 December 2026 |

## What is JumpCloud?

JumpCloud is an open directory platform hosted in the cloud. A directory is the master list of who works at a company, which groups they belong to, and what they are allowed to reach. For years that list usually lived on a server in the office, most often Microsoft Active Directory. That model fits badly when staff work from home, use Mac and Linux machines beside Windows, and spend their day in cloud apps rather than office servers.

JumpCloud moves that master list to the cloud and adds the tools around it. From one console an admin creates users, puts them in groups, gives them single sign on access to apps, requires multi factor authentication, and manages the laptops and phones those people use. The same platform can enforce device policies, push software and patches, and control access to networks through RADIUS and to older systems through LDAP.

The key idea is that identity and device sit together. Access decisions can check both who is signing in and whether the device is managed and healthy. That is a stronger position than checking a password alone, and it is the main reason teams pick JumpCloud over a plain single sign on tool.

This page states the free plan position, package prices and main limits plainly, checked 13 December 2026, so you can judge the cost before a trial clock starts.

## Features

1. **Cloud directory.** Users, groups and access policies live in one hosted directory that can replace a local directory or work beside Active Directory during a move.
2. **Single sign on.** Staff sign in once and reach assigned apps through connectors for common cloud services, plus custom SAML and OIDC apps for internal tools.
3. **Multi factor authentication.** Push approvals, time based codes, hardware keys and passwordless options can protect device login, apps, network access and the admin console.
4. **Device management.** Windows, macOS, Linux, iOS and Android devices can be enrolled, configured and checked for settings such as disk encryption and screen lock.
5. **Patch and software management.** Admins can schedule operating system updates and deploy software so the fleet does not drift into old and unsafe versions.
6. **Conditional access.** Policies can require a managed device, a trusted network or a completed MFA check before a person reaches an app or the user portal.

## Use cases

1. **Replacing a local directory.** A company closes its office server room and moves user accounts and device control to the cloud.
2. **Remote team access.** Staff in several places sign in to apps and devices with the same account and the same MFA rules.
3. **Mixed device fleets.** One console manages Windows, Mac and Linux laptops instead of a separate tool for each system.
4. **Fast onboarding.** A new hire gets an account, group memberships, app access and a configured laptop from a repeatable process.
5. **Clean offboarding.** When a person leaves, one action can remove app access and device trust so old accounts do not linger.
6. **Network access control.** RADIUS support lets the same identity protect WiFi and VPN access rather than a shared password.
7. **Older app support.** LDAP support keeps older systems that cannot use modern sign on inside the same identity model.
8. **Managed service providers.** Providers can manage identity and devices for several client companies from a multi tenant console.

## Best for

1. **Small and mid size companies.** JumpCloud fits firms that need real identity and device control without a large enterprise identity team.
2. **Remote and hybrid teams.** Cloud hosting and cross platform device management suit staff who rarely visit an office.
3. **Teams leaving Active Directory.** Protocol support for LDAP and RADIUS eases the move for older apps and networks.
4. **Managed service providers.** Multi tenant management and standard policies help providers run many client estates the same way.

## How to use JumpCloud

1. **Start the trial with a plan.** Open the 30 day trial only when you know which users, apps and devices you will test, so the days are not wasted.
2. **Create users and groups.** Import or create accounts, then group people by team and role so access follows group membership.
3. **Connect your apps.** Add single sign on for the cloud apps staff use daily, and test sign in with a small pilot group first.
4. **Enrol devices.** Install the agent or enrol devices through your platform process, then apply policies for encryption, updates and screen lock.
5. **Turn on MFA and access rules.** Require MFA for apps and devices, add conditional access rules, and test that a blocked device really is blocked.

## How to get the best results

1. **Clean the user list first.** Remove old accounts and fix group membership before you import. A cloud directory copies your mess faithfully if you let it.
2. **Pilot before the full rollout.** Test enrolment, sign on, MFA recovery and offboarding with a few people on each device type you support.
3. **Price the whole mix.** The 9 dollar package covers device management. Add the identity pieces you need and compare the true per user total.
4. **Plan account recovery.** Decide how staff regain access when a phone is lost, and make sure admins have a safe backup path.
5. **Review access on a schedule.** Check group membership, dormant accounts and device compliance every month so access does not quietly grow.

## Prompts to try

These four prompts are ready to paste into your AI assistant. Replace the bracketed parts with your own details.

1. **Rollout plan.** "Write a rollout plan for moving [number] staff from Active Directory to a cloud directory. Include pilot steps, risks and a rollback note."
2. **Policy draft.** "Draft device policy rules for a remote team using Windows, macOS and Linux. Cover encryption, updates, screen lock and lost devices."
3. **Cost model.** "Build a cost model for identity and device management at [number] users. Separate package fees, add ons, support and admin time."
4. **Vendor questions.** "Write questions to ask a cloud directory vendor about trial limits, per user pricing, data export and exit terms."

## Pros and cons

**Pros:** identity, single sign on, MFA and device management live in one console, which cuts tool sprawl. It covers Windows, macOS, Linux, iOS and Android, and it speaks older protocols such as LDAP and RADIUS beside SAML and OIDC. Package pricing is published, so a small team can budget without a sales call.

**Cons:** there is no free plan for new accounts, and many older reviews still claim free use for 10 users, which no longer applies to a fresh signup. Pricing is per user, so the bill grows with every hire. The starting package covers device management only, and a full identity and device stack costs more once packages and add ons are combined.

## Pricing

JumpCloud is paid for new accounts, with a 30 day trial. The free tier that older guides describe is limited to accounts created before 1 February 2024, which can still use JumpCloud free with up to 10 users and 10 devices. If you sign up today, plan on paying.

Published packages, checked 13 December 2026, are priced per user per month. Device Management is 9 dollars billed annually or 11 dollars billed monthly. The SSO package, covering single sign on, MFA access to resources and a password manager, is 11 dollars billed annually or 13 dollars monthly. Device Identity Management, which combines device management with identity management and MFA for devices, is 13 dollars billed annually or 15 dollars monthly. Single products are also sold on their own, and readings report those running from about 3 to 6 dollars per user per month on annual billing, so a narrow need can cost less than a package. Some larger bundles are priced through sales.

Do the maths on your real headcount. At 50 users, the 13 dollar package is 650 dollars a month before any add ons. Confirm taxes, support levels and renewal terms on the official site before you commit.

### Price at a glance

| Plan | Price |
|---|---|
| Free plan | None for new accounts. Accounts from before 1 February 2024 keep free use up to 10 users and 10 devices |
| Trial | 30 days for new accounts |
| Device Management | 9 dollars per user per month billed annually, 11 dollars monthly |
| SSO package | 11 dollars per user per month billed annually, 13 dollars monthly |
| Device Identity Management | 13 dollars per user per month billed annually, 15 dollars monthly |

Prices checked 13 December 2026. Check the official site before you pay, because prices, regions and taxes change.

## What to check before you buy

Start with an honest count. List every user who needs an account, including contractors and shared roles, because per user pricing turns headcount into the bill. Then list the apps that need single sign on, the networks that need RADIUS, the older systems that need LDAP and the device types you must manage. That list tells you whether one package is enough or whether you are really buying two.

Use the trial like a test, not a tour. Enrol one device of each type, connect your most used apps, break MFA on purpose and recover it, then offboard a test user and confirm access is gone everywhere. Ask about data export and exit terms while you still have leverage, and get renewal pricing in writing.

## Responsible use

A directory holds the keys to the company. Protect admin accounts with strong MFA, give admins only the rights they need, and review admin activity. Tell staff what device management can see and do on their machines, above all on personal devices, and keep work data separate where you can. Treat access logs as sensitive records with limited viewers and a clear retention rule.

## JumpCloud vs alternatives

**Okta** is a large identity platform with deep app integrations and enterprise features. It suits bigger companies with complex identity needs. JumpCloud leans toward smaller teams that also want device management in the same console.

**Duo Security** focuses on multi factor authentication and access checks. It suits teams that mainly need strong MFA in front of existing systems. JumpCloud covers the wider directory and device picture.

**Auth0** is built for customer facing login in apps and websites, with developer tools at the centre. JumpCloud is aimed at workforce identity and the devices staff use, which is a different job.

### Compare at a glance

| Feature | JumpCloud | Okta | Duo Security | Auth0 |
|---|---|---|---|---|
| Free plan | None for new accounts | Check official site | Check official site | Check official site |
| Paid plans from | 9 dollars per user per month billed annually | Check official site | Check official site | Check official site |
| Best for | Identity plus device management for smaller teams | Enterprise workforce identity | Multi factor authentication | Customer login for apps |
| Device management | Built in across Windows, macOS, Linux, iOS and Android | Check official site | Check official site | Not the focus |

Rival prices change often, so check the official site for each alternative before you buy.

## Watch: JumpCloud in action

JumpCloud publishes product tours and setup material through its official site. Start from the homepage linked in the Source section and look for a walkthrough that shows user creation, app sign on and device enrolment on the systems your team actually uses.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan position, package pricing, device coverage, main limits and who should use JumpCloud.

## Source

Facts checked 13 December 2026 against the official JumpCloud site and readings from September to December 2026. The free use limit for older accounts and the 30 day trial for new accounts are stated plainly above because older guides still describe a free tier that new signups cannot get. Official site: https://jumpcloud.com
