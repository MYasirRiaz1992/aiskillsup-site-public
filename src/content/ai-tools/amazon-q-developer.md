---
id: AIT-0032
title: Amazon Q Developer
slug: amazon-q-developer
description: "Amazon Q Developer is AWS's AI coding assistant for VS Code, JetBrains, Eclipse and Visual Studio. Its IDE plugins reach end of support on 30 April 2027."
category: ai-coding-tools
subcategory: ""
topics: [coding, ai-agent, aws]
entities: [amazon-q-developer, amazon]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Amazon Q Developer still available?"
    a: "Only for existing customers. New signups were blocked on 15 May 2026. The IDE plugins and paid subscriptions reach end of support on 30 April 2027."
  - q: "What replaces Amazon Q Developer?"
    a: "Kiro, AWS's agentic development environment. Kiro is an IDE and CLI built for spec-driven development, and it includes the coding features Q Developer users rely on."
  - q: "Can I still use Q Developer until April 2027?"
    a: "Yes, if you already have a Q Developer Pro subscription or a Kiro subscription. You keep access to the IDE plugins until 30 April 2027, and you can add users to an existing Pro subscription."
  - q: "Is Amazon Q Developer free?"
    a: "There was a free tier through an AWS Builder ID, but new free tier accounts were blocked on 15 May 2026. The paid plan is Q Developer Pro at $19 a user a month."
  - q: "What is code transformation in Q Developer?"
    a: "Code transformation upgrades Java language versions and ports .NET Framework apps to cross platform .NET. It is included in the end of support, so it stops on 30 April 2027."
  - q: "Which IDEs does Q Developer support?"
    a: "VS Code, JetBrains IDEs, Eclipse and Visual Studio. The plugins stay listed on all four marketplaces with a deprecation notice that points users to Kiro."
  - q: "Does the end of support affect Q Developer in the AWS console?"
    a: "No. Amazon Q Developer in the AWS Management Console, the Console Mobile App, AWS documentation and chat apps like Slack and Microsoft Teams is not affected and continues."
  - q: "What models does Q Developer use?"
    a: "Q Developer Pro used Claude models from Amazon Bedrock. The latest models, including Opus 4.7, are available only on Kiro. Opus 4.6 left Q Developer Pro on 29 May 2026."
  - q: "What is the Q CLI now?"
    a: "The Q command line tool became the Kiro CLI in November 2025. Kiro CLI is the next update of the Q CLI, with the same terminal features plus spec-driven agents."
  - q: "Should new AWS developers use Q Developer?"
    a: "No. New users cannot sign up, so they should start with Kiro, which AWS names as the replacement, or with GitHub Copilot or Cursor."
vendor: Amazon Web Services
officialUrl: https://aws.amazon.com/q/developer/
pricing:
  free: true
  from: 19
  currency: USD
platforms: [web, windows, macos, linux]
factsCheckedOn: 2026-12-06
alternatives: [github-copilot, cursor, claude]
kind: tool
---

## Summary

Amazon Q Developer is AWS's AI coding assistant. It suggests code in your editor, chats about your project, generates code, debugs errors and upgrades Java and .NET code. AWS is winding it down: new signups stopped on 15 May 2026, and the IDE plugins and paid subscriptions reach end of support on 30 April 2027. AWS points users to Kiro, its new agentic development environment. Existing customers keep access until the end date.

## Key facts

| | |
|---|---|
| What it does | AI coding assistant for AWS developers, in the IDE and CLI |
| Vendor | Amazon Web Services |
| Free plan | Yes, for existing users; no new signups since 15 May 2026 |
| Paid plans from | $19 a user a month (Pro, existing customers only) |
| Status | Sunset: IDE plugins end of support 30 April 2027, replacement is Kiro |
| Platforms | Web, Windows, macOS, Linux |
| Official site | https://aws.amazon.com/q/developer/ |
| Facts checked on | 6 December 2026 |

## What is Amazon Q Developer?

Amazon Q Developer is an AI assistant that helps you build and run software on AWS. It lives in your editor as a plugin for VS Code, JetBrains IDEs, Eclipse and Visual Studio, and as a command line tool. It suggests code as you type, answers questions about your codebase, generates functions, explains errors and helps you work with AWS services.

Q Developer also has an agent called /dev that takes on multi step tasks, and a code transformation feature that upgrades Java language versions and ports .NET Framework apps to cross platform .NET. Those transformations need a paid subscription, and they stop with the end of support.

