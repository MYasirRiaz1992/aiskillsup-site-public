---
id: AIT-1170
title: HashiCorp Vault
slug: hashicorp-vault
description: "HashiCorp Vault stores secrets, issues short lived credentials and encrypts data for apps. Free self hosted edition, paid editions by quote."
category: ai-security-tools
subcategory: Secrets Management
topics: [secrets, encryption, credentials]
entities: [hashicorp-vault, hashicorp, ibm]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is HashiCorp Vault free?"
    a: "Yes. The Community edition is free to download and run yourself for internal use. You pay for infrastructure and operations. Managed and Enterprise editions are paid."
  - q: "Is Vault open source?"
    a: "Not in the strict OSI sense any more. Since version 1.15 it ships under the Business Source License 1.1, which allows internal production use and converts to MPL 2.0 four years after each release."
  - q: "What is a dynamic secret?"
    a: "A credential Vault creates on demand, such as a database user or cloud key, with a lease. When the lease ends, Vault revokes it automatically."
  - q: "What happens if Vault is sealed?"
    a: "A sealed Vault cannot read its storage or serve secrets. Operators must unseal it with key shares or an auto unseal mechanism after restart."
  - q: "Can Vault encrypt application data?"
    a: "Yes. The transit engine encrypts and decrypts data without storing it, so apps store ciphertext while Vault manages keys and rotation."
  - q: "Does Vault replace a password manager?"
    a: "No. Vault is for machines, apps and infrastructure secrets. People still need a password manager for personal and team logins."
  - q: "Who owns HashiCorp now?"
    a: "IBM completed its acquisition of HashiCorp in February 2025. Vault remains a HashiCorp product under IBM."
  - q: "How much does HCP Vault cost?"
    a: "No verifiable public starting price was listed when checked on 12 December 2026. Treat managed and Enterprise pricing as quote based and confirm with sales."
  - q: "Is Vault good for AI agents?"
    a: "Yes, as a control point. Give an agent a scoped, short lived token for the exact API or database it needs, never a master key."
  - q: "What is the hardest part of running Vault?"
    a: "Operations. Unseal design, high availability, backup, policy review and upgrades need an owner who understands failure modes."
vendor: HashiCorp, an IBM company
officialUrl: http://developer.hashicorp.com/vault/docs/v1.18.x/what-is-vault
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, kubernetes]
factsCheckedOn: 2026-12-12
alternatives: [infisical, keycloak, snyk]
kind: tool
---

## Summary

HashiCorp Vault is an identity based secrets and encryption management system. It stores API keys, passwords and certificates in one place, controls who can read them, and can create short lived credentials that expire on their own. You can run the Community edition yourself at no licence cost, or pay for a managed or Enterprise edition.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Secrets Management |
| Vendor | HashiCorp, an IBM company |
| Free plan | Yes |
| Paid plans | See Pricing section |
| Official site | http://developer.hashicorp.com/vault/docs/v1.18.x/what-is-vault |
| Facts checked on | 12 December 2026 |

## What is HashiCorp Vault?

Vault solves a common and dangerous habit. Teams copy passwords and API keys into config files, chat messages, build scripts and laptops. Those copies spread, nobody knows who has them, and changing one password means hunting through many systems. Vault centralises secrets so they are defined in one place, access is checked against identity and policy, and every request is recorded in an audit log.

The core workflow has four stages. A person, app or machine authenticates to Vault. Vault authorises that identity against policies that say what it may read or do. Vault then grants access by issuing a token tied to those policies. Finally, secrets carry a lease, so access expires and Vault revokes the secret when the lease ends. That lease model is the heart of the product.

Vault is not an AI chatbot and it does not write code for you. It is infrastructure that other tools, including AI agents and automation, should use instead of holding long lived keys. If an agent needs a database password or a cloud key, Vault can issue a narrow, short lived credential and take it back when the job ends. Page statements here follow the official HashiCorp documentation checked on 12 December 2026.

## Features

1. **Secure secret storage.** Store arbitrary key and value secrets. Vault encrypts them before writing to persistent storage, so access to the raw storage alone is not enough to read them.
2. **Dynamic secrets.** Generate credentials on demand for systems such as AWS or SQL databases. When an app needs access, Vault creates a credential with the right permissions, then revokes it after the lease ends.
3. **Encryption as a service.** The transit secrets engine encrypts and decrypts data without storing it. Apps keep ciphertext in their own database while Vault holds and rotates the keys.
4. **Identity and policy.** Authenticate users, machines and apps through many auth methods, then grant narrow policies. A token carries the policy, so access follows identity rather than a shared password.
5. **Leasing and revocation.** Every secret has a lease. At the end of the lease Vault revokes it automatically, and operators can revoke early when a person leaves or a key leaks.
6. **Audit logging.** Vault records a detailed audit log of requests. That log answers who accessed which secret and when, which matters for incident response and compliance.

## Use cases

1. **Remove keys from code.** A team moves API keys out of repositories and config files into Vault, then rotates any key that was ever committed.
2. **Short lived database access.** An app requests a database credential at startup. Vault creates a user with limited rights and deletes it when the lease expires.
3. **CI pipeline credentials.** A build job authenticates, receives a cloud credential that lasts minutes, deploys, and loses access when the job ends.
4. **Certificate issuing.** Vault acts as a certificate authority through its PKI secrets engine, issuing short lived TLS certificates to services.
5. **Encrypt app data.** A service sends plain text to the transit engine and stores only ciphertext, so a database leak does not expose readable records.
6. **SSH access control.** Vault can sign SSH keys or issue one time passwords, so operators do not share a permanent private key.
7. **AI agent guardrails.** An agent that calls paid APIs receives a scoped, expiring token instead of the master key, limiting damage if it misbehaves.
8. **Rotation after incidents.** When a laptop is lost, operators revoke that identity and its leases in one place instead of changing passwords everywhere.

