---
id: AIT-1372
title: Teleport
slug: teleport
description: "Teleport gives short lived certificate access to servers, Kubernetes and databases, with session recording and audit logs. Free edition available."
category: ai-security-tools
subcategory: "Infrastructure Access"
topics: [infrastructure-access, ssh, kubernetes, security]
entities: [teleport, gravitational]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "What is Teleport?"
    a: "Teleport is an infrastructure identity and access platform. It gives people short lived certificate based access to servers, Kubernetes clusters, databases, desktops and internal web apps."
  - q: "Is Teleport a generative AI tool?"
    a: "No. Teleport is an access security platform, not a generative AI tool. It has no prompt box and it does not write text, create images or answer general questions."
  - q: "Is Teleport free?"
    a: "Yes, within limits. The Community Edition is free and self hosted, and it suits hobbyists, homelabs and small teams. Licence limits apply to the downloadable binaries, as explained on this page."
  - q: "What are the Community Edition licence limits?"
    a: "Since Teleport 16, downloadable Community Edition binaries use a commercial licence. Individuals can use them free for personal and hobby use. Companies can use them free only if they have fewer than 100 employees and less than 10 million dollars in annual revenue, with no reselling or embedding."
  - q: "Is Teleport open source?"
    a: "The source code is available under the AGPLv3 licence. Larger companies that cannot use the free downloadable binaries can buy Enterprise or compile the AGPL source themselves."
  - q: "What can Teleport protect?"
    a: "Teleport can protect SSH servers, Kubernetes clusters, databases, Windows and Linux desktops and internal web apps. Access is controlled with roles and recorded in an audit log."
  - q: "How does Teleport replace SSH keys?"
    a: "Instead of long lived static SSH keys and shared passwords, Teleport issues short lived certificates after a person signs in. The certificate expires, so a copied credential does not stay useful for long."
  - q: "Does Teleport record sessions?"
    a: "Yes. Teleport provides session recording and an audit log, so a team can review who accessed a system and what happened during that session."
  - q: "What single sign on does the Community Edition support?"
    a: "In the feature matrix readings checked for this page, Community Edition single sign on is GitHub only. Check the official site for the current feature list before you plan a rollout."
  - q: "How much does Teleport Enterprise cost?"
    a: "Enterprise Cloud and Self Hosted are paid and priced by quote. The price depends on monthly active users and protected resources, and no published dollar rate was listed when this page was checked."
vendor: "Teleport (Gravitational)"
officialUrl: https://goteleport.com
pricing:
  free: true
  currency: USD
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-12
alternatives: [authentik, authelia, keycloak]
kind: tool
---

## Summary

Teleport is an infrastructure identity and access platform from Teleport, also known as Gravitational. It controls who can reach servers, Kubernetes clusters, databases, Windows and Linux desktops and internal web apps. Instead of static SSH keys and shared passwords, people sign in and receive short lived certificates that expire. Session recording and an audit log show who accessed what.

Teleport is an access security platform, not a generative AI tool. It has no prompt box and does not write text or create images. The Community Edition is free and self hosted, with licence limits explained below. Enterprise Cloud and Self Hosted are paid and priced by quote.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Infrastructure identity and access with short lived certificates |
| Vendor | Teleport (Gravitational) |
| Protects | SSH servers, Kubernetes clusters, databases, Windows and Linux desktops, internal web apps |
| Replaces | Static SSH keys and shared passwords |
| Controls | Role based access control, session recording, audit log |
| Free edition | Community Edition, free and self hosted, with licence limits |
| Source code licence | AGPLv3 |
| Paid plans | Enterprise Cloud and Self Hosted, priced by quote |
| Official site | https://goteleport.com |
| Facts checked on | 12 December 2026 |

## What is Teleport?

Teleport answers a simple question: who is allowed to reach this system, for how long, and can we prove what they did? Many teams still answer with copied SSH keys and shared admin passwords. A key is created for one project, shared with three people and never removed. When someone leaves, nobody is sure which keys they still hold.

