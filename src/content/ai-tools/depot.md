---
id: AIT-2241
title: Depot
slug: depot
description: "Depot speeds container builds and CI with remote builders, shared cache and GitHub Actions runners. Plans start at $20 a month after a 7 day trial."
category: ai-coding-tools
subcategory: "Continuous Integration and Build Platforms"
topics: [continuous integration, container builds, docker builds, github actions runners, build cache]
entities: [depot]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Depot free?"
    a: "No free plan was listed in the official readings checked. Depot offers a 7 day free trial with no credit card required, then paid plans start at $20 a month."
  - q: "How much does Depot cost?"
    a: "Developer costs $20 a month for 1 user. Startup costs $200 a month with unlimited users. Business uses custom pricing."
  - q: "What does the Developer plan include?"
    a: "Developer includes 2,000 sandbox minutes, 2,000 GitHub Actions minutes, 500 container build minutes, and 25 GB of cache and registry storage a month."
  - q: "What does the Startup plan include?"
    a: "Startup includes unlimited users, 20,000 sandbox minutes, 20,000 GitHub Actions minutes, 5,000 container build minutes, and 250 GB of storage a month."
  - q: "How do Depot container builds work?"
    a: "You replace the docker build command with depot build. The build runs on a remote builder with a persistent shared layer cache, and the image returns to your machine or goes to a registry."
  - q: "Can Depot build ARM images?"
    a: "Yes. Depot builds x86 and ARM images natively with no emulation. It supports platforms such as linux/amd64 and linux/arm64."
  - q: "Does Depot run GitHub Actions workflows?"
    a: "Yes. Depot offers GitHub Actions runners, and Depot CI runs existing GitHub Actions YAML workflows on Depot compute."
  - q: "What happens when I pass my included minutes?"
    a: "Extra usage is billed rather than blocked. Container builds cost $0.04 a minute on the default builder, and extra storage costs $0.20 per GB a month."
  - q: "Is Depot an AI tool?"
    a: "Not at its core. Depot is build and CI compute infrastructure. It also offers sandboxes and managed agent products, but the core service is fast builds and runners."
  - q: "How large is the default container builder?"
    a: "The default builder has 16 CPUs and 32 GB of memory. Startup and Business customers can configure larger builders with 32 or 64 CPUs."
vendor: Depot
officialUrl: https://depot.dev
pricing:
  free: false
  from: 20
  currency: USD
platforms: [web, cli]
factsCheckedOn: 2026-12-13
alternatives: [buildkite, circleci, jenkins]
kind: tool
---

## Summary

Depot is build and continuous integration compute for software teams. It runs container builds on remote builders with a persistent shared cache, offers GitHub Actions runners, and runs workflows through Depot CI. There is no free plan in the readings checked. A 7 day free trial needs no credit card, then Developer costs $20 a month for 1 user and Startup costs $200 a month with unlimited users. Depot is not an AI model at its core. It is infrastructure that makes builds and CI jobs finish sooner.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Remote container builds, GitHub Actions runners, Depot CI, cache, registry and sandboxes |
| Vendor | Depot |
| Free plan | No free plan listed. A 7 day free trial needs no credit card |
| Paid plans from | $20 a month for Developer with 1 user |
| Team plan | $200 a month for Startup with unlimited users |
| Default builder | 16 CPUs and 32 GB of memory |
| Platforms | Web dashboard and command line tools |
| Official site | https://depot.dev |
| Facts checked on | 13 December 2026 |

## What is Depot?

Depot sells fast compute for the parts of software delivery that wait on machines. The oldest and clearest product is container builds. When you run a Docker image build, Depot sends the build context to a remote builder running an optimized BuildKit setup. The builder does the work, stores the layer cache in a persistent cache for your project, and sends the finished image back to your machine or pushes it to a registry. The next build, whether from you, a teammate, or a CI job, can reuse those cached layers instead of rebuilding them.

The second product area is CI compute. Depot offers hosted GitHub Actions runners, so a workflow can run on Depot machines by changing the runner label. Depot CI goes further and runs existing GitHub Actions YAML workflows on Depot compute, with sandbox jobs, dashboard logs and metrics, and local workflow runs before you push. Depot says a commit can reach a running job in 2 to 3 seconds.

Around those products sit a registry, cache storage, sandboxes, and managed agent products that run coding agents in Depot sandboxes. Those agent products explain why Depot appears in a coding tools directory, but the core is not artificial intelligence. Depot does not write code or answer questions. It provides fast, isolated machines where builds, tests, and agents run. Model costs stay on your own account.

