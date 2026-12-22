---
id: AIT-2490
title: Spacelift
slug: spacelift
description: "Spacelift runs and governs Terraform, OpenTofu, Pulumi and other infrastructure code from one place, with policies, drift checks and a free plan."
category: ai-coding-tools
subcategory: Infrastructure as Code Platforms
topics: [infrastructure as code, terraform, opentofu, pulumi, devops, platform engineering, policy as code, drift detection]
entities: [spacelift, terraform, opentofu, pulumi, ansible, kubernetes, cloudformation, terragrunt]
priority: P2
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "Is Spacelift free?"
    a: "Yes. Spacelift has an always free plan for up to two users with one public worker. The official site says it needs no credit card and has no time limit."
  - q: "How much does Spacelift cost?"
    a: "Paid plans start with Starter at 399 dollars per month on an annual subscription, with 10 users and two public workers. Business and Enterprise are priced by quote."
  - q: "Is Spacelift an AI tool?"
    a: "Not at its core. Spacelift is an infrastructure orchestration platform. It now adds an AI layer called Spacelift Intelligence, with Infra Assistant and Intent, on top of the core platform."
  - q: "What tools does Spacelift work with?"
    a: "Spacelift supports Terraform, OpenTofu, Pulumi, CloudFormation, Terragrunt, Ansible and Kubernetes. You bring your own infrastructure code and Spacelift runs and governs it."
  - q: "What is a Spacelift stack?"
    a: "A stack is the basic building block in Spacelift. It combines your source code, the tool you use, environment settings and the current state of your infrastructure."
  - q: "What is a Spacelift worker?"
    a: "A worker is the compute that carries out your runs. Public workers are hosted by Spacelift. Private workers run in your own cloud environment on higher plans."
  - q: "Does Spacelift detect infrastructure drift?"
    a: "Yes, on the Business plan and above. Drift detection checks for changes made outside your infrastructure code and can optionally fix them."
  - q: "Can Spacelift run in my own cloud?"
    a: "Yes. Private workers run in your own environment on Business and Enterprise plans. Self-hosted, single-tenant and FedRAMP deployments are available on request on Enterprise."
  - q: "How does Spacelift handle cloud credentials?"
    a: "Spacelift offers dynamic and short-lived credentials for AWS, Azure and Google Cloud. This avoids storing long-lived cloud secrets in the platform."
  - q: "Who is Spacelift best for?"
    a: "Spacelift is best for platform engineering and DevOps teams that manage shared infrastructure across many teams and clouds and have outgrown hand-built pipelines."
vendor: Spacelift
officialUrl: https://spacelift.io
pricing:
  free: true
  from: 399
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-14
alternatives: [terraform, opentofu, pulumi]
kind: tool
---

## Summary

Spacelift is a platform for running and governing infrastructure as code. It works with tools your team may already use. These include Terraform, OpenTofu, Pulumi, CloudFormation, Terragrunt, Ansible and Kubernetes. You connect your code repository. Spacelift then plans, previews, approves and applies changes in one place.

Spacelift is not an AI tool at its core. Its core job is infrastructure orchestration. That means it coordinates deployments, access, policies and checks. The company now adds an AI layer called Spacelift Intelligence. That layer includes Infra Assistant and Intent. The AI features sit on top of the same governed workflow.

There is a real free plan. It covers up to two users and one public worker. Paid plans start at 399 dollars per month on an annual subscription. That jump is large for a small team. 
## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Runs and governs infrastructure as code from one control plane |
| Vendor | Spacelift |
| Core type | Infrastructure orchestration platform, not AI at its core |
| AI layer | Spacelift Intelligence, with Infra Assistant and Intent |
| Supported tools | Terraform, OpenTofu, Pulumi, CloudFormation, Terragrunt, Ansible and Kubernetes |
| Free plan | Yes, two users and one public worker, no credit card and no time limit |
| Paid plans from | 399 dollars per month for Starter on an annual subscription |
| Higher plans | Business and Enterprise by quote |
| Platforms | Web |
| Official site | https://spacelift.io |
| Facts checked on | 14 December 2026 |

## What is Spacelift?

Spacelift helps platform and DevOps teams provision, configure and govern infrastructure from one control plane. Teams keep their current tools. Spacelift wraps them with shared runs, approvals, policies and visibility.

The basic unit is a stack. A stack combines source code from a version control system, the tool you choose and the environment where the code runs. It also holds state and settings for that part of your infrastructure. A run is a job that can change infrastructure. A proposed run previews a change. A tracked run applies a change after the required checks.

Spaces organise resources and access, much like namespaces in Kubernetes. Teams use them for role-based access control and partial admin rights. Workers carry out runs. Public workers are hosted by Spacelift, with each run in its own isolated container. Private workers run in your own cloud on Business and above.

Spacelift Intelligence is the AI layer. Infra Assistant is a chat panel inside Spacelift. It can answer questions about your infrastructure in plain language. It can explain a change or a drift. It can also summarise a failed run. Intent is a natural-language deployment model. Developers request infrastructure through their own AI client using the Spacelift MCP server. Intent then turns the request into governed infrastructure actions.