With Teleport, a person signs in and receives a short lived certificate. It proves identity for a limited time and carries the permissions granted by that person's role. When it expires, access ends unless they sign in again. There is no permanent key on a laptop for years and no shared password that cannot be revoked for one person.

The same approach covers SSH servers, Kubernetes clusters, databases, Windows and Linux desktops and internal web apps. Real infrastructure is mixed, so one access platform with one set of roles and one audit log is easier to govern than five separate habits. Role based access control decides what each person can reach. Session recording and the audit log show what happened.

Teleport should not be judged like a chatbot. There is no prompt box and no generated answer to check. Its value is control, expiry and evidence.

## Features

1. **Short lived certificates.** Certificates expire instead of static SSH keys and shared passwords staying valid until someone remembers to remove them. A copied credential loses value quickly.
2. **Many resource types.** One platform protects SSH servers, Kubernetes clusters, databases, Windows and Linux desktops and internal web apps.
3. **Role based access control.** Roles define who can reach which resources. A junior developer, a database administrator and a contractor do not need the same reach.
4. **Session recording.** Sessions can be recorded for incident review, training and honest questions after something goes wrong.
5. **Audit log.** Access activity is recorded, so who reached a system and when can be answered from evidence, not memory.
6. **Free Community Edition.** The free, self hosted edition with an open source core suits hobbyists, homelabs and small teams, subject to licence limits.

## Use cases

1. **A homelab owner removes copied keys.** Home servers stop sharing one SSH key across laptops, and each sign in is logged.
2. **A startup protects production.** Five developers need access, but only two should reach production. Roles separate the two groups without a shared admin password.
3. **A platform team governs Kubernetes.** Each group gets the cluster access its role allows, with a record to check after a bad deploy.
4. **Temporary database access.** A developer inspects a production database to fix a bug. The session is recorded and the certificate expires when the window closes.
5. **An agency manages contractors.** Roles are added for one engagement and removed at the end, without hunting for keys on machines the agency does not own.
6. **A security review.** A customer asks how infrastructure access is controlled. Roles, short lived certificates, recordings and the audit log provide the answer.
7. **Internal web apps get one door.** Dashboards and admin tools sit behind the same access layer and rules as servers and databases.
8. **Mixed desktops, one record.** Windows and Linux desktops are reached through controlled access rather than shared local accounts.

## Best for

1. **Hobbyists and homelab owners.** The free Community Edition teaches proper access control on real systems without an enterprise bill.
2. **Small teams with growing infrastructure.** Teleport adds structure when shared keys stop being safe but budgets are still tight.
3. **Platform and DevOps teams.** One access layer and role model covers Kubernetes, databases and many servers.
4. **Companies that must prove access control.** Session recording and the audit log give customers and auditors evidence.

## How to use Teleport

1. **Check the licence first.** Confirm your use fits the Community Edition limits below. Larger companies should plan for Enterprise or compiling the AGPL source themselves.
2. **Install the Community Edition.** It is self hosted, so you run it yourself. Start with one test server, not your most important production system.
3. **Connect one resource.** Add a single SSH server, sign in, and confirm access works without your old static key. Add databases, clusters or web apps next.
4. **Define narrow roles.** Create roles for the jobs people actually do, with only the resources each job needs. Test with a limited account.
5. **Review the record.** Open the audit log and recordings after test sessions. Make review a habit before rolling Teleport out to the whole team.

## How to get the best results

1. **Remove old keys as you migrate.** Teleport adds little safety if static keys and shared passwords still work beside it. Close each old path and confirm it is closed.
2. **Keep roles small and named by job.** A narrow role is easier to review than a broad admin role given to everyone, and mistakes stay smaller.
3. **Use short windows for sensitive systems.** Production databases deserve faster expiry than a test server. Make people sign in again when they still need access.
4. **Review the audit log on a schedule.** A log nobody reads is half a control. Check weekly at first and fix role mistakes early.
5. **Test the leaving process.** Removing a person, including contractors, should take minutes and cover every resource. Practise before you need it.

## Prompts to try

Teleport has no prompt box, so these are planning prompts for a separate chatbot. Replace the bracketed parts with your details and check the answer against the official Teleport documentation.

