---
id: AIT-0028
title: Windsurf
slug: windsurf
description: "Windsurf is an AI code editor with an agent that writes and edits code across files. It became Devin Desktop in June 2026."
category: ai-coding-tools
subcategory: ""
topics: [coding, editor, agent]
entities: [windsurf, cognition]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: What happened to Windsurf?
    a: Windsurf became Devin Desktop on 2 June 2026. Cognition, the company behind the Devin coding agent, renamed it in an over-the-air update. Only the name and branding changed.
  - q: Is Windsurf free?
    a: Yes. The Free plan costs $0 and includes a light agent quota, limited models, unlimited inline edits and unlimited Tab completions.
  - q: How much is Devin Desktop Pro?
    a: Pro costs $20 a month. It adds a bigger quota, full model choice and access to cloud agents. Max costs $200 a month for much higher quotas.
  - q: Do I lose my settings in the rename?
    a: No. Plans, pricing, extensions, settings and in-progress work all carried over. The rename changed the name and branding only.
  - q: What is Cascade?
    a: Cascade is the AI agent inside the editor. It reads your codebase, edits files, runs terminal commands and explains its work, in Chat mode or Write mode.
  - q: What is the Agent Command Center?
    a: The Agent Command Center is the default view in Devin Desktop. It shows every agent session running locally or in Devin Cloud, on a Kanban board.
  - q: Does Windsurf work with JetBrains IDEs?
    a: Yes. Windsurf for JetBrains is still available as a plugin for IntelliJ IDEA, PyCharm, WebStorm and other JetBrains IDEs.
  - q: Which models can I use?
    a: Pro includes frontier models from OpenAI, Claude, Gemini and others, plus a free SWE model. The Free plan has limited model choice.
  - q: How does usage work on paid plans?
    a: Pro and Max include a usage allowance that refreshes daily and weekly. Extra usage is billed at API prices for the model you use.
  - q: Is Windsurf better than Cursor?
    a: It depends on your work. Devin Desktop suits developers who want local and cloud agents in one editor. Cursor suits developers who want one editor for agent coding. Try both free plans on a real task.
vendor: Cognition
officialUrl: https://devin.ai
pricing:
  free: true
  from: 20
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-06
alternatives: [cursor, github-copilot, claude]
kind: tool
---

## Summary

Windsurf is an AI code editor with an agent that writes, edits and explains code across a whole project. It started as a fork of VS Code from Codeium, and Cognition, the company behind the Devin coding agent, acquired it in 2025. On 2 June 2026 Windsurf became Devin Desktop in an over-the-air update. Only the name and branding changed. The editor, your settings and your plan stayed the same. The Free plan costs $0, Pro costs $20 a month and Max costs $200 a month.

## Key facts

| | |
|---|---|
| What it does | AI code editor with an agent that writes and edits code across files |
| Vendor | Cognition |
| Free plan | Yes, light agent quota, unlimited Tab and inline edits |
| Paid plans from | $20 a month (Pro), Max $200 |
| Current name | Devin Desktop, since 2 June 2026 |
| Platforms | macOS, Windows, Linux, JetBrains plugin |
| Official site | https://devin.ai |
| Facts checked on | 6 December 2026 |

## What is Windsurf?

Windsurf is an agentic IDE, which means the editor itself can do coding work for you. You describe a task in plain words, and the agent, called Cascade, reads your codebase, makes the changes, runs the commands and shows you what it did. It is a fork of VS Code, so the file explorer, the extensions, the keybindings and the language servers feel familiar from the first minute.

Cascade works in two modes. Chat mode answers questions and explains code without changing anything. Write mode edits files, creates new ones and runs terminal commands. You can also use Tab autocomplete for line-by-line suggestions and inline edits for small changes inside a file, both unlimited even on the Free plan.

Since the rename to Devin Desktop, the Agent Command Center is the default view. It is a Kanban board of every agent session you have running, locally or in Devin Cloud. You can run several agents at once, watch them work and step in when one needs a decision. The editor also hosts agents that are not Devin, including Codex, Claude Agent and OpenCode, so you are not locked to one model or one agent.

Windsurf is not a chat box pasted onto an editor. It is an editor where the agent can see the whole project, run the tests and keep going until the job is done. That is its strength, and it is also its risk: an agent that can change files can also change the wrong ones, so you must review every diff.