AWS announced the end of support on 30 April 2026. The IDE plugins and paid subscriptions reach end of support on 30 April 2027, giving customers twelve months to move. New free tier accounts and new subscriptions were blocked on 15 May 2026. The replacement is Kiro, an agentic development environment built for spec-driven development, which includes the coding features Q Developer users rely on: agentic coding, inline chat, terminal integration and MCP support.

Q Developer in the AWS Management Console, the Console Mobile App, AWS documentation and chat apps such as Slack and Microsoft Teams is not affected by the sunset and continues.

> **Tip:** If your team still uses Q Developer, finish any Java or .NET transformations before 30 April 2027. Code transformation stops on that date, and AWS recommends completing in progress transformations before then.

## Features

1. **Inline code suggestions.** Completions as you type, tuned for AWS services and your open files, in many languages including Python, Java, JavaScript and TypeScript.
2. **AI chat.** Ask questions about your code or about AWS, get explanations of a function, and ask for help with an AWS service, all in the editor.
3. **Agent mode (/dev).** Give the agent a task in plain words, and it plans the work, edits files across your project and reports what it changed.
4. **Code transformation.** Upgrade Java applications to newer language versions and port .NET Framework apps to cross platform .NET, with a plan you review first.
5. **Debugging help.** Select failing code or paste an error, and Q Developer explains the cause and suggests a fix.
6. **Q CLI.** A command line tool that brings natural language commands, autocompletion and agentic coding to the terminal. It became the Kiro CLI in November 2025.

## Use cases

1. **Writing AWS code faster.** A developer building a Lambda function gets completions that know the AWS SDK and the common patterns.
2. **Learning an AWS service.** A developer asks how to use a service, and Q Developer explains it with a code example.
3. **Fixing a bug.** A developer pastes an error from a build, gets the cause, and applies the suggested fix.
4. **Upgrading Java.** A team upgrades a Java 8 application to Java 17, with Q Developer planning the changes and updating the code.
5. **Porting .NET.** A team ports a .NET Framework app to cross platform .NET, reviewing each change before it lands.
6. **Documenting a service.** A new team member asks Q Developer to explain how a service is wired together.
7. **Writing tests.** A developer generates unit tests for a new function, including edge cases.
8. **Working from the terminal.** A developer uses the CLI to run commands in plain English and to analyse log files.

## Best for

1. **Existing AWS customers.** If your team already pays for Q Developer Pro, it keeps working until 30 April 2027, so there is no rush to switch mid project.
2. **AWS heavy teams.** Q Developer knows AWS services deeply, which is useful when your code is mostly AWS SDK calls and infrastructure.
3. **Teams moving to Kiro.** Q Developer users are the audience for Kiro, and AWS publishes a migration guide for each supported IDE.
4. **Nobody new.** New users cannot sign up, so it is not a choice for a new project. Kiro, GitHub Copilot or Cursor are the options instead.

## How to use Amazon Q Developer

1. **Check your access.** Q Developer is only available to existing customers. If you have a Pro subscription or a Kiro subscription, you keep access to the IDE plugins until 30 April 2027.
2. **Install the plugin.** In VS Code, open Extensions and install "Amazon Q". JetBrains, Eclipse and Visual Studio users install it from their marketplace.
3. **Sign in.** Use your AWS Builder ID for the free tier, or sign in through IAM Identity Center for a Pro subscription.
4. **Try a suggestion first.** Start typing in a file and accept a completion. This is the fastest way to learn what the tool does well.
5. **Use chat for bigger jobs.** Select code, open the chat panel, and ask for an explanation, a fix or a new function. Review every diff before you accept it.

## How to get the best results

1. **Keep tasks small and clear.** Q Developer does best on one function or one bug at a time. Break large jobs into steps and check each one.
2. **Ask about AWS in context.** Open the files that use the service before you ask. The answers improve when the relevant code is already in view.
3. **Use the agent for multi file work.** For a change that touches several files, use /dev and ask for a plan first. Check the plan, then let it build.
4. **Review every suggestion.** Generated code can look right and be wrong. Read it, run the tests, and never accept a diff you have not looked at.
5. **Plan your move to Kiro.** Test Kiro on a small project now, and finish any Java or .NET transformations before the 30 April 2027 deadline.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details. They work in the Q Developer chat panel.

1. **Explain AWS code.** "Explain what [function name] does, including which AWS services it calls and what each call returns, in plain English." Good for learning AWS code you did not write.
2. **Write a Lambda function.** "Write a Python Lambda function that [task], using boto3, with error handling and logging. Follow the style of [file]." Good for a complete small AWS function.
3. **Fix an error.** "This code fails with [error message]. Explain the cause in two sentences, then fix the code and show the diff." Good for a quick debugging loop.