1. **Plan a migration.** "I run [number] servers and one Kubernetes cluster for a team of [number]. We use shared SSH keys. Write a step by step plan to move to short lived certificate access and remove the old keys safely."
2. **Design roles.** "Our team roles are [list roles] and our systems are [list systems]. Suggest narrow access roles for each job and flag any role with more reach than it needs."
3. **Prepare an audit routine.** "Write a weekly 30 minute checklist for reviewing an infrastructure audit log and session recordings for a team of [number]. Keep it plain and practical."
4. **Check licence fit.** "Summarise these licence conditions in plain English and list questions a company with [number] employees and [revenue] should ask before using the free edition: [paste conditions]."

## Pros and cons

**Pros:** short lived certificates remove stale credential risk from static keys and shared passwords. One platform covers servers, Kubernetes, databases, desktops and internal web apps. Roles, session recording and the audit log provide evidence customers respect. The Community Edition is free and self hosted, and the source code is AGPLv3.

**Cons:** free downloadable binaries carry licence limits, so larger companies cannot simply run them free. Community single sign on is GitHub only in the feature matrix readings checked here. Self hosting means your team maintains the access layer. Enterprise pricing is by quote with no published rate. There are no generative AI features.

## Pricing

The Community Edition is free and self hosted, with an open source core, aimed at hobbyists, homelabs and small teams. The source code is licensed under AGPLv3. Since Teleport 16, downloadable Community Edition binaries use a commercial licence. Individuals may use them free for personal and hobby use. Companies may use them free only if they have fewer than 100 employees and less than 10 million dollars in annual revenue, with no reselling or embedding. Larger companies need Enterprise or must compile the AGPL source themselves. A free download is not free use for every company, so check this first.

Enterprise Cloud and Self Hosted are paid and priced by quote, based on monthly active users and protected resources. No published dollar rate was listed when this page was checked, so no starting price is printed here. Ask for a quote with your user and resource counts, and confirm which features are included. Prices and conditions checked 12 December 2026.

## Responsible use

Tell your team that sessions are recorded and why, before recording starts. Keep recordings and audit logs only as long as policy requires and limit who can view them, because recordings can contain sensitive work. Grant the narrowest access that lets a person do their job and remove it promptly when a role ends. Respect the Community Edition licence limits. Protect and update the Teleport deployment itself, and make sure more than one trusted person can recover it.

## Teleport vs alternatives

**Authentik** is an identity provider many self hosters use for single sign on and application access. Teleport goes further into infrastructure, covering SSH, Kubernetes, databases and desktops with short lived certificates and session recording. Check official site for Authentik pricing.

**Authelia** is a lightweight authentication server, popular in homelabs for protecting web apps. It is smaller in scope. Teleport is the heavier platform for direct infrastructure access across many resource types. Check official site for Authelia pricing.

**Keycloak** is a well known open source identity system for applications and services, strong on single sign on for software. Teleport focuses on operator access to infrastructure, a different job with different risks. Check official site for Keycloak pricing.

### Compare at a glance

| Feature | Teleport | Authentik | Authelia | Keycloak |
|---|---|---|---|---|
| Main job | Infrastructure access | Identity and single sign on | Web app authentication | Identity and access management |
| Short lived certificates | Yes | Check official site | Check official site | Check official site |
| SSH and Kubernetes access | Yes | Check official site | Check official site | Check official site |
| Session recording | Yes | Check official site | Check official site | Check official site |
| Free edition | Yes, with licence limits | Check official site | Check official site | Check official site |
| Paid pricing | By quote | Check official site | Check official site | Check official site |

## Watch

No verified video is listed on this page. For official product material and documentation, start from https://goteleport.com and follow the links there. Check any video matches the current edition and licence terms.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering what Teleport is, the free edition and licence limits, open source terms, protected resources, recording, single sign on and Enterprise pricing.

## Source

Facts checked 12 December 2026 against the official Teleport website. Re-check edition features and licence terms before you deploy or buy: https://goteleport.com
