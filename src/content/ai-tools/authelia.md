---
id: AIT-1347
title: Authelia
slug: authelia
description: "Authelia is a free open source single sign on and two factor portal you self host to protect web apps behind a reverse proxy."
category: ai-security-tools
subcategory: Single Sign On and Two Factor Authentication
topics: [single sign on, two factor authentication, identity, open source, reverse proxy]
entities: [authelia]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Authelia free?"
    a: "Yes. Authelia is free open source software under the Apache 2.0 licence. You download it and run it on your own server at no licence cost."
  - q: "Is Authelia an AI tool?"
    a: "No, not in the generative AI sense. Authelia is an authentication and authorization server. It has no prompt box and it does not chat or write text."
  - q: "What does Authelia do?"
    a: "Authelia provides two factor authentication and single sign on for your applications through a web portal. It works with a reverse proxy by allowing, denying or redirecting requests."
  - q: "Which second factor methods does Authelia support?"
    a: "The official project lists security keys with FIDO2 WebAuthn, time based one time passwords with authenticator apps, and mobile push notifications with Duo. It also supports passwordless authentication with WebAuthn passkeys."
  - q: "Which reverse proxies work with Authelia?"
    a: "The official project lists nginx, Traefik, Caddy, Skipper, Envoy and HAProxy. Check the official documentation for the setup that matches your proxy."
  - q: "Does Authelia support OpenID Connect?"
    a: "Yes. Authelia supports OpenID Connect 1.0 and OAuth 2.0. The project says this offering is still described as beta on its roadmap, so test it carefully before you rely on it."
  - q: "How can I install Authelia?"
    a: "You can install it as a standalone service, from a static binary or a .deb package, or as a container on Docker or Kubernetes. Other package routes are listed on the official site."
  - q: "Is Authelia hosted for me?"
    a: "No. Authelia is self hosted software. You run it, patch it, back it up and secure it. There is no vendor cloud that runs your login portal for you."
  - q: "Do I need coding skills to use Authelia?"
    a: "You need comfort with servers, DNS, certificates, a reverse proxy and configuration files. Plan time to test access rules before you protect live apps."
  - q: "What should I check before upgrading Authelia?"
    a: "Read the release notes first. The project warns that active development can bring breaking changes, and it recommends pinning a version tag instead of using the latest tag."
vendor: Authelia
officialUrl: https://www.authelia.com/
pricing:
  free: true
  currency: USD
platforms: [linux, docker, kubernetes, web]
factsCheckedOn: 2026-12-12
alternatives: [authentik, keycloak, infisical]
kind: tool
---

## Summary

Authelia is a free open source authentication and authorization server. It gives your web applications single sign on and two factor authentication through one web portal. Users log in once, prove who they are, and then reach the apps your rules allow.

Authelia is not generative AI. It has no prompt box and does not chat or write text. It is self hosted security software. You install it, connect it to your reverse proxy, and you are responsible for running and securing it.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Single sign on and two factor authentication for web apps |
| Vendor | Authelia open source project |
| Free offer | Free open source software under the Apache 2.0 licence |
| Paid option | No paid plan was verified on the official site |
| Prompt box | None. Authelia is not a chatbot |
| Second factors | Security keys, authenticator app codes, Duo push, passkeys |
| Reverse proxies | nginx, Traefik, Caddy, Skipper, Envoy and HAProxy |
| Platforms | Linux, Docker, Kubernetes and a web portal |
| Official site | https://www.authelia.com/ |
| Facts checked on | 12 December 2026 |

## What is Authelia?

Authelia is described by its project as an open source authentication and authorization server. It provides two factor authentication and single sign on for your applications through a web portal. Instead of adding a separate login to every small web app, you put one trusted login in front of them.

It acts as a companion for reverse proxies. When a request reaches a protected app, Authelia can allow it, deny it, or redirect the person to the login portal. That suits home labs and small teams behind nginx, Traefik or Caddy.

