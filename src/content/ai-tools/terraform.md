---
id: AIT-1266
title: Terraform
slug: terraform
description: "Terraform is the HashiCorp infrastructure as code tool for building cloud resources from configuration files. The CLI is free to use."
category: ai-coding-tools
subcategory: Infrastructure as Code
topics: [infrastructure as code, cloud provisioning, devops, automation]
entities: [terraform, hashicorp, ibm, hcp terraform]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Terraform free?
    a: "Yes. The Terraform CLI is free to download and use. HCP Terraform, the hosted service, has a free plan for up to 500 managed resources and paid plans priced per managed resource."
  - q: Is Terraform open source?
    a: "No. Current Terraform releases use the Business Source License 1.1. That licence makes the source available, but it is not an OSI approved open source licence."
  - q: Who owns Terraform?
    a: "HashiCorp makes Terraform. IBM completed its acquisition of HashiCorp on 27 February 2025, so HashiCorp is now an IBM company."
  - q: What language does Terraform use?
    a: "Terraform configuration is usually written in HashiCorp Configuration Language, called HCL. The language describes the end state you want, rather than listing every step."
  - q: What is a Terraform provider?
    a: "A provider is a plugin that lets Terraform talk to a platform or service through its API. Providers exist for major clouds and for many other services."
  - q: What is Terraform state?
    a: "State is the record Terraform keeps of the real resources it manages. Terraform compares state with your configuration to work out what must change."
  - q: What is HCP Terraform?
    a: "HCP Terraform is the hosted service for team workflows. It can run Terraform remotely and store shared state, with access controls and a private registry."
  - q: How much does HCP Terraform cost?
    a: "The free plan covers up to 500 managed resources. Paid plans charge per managed resource per hour, starting with Essentials at 0.00013 US dollars per resource hour on the official pricing page checked for this page."
  - q: How is Terraform different from Ansible?
    a: "Terraform mainly provisions infrastructure and tracks it in state. Ansible mainly configures machines and runs ordered tasks on them. Many teams use both."
  - q: How is Terraform different from OpenTofu?
    a: "OpenTofu is a fork created after the Terraform licence change. It keeps a similar workflow and uses the Mozilla Public License 2.0, which is an open source licence."
vendor: HashiCorp
officialUrl: https://developer.hashicorp.com/terraform
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux, web]
factsCheckedOn: 2026-12-12
alternatives: [opentofu, ansible, kubernetes]
kind: tool
---

## Summary

Terraform is an infrastructure as code tool from HashiCorp. You describe cloud and on premises resources in configuration files. Terraform then builds, changes and removes those resources through provider APIs. The command line tool is free to use. The hosted HCP Terraform service is separate and has its own free and paid plans.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Provisions and manages infrastructure from configuration files |
| Vendor | HashiCorp, an IBM company |
| Free offer | Terraform CLI free to use; HCP Terraform free plan up to 500 managed resources |
| Paid plans | HCP Terraform priced per managed resource per hour |
| Licence | Business Source License 1.1 for current releases; not OSI open source |
| Platforms | Windows, macOS, Linux, plus HCP Terraform on the web |
| Official site | https://developer.hashicorp.com/terraform |
| Facts checked on | 12 December 2026 |

## What is Terraform?

Terraform lets teams define infrastructure in files that can be versioned, reused and shared. Instead of clicking through a cloud console by hand, an engineer writes the resources the project needs. That can include compute, storage and networking. It can also include higher level items such as DNS entries and SaaS features.

The configuration language is declarative. You describe the end state you want. Terraform works out the order of operations from the dependencies between resources. It builds a resource graph, shows a plan, and waits for approval before it applies changes. A reviewer can see what will change before anything happens.

Providers connect Terraform to real platforms. HashiCorp and the community have written thousands of providers, listed in the Terraform Registry. They cover the major clouds and many other services with an API. Modules package reusable collections of configuration.

