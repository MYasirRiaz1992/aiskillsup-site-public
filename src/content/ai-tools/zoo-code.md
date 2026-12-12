---
id: AIT-0966
title: Zoo Code
slug: zoo-code
description: "Zoo Code is a free open source AI coding agent for VS Code from the Roo Code community. Modes for coding, planning and debugging, with your own keys."
category: ai-coding-tools
subcategory: AI Coding Agents
topics: [coding agent, vs code, open source, modes]
entities: [zoo code, roo code, cline]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Zoo Code free?"
    a: "Yes. The Zoo Code extension is free and open source under Apache 2.0. You pay only for the AI models you connect, through your own provider keys or optional pay as you go gateway credits."
  - q: "What is Zoo Code?"
    a: "Zoo Code is an AI coding agent that runs inside VS Code. It reads and edits project files, runs terminal commands with your approval, and works in modes such as Code, Architect, Ask and Debug."
  - q: "How is Zoo Code related to Roo Code?"
    a: "Zoo Code is the community continuation of Roo Code. When the Roo team shut the extension down on 15 May 2026 to build Roomote, former Roo contributors carried the project on as Zoo Code, keeping its modes, settings structure and licence."
  - q: "Can I move my Roo Code settings to Zoo Code?"
    a: "Yes. December 2026 guides report that Zoo Code imports exported Roo settings and still reads the same mode and rules files, so migration is short for most users."
  - q: "Which AI models does Zoo Code support?"
    a: "Zoo Code is model agnostic. It documents many providers, including direct hosted APIs, OpenAI compatible endpoints, aggregators, and local options such as Ollama and LM Studio."
  - q: "Does Zoo Code work with local models?"
    a: "Yes. Local runtimes such as Ollama and LM Studio are documented, so you can run models on your own machine and keep code local, subject to your hardware."
  - q: "What are Zoo Code modes?"
    a: "Modes are personas with their own prompts and tool permissions. Code writes and edits, Architect plans, Ask answers questions, Debug hunts bugs, and you can create custom modes for your own workflow."
  - q: "Can Zoo Code run terminal commands?"
    a: "Yes, with your approval. It can execute commands in the VS Code terminal, and December 2026 releases tightened command allowlisting and approval handling."
  - q: "Does Zoo Code support MCP?"
    a: "Yes. Zoo Code connects to MCP servers, so the agent can use external tools and data sources you configure."
  - q: "Is Zoo Code actively maintained?"
    a: "Yes. It shipped stable releases through late November 2026, including version 3.98.3 on 28 November 2026, weeks after Roo Code was archived."
vendor: Zoo Code Org
officialUrl: https://zoocode.dev
pricing:
  free: true
  currency: USD