## Features

1. **Remote container builds.** Replace docker build with depot build and keep the same flags. The build runs on a remote builder with 16 CPUs and 32 GB of memory by default.
2. **Persistent shared layer cache.** Each project keeps its Docker layer cache on fast storage between builds. Your team and CI jobs share it, so built layers are reused.
3. **Native x86 and ARM builds.** Depot builds multiplatform images natively for x86 and ARM with no emulation. That removes the slow emulation path many teams use when they need an ARM image from an x86 runner.
4. **GitHub Actions runners.** Workflows can run on Depot hosted runners by changing the runner label. Plans include a monthly pool of GitHub Actions minutes, separate from container build minutes.
5. **Depot CI.** Depot CI runs existing GitHub Actions YAML workflows on Depot compute, with fast job starts, built in cache, custom images, searchable logs, and sandbox debugging.
6. **Registry, sandboxes and metrics.** Depot Registry stores images, sandboxes run isolated code, and metrics track duration, cache hit rates, and resource use.

## Use cases

1. **Slow Docker builds in CI.** A pipeline that spends most of its time building an image moves that work to a remote builder with a warm cache.
2. **ARM images without emulation.** A team shipping images for both x86 servers and ARM machines builds both natively in one command. No separate ARM runner and no emulation slowdown.
3. **Sharing cache across a team.** Developers and CI jobs point at the same project, so a layer built once is reused by the next build anywhere.
4. **Faster GitHub Actions jobs.** A team keeps its workflow files and switches the runner label to Depot runners. The included monthly minutes cover a set amount, then extra minutes are billed.
5. **Running workflows before pushing.** Depot CI can run a workflow against your local working tree, including uncommitted changes. You learn whether CI passes before the commit reaches GitHub.
6. **Debugging a failing CI job.** Connect to the sandbox running the job and inspect it directly. CPU and memory metrics show whether it ran out of resources.
7. **Isolated runs for coding agents.** Sandboxes give coding agents an isolated place to run code and tests. Compute draws from the same included sandbox minute pool as Depot CI.
8. **A solo developer with heavy builds.** The $20 Developer plan gives one person 500 container build minutes and 2,000 GitHub Actions minutes a month.

## Best for

1. **Teams with slow container builds.** Remote builders plus a persistent shared cache attack the exact problem. The gain depends on cache reuse.
2. **Teams building for ARM and x86.** Native builds for both architectures remove emulation and separate runner upkeep. This is a clear, concrete reason to choose Depot.
3. **GitHub Actions users who want faster runners.** Changing the runner label is a small move. Depot CI is the bigger step for its dashboard, cache, and local runs.
4. **Solo developers and small teams.** Developer at $20 a month fits one user. A team needs Startup at $200 a month for unlimited users, so count users before you compare prices.

## How to use Depot

1. **Start the trial.** Go to the official site and start the 7 day free trial. The readings show no credit card is required, so you can test with real builds before paying.
2. **Create an organization and project.** Container builds run inside a project that holds the cache. Use one project per application or repository.
3. **Swap the build command.** Install the Depot command line tool, then replace docker build with depot build using the same flags. For GitHub Actions, Depot provides its own build and bake actions.
4. **Point CI at Depot.** Change runner labels to Depot runners, or migrate workflows to Depot CI. Keep original workflows running in parallel until you trust the switch.
5. **Watch usage against your plan.** Track build minutes, runner minutes, sandbox minutes, and storage monthly. Extra usage bills automatically.

## How to get the best results

1. **Order Dockerfile steps for cache reuse.** Put rarely changing steps early. Copy dependency files before copying all source code.
2. **Measure before and after.** Record build times and cache hit rates first, then compare during the trial. Your baseline decides whether the plan pays.
3. **Count every minute pool.** Build, runner, and sandbox minutes are separate pools. One workflow can draw from two pools at once.
4. **Watch the user count jump.** Developer covers 1 user at $20 a month. The second user pushes you toward Startup at $200 a month, a ten times jump, so plan team adoption with that step in mind.
5. **Set cache and usage guardrails.** Configure cache retention and storage policy per project so old layers do not grow storage bills. Review who can trigger builds and what secrets CI jobs can reach.

## Prompts to try

Depot runs builds and CI, so it is not a chatbot. These prompts work in your AI assistant while you plan. Remove keys, secrets, and private code first.