Terraform keeps a state file that maps configuration to real resources. State is how Terraform knows what already exists. It must be protected and shared with care in a team. HCP Terraform provides hosted state, remote runs, access controls and a private registry. 
One point needs plain words. Terraform is not open source under its current licence. Releases from version 1.6.0 use the Business Source License 1.1. The source is available and ordinary internal use is allowed, but the licence restricts competing hosted or embedded offerings. It is not an OSI approved open source licence. Earlier releases used the Mozilla Public License 2.0. Check the difference with your legal team if open source is a firm requirement.

Ownership also changed. IBM completed its acquisition of HashiCorp on 27 February 2025. HashiCorp still makes Terraform, and official pricing now appears under IBM branding as IBM Terraform. 
## Features

1. **Declarative configuration.** You describe the desired end state in HCL files. Terraform calculates the steps needed to reach that state.
2. **Plan before apply.** Terraform shows the changes it intends to make and asks for approval. This makes review possible before real resources change.
3. **Providers for many platforms.** Provider plugins talk to cloud and SaaS APIs. The Registry lists thousands of providers from HashiCorp, partners and the community.
4. **State tracking.** The state file records the resources under management. Terraform uses it to detect drift and to plan the next change accurately.
5. **Reusable modules.** Modules bundle related resources into a tested unit. Teams share modules through the public Registry or a private registry in HCP Terraform.
6. **Team workflow in HCP Terraform.** The hosted service adds remote execution, shared state, version control links, access controls and policy checks on suitable plans.

## Use cases

1. **Building a cloud network.** A team defines virtual networks, subnets and security rules in code, then repeats the same layout in each region.
2. **Launching application servers.** Engineers provision virtual machines and load balancers for a new service, with the same settings every time.
3. **Creating test environments.** A project spins up a full copy of its infrastructure for testing, then destroys it to stop paying for idle resources.
4. **Managing DNS and SaaS settings.** Records and service settings are reviewed in pull requests instead of being changed by hand in a console.
5. **Setting up Kubernetes clusters.** Terraform provisions the cluster and its cloud dependencies, while Kubernetes runs the workloads inside it.
6. **Standardising across clouds.** A company uses one workflow and one review process for resources on more than one cloud provider.
7. **Recovering after failure.** Because the setup lives in version control, a team can rebuild an environment from files after a serious incident.
8. **Controlling change.** Reviewers read the plan output on a pull request and approve only the changes they understand.

## Best for

1. **Cloud and platform teams.** Terraform gives them one repeatable way to provision resources across providers.
2. **DevOps engineers.** The plan and apply workflow fits code review and automation pipelines well.
3. **Teams with many environments.** Modules keep development, staging and production consistent without copying console clicks.
4. **Organisations that need an audit trail.** Configuration in version control shows who changed what and why.

## How to use Terraform

1. **Install the CLI.** Download Terraform for Windows, macOS or Linux from the official site, or install it with a package manager. Check the version before you start.
2. **Write configuration.** Create files that declare the provider and the resources you need. Start small, with one resource you understand well.
3. **Initialise the project.** Run the init command in the project folder. Terraform downloads the providers and modules your configuration names.
4. **Review the plan.** Run the plan command and read every line. Confirm that creates, updates and destroys match your intent.
5. **Apply and verify.** Run the apply command, approve the plan, then check the real resources in the provider console. Commit the configuration to version control.

## How to get the best results

1. **Keep state safe.** Use remote state with locking for team work. Never edit state by hand unless you fully understand the result.
2. **Use modules for repeated patterns.** A tested module beats copied code. Version your modules so upgrades are deliberate.
3. **Pin provider versions.** Record exact provider versions and review upgrades like any other dependency change.
4. **Separate environments.** Keep production apart from test work, with separate state and separate credentials.
5. **Read every plan.** Treat destroy and replace actions as a stop sign. Ask why they appear before you approve.

## Prompts to try

Terraform has no AI prompt box of its own. These are planning prompts for a separate chatbot. Use the answers to plan your work, then write and test the configuration yourself.

