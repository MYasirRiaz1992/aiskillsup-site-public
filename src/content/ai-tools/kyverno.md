---
id: AIT-1172
title: Kyverno
slug: kyverno
description: "Kyverno is a free Kubernetes policy engine that validates, mutates, generates and cleans up resources using YAML and CEL policies."
category: ai-security-tools
subcategory: Kubernetes Policy
topics: [kubernetes, policy, admission-control]
entities: [kyverno, cncf, nirmata]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Kyverno free?"
    a: "Yes. It is open source under Apache 2.0 with no licence fee or seat count. You run it in your own cluster."
  - q: "What does Kyverno mean?"
    a: "It comes from the Greek word for govern."
  - q: "Do I need a new policy language?"
    a: "No separate language is required. Policies are Kubernetes resources in YAML, with CEL expressions for logic in newer types."
  - q: "Can Kyverno change resources?"
    a: "Yes. Mutation policies can add labels, defaults and security settings before a resource is admitted."
  - q: "Can it generate resources?"
    a: "Yes. Generating policies can create related resources such as NetworkPolicies or ConfigMaps when a trigger appears."
  - q: "What is audit mode?"
    a: "Policies report violations without blocking. It is the safe way to learn impact before enforcing deny rules."
  - q: "Who created Kyverno?"
    a: "Nirmata created Kyverno and donated it to the CNCF. Project reporting says it graduated in March 2026."
  - q: "What happened to ClusterPolicy?"
    a: "Legacy ClusterPolicy types were deprecated in v1.19, with removal planned for v1.20. New policies should use CEL based types."
  - q: "Can Kyverno verify images?"
    a: "Yes. ImageValidatingPolicy can check signatures and attestations before workloads run."
  - q: "Does Kyverno replace pod security standards?"
    a: "No. It can enforce them through ready made policies and add your own rules on top."
vendor: Kyverno project, CNCF
officialUrl: https://kyverno.io/docs/introduction/
pricing:
  free: true
  currency: USD