## Pros and cons

**Pros:** deep AWS knowledge, inline completions and chat in four major IDEs, an agent for multi file work, code transformation for Java and .NET upgrades, and it keeps working for existing customers until 30 April 2027.

**Cons:** it is being retired, so no new user can sign up and the latest models are only on Kiro. The free tier is closed to new accounts. Code transformation stops on the end date. The replacement, Kiro, is a different product with a different workflow, so the move is real work.

## Pricing

Amazon Q Developer has a free tier for existing users and one paid plan. New signups were blocked on 15 May 2026. Prices checked 6 December 2026.

- **Free tier, $0.** For existing users with an AWS Builder ID. Limited completions and chat, with usage limits. No new free tier accounts can be created.
- **Pro, $19 a user a month.** Higher limits, the /dev agent, code transformation, and admin controls through IAM Identity Center. Existing subscribers can add users. Billed on the AWS bill as daily fractions.

Q Developer in the AWS Management Console and chat apps keeps the subscription benefits of the plan you already have.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Amazon Q Developer monthly prices: Free 0 dollars, Pro 19 dollars per user">
<title>Amazon Q Developer monthly prices</title>
<text x="0" y="42" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="30" width="4" height="18" fill="#2563eb" />
<text x="80" y="42" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$19</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars per user, checked 6 December 2026. No new signups since 15 May 2026.</text>
</svg>

## Responsible use

> **Note:** Q Developer is winding down, so do not build new workflows on it. Use it to finish current work, and move new projects to Kiro or another coding assistant.

Do not paste passwords, API keys, private customer data or trade secrets into Q Developer. Do not accept generated code without reading it, and run the tests before you commit. For production changes, check security sensitive code by hand, especially IAM policies, auth and database queries. If your team has compliance rules, check them against Kiro before you migrate, because the two products handle data and access differently.

## Amazon Q Developer vs alternatives

**GitHub Copilot** is the safer long term choice. It has a free plan, a Pro plan at $10 a month, and agent mode in many editors. Q Developer has no future, so any team choosing today should pick Copilot over Q Developer, unless the work is deeply tied to AWS and Kiro is the plan.

**Cursor** is an editor built around an agent, with a free plan and Plus at $8 a month. It is a better fit than Q Developer for developers who want agent coding as the main feature, and it is still being sold and developed.

**Claude** is the chatbot and Claude Code is the coding agent. Claude Code is often praised for careful, well structured code. Q Developer cannot match it on model quality now, because its latest models moved to Kiro.

### Compare at a glance

| | Amazon Q Developer | GitHub Copilot | Cursor | Claude |
|---|---|---|---|---|
| Free plan | Yes, existing users only, no new signups | Yes, 2,000 completions a month | Yes, limited Agent and Chat | Yes |
| Paid plans from | $19 a month (Pro) | $10 a month (Pro) | $8 a month (Plus) | $20 a month (Pro) |
| Best for | AWS developers already on it | Developers who live in GitHub | Agent coding in one editor | Long documents, careful writing |
| Coding agent | Q Developer agent (/dev) | Agent mode, cloud agent | Agent, Plan Mode, Cloud agents | Claude Code |
| Image creation | No | Not stated | Not stated | No |
| Web search | Not stated | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Amazon Q Developer in action

Two videos, both checked 6 December 2026. Note that both were recorded before the sunset announcement, so the free signup steps they show no longer work for new users.

- **Amazon Q Developer Quick Start Guide** (AWS, official). A two part walkthrough from an AWS solutions architect: install, sign in with a Builder ID, then code examples for understanding, optimising and fixing code. [Watch on AWS](https://aws.amazon.com/video/watch/e095ad8780f/)
- **Getting started with Amazon Q Developer in Visual Studio Code** (YouTube, AWS Developers). Install the extension, sign in, explain code, and use a Pro licence for advanced features. [Watch on YouTube](https://www.youtube.com/watch?v=i0zQpJPfSdU)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering availability, the Kiro replacement, access until April 2027, the free tier, code transformation, supported IDEs, the AWS console, models, the Q CLI and whether new AWS developers should use it.

## Source

Facts and prices checked 6 December 2026 against AWS's official end-of-support announcement for Amazon Q Developer IDE plugins and AWS documentation. Re-check on the official site before publishing: https://aws.amazon.com/q/developer/