1. **Plan a first project.** "I want to learn Terraform on one cloud. Suggest a small first project with three resources and explain each file I need."
2. **Explain a plan.** "Explain this Terraform plan output in plain words and flag anything that destroys or replaces a resource: [paste plan]."
3. **Design a module.** "Help me design a reusable Terraform module for a standard web server. List inputs, outputs and sensible defaults."
4. **Review for risk.** "Review this Terraform configuration for security risks, hard coded secrets and overly open network rules: [paste code]."

## Pros and cons

**Pros:** one workflow across many providers, a clear plan before changes, strong module reuse, configuration that fits code review, and a large provider ecosystem. The CLI is free, and HCP Terraform has a free plan for small estates.

**Cons:** state needs careful handling, and mistakes can destroy real resources. The current licence is source available rather than open source, which rules it out for some teams. HCP Terraform paid pricing grows with resource count, so large estates must model the bill. Provider quality varies outside the major clouds.

## Pricing

The Terraform CLI is free to download and use under the Business Source License 1.1. You still pay your cloud provider for the resources Terraform creates.

HCP Terraform is a separate hosted service. Its free plan covers up to 500 managed resources, with remote execution, version control integration, a private module registry and single sign on. Paid plans are Essentials, Standard and Premium. They charge per managed resource per hour, billed monthly. On the official IBM pricing page checked on 12 December 2026, the hourly rates per managed resource were 0.00013 US dollars for Essentials, 0.00064 for Standard and 0.00135 for Premium. That is roughly ten cents per resource per month on Essentials, but not a flat monthly price, so no monthly starting price is listed in the frontmatter. Each partial hour counts as a full hour.

One conflict should be stated plainly. The official plan documentation text says the free plan includes policy enforcement, while its own comparison table marks policy enforcement as unavailable on Free and Essentials. Check the current plan page before relying on that feature.

Terraform Enterprise, the self managed edition, is priced through sales. Confirm current prices on the official page before you commit.

## Responsible use

Terraform can create and destroy real infrastructure, so treat apply rights like production access. Limit who can approve changes. Keep credentials and secrets out of configuration files and out of version control. Protect state files, because they can contain sensitive values. Review plans for open network rules and public storage before approving. Test changes in a separate environment first. Respect the licence terms, especially if you plan to offer a hosted service built on Terraform.

## Terraform vs alternatives

**OpenTofu** is the fork created after HashiCorp changed the Terraform licence in 2023. It keeps a very similar workflow and configuration style, and it uses the Mozilla Public License 2.0. Choose OpenTofu when a true open source licence and community governance matter most. Choose Terraform for the official product, its hosted service and direct vendor support.

**Ansible** solves a different problem. It configures machines and runs ordered tasks over SSH, using YAML playbooks. Terraform provisions the machines and cloud resources and tracks them in state. Many teams use Terraform to build the estate and Ansible to configure what runs on it.

**Kubernetes** runs container workloads inside a cluster. It does not replace Terraform for building the cluster, networks and cloud services around it. The two are often used together, with Terraform provisioning the platform and Kubernetes managing the applications.

### Compare at a glance

| Feature | Terraform | OpenTofu | Ansible | Kubernetes |
| --- | --- | --- | --- | --- |
| Main job | Provision infrastructure | Provision infrastructure | Configure machines and run tasks | Run container workloads |
| Free offer | CLI free; HCP free plan to 500 resources | Free and open source | Free community tooling | Free and open source |
| Paid plans from | Per managed resource per hour on HCP Terraform | Check official site | Check official site | Check official site |
| Licence | Business Source License 1.1 | Mozilla Public License 2.0 | Open source community edition | Apache License 2.0 |
| Best for | Cloud provisioning with plan review | Open source Terraform style workflow | Server configuration after provisioning | Container orchestration at scale |

Rival paid prices are marked check official site where this page did not verify a current starting price. Prices checked 12 December 2026.

## Watch

No video is embedded on this page. Start with the official Terraform documentation and tutorials at https://developer.hashicorp.com/terraform and follow the get started path for your cloud provider.

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts, licence position and prices checked 12 December 2026 against the official Terraform documentation at https://developer.hashicorp.com/terraform, the HCP Terraform plan documentation, and the official IBM HashiCorp pricing page. Re-check on the official site before you rely on a price or a licence term.