1. **Speed up a Dockerfile.** "Review this Dockerfile for layer cache reuse. Suggest a step order so dependency layers stay cached when only source code changes: [paste Dockerfile]." Good before a trial.
2. **Estimate Depot cost.** "My team uses [number] container build minutes, [number] GitHub Actions minutes, and [number] GB of cache storage a month. Estimate Depot Developer and Startup cost with overages." Good for budgeting.
3. **Plan a CI migration.** "Plan a move from GitHub hosted runners to Depot runners for [project]. List workflow changes, risks, and how to run both in parallel during the switch." Good before migration.
4. **Compare build options.** "Compare remote container builders with shared cache against local builds and standard CI runners for [team]. Cover speed, cost shape, and operations effort." Good for a clear choice.

## Pros and cons

**Pros:** The switch is small, since depot build accepts the same arguments as docker build. The shared cache lets teammates and CI reuse layers. Native ARM and x86 builds remove emulation. Concurrency is unlimited on all plans. The 7 day trial needs no credit card. Depot CI adds fast starts, local runs, and sandbox debugging.

**Cons:** There is no free plan, only the trial. Developer covers 1 user, so teams face the jump to $200 a month. Several metered pools bill extra usage automatically, so busy months cost more than the plan fee. Larger builders need Startup or Business. Depot CI has no Windows sandboxes in the readings. Builds run on Depot infrastructure, which some teams cannot accept.

## Pricing

Prices below come from official Depot pricing and documentation readings checked on 13 December 2026. Every plan is a flat monthly fee with included minutes and storage, then metered rates past the included amounts. The trial lasts 7 days and needs no credit card.

| Plan | Price | What you get |
| --- | --- | --- |
| Developer | $20 a month, 1 user | 2,000 sandbox minutes, 2,000 GitHub Actions minutes, 500 container build minutes, 25 GB cache and registry storage, unlimited concurrency, community support |
| Startup | $200 a month, unlimited users | 20,000 sandbox minutes, 20,000 GitHub Actions minutes, 5,000 container build minutes, 250 GB cache and registry storage, larger builders, role based access, email support |
| Business | Custom | Custom minutes and storage, dedicated options and advanced controls in the readings |

Past the included amounts, container builds cost $0.04 a minute on the default builder, $0.08 at 32 CPUs, and $0.16 at 64 CPUs. Extra storage costs $0.20 per GB a month. Sandbox compute past the pool costs $0.00005 per vCPU second, billed by the second. GitHub Actions minutes past the pool were listed at $0.006 a minute for the base 2 vCPU Linux runner.

Two details shape the real bill. Included sandbox minutes are measured at 2 vCPUs, so larger and macOS sandboxes use the pool faster. The pools are also separate, so one workflow can spend runner minutes and build minutes at once. Add up usage across all pools during the trial.

## Responsible use

Build systems run your code and often hold secrets, so treat Depot access like production access. Limit who can trigger builds, keep secrets out of Dockerfiles and logs, and review members when people leave. Fork pull request builds are isolated from the project cache, but still review workflow changes from outside contributors. Watch usage, since overages bill automatically. Test on one repository first.

## Depot vs alternatives

**Buildkite** is a CI platform with a hosted control plane and agents that can run on your own machines. It suits teams that need code and compute to stay in their own environment. Depot runs builds and jobs on its own infrastructure in exchange for speed and no agent upkeep.

**CircleCI** is a hosted CI service where pipelines run on vendor machines. It suits teams that want a full hosted CI system. Depot focuses first on container builds, cache, and runner speed, with Depot CI built on GitHub Actions YAML.

**Jenkins** is a CI server you run and manage yourself. It suits teams that want full control and accept the server upkeep. Depot removes the server and builder upkeep, but your builds run on Depot machines.

### Compare at a glance

| Feature | Depot | Buildkite | CircleCI | Jenkins |
| --- | --- | --- | --- | --- |
| Free plan | No, 7 day trial | Check official site | Check official site | Check official site |
| Paid plans from | $20 a month | Check official site | Check official site | Check official site |
| Best for | Fast container builds and CI compute | Hybrid CI with your own agents | Hosted CI pipelines | Self run CI server |
| Native ARM image builds | Yes | Check official site | Check official site | Check official site |
| Builds run on vendor machines | Yes | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours and setup guides, use the official site at https://depot.dev and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free trial, plan prices, included minutes, how container builds work, ARM support, GitHub Actions support, overage billing, whether Depot is an AI tool, and builder size.

## Source

Facts and prices checked on 13 December 2026 against official Depot documentation and pricing readings at depot.dev, including the container builds and Depot CI documentation pages. Confirm current plan limits, minute pools, and overage rates on the official site before you rely on them. Official site: https://depot.dev