> **Tip:** Start Cascade in Chat mode on a new codebase. Ask it to explain the project structure first. Once you trust its understanding, switch to Write mode for the real work.

## Features

1. **Cascade agent.** An AI agent that reads your codebase, edits files across a project, runs terminal commands and explains each step.
2. **Tab autocomplete.** Fast code suggestions as you type, unlimited on every plan including Free.
3. **Agent Command Center.** A Kanban board that shows every agent session running locally or in Devin Cloud, so you can manage several at once.
4. **Devin Cloud agents.** Send work to cloud agents that keep going while you do something else, then review the result when it is ready.
5. **Multi-model choice.** Pro includes frontier models from OpenAI, Claude, Gemini and others, plus a free SWE model, so you can pick the best model for each task.
6. **JetBrains plugin.** Windsurf for JetBrains brings Cascade to IntelliJ IDEA, PyCharm, WebStorm and other JetBrains IDEs.

## Use cases

1. **Building a feature.** A developer describes a new settings page in plain words, and Cascade creates the files, wires the routes and runs the tests.
2. **Fixing a bug.** A developer pastes an error message, and the agent traces the cause through the code, fixes it and runs the failing test again.
3. **Refactoring a module.** A team splits a large file into smaller modules, with the agent doing the mechanical moves while the developer reviews each diff.
4. **Learning a codebase.** A new hire asks Cascade to explain a project, then asks follow-up questions until the structure is clear.
5. **Running agents in parallel.** A developer starts one agent on tests, one on docs and one on a bug fix, and watches all three on the Command Center board.
6. **Working from the cloud.** A developer sends a long migration to a Devin Cloud agent, closes the laptop and reviews the pull request the next morning.
7. **Writing tests.** A developer asks for tests that cover the edge cases of a function, then runs them and fixes the ones that fail.
8. **Onboarding a team.** A lead uses the same editor, the same agent and the same settings across a team, so new developers start fast.

## Best for

1. **Developers who want agents in the editor.** Local and cloud agents in one place, with a board to watch them all.
2. **Small teams.** A flat Teams plan and a shared board make it easy for a team to work with agents together.
3. **VS Code users.** The editor is a VS Code fork, so extensions, keybindings and habits carry over.
4. **Developers who switch models.** Pro includes models from several vendors, so you can pick the best one for each task.

## How to use Windsurf

1. **Download Devin Desktop.** Get it from devin.ai/download for macOS, Windows or Linux. Your old Windsurf install updates to Devin Desktop automatically.
2. **Open a project folder.** Open the folder you want to work in, or import your VS Code settings so the editor feels familiar.
3. **Ask Cascade a question first.** Press Cmd+L or Ctrl+L and ask about the code. Start in Chat mode so nothing changes until you are ready.
4. **Give it a task in Write mode.** Describe the change, the files it touches and what done looks like. Cascade edits the files and runs the commands.
5. **Review every diff.** Read the changes line by line, run the tests and accept only what is right. Never merge agent code you have not read.

## How to get the best results

1. **Describe the outcome, not the code.** "Add a dark mode toggle that remembers the choice" beats "edit the theme file", because the agent can plan the whole change.
2. **Work in small steps.** One feature per prompt, then check the diff. Long lists of unrelated tasks in one message get a weaker result.
3. **Let it run the tests.** Ask Cascade to run the tests after every change. A green test run is the fastest proof the change works.
4. **Use the right model for the job.** Use a small model for routine edits and a frontier model for hard reasoning. Small models stretch your quota further.
5. **Keep the Command Center tidy.** Close finished sessions and name new ones clearly. A board full of dead sessions hides the work that still matters.

## Prompts to try

These three prompts are ready to paste into Cascade. Replace the bracketed parts with your own details.

1. **Add a feature.** "Add a dark mode toggle to the settings page. Remember the choice and follow the system default until the user picks one." Good for a first real task in Write mode.
2. **Write tests.** "Write a test for the login function that covers a wrong password, an empty email and a locked account." Good for checking that Cascade tests the edges, not just the happy path.
3. **Fix a bug.** "Find why the checkout page charges twice when the button is clicked twice, then fix it and run the tests." Good for seeing how Cascade traces a cause through the code.

## Pros and cons