platforms: [vs code, macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [cline, kilo-code, cursor]
kind: tool
---

## Summary

Zoo Code is a free open source AI coding agent for VS Code. It is the community continuation of Roo Code, kept alive by former Roo contributors after the original team shut Roo Code down in May 2026. It works in modes for coding, planning, questions and debugging, connects to many model providers or local models, and costs nothing itself. You pay only for the models you use.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | AI coding agent inside VS Code with role based modes |
| Vendor | Zoo Code Org, a community project |
| Free plan | Yes, free and open source under Apache 2.0 |
| Paid plans from | No subscription, optional pay as you go gateway credits |
| Models | Your own keys, many providers, local models supported |
| Platforms | VS Code on macOS, Windows and Linux |
| Official site | https://zoocode.dev |
| Facts checked on | 12 December 2026 |

## What is Zoo Code?

Zoo Code puts a team of AI agents inside your editor. You describe a task in plain words. The agent reads the relevant files, proposes edits, runs terminal commands with your approval, and works through the job step by step while you watch. It is not autocomplete and it is not a chatbot in a sidebar. It is an agent harness that gives a model context about your repository plus tools to act on it.

Its history matters. Roo Code, a fork of Cline, became one of the most popular open source coding agents, passing millions of downloads. In April 2026 its team announced a shutdown, saying they did not believe editors are the future of coding. On 15 May 2026 the extension, cloud service and router closed and the repository was archived. The notice pointed users to Cline and to Zoo Code, a fork started by the Roo community.

Zoo Code kept what Roo users valued: the mode system, the settings structure, the rules files and the Apache 2.0 licence. A core team of developers who contributed to Roo carries it on, and it shipped stable releases through late November 2026. If you liked Roo Code, Zoo Code is the shortest path to keep working the same way, with fixes still landing.

Because it is open source and bring your own key, there is no seat fee and no lock in. The trade off is that model costs are yours, and a young community project moves at community speed.

## Features

1. **Modes.** Code writes and edits, Architect plans and analyses, Ask answers questions about the codebase, and Debug focuses on finding faults. Custom modes let you define your own personas, prompts and permissions.
2. **Orchestrator.** A coordinating mode breaks a large job into subtasks and hands them to other modes, so planning, coding and checking can run as one workflow.
3. **Model freedom.** Connect direct provider APIs, aggregators, OpenAI compatible endpoints, or local models through Ollama and LM Studio. Switch models per mode to balance cost and quality.
4. **File and terminal tools.** The agent reads and edits files across the project and runs commands in the VS Code terminal, with approval prompts and command allowlisting you control.
5. **MCP support.** Connect MCP servers so the agent can use your databases, docs, issue trackers and other tools during a task.
6. **Roo migration.** Import exported Roo settings and keep using the same mode and rules files, so existing Roo users do not start again from zero.

## Use cases

1. **Planning before coding.** A developer uses Architect mode to map a refactor, review the plan, then hand it to Code mode to carry out.
2. **Multi file changes.** A feature touches routes, components and tests. Zoo Code edits across files in one task while the developer approves each step.
3. **Debugging with context.** Debug mode reads error output, traces the likely cause in the code, and proposes a fix with the reasoning shown.
4. **Asking about a new codebase.** A new joiner uses Ask mode to learn how authentication or billing works, without changing any files.
5. **Local only work.** A consultant with client code runs a local model through Ollama, so prompts and files stay on the machine.
6. **Cost control.** A team uses a cheaper model for routine edits and a frontier model for hard design work, switching per mode.
7. **Custom team workflows.** A lead defines a review mode with strict permissions and a house style, then shares it with the team.
8. **Migrating from Roo Code.** A Roo user imports settings, keeps custom modes and rules, and continues with a maintained extension.

## Best for

1. **Former Roo Code users.** Same modes, same files, same workflow, with maintenance and security fixes still shipping.
2. **Developers who want model choice.** Your keys, your providers, your local models, and no subscription for the agent itself.
3. **VS Code power users.** Modes, an orchestrator, MCP tools and fine grained approvals suit developers who like control.
4. **Privacy conscious coders.** Open source code you can audit, plus local model support when code must stay on your machine.

## How to use Zoo Code

1. **Install the extension.** Open VS Code, go to Extensions, search for Zoo Code, and install the extension published by ZooCodeOrg. Open VSX is documented for compatible editors.
2. **Connect a model.** Add your own provider key, choose an aggregator, or point Zoo Code at a local model through Ollama or LM Studio.
3. **Pick a mode.** Start in Ask or Architect mode to explore and plan. Move to Code mode when you are ready for edits.
4. **Describe the task.** Say what should change and how you will know it works. Mention the files or area involved if you know them.
5. **Review and approve.** Check each edit and command before approving. Run your tests, then commit the change yourself.

## How to get the best results

1. **Plan first on big jobs.** Architect mode costs a few minutes and saves hours. A reviewed plan makes Code mode far more reliable.
2. **Match the model to the mode.** Use strong models for planning and debugging, cheaper ones for routine edits. Your bill follows your choices.
3. **Write rules for your project.** Rules files teach the agent your conventions, test commands and boundaries. Small, clear rules beat long wish lists.
4. **Keep approvals tight.** Approve commands one by one until you trust a pattern. Allowlisting is a convenience, not a default.
5. **Commit often.** Small commits make agent changes easy to review and easy to undo. Treat every task as a pull request in miniature.

## Prompts to try

These four prompts are ready to adapt. Replace the bracketed parts with your own details.

1. **Plan a refactor.** "In Architect mode, plan how to split [module] into smaller parts. List the files involved, the risks, and the order of steps. Do not edit code yet." Good before large changes.
2. **Fix a failing test.** "This test fails: [paste output]. Find the cause, explain it, then fix the code, not the test, unless the test is wrong. Run the test suite after the fix." Good for Debug mode.
3. **Add a feature.** "Add [feature] following the patterns in [folder]. Update the tests, run them, and summarise every file you changed." Good for Code mode.
4. **Explain the codebase.** "In Ask mode, explain how [flow] works, from the entry point to the database. Name the key files and functions." Good for onboarding.

## Pros and cons

**Pros:** free and open source, keeps Roo Code modes and files, active maintenance with late 2026 releases, wide model choice including local models, MCP support, and approval controls that keep you in charge.

**Cons:** it is a young community project, so support is community based. Model usage costs money unless you run local models, and agent tasks can use many tokens. It lives in VS Code, so JetBrains users should check the young plugin or look elsewhere. As with any agent, output needs review.

## Pricing

Zoo Code itself is free. The extension is open source under Apache 2.0, with no subscription and no seat fee, checked 12 December 2026.

- **Extension, $0.** Full agent, modes, orchestrator and MCP support in VS Code.
- **Your model keys, varies.** Pay your chosen provider at its standard rates, or run local models for the cost of your hardware and electricity.
- **Zoo Gateway, pay as you go.** Optional credits for model access without managing provider keys. Check the official site for current credit pricing.

There is no paid tier to unlock core features. Your real cost is model usage, so watch token spend on large tasks.

## Responsible use

An agent that edits files and runs commands deserves the same care as a new team member with shell access. Keep approvals on, review diffs, and never approve a command you do not understand. Do not paste secrets into prompts, and remember that code sent to a cloud model follows that provider and its terms. Use local models for sensitive code. Keep backups and version control healthy, so any bad change is easy to reverse.

## Zoo Code vs alternatives

**Cline** is the project Roo Code forked from, and it is still maintained. It suits developers who want the upstream tool with approval at every step. Zoo Code suits Roo users who want modes and their existing setup carried on.

**Kilo Code** also grew out of the Roo lineage and adds a CLI and JetBrains support. It suits teams who work across editors. Zoo Code is the closer match to Roo as it was.

**Cursor** is a commercial AI editor with bundled models and a subscription. It is polished and simple to adopt. Zoo Code trades polish for open source code, model freedom and no seat fee.

### Compare at a glance

| Feature | Zoo Code | Cline | Kilo Code | Cursor |
| --- | --- | --- | --- | --- |
| Free plan | Yes, open source | Yes, open source | Yes, check official site | Free tier, check official site |
| Paid plans from | None, pay for models | Check official site | Check official site | Check official site |
| Modes | Code, Architect, Ask, Debug, custom | Plan and Act style workflow | Check official site | Editor based |
| Local models | Yes, Ollama and LM Studio | Yes | Check official site | Limited |
| Best for | Roo users and mode fans | Upstream open source agent | Cross editor teams | Polished AI editing |

Prices checked 12 December 2026 where stated. Check each official site before you pay, because prices change.

## Watch: Zoo Code in action

The official documentation covers installation, modes and providers, with release notes for recent versions. Start there before you install: https://zoocode.dev

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free open source model, the Roo Code history, settings migration, model support, local models, modes, terminal commands, MCP and maintenance.

## Source

Facts checked 12 December 2026 against the official Zoo Code documentation and December 2026 reporting of the Roo Code shutdown and Zoo Code releases. Re-check on the official site before publishing: https://zoocode.dev