That AI layer does not change what Spacelift is. It is an infrastructure platform with AI features added, not an AI product with infrastructure added.

## Features

1. **Multi-tool infrastructure support.** Spacelift supports Terraform, OpenTofu, Pulumi, CloudFormation, Terragrunt, Ansible and Kubernetes. A company does not need to force every team onto one tool. It can govern different tools from one place, including during a migration.

2. **Policy as code.** Policies are based on Open Policy Agent. Plan policies can restrict resources or settings. Approval policies can require more than one approver. Push and notification policies control code change behaviour and alerts. A policy library gives reusable starting points.

3. **Stack dependencies.** Stacks can depend on other stacks and pass outputs between them. A network stack can apply before the cluster that needs it. This keeps state files smaller and makes failures easier to locate.

4. **Drift detection and scheduling.** Drift means real infrastructure no longer matches the code. Spacelift can check for drift on a schedule and optionally fix it. Advanced scheduling also covers runs, tasks and stack deletion. These are Business plan features.

5. **Self-service with Blueprints and templates.** Blueprints are YAML templates for stacks. Platform teams offer approved patterns and developers create infrastructure without a ticket for every small need. Templates are reusable configurations with different inputs. This set sits on the Business plan.

6. **AI help through Spacelift Intelligence.** Infra Assistant answers questions about stacks, state and runs. It can help create policies without hand-writing Rego. Intent lets developers request infrastructure in natural language through an AI client, under the same policies and visibility.

## Use cases

1. **Running Terraform or OpenTofu as a team.** Pull requests get a plan preview. Approved changes apply through a tracked run with a shared record.

2. **Governing many teams and clouds.** Policies block risky resources. Spaces limit who can see or change each area.

3. **Migrating between infrastructure tools.** Terraform today, OpenTofu tomorrow, Pulumi or Ansible elsewhere. Spacelift orchestrates the mix during the move.

4. **Splitting large configurations into stacks.** Smaller stacks review faster and fail in smaller ways. Dependencies keep the order correct.

5. **Catching manual cloud changes.** Scheduled drift checks surface console changes that no longer match the code.

6. **Offering self-service infrastructure.** Blueprints turn approved patterns into options developers can use without waiting on a central team.

7. **Keeping credentials short-lived.** Dynamic credentials for AWS, Azure and Google Cloud reduce stored long-lived keys.

8. **Testing ideas quickly with Intent.** Request test infrastructure in natural language. Keep production on reviewed infrastructure code, as the official guidance advises.

## Best for

1. **Platform engineering teams.** Policies, Spaces, templates and one resource view help teams that run shared infrastructure for many developers.

2. **DevOps teams with mixed tools.** Terraform, Ansible and Kubernetes can be governed in one place. That is the clearest reason to choose Spacelift over a single-tool runner.

3. **Companies with compliance needs.** Policy as code and approvals support regulated work. Enterprise adds SAML 2.0 single sign-on, MFA and an audit trail. Self-hosted and FedRAMP options are available on request.

4. **Small teams testing the workflow.** The free plan suits one or two people learning the model, with version control integration, dependencies and cost estimation.

Spacelift is a weaker fit for a solo developer with one small project. The free plan may work, but the paid jump to 399 dollars per month is hard to justify at that scale.

## How to use Spacelift

1. **Create an account.** Start with the free plan on the official site. It needs no credit card and has no time limit.

2. **Connect your version control system.** Link the repository that holds your infrastructure code. Pull requests can trigger proposed runs. Merges can trigger tracked runs.

3. **Create your first stack.** Choose the repository, folder and tool, such as Terraform or OpenTofu. Set variables and add cloud integration for short-lived credentials.

4. **Review a proposed run.** Open a pull request with a small change. Read the plan preview. Check what will be created, changed or destroyed.

5. **Apply and watch the result.** Confirm the tracked run and watch each phase. If a run fails, read the logs or ask Infra Assistant to explain them.

Start with a non-production stack and a small first change.

## How to get the best results

1. **Keep stacks small and clear.** One stack should own one clear part of the infrastructure. Use dependencies to order stacks instead of one giant file.

2. **Write policies early.** Decide which resources are never allowed and which changes need extra approval. Encode those rules before the platform grows.

3. **Use Spaces to mirror team boundaries.** Give each team the access it needs and no more. Review access when people change roles.

4. **Schedule drift checks where they matter.** Production stacks deserve regular checks on the Business plan. Pair each alert with a clear owner.

5. **Keep production on infrastructure code.** Use Intent for experiments. Keep production changes in reviewed code with a clear history.

## Prompts to try

Replace the bracketed parts with your own details. Review every proposed change before you approve it.

1. "Explain why the last run on stack [stack name] failed. Quote the exact error. Then suggest the smallest safe fix."
2. "What is deployed in Space [space name] right now? List the stacks, the tool each stack uses and who changed each stack last."
3. "Create a test [resource type] in [cloud provider] for project [project name]. Show me the plan first. Do not apply anything until I confirm."
4. "Write a policy that blocks [resource type] unless it has the tag [tag name]. Explain the policy in plain language before I save it."

