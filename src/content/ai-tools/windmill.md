---
id: AIT-2215
title: Windmill
slug: windmill
description: "Windmill runs scripts, flows and internal apps you write in code. Self host it free, or use Cloud Team from $10 per builder a month."
category: ai-coding-tools
subcategory: "Workflow Automation Platforms"
topics: [workflow automation, scripts, internal apps, self hosting]
entities: [windmill]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Windmill free?"
    a: "Yes. The self-hosted Community plan is free and open source with unlimited executions. Cloud Free gives 1,000 executions a month."
  - q: "How much does Windmill cost?"
    a: "Cloud Team costs $10 per builder and $5 per non-builder a month. Self-hosted Pro starts at $48 a month and Enterprise starts at $120 a month."
  - q: "What can I build with Windmill?"
    a: "You can build scripts, flows that join steps together, and internal apps. You write them in languages such as Python and TypeScript."
  - q: "What are the Community plan limits?"
    a: "Community allows up to 50 users, single sign-on for up to 10 users, and 3 workspaces. It also includes 100 free app guests per 30 days."
  - q: "How do I self host Windmill?"
    a: "You can deploy it with Docker, Kubernetes, or Fargate. You then run the server, the Postgres database, backups, and upgrades yourself."
  - q: "Who can buy self-hosted Pro?"
    a: "Pro is only for individuals, businesses with under 10 employees and under $250k revenue, and seed stage startups. Larger teams need Enterprise."
  - q: "What does Cloud Team include?"
    a: "Cloud Team costs $10 per builder and $5 per non-builder a month. It includes 10,000 executions per seat in the pricing readings."
  - q: "Is Windmill a no-code tool?"
    a: "No. Windmill is code-first, so you write real scripts in languages such as Python or TypeScript. It is not built for beginners who want no code."
  - q: "What support does the free plan get?"
    a: "The free Community plan gets community support on Discord. Paid plans are the route to check if your team needs stronger support terms."
  - q: "How much is Cloud Enterprise?"
    a: "Cloud Enterprise starts at $840 a month in the pricing readings. Check the official site for the current terms before you commit."
vendor: Windmill
officialUrl: https://www.windmill.dev
pricing:
  free: true
  from: 10
  currency: USD
platforms: [web, self-hosted]
factsCheckedOn: 2026-12-13
alternatives: [n8n, activepieces, pipedream]
kind: tool
---

## Summary

Windmill is a code-first platform for scripts, flows, and internal apps. You write code in languages such as Python and TypeScript, then run it as single scripts, joined up flows, or small apps for your team. The self-hosted Community plan is free and open source with unlimited executions. Cloud Team starts at $10 per builder a month. It suits developers and technical teams who want automation they control, and who are happy to write code instead of dragging boxes on a canvas.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Runs scripts, flows, and internal apps written in code |
| Vendor | Windmill |
| Free plan | Yes, self-hosted Community is free and open source; Cloud Free gives 1,000 executions a month |
| Free limits | Community: unlimited executions, up to 50 users, single sign-on up to 10 users, 3 workspaces, 100 free app guests per 30 days |
| Paid plans from | Cloud Team $10 per builder a month; self-hosted Pro from $48 a month; self-hosted Enterprise from $120 a month |
| Platforms | Web, self-hosted with Docker, Kubernetes, or Fargate, or Windmill Cloud |
| Official site | https://www.windmill.dev |
| Facts checked on | 13 December 2026 |

## What is Windmill?

Windmill turns code you write into tools your team can run. A script is one piece of code that does one job, such as cleaning a file, calling an API, or updating records. A flow joins steps together, so the output of one step feeds the next step in a clear order. An app gives people a simple screen to run that work without touching the code underneath.

The big choice is where it runs. You can self host the Community plan for free, which keeps the server and the data under your control. You deploy it with Docker, Kubernetes, or Fargate, and you look after the server, the Postgres database, backups, and upgrades. Or you can use Windmill Cloud and let the vendor run the platform, starting with a small free tier of 1,000 executions a month and then paid seats on Cloud Team.

Windmill is code-first, and that shapes who it fits. If your team already writes Python or TypeScript, scripts feel natural and you keep full control of the logic. If nobody on the team writes code, Windmill will feel hard, because there is no promise of no-code building. Honest limits matter here too. The free Community plan caps users at 50, single sign-on at 10 users, and workspaces at 3.

## Features

