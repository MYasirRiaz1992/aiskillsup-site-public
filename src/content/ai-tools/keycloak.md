---
id: AIT-1147
title: Keycloak
slug: keycloak
description: "Keycloak is open source identity and access management for single sign on, social login, user federation and fine grained authorization you host yourself."
category: ai-security-tools
subcategory: Identity and Access Management
topics: [identity, authentication, authorization, sso]
entities: [keycloak, oauth, saml]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Keycloak free?"
    a: "Yes. Keycloak is free open source software under the Apache License 2.0. You pay for your own servers and operations, and there is no per user fee from the project."
  - q: "What does Keycloak do?"
    a: "Keycloak adds authentication to applications and secures services. It handles sign in, single sign on, single sign out, social login, user federation and authorization so your team does not store or authenticate users itself."
  - q: "Is Keycloak a hosted service?"
    a: "No. Keycloak is a standalone server that you run and operate yourself. The project does not sell a hosted plan, so patching, upgrades, backups and uptime are your responsibility."
  - q: "Which protocols does Keycloak support?"
    a: "Keycloak supports standard protocols including OpenID Connect, OAuth 2.0 and SAML. It can also broker identity from existing OpenID Connect or SAML 2.0 identity providers."
  - q: "Can Keycloak connect to LDAP or Active Directory?"
    a: "Yes. User federation is built in for LDAP and Active Directory. Custom providers are also possible when your user store needs a different connection."
  - q: "Can users sign in with social accounts?"
    a: "Yes. Identity brokering and social login are set up through the admin console. Users can sign in through an external provider instead of creating another password for your application."
  - q: "What can administrators manage in Keycloak?"
    a: "The admin console centrally manages the server, features, identity brokering, user federation, applications, services, authorization policies, users, permissions and sessions."
  - q: "What can users manage themselves?"
    a: "The account management console lets users manage their profile, password, two factor authentication, sessions and linked providers without asking an administrator for every change."
  - q: "Does Keycloak go beyond role based access?"
    a: "Yes. Keycloak includes authorization services that go beyond role based access, with fine grained authorization policies managed through the admin console."
  - q: "Is Keycloak an AI chatbot?"
    a: "No. Keycloak is identity and access management software for securing applications and services. It is not a chatbot and it does not generate text or answers."
vendor: Keycloak Project
officialUrl: https://www.keycloak.org/
pricing:
  free: true
  currency: USD