## Pros and cons

**Pros**

- One control plane for Terraform, OpenTofu, Pulumi, Ansible, Kubernetes and more.
- A real free plan with two users, one public worker and no time limit.
- Strong governance through policy as code, Spaces and approvals.
- Stack dependencies keep large estates split into safer pieces.
- Dynamic short-lived cloud credentials reduce stored secrets.
- Private workers, self-hosted and FedRAMP options cover strict security needs.
- AI help explains runs and infrastructure in plain language.

**Cons**

- The paid jump is steep. Starter begins at 399 dollars per month on an annual subscription.
- Key features sit on higher plans. Drift detection and Blueprints need Business. Audit trail and SAML 2.0 need Enterprise.
- Business and Enterprise prices are quote only. Budgeting needs a sales conversation.
- The platform adds concepts to learn. Stacks, Spaces, workers and policies take time to master.
- It is more platform than a small project needs. Simple pipelines may cost less and do enough.

## Pricing

Spacelift pricing is based on plan tier, users and worker capacity. Workers are the compute that runs your jobs. More workers mean more runs in parallel. Prices are in US dollars.

The Free plan costs 0 dollars. It includes two users and one public worker. It also includes Spaces, infrastructure tool support, version control integration, dependencies, resource visualisation and cloud cost estimation. The official site says it needs no credit card and has no time limit.

Starter starts at 399 dollars per month. It is an annual subscription. It includes 10 users and two public workers. It adds the policy as code engine, a private module registry, webhooks and notifications. There is no cheaper paid step between Free and Starter. That gap is the main pricing weakness for small teams.

Business is priced by quote. It adds unlimited users and public or private workers. It also adds drift detection, Blueprints, templates, advanced scheduling and a private provider registry. Silver support is included. A named customer success manager comes from three workers.

Enterprise is also priced by quote. It starts at five workers, public or private. It adds an audit trail, SAML 2.0 single sign-on, OIDC API keys, MFA and Gold support. Self-hosted, single-tenant and FedRAMP deployments are available on request. So are 100 or more workers.

| Plan | Monthly price at a glance | Users | Workers |
| --- | --- | --- | --- |
| Free | 0 dollars | 2 | 1 public worker |
| Starter | From 399 dollars, annual subscription | 10 | 2 public workers |
| Business | Request a quote | Unlimited | Public or private workers |
| Enterprise | Request a quote | Unlimited | Starts at 5 workers, public or private |

Check the official pricing page before you buy, and confirm quote-based details in writing.

## Responsible use

Infrastructure tools can create, change and delete real systems. Treat every apply as a production action. Read the plan before you approve it. Pay close attention to anything marked for destruction. A small code change can remove a database or open a network path.

Keep approvals in place for sensitive stacks. Use policies to block known dangerous patterns. Give people the least access they need through Spaces. Prefer short-lived cloud credentials over stored keys. Rotate any secret that may have leaked.

Be careful with AI features. Infra Assistant can explain and summarise. Intent can act on natural-language requests. Neither removes your duty to review. Keep build actions behind policy and confirmation. Test AI-driven changes away from production first. Never paste passwords or private keys into a chat prompt.

Plan for cost too. Test resources still bill until deleted, so use cost estimation and schedule cleanup where your plan allows it.

## Spacelift vs alternatives

Terraform is an infrastructure as code tool. You write configuration and Terraform plans and applies it. Spacelift does not replace that authoring step. It runs Terraform and other tools with team workflow and governance around them. Choose Terraform alone for simple setups. Add Spacelift when many teams need shared control.

OpenTofu is the open-source fork of Terraform. It uses similar configuration and providers. Spacelift supports OpenTofu as a run backend. A team can adopt OpenTofu for licensing or community reasons. It can still use Spacelift for approvals, policies and visibility.

Pulumi lets you define infrastructure in general-purpose programming languages. Examples include Python and TypeScript. Pulumi also has its own cloud management layer. Spacelift can orchestrate Pulumi alongside other tools. Choose Pulumi when code-first authoring is the main need. Choose Spacelift when governing a mixed estate is the main need.

| Tool | Main role | Free plan | Paid price |
| --- | --- | --- | --- |
| Spacelift | Orchestrates and governs many infrastructure tools | Yes, two users and one public worker | From 399 dollars per month |
| Terraform | Writes and applies infrastructure configuration | Check official site | Check official site |
| OpenTofu | Open-source infrastructure as code tool | Check official site | Check official site |
| Pulumi | Infrastructure as code in programming languages | Check official site | Check official site |

## Watch

We have not verified a specific video for this page. For official product material and current feature details, start at the official site: https://spacelift.io

## Frequently asked questions

The questions and answers for this page are rendered from the frontmatter above.

## Source

Facts and pricing were checked on 14 December 2026 on the official Spacelift site at https://spacelift.io, including the official pricing page and the official Spacelift overview page. Prices can change, so confirm current plan details on the official site before you buy.