1. **Scripts in real languages.** You write scripts in Python, TypeScript, and other supported languages instead of learning a custom builder language. That means your team can reuse skills and libraries it already knows.
2. **Flows that join steps.** A flow links steps in order, so a job can fetch data, transform it, check it, and then save or send the result.
3. **Internal apps.** Apps put a simple screen in front of scripts and flows, so non-builders can run approved work safely. The Community plan includes 100 free app guests per 30 days.
4. **Free self hosting.** The Community plan is open source with unlimited executions, so heavy internal use does not hit a run counter. You can deploy with Docker for a simple start.
5. **Workspaces, users, and single sign-on.** Workspaces keep projects and teams apart, with 3 workspaces on the free Community plan. Community allows up to 50 users in total, while single sign-on covers up to 10 users.
6. **Cloud when you do not want servers.** Windmill Cloud removes server care, with Cloud Free at 1,000 executions a month for testing and Cloud Team at $10 per builder and $5 per non-builder. Team includes 10,000 executions per seat in the pricing readings.

## Use cases

1. **Internal data fixes.** A developer writes a script that repairs bad records, then wraps it in an app so support staff can run it with safe inputs.
2. **API glue work.** A flow can pull data from one service, reshape it, and push it into another service on a schedule or on demand.
3. **Report building.** A script can gather numbers from your systems and build a daily or weekly report for the team.
4. **Admin tools for operations.** Operations teams often need small tools, such as refund checks, account lookups, or bulk updates. Windmill apps give those tools a screen, while the script underneath enforces the rules.
5. **Data imports and cleanups.** A flow can read a file, validate each row, fix common problems, and load clean data into a database.
6. **Checks and alerts.** Scripts can check whether a service, file, or record looks healthy, then send an alert when something is wrong.
7. **Team self service.** A builder can publish an app that lets colleagues run a task themselves, such as generating an export or resetting a test account.
8. **Replacing scattered cron jobs.** Many teams have scripts spread across laptops and old servers with no shared view. Moving them into Windmill gives one place to run, share, and review that work as scripts and flows.

## Best for

1. **Developers who want automation in code.** If your team writes Python or TypeScript, Windmill matches how you already work.
2. **Teams that want to self host for free.** Community is open source with unlimited executions, which is rare and valuable for heavy internal use.
3. **Small teams sharing internal tools.** Apps and free app guests let builders share safe tools with colleagues.
4. **Technical teams outgrowing simple automations.** When a job needs real logic, error handling, and careful data work, code beats boxes.

## How to use Windmill

1. **Pick self hosted or cloud.** Start with Cloud Free if you only want a quick test with 1,000 executions a month. Choose self-hosted Community if you want unlimited executions and control of your data from day one.
2. **Deploy or sign up.** For self hosting, deploy with Docker for the simplest start, or Kubernetes or Fargate if that matches your setup.
3. **Write your first script.** Pick one small job and write it in Python or TypeScript.
4. **Join steps into a flow.** When one script is not enough, build a flow with clear steps for fetching, checking, and saving data.
5. **Share it as an app.** Put a simple app screen in front of the script or flow for colleagues who should run it.

## How to get the best results

1. **Do the seat and compute math early.** Paid pricing comes in parts, with builder seats, non-builder seats, executions, and workers.
2. **Treat self hosting as real operations work.** Free does not mean effortless.
3. **Keep scripts small and flows clear.** One job per script and clear steps per flow make reviews and debugging far easier.
4. **Watch the free caps before they bite.** Community caps users at 50, single sign-on at 10 users, and workspaces at 3.
5. **Check Pro eligibility before you budget for it.** Self-hosted Pro from $48 a month is only for individuals, businesses under 10 employees and $250k revenue, and seed stage startups.

## Prompts to try

Windmill runs your code, so it is not a chatbot. These prompts work in your AI assistant while you design scripts and flows. Remove keys, secrets, and private data first.

1. **Plan a script.** "Plan a Windmill script in [Python or TypeScript] for [task]. List inputs, outputs, error cases, and how to make repeat runs safe." Good before you write the code.
2. **Design a flow.** "Design a Windmill flow for [process]. Break it into clear steps, say what each step returns, and flag where validation belongs." Good for jobs with several stages.
3. **Estimate the bill.** "My team has [number] builders and [number] non-builders and runs about [number] executions a month. Estimate Windmill Cloud Team cost and flag what else could add to the bill." Good for honest budgeting.
4. **Review self hosting readiness.** "List what my team must run and back up to self host Windmill with Docker, including Postgres, upgrades, and restore tests." Good before you choose free self hosting.