**Pros:** a full editor with a real agent, not just a chat panel. Local and cloud agents in one place, with a board to manage them. Unlimited Tab completions and inline edits even on the Free plan. Models from several vendors on Pro.

**Cons:** paid plans buy a daily and weekly usage quota, not a message count, so a long agent session can eat your allowance fast and extra usage is billed at API prices. The rename to Devin Desktop still confuses people searching for Windsurf. Max at $200 a month is expensive. An agent that edits files can make mistakes you must catch in review.

## Pricing

Devin Desktop has a free plan and paid plans, in US dollars. Prices checked 6 December 2026 on devin.ai/pricing. Windsurf.com pricing now redirects there.

- **Free, $0.** A light quota to code with agents, limited model choice, unlimited inline edits and unlimited Tab completions.
- **Pro, $20 a month.** Everything in Free, plus a bigger daily and weekly quota, full model choice including frontier models, a free SWE model, access to cloud agents and extra usage at API prices. People who bought the old Windsurf Pro at $15 keep that price.
- **Max, $200 a month.** Everything in Pro, plus much higher quotas and 4 concurrent sessions in Free mode.
- **Teams, $80 a month.** A flat price for up to 100 members, with shared on-demand credits, multiplayer sessions, SSO and central billing.
- **Enterprise, custom.** SSO, SCIM, VPC deployment, dedicated support and a dedicated account team.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Windsurf monthly prices: Free 0 dollars, Pro 20 dollars, Max 200 dollars">
<title>Windsurf monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="50" width="30" height="18" fill="#2563eb" />
<text x="106" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Max</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$200</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly prices in US dollars, checked 6 December 2026. Teams is a flat $80 a month.</text>
</svg>

## Responsible use

> **Note:** Your plan buys a quota, not unlimited work. A long agent session on a frontier model can use up a daily or weekly allowance fast, and extra usage is billed at API prices. Watch the usage meter, and use a small model for routine edits.

Review every diff before you accept it. An agent can introduce a bug, leak a secret into a log or change a file you did not mean to touch. Never let an agent run commands on production data without a backup. Do not paste passwords, API keys or customer data into the agent. For security-critical code, have a human review the change, even when the tests pass.

## Windsurf vs alternatives

**Cursor** is the closest rival. It is an AI-first editor with agent coding, Tab autocomplete and PR review, and it suits developers who want one editor for agent work. Devin Desktop wins when you want cloud agents and a board to run several agents at once.

**GitHub Copilot** works inside the editors you already use: VS Code, Visual Studio, JetBrains and Xcode. It suits developers who want the full GitHub loop and do not want to switch editors. Devin Desktop suits developers who want one editor where the agent is the main feature.

**Claude** is a general assistant with Claude Code for terminal coding. It is often better for long documents and careful writing. Devin Desktop is the better choice when you want the agent inside a full editor with a visual view of every session.

### Compare at a glance

| | Windsurf | Cursor | GitHub Copilot | Claude |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | $20 a month (Pro) | $8 a month (Plus) | $10 a month (Pro) | $20 a month (Pro) |
| Best for | Local and cloud agents in one editor | Agent coding in one editor | Many editors, full GitHub loop | Long documents, careful writing |
| Coding agent | Agent Command Center | Agent, Plan Mode, Cloud agents | Agent mode, cloud agent | Claude Code |
| Image creation | Not stated | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Windsurf in action

Two videos, both checked 6 December 2026:

- **Windsurf AI Tutorial for Beginners** (YouTube, Volo Builds). A full beginner walkthrough of the editor, from install to building a first project with Cascade. [Watch on YouTube](https://www.youtube.com/watch?v=x1VCmB__TDo)
- **Windsurf Tutorial for Beginners (AI Code Editor), Better than Cursor??** (YouTube, Tech With Tim). A hands-on tutorial with features, pricing and a comparison to Cursor. [Watch on YouTube](https://www.youtube.com/watch?v=8TcWGk1DJVs)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the rename to Devin Desktop, the free plan, Pro pricing, settings, Cascade, the Agent Command Center, JetBrains, models, usage quotas and Cursor.

## Source

Facts and prices checked 6 December 2026 against the official Devin pricing page at https://devin.ai/pricing and the official Devin download page at https://devin.ai/download. Re-check on the official site before publishing: https://devin.ai