platforms: [kubernetes, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [kubescape, checkov, falco]
kind: tool
---

## Summary

Kyverno is a free, open source policy engine built for Kubernetes. Platform teams write policies as Kubernetes resources in YAML, with CEL expressions for logic, and Kyverno validates, mutates, generates or cleans up cluster resources. It graduated in the CNCF in March 2026 according to project reporting.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Kubernetes Policy |
| Vendor | Kyverno project, CNCF |
| Free plan | Yes |
| Paid plans | See Pricing section |
| Official site | https://kyverno.io/docs/introduction/ |
| Facts checked on | 12 December 2026 |

## What is Kyverno?

Kubernetes will happily run a privileged container, an image from an unknown registry, or a workload with no owner label. Kyverno sits in the admission path and checks each request against your policies before the object is stored. Compliant resources pass. Non compliant resources can be denied, reported, or fixed automatically by mutation.

The name comes from the Greek word for govern. Kyverno was created by Nirmata, donated to the CNCF, and is licensed under Apache 2.0. Policies are ordinary Kubernetes objects, so teams review, version and ship them with the same Git workflows as other manifests. Newer policy types use CEL, the Common Expression Language, in dedicated ValidatingPolicy, MutatingPolicy, GeneratingPolicy, DeletingPolicy and ImageValidatingPolicy resources.

Kyverno is not an AI chatbot and it does not fix flaws inside Kubernetes itself. It enforces the rules your platform team chooses. That makes it useful for secure self service. App teams deploy without waiting for manual review, while guardrails block the mistakes that matter, such as root containers, missing resource limits or images without verified signatures.

A sensible adoption path starts with visibility. Install Kyverno in a staging cluster, apply the Pod Security Standards in audit mode, and share the report with service owners. Fix templates and Helm charts at the source so new workloads pass by default. Next, enforce a short list of rules that prevent real harm, such as privileged containers, host networking, missing resource limits and untrusted registries. Add mutation for safe defaults and generation for namespace basics. Only then consider image verification and stricter production rules. Each step should come with a clear denial message, a documented exception path, and a named owner who can change the policy when it blocks urgent work.

## Features

1. **Validation.** Deny or audit resources that break rules, such as Pods without a team label or containers running as root.
2. **Mutation.** Change resources before admission, for example adding default labels, resource limits or a safe security context.
3. **Generation.** Create related resources automatically, such as a NetworkPolicy or ConfigMap in every new namespace.
4. **Cleanup and deletion.** Remove matching resources on a schedule, such as stale test workloads.
5. **Image verification.** Check container image signatures and attestations before workloads run.
6. **Policy reports and CLI.** Record results as PolicyReports and test policies outside the cluster with the Kyverno CLI and policy library.

## Use cases

1. **Require labels.** Every Pod must carry team and environment labels, so cost and ownership reports stay trustworthy.
2. **Block privileged containers.** Deny workloads that request privileged mode or host networking outside approved namespaces.
3. **Allow only trusted registries.** Images must come from your registry, reducing supply chain surprises.
4. **Set safe defaults.** Mutate workloads to add resource requests, limits and run as non root settings when teams forget.
5. **Generate network policies.** Each new namespace receives a default deny NetworkPolicy without manual steps.
6. **Verify signed images.** Only images with valid signatures and attestations may run in production namespaces.
7. **Clean up test resources.** Delete labelled test workloads after a set age so clusters do not fill with junk.
8. **Audit before enforcing.** Run policies in audit mode first, read the reports, fix violations, then switch to deny.

## Best for

1. **Platform engineering teams.** Kyverno gives guardrails without reviewing every manifest by hand.
2. **Kubernetes heavy organisations.** Policies as Kubernetes objects fit existing GitOps and kubectl skills.
3. **Security and compliance teams.** Pod security, registry and signature rules become code with reports.
4. **Teams that dislike new languages.** YAML plus CEL is easier for many admins than learning a separate policy language.

## How to use Kyverno

1. **Install with Helm.** Add the Kyverno chart to a dedicated namespace in a test cluster. Helm is the recommended production path, and YAML manifests are also available.
2. **Start in audit mode.** Apply one simple policy, such as requiring a team label, without blocking deployments yet.
3. **Read PolicyReports.** See which existing workloads would fail and fix the worst offenders.
4. **Test policies in CI.** Use the Kyverno CLI to apply and test policies against sample resources before they reach the cluster.
5. **Switch key policies to deny.** Enforce a small set of high value rules first, with clear error messages that tell developers how to fix violations.

## How to get the best results

1. **Write error messages for developers.** A denial that says what to change saves a support ticket every time.
2. **Use the policy library first.** Pod Security Standards and common rules already exist. Adapt them instead of starting blank.
3. **Scope policies by namespace.** Production can be strict while a sandbox stays loose.
4. **Plan for policy exceptions.** Real systems need narrow, expiring exceptions with an owner, not silent bypasses.
5. **Watch version changes.** Legacy ClusterPolicy types were deprecated in v1.19 with removal planned for v1.20, so new work should use CEL based policy types.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Draft a policy.** "Write a Kyverno ValidatingPolicy that requires team and environment labels on Pods, with a clear denial message, and explain each field."
2. **Plan a rollout.** "Give a four week plan to move a Kubernetes platform from no policy to enforced pod security with Kyverno, starting in audit mode."
3. **Compare engines.** "Compare Kyverno and OPA Gatekeeper for a platform team that knows YAML but not Rego. Cover mutation, generation and reporting."
4. **Debug a denial.** "A Deployment was denied by Kyverno for missing resource limits. Show how to read the report and fix the manifest."

Before you commit, write down the owner, the upgrade path, and the exit plan. Who patches this system, who reviews its configuration, and how would the team work if it were unavailable for a day. Those answers matter as much as the feature list. Free software removes licence cost, not responsibility. A small pilot with real workloads, honest metrics and a rollback plan will tell you more than any comparison table, including this one. Keep notes from the pilot and share them with the next team, so adoption spreads through evidence rather than enthusiasm alone.

## Pros and cons

**Pros:** Kubernetes native YAML policies, validate, mutate, generate and cleanup in one engine, image verification, policy reports, a useful library, and free Apache 2.0 licensing under CNCF governance.

**Cons:** it only governs Kubernetes resources, so it does not secure apps, networks or cloud accounts by itself. Bad policies can block deployments, and the move from legacy ClusterPolicy to CEL types means older examples need care. Commercial support is separate from the free project.

## Pricing

- **Open source project, $0.** Apache 2.0 licence, no seat count and no usage quota. You run it in your own cluster and pay for that infrastructure.

- **Commercial support, quote based.** Nirmata and other vendors sell support and long term support around Kyverno. Prices are not part of the free project.

Because there is no paid Kyverno tier with a public starting price, this page omits a pricing from figure.

Prices and licence terms checked 12 December 2026. Check the official site before you pay, because prices change.

## Responsible use

Policy is power. A deny rule can stop a release during an incident, and a mutation can change workloads in ways teams do not expect. Test in audit mode, keep policies in Git with review, limit who can edit them, and make exceptions visible and temporary. Never use policy to hide a broken process. Fix the template or chart that creates bad resources.

## Kyverno vs alternatives

**Kubescape** scans Kubernetes posture and compliance and reports risk. Kyverno enforces rules at admission time. Scanning finds drift, policy prevents it.

**Checkov** scans infrastructure as code before deployment. Kyverno checks live requests in the cluster, including resources created outside your pipeline.

**Falco** detects runtime behaviour from system calls. Kyverno decides what may be admitted. One guards the door, the other watches the room.

### Compare at a glance

| Feature | Kyverno | Kubescape | Checkov | Falco |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | Check official site | Check official site | Check official site | Check official site |
| Best for | Admission policy | Posture scanning | IaC scanning | Runtime detection |
| Mutates resources | Yes | No | No | No |
| Runs in cluster | Yes | Optional | No | Yes |

Check the official site for current rival prices before you pay.

## Watch: Kyverno in action

No verified video length could be confirmed, so no video is embedded here. Use the official quick start for validation, mutation and generation in a lab cluster before production use.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free plan, pricing, limits and safe use.

## Source

Facts checked 12 December 2026 against the official Kyverno introduction, quick start and policy type documentation. Re-check version guidance before upgrading: https://kyverno.io/docs/introduction/