## Pros and cons

**Pros:** The self-hosted Community plan is free, open source, and unlimited in executions, which is a strong offer for internal automation. Scripts, flows, and apps cover the full path from one job to a shared team tool. Writing in Python and TypeScript suits developers and keeps logic reviewable.

**Cons:** Self hosting means you run the server, Postgres, backups, and upgrades, so free still costs staff time. Community caps users at 50, single sign-on at 10 users, and workspaces at 3, with community Discord support only. Cloud Free is tiny at 1,000 executions a month. Paid pricing in parts, seats plus compute, can add up faster than the headline suggests. Pro eligibility is restricted to very small teams and seed startups. It is code-first, so beginners who want no code should look elsewhere.

## Pricing

Prices below come from official pricing readings checked on 13 December 2026. Windmill pricing has two paths, self-hosted and cloud, and each path mixes seats with usage or compute. Read the eligibility rules with care, because the cheapest self-hosted paid plan is not open to every company.

| Plan | Price | What you get |
| --- | --- | --- |
| Community, self-hosted | Free, open source | Unlimited executions, up to 50 users, single sign-on up to 10 users, 3 workspaces, 100 free app guests per 30 days, community Discord support, deploy with Docker, Kubernetes, or Fargate |
| Cloud Free | Free | 1,000 executions a month, suited to testing rather than real workloads |
| Cloud Team | $10 per builder, $5 per non-builder a month | Hosted Windmill with 10,000 executions per seat in the readings |
| Pro, self-hosted | From $48 a month, $8 per builder | Only for individuals, businesses under 10 employees and $250k revenue, and seed stage startups |
| Enterprise, self-hosted | From $120 a month | $20 per builder, $10 per non-builder, and $50 per standard worker in the readings |
| Cloud Enterprise | From $840 a month | Hosted enterprise terms, check the official site for current detail |

The free Community plan is the headline for many teams, because unlimited executions remove run counting from daily decisions.

Before you commit, count builders, non-builders, expected executions, and workers for a normal month. Then check whether your company even qualifies for Pro.

## Responsible use

Automation scripts often touch production data, customer records, and internal systems. Limit who can build and who can run each app, review scripts that write data, and keep secrets out of code. If you self host, protect the server and Postgres database, keep backups you have tested, and apply upgrades promptly. Make repeat runs safe where a job charges, sends, or deletes.

## Windmill vs alternatives

**n8n** is a workflow automation tool with a visual builder. It suits teams that want to connect apps with less code. Windmill suits developers who would rather write scripts and flows in Python or TypeScript and self host for free.

**Activepieces** is an automation builder with a visual flow style. It suits operations teams building app to app flows. Windmill is code-first, with apps for sharing tools, so it fits technical teams better than no-code users.

**Pipedream** connects APIs and runs code steps for integrations. It fits glue work between services in the cloud. Windmill covers scripts, flows, and internal apps, with a free self-hosted path that Pipedream style hosted tools do not match in the same way.

### Compare at a glance

| Feature | Windmill | n8n | Activepieces | Pipedream |
| --- | --- | --- | --- | --- |
| Free plan | Yes, self-hosted Community with unlimited executions; Cloud Free 1,000 executions a month | Check official site | Check official site | Check official site |
| Paid plans from | Cloud Team $10 per builder a month; self-hosted Pro from $48 a month with eligibility limits | Check official site | Check official site | Check official site |
| Best for | Code-first scripts, flows, and internal apps | Visual workflow automation | Visual app automation | API integrations with code steps |
| Self hosting | Yes, Docker, Kubernetes, or Fargate | Check official site | Check official site | Check official site |
| No-code building | No, code-first | Check official site | Check official site | Check official site |

Rival prices and limits change often. Check the official site for each rival before you compare final costs.

## Watch

No verified video is listed here. For current product tours and setup guides, use the official site at https://www.windmill.dev and follow the links from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, paid prices, what you can build, Community limits, self hosting, Pro eligibility, Cloud Team, no-code fit, support, and Cloud Enterprise pricing.

## Source

Facts and prices checked on 13 December 2026 against official Windmill pricing readings at windmill.dev. Confirm current limits, eligibility rules, and seat and worker pricing on the official site before you rely on them in production. Official site: https://www.windmill.dev