Single sign on can work through a session cookie, OpenID Connect 1.0, or trusted headers. Authelia also supports OAuth 2.0. The project says the OpenID Connect offering is still described as beta on its roadmap, so test your exact apps before you depend on it.

Access control is detailed. Rules can match the subdomain, the user, group membership, the request path, the request method and the network. Each rule can require one factor or two factors. That lets you keep a low risk page simple while forcing a second factor for an admin panel.

The official site also highlights login regulation and password reset with email validation. Authelia is the control plane for access to your apps, so a weak setup can lock people out or let the wrong people in.

## Features

1. **Single sign on portal.** Users log in once through a web portal and then reach a wide range of protected web applications.
2. **Several second factor methods.** Use FIDO2 WebAuthn security keys, time based one time passwords from authenticator apps, or Duo mobile push notifications.
3. **Passwordless passkeys.** Authelia supports passwordless authentication through WebAuthn passkeys for users and devices that support them.
4. **Detailed access rules.** Match rules by subdomain, user, group, request path, request method and network, with one factor or two factor policies per rule.
5. **Login protection and password reset.** Limit repeated failed logins with login regulation, and let users reset LDAP or internal passwords with email validation.
6. **Reverse proxy and OpenID Connect support.** Work with nginx, Traefik, Caddy, Skipper, Envoy or HAProxy, and use OpenID Connect 1.0 or OAuth 2.0 where an app supports it.

## Use cases

1. **Protecting a home lab.** Put one strong login in front of dashboards and tools that have weak built in authentication.
2. **Securing self hosted team apps.** Give a small team single sign on across internal web tools behind one reverse proxy.
3. **Adding two factor checks to admin pages.** Require a security key or authenticator code before anyone opens a sensitive admin area.
4. **Controlling access by group.** Allow one group to reach a finance app while another group can only reach a read only dashboard.
5. **Replacing many separate logins.** Reduce password reuse across small apps by moving sign in to one portal.
6. **Protecting apps on Kubernetes.** Use Authelia with supported ingress controllers and gateways, following the official Kubernetes guidance.
7. **Testing passkey sign in.** Trial passwordless WebAuthn passkeys with a small group before a wider rollout.
8. **Guarding a public facing service.** Place Authelia in front of a service that must be reachable, while keeping strict rules on who can pass.

## Best for

1. **Self hosters with several web apps.** One portal is easier to secure than many separate weak logins.
2. **Small teams with Linux and proxy skills.** You get strong access control at no licence cost if you can run the server well.
3. **Admins who want detailed rules.** Per rule choices for one factor or two factors suit mixed risk apps.
4. **Teams that value open source.** The Apache 2.0 licence and public code let you audit what guards your logins.

## How to use Authelia

1. **Plan your domains and proxy.** List each app, its domain, who should reach it, and which reverse proxy will sit in front of it.
2. **Install Authelia in a test setup.** Use Docker, Kubernetes, a package or a static binary, and follow the official get started guide with test users first.
3. **Connect your users and second factors.** Set up your user source, then enrol a security key, authenticator app, Duo push or passkey for each test user.
4. **Write access rules one app at a time.** Start with a low risk app, set a one factor or two factor policy, and test allowed and denied users.
5. **Roll out slowly and watch the logs.** Protect one live app, check login failures and lockouts, keep a recovery path, then add the next app.

## How to get the best results

1. **Protect the portal like a crown jewel.** Authelia controls access to other apps, so patch it, use strong admin accounts, and limit who can change its configuration.
2. **Require two factors where risk is high.** Admin panels, finance tools and remote access pages should not rely on a password alone.
3. **Test deny cases, not only logins.** Confirm that the wrong user, wrong group and wrong network are blocked as your rules intend.
4. **Pin versions and read release notes.** The project warns about breaking changes, so upgrade on purpose and test before production.
5. **Keep backups and a recovery plan.** Back up configuration and data, and know how you will restore access if the portal or proxy fails.