platforms: [linux, windows, docker, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [supabase, firebase, gitlab]
kind: tool
---

## Summary

Keycloak is open source identity and access management software that you run yourself. It adds authentication to applications and secures services with minimum effort, so your team does not need to store or authenticate users on its own. It provides single sign on and single sign out, identity brokering and social login, user federation for LDAP and Active Directory, and authorization beyond role based access. It is free under the Apache License 2.0, with no per user fee from the project. You pay for servers and operations, and you patch and upgrade it yourself.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Identity and access management for applications and services |
| Vendor | Keycloak Project |
| Licence | Apache License 2.0 |
| Price | Free to self host, with no per user fee from the project |
| Protocols | OpenID Connect, OAuth 2.0 and SAML |
| User federation | LDAP and Active Directory, with custom providers possible |
| Platforms | Linux, Windows, Docker and Kubernetes |
| Official site | https://www.keycloak.org/ |
| Facts checked on | 12 December 2026 |

## What is Keycloak?

Keycloak is a standalone server for identity and access management. Instead of building sign in, password storage, session handling and permission checks into every application, you point your applications and services at Keycloak. It handles who a user is and what that user may do. The project puts the goal plainly. You add authentication to applications and secure services with minimum effort, and you do not need to store or authenticate users yourself.

When several applications share one server, a user signs in once and moves between them through single sign on. Single sign out ends the shared session. Administrators manage users, applications, services, permissions and sessions from one admin console.

Keycloak also connects to identity sources you already have. Identity brokering and social login are set up through the admin console, and Keycloak can authenticate with existing OpenID Connect or SAML 2.0 identity providers. User federation is built in for LDAP or Active Directory, and custom providers are possible for other user stores. Your applications talk to Keycloak through standard protocols, namely OpenID Connect, OAuth 2.0 or SAML.

Keycloak is not a hosted plan from the project and it is not an AI chatbot. Your team installs, configures, patches and upgrades it, so availability and security updates are your job. Commercial support exists separately from vendors.

## Features

1. **Single sign on and single sign out.** Users sign in once and move across connected applications without entering credentials again. Signing out can end the shared session.
2. **Identity brokering and social login.** The admin console lets you add external identity providers so users sign in through an existing account, including existing OpenID Connect or SAML 2.0 providers.
3. **User federation.** Built in support for LDAP and Active Directory lets Keycloak work with an existing directory instead of copying every user into a new store. Custom providers are possible when a standard connection does not fit.
4. **Admin console.** Administrators centrally manage the server, features, brokering, federation, applications, services, fine grained authorization policies, users, permissions and sessions.
5. **Account management console.** Users manage their profile, password, two factor authentication, sessions and linked providers, which cuts routine support requests.
6. **Authorization services.** Keycloak goes beyond simple role based access. Fine grained authorization policies express more precise rules about who may access a resource or perform an action.

## Use cases

1. **One sign in for many internal tools.** Staff sign in once for the dashboard, support desk and reporting tools, and administrators disable access in one place when someone leaves.
2. **Customer accounts for a web product.** A product team adds sign in and password management through Keycloak instead of building and securing those flows in the main application.
3. **Social login for a public site.** Visitors sign in with an external provider, reducing password fatigue while account records stay under the site team control.
4. **Connecting an existing directory.** An organisation with LDAP or Active Directory uses user federation so employees keep directory accounts while new applications gain modern sign in.
5. **Partner access through brokering.** Partner staff authenticate through their own OpenID Connect or SAML 2.0 provider, so partner passwords never enter your systems.
6. **Securing services and APIs.** A platform team protects backend services with standard protocols, so each service checks identity in a consistent way.
7. **Fine grained permissions.** An application with sensitive records separates viewing, editing and approving instead of giving every signed in user the same broad role.
8. **Session control.** An operations team reviews active sessions in the admin console and ends sessions when a device is lost or an account looks compromised.

## Best for

1. **Teams that want control of identity data.** You decide where the server runs, how it is backed up and when it is upgraded.
2. **Products with several applications.** Single sign on and central administration pay off most when more than one application or service shares the same users and permission rules.
3. **Organisations with existing directories.** LDAP and Active Directory federation and provider brokering help Keycloak fit systems that already exist.
4. **Teams comfortable running servers.** If your team can patch, monitor and upgrade a critical server, the free licence and lack of per user fees are attractive.

## How to use Keycloak

1. **Plan your identity model first.** List your applications, services, user groups and permission rules. Decide which users live in Keycloak, which come from LDAP or Active Directory, and which arrive through an external provider.
2. **Install and secure the server.** Run it on Linux, Windows, Docker or Kubernetes. Protect the admin account, use encrypted connections, and set up backups first.
3. **Configure users and providers.** Use the admin console to set up applications and services, add identity brokering or social login, and connect user federation where needed. Test each sign in path with a small group first.
4. **Connect your applications.** Point each application or service at Keycloak using OpenID Connect, OAuth 2.0 or SAML as appropriate. Check sign in, single sign on, single sign out and session behaviour before launch.
5. **Set policies and keep it patched.** Define roles, permissions and fine grained authorization policies, review sessions regularly, and follow a clear routine for patches and upgrades with a rollback plan.

## How to get the best results

1. **Keep one source of truth for users.** Decide whether Keycloak, a directory or an external provider owns each user record, to avoid duplicate accounts.
2. **Use standard protocols everywhere.** OpenID Connect, OAuth 2.0 and SAML keep your options open and make it easier to add applications later. Avoid custom sign in shortcuts that bypass Keycloak checks.
3. **Design permissions around actions.** Roles are a useful start, but fine grained policies should reflect what a person may view, change or approve. Review them whenever a team or product changes.
4. **Require two factor authentication for sensitive accounts.** The account management console lets users manage two factor authentication. Require it for administrators and for users who can reach sensitive data.
5. **Operate it like critical infrastructure.** Monitor availability, test backups, rehearse upgrades and watch session activity.

## Prompts to try

Keycloak is not a chatbot, so these are planning prompts. Replace the bracketed parts with your own details.

1. **Map your applications.** "List the sign in and permission needs for [application names], including user groups, external providers and any LDAP or Active Directory connection." Use the answer as your setup checklist.
2. **Design permission policies.** "Draft fine grained authorization policies for [resource type] covering who may view, create, edit and approve, based on these roles: [role list]." Review every rule before you apply it.
3. **Plan the rollout.** "Write a staged rollout plan for moving [number] users from [current sign in method] to Keycloak, including testing, communication and rollback steps." Keep the first group small.
4. **Prepare an operations routine.** "Create a monthly operations checklist for a self hosted Keycloak server covering patches, backups, session review and admin account checks for a team of [team size]." Assign an owner to each item.

## Pros and cons

**Pros:** Keycloak is free under the Apache License 2.0, with no per user fee from the project. It covers single sign on, social login, brokering, LDAP and Active Directory federation, and authorization beyond role based access. Standard protocols reduce lock in.

**Cons:** You operate it yourself. Servers, patching, upgrades, backups, monitoring and uptime are your responsibility, and a failure can affect every connected application. Setup takes planning, and the project does not sell a hosted plan. Small teams with one simple application may find the operational load heavier than the benefit.

## Pricing

Keycloak is free open source software under the Apache License 2.0. There is no per user fee from the project and no hosted plan to buy from the project. Your real costs are servers, storage, backups, monitoring and staff time for configuration, patching and upgrades. Those costs depend on your scale and infrastructure, so estimate them from your own budget. Commercial support exists separately from vendors. Check its scope and price directly with the vendor, because this page does not invent a figure for it. Facts checked on 12 December 2026.

## Responsible use

Treat Keycloak as critical security infrastructure. Protect administrator accounts with strong passwords and two factor authentication, limit who can change policies, and review users, permissions and sessions regularly. Keep the server patched and make sure backups can be restored. Collect only the identity data you need and remove access promptly when people leave. Test sign out as carefully as sign in. If your team cannot operate the server safely, buy support or choose a hosted alternative.

## Keycloak vs alternatives

**Supabase** is a hosted backend platform with authentication included. It suits teams that want sign in inside a broader hosted product. Keycloak suits teams that want a dedicated identity server under their own control.

**Firebase** is a hosted app platform from Google with authentication as one service. It suits apps already using Firebase. Keycloak is standalone open source software you host yourself.

**GitLab** is a DevOps platform with user management for development teams. It is not a general identity server for arbitrary applications. Keycloak is purpose built for identity and access management.

### Compare at a glance

| Feature | Keycloak | Supabase | Firebase | GitLab |
| --- | --- | --- | --- | --- |
| Main purpose | Identity and access management server | Hosted backend platform with auth | Hosted app platform with auth | DevOps platform |
| Hosting model | Self hosted by your team | Hosted service | Hosted service | Hosted or self managed options |
| Licence or model | Apache License 2.0 open source | Check official site | Check official site | Check official site |
| Price | Free, plus your server and operations costs | Check official site | Check official site | Check official site |
| Best for | Central sign in across many applications | Apps wanting a hosted backend | Apps in the Firebase ecosystem | Development teams and pipelines |

Check the official site for each rival before you decide.

## Watch: Keycloak in action

No verified video is listed on this page. For official material, start at the project site: [Keycloak official site](https://www.keycloak.org/).

## Frequently asked questions

Ten questions and answers are provided in the page data above.

## Source

Facts checked on 12 December 2026 against the official Keycloak site and project repository information for the Apache License 2.0. Official site: https://www.keycloak.org/