## Best for

1. **Platform and security teams.** Vault fits organisations that run many services and need one control point for secrets, policy and audit.
2. **Teams moving off shared passwords.** Dynamic secrets and leases remove whole classes of standing access.
3. **Regulated workloads.** Audit logs, policy and encryption controls help with compliance work, though Vault alone does not make you compliant.
4. **Kubernetes and cloud estates.** Auth methods for Kubernetes and cloud identities let workloads prove who they are without stored keys.

## How to use HashiCorp Vault

1. **Install or start a managed cluster.** Download Vault for a local test, use the official Helm chart on Kubernetes, or start HCP Vault Dedicated if you want HashiCorp to run it.
2. **Initialise and unseal.** A new Vault starts sealed. Initialise it, store the unseal keys or recovery keys safely, and unseal it before use. Losing those keys can lock you out.
3. **Enable an auth method and a secrets engine.** For a first test, enable the versioned key value engine, write a secret, then enable an auth method your app can use.
4. **Write a narrow policy.** Grant read access to one path only. Test that the token can read that secret and cannot read anything else.
5. **Wire the app to request secrets at runtime.** The app authenticates, reads or requests a dynamic secret, renews its lease while running, and never writes the secret to disk or logs.

## How to get the best results

1. **Start with one secret and one app.** Prove authentication, policy and lease renewal on a small path before migrating everything.
2. **Prefer dynamic secrets over stored ones.** A credential that expires in an hour is safer than a password that lives for a year.
3. **Keep policies narrow and named by purpose.** Broad read access to a whole tree defeats the point of central control.
4. **Plan unseal and backup before production.** Decide how the cluster unseals after restart, how storage is backed up, and who holds recovery material.
5. **Turn on audit devices early.** The audit log is most useful when it covers the whole history, not only the period after an incident.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Plan a migration.** "List the places a small web team usually hides API keys, then give a step by step plan to move each one into HashiCorp Vault."
2. **Design a policy.** "Write a Vault policy that lets one app read only secret/data/billing/prod, and explain each line in plain words."
3. **Compare editions.** "Compare Vault Community, Enterprise and HCP Vault Dedicated for a team of ten, and say what we give up on the free edition."
4. **Incident drill.** "A developer laptop with a Vault token was stolen. List the exact steps to revoke access and rotate affected secrets."

## Pros and cons

**Pros:** dynamic secrets with automatic revocation, strong identity and policy model, encryption as a service, detailed audit logs, and a free self hosted edition with no seat count.

**Cons:** operating Vault well takes real skill. Unseal, high availability, backup and upgrade work fall on you in the free edition. The licence is now the Business Source License 1.1, which is source available rather than OSI open source, and managed or Enterprise pricing is a sales conversation with no public starting price verified on 12 December 2026.

## Pricing

- **Community edition, $0 licence.** Download and run it yourself in production for internal use under the Business Source License 1.1. You pay for servers and your own time. It lacks Enterprise features such as namespaces, replication and HSM auto unseal.

- **HCP Vault Dedicated, quote based.** HashiCorp runs the cluster for you. Public pricing was not listed in a verifiable form when checked, so confirm current cluster and client charges before budgeting.

- **Vault Enterprise, quote based.** Self managed with replication, namespaces, Sentinel policies and FIPS builds. Pricing is negotiated with sales.

Because no public starting price could be verified, this page omits a pricing from figure rather than guessing one.

Prices and licence terms checked 12 December 2026. Check the official site before you pay, because prices change.

## Responsible use

Vault protects secrets only if the surrounding process is sound. Never paste real secrets into chat tools, tickets or prompts while planning a migration. Protect unseal and root material offline, limit who can change policies, and review audit logs. A stolen token with broad policy is still a breach, so narrow scope and short leases matter more than the brand on the box.

## HashiCorp Vault vs alternatives

**Infisical** is a simpler secrets manager with a friendlier start for small teams and environment variable workflows. Vault is deeper on dynamic credentials, PKI and encryption services, and heavier to operate.

**Keycloak** manages human identity, single sign on and federation. It answers who a user is. Vault answers what secrets that identity may use. Many estates run both.

**Snyk** finds vulnerabilities in code and dependencies. It does not store or issue your production secrets. Use Snyk to find risk and Vault to control credentials.

### Compare at a glance

| Feature | HashiCorp Vault | Infisical | Keycloak | Snyk |
| --- | --- | --- | --- | --- |
| Free plan | Yes, self hosted | Yes | Yes, self hosted | Yes |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Best for | Secrets and encryption | Team secrets and env vars | Identity and sign on | Vulnerability scanning |
| Dynamic credentials | Yes | Limited | No | No |
| You run it | Yes, or managed | Optional | Yes | No |

Check the official site for current rival prices before you pay.

## Watch: HashiCorp Vault in action

No verified video length could be confirmed, so no video is embedded here. Start with the official introduction and get started tutorials on the HashiCorp Developer site, then run a local dev server before touching production secrets.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and safe use.

## Source

Facts checked 12 December 2026 against the official HashiCorp Vault documentation. Licence and pricing notes reflect December 2026 readings of official and licence material. Re-check before you pay or deploy: http://developer.hashicorp.com/vault/docs/v1.18.x/what-is-vault