## Prompts to try

Authelia has no prompt box, so you cannot paste prompts into Authelia itself. The four prompts below are planning prompts for a separate chatbot. Use them to plan an Authelia setup, then do the real work in Authelia and its official documentation. Replace the bracketed parts with your own details.

1. **Plan protected apps.** "I self host [list of apps] behind [reverse proxy]. Help me plan which apps need one factor, which need two factors, and which groups should reach each app with Authelia."
2. **Draft access rules.** "Turn this access list into a clear table of Authelia style rules by domain, user group, path and factor level, and flag any risky gaps: [paste list with private details removed]."
3. **Plan a safe rollout.** "Make a step by step Authelia rollout plan for a [team size] team, covering test users, second factor enrolment, backups, lockout checks and rollback."
4. **Compare identity options.** "Compare Authelia, authentik and Keycloak for a [team type] that runs [apps]. List questions to check on each official site before choosing."

## Pros and cons

**Pros:** Authelia is free open source software under the Apache 2.0 licence, so the free offer is permanent. It adds single sign on and two factor checks to apps with weak logins. It supports security keys, authenticator codes, Duo push and passkeys, with detailed rules by app, user, group, path, method and network.

**Cons:** You must run and secure it yourself. Setup needs DNS, certificates, a reverse proxy and careful configuration. A bad rule can lock out users or expose an app. OpenID Connect is still described as beta, and breaking changes mean upgrades need care.

## Pricing

Authelia is free open source software. The official site calls it a free open source modern identity and access management solution, and the project licence is Apache 2.0.

There is no licence fee to download and run Authelia on your own server. That free offer is permanent for the open source software. It is not a trial that turns into a paid plan after a set number of days.

No paid Authelia plan or starting price was verified on the official pages checked, so no pricing from figure is stated here. Your real costs are the server, storage, backups, domain, certificates where they are not free, and your time to install, secure, monitor and upgrade the portal. If you add a separate service such as Duo for push notifications, check that provider for its own terms and price.

## Responsible use

Only protect apps and accounts you own or have clear permission to manage. Tell users what login data is collected and how account recovery works.

Use strong passwords, require second factors for sensitive apps, and review group membership when people join or leave. Keep the server patched and protect backups.

Plan for failure. If Authelia or the proxy goes down, users may not reach protected apps. Keep tested backups and a documented recovery path, and test upgrades away from production first.

## Authelia vs alternatives

**authentik** is a close alternative for self hosted identity and single sign on. Authelia stands out for its focused portal and reverse proxy model. Check the official site for current details.

**Keycloak** is a well known identity server that can suit larger or more complex needs. Authelia is often chosen for a lighter portal in front of self hosted apps. Check the official site for current details.

**Infisical** focuses more on secrets management. A team may use it beside an identity portal rather than instead of one. Choose Authelia when the main job is login and second factors. Check the official site for current details.

### Compare at a glance

| Feature | Authelia | authentik | Keycloak | Infisical |
| --- | --- | --- | --- | --- |
| Main job | Single sign on and two factor portal | Identity and single sign on | Identity and access management | Secrets management |
| Free offer | Free open source software | Check official site | Check official site | Check official site |
| Paid plans from | No paid plan verified | Check official site | Check official site | Check official site |
| Prompt box | None | None | None | None |
| Best for | Protecting apps behind a reverse proxy | Self hosted identity flows | Larger identity setups | Managing application secrets |

Prices for alternatives are not stated here. Check each official site before you pay, because offers change.

## Watch

No video is listed here, because no video was verified for this page. Start with the official site and its documentation instead. Official site: https://www.authelia.com/

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering cost, second factors, proxies, hosting and upgrades.

## Source

Facts checked 12 December 2026 on the official Authelia site and the official Authelia project page. Official URL: https://www.authelia.com/
