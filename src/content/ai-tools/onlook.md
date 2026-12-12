---
id: AIT-0741
title: Onlook
slug: onlook
description: "Onlook is a free open source visual editor for shaping a real web codebase on a canvas with Claude or ChatGPT. You bring your own AI subscription."
category: ai-coding-tools
subcategory: AI Code Editors
topics: [coding, design, editor]
entities: [onlook]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Onlook free?
    a: Yes. The desktop app is free and open source under the Apache 2.0 licence. You still need a Claude or ChatGPT subscription for the AI agent, and Claude can also work with an Anthropic API key.
  - q: What does Onlook do?
    a: Onlook puts a visual canvas over your real web codebase. You design in the running product, ask the AI agent for changes, and receive real code changes on a git branch.
  - q: Which computers does Onlook support?
    a: The official docs describe a Mac app for Apple silicon and Intel Macs, with Windows planned and Linux not yet supported. Check the official site for the current download list.
  - q: Does Onlook edit my original folder?
    a: No. The docs say Onlook works on a separate copy of your code on its own git branch. The folder you chose is not edited, moved or committed to.
  - q: Do my project files go to Onlook servers?
    a: The docs say project files never touch Onlook servers. The agent sends the parts of code it needs to Claude or ChatGPT under your own subscription.
  - q: Can I start without a codebase?
    a: Yes. A New Draft starts without code, so you can sketch a page or screen on the canvas before you build it into a project.
  - q: Is Onlook open source?
    a: Yes. The code is public on GitHub under the Apache 2.0 licence. You can read it, build it yourself, fork it and send changes as pull requests.
  - q: Who is Onlook best for?
    a: Designers and visual engineers who want to shape the real product instead of a static mockup, and developers who review design changes as code.
  - q: How do changes reach my team?
    a: Changes stay on a branch in the copy Onlook made. You send them through git, usually as a pull request your team reviews in the normal way.
  - q: Is Onlook finished software?
    a: The docs call Onlook beta software, so expect rough edges and frequent updates. Try it on a copy of a project first and keep your normal review process.
vendor: Onlook
officialUrl: https://www.onlook.com
pricing:
  free: true
  currency: USD
platforms: [macos]
factsCheckedOn: 2026-12-12
alternatives: [figma-make, lovable, v0]
kind: tool
---

## Summary

Onlook is a free open source visual editor for designers and visual engineers who shape a product in real code. You add your web codebase, see the running product on a canvas, and design with Claude or ChatGPT in the chat or on the canvas itself. Changes become real code on a git branch for review. The app is free. You bring your own Claude or ChatGPT subscription for the AI agent.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Visual canvas editor over a real web codebase |
| Vendor | Onlook |
| Free plan | Yes, the app is free and open source |
| Paid plans from | No public paid price listed, your AI subscription is separate |
| Licence | Apache 2.0 |
| Platforms | Mac app, Windows planned in the docs |
| Official site | https://www.onlook.com |
| Facts checked on | 12 December 2026 |

## What is Onlook?

Most design tools work on a picture of the product. A designer draws a screen, a developer rebuilds it in code, and the two versions drift apart. Onlook takes the other path. It opens your real codebase, runs the app, and shows the live product in frames on an infinite canvas. When you change something, the change lands in code, not in a mockup file.

The workflow has two doors. Add codebase brings in your team project, or any project on your Mac. Onlook makes its own copy, installs what the app needs and runs it with the project dev command. New Draft starts with no code at all, which suits a landing page idea or a new screen you want to sketch before anyone builds it.

AI help comes from the subscription you already pay for. Onlook works with Claude or ChatGPT, and Claude can also run through an Anthropic API key. The agent runs on your Mac and edits the copy Onlook made. Your original folder is not touched. When the work looks right, it reaches your repository through git, usually as a pull request.

That design keeps control with the team. Designers see real components, real styles and real data shapes instead of invented mock content. Developers review a branch with normal tools. Nobody has to translate a picture into code by eye, and nobody has to guess whether a spacing value in a design file matches the design system.

Onlook is still beta software. The docs are plain about rough edges and frequent updates. The platform story also needs care. Marketing pages have mentioned Mac and Windows, while the current docs describe a Mac app with Windows planned and Linux not yet supported. Check the official download page for your computer before you plan a team rollout.

## Features

1. **Canvas over real code.** Your running app appears in frames on an infinite canvas, so you design the product itself and not a picture of it.
2. **Add your codebase.** Point Onlook at a project folder. It copies the code, installs what the app needs and runs the project for you.
3. **New Draft mode.** Start with no code and sketch a page or screen. Build the draft into a codebase when the idea is ready.
4. **Bring your own AI.** Connect the Claude or ChatGPT subscription you already have. Claude also works with an Anthropic API key.
5. **Safe branch workflow.** The agent edits a separate copy on its own git branch. Your original folder stays untouched until you merge.
6. **Open source.** The Apache 2.0 code is public on GitHub. You can read it, build it, fork it and contribute fixes.

## Use cases

1. **Polishing a landing page.** A designer adjusts spacing, type and layout on the live page, then sends the branch to a developer for review.
2. **Testing a new screen.** A product team sketches a settings screen as a New Draft, checks it with users, and only then builds it into the app.
3. **Fixing design drift.** A button looks wrong in production but right in the design file. Onlook lets the team fix the real component at the source.
4. **Updating a design system.** A designer changes a shared component once and sees every screen that uses it update on the canvas.
5. **Prototyping with real data shapes.** A founder builds a dashboard idea against the real project structure, so the prototype does not collapse when real content arrives.
6. **Reviewing visual changes.** A developer opens the pull request from Onlook and reads the code change beside the visual result.
7. **Learning a codebase.** A new designer explores how screens are built by selecting live elements and asking the agent to explain them.
8. **Trying bold ideas safely.** Because work happens on a copy and a branch, a team can explore a redesign without risking the main product.

## Best for

1. **Designers who work with engineers.** Changes arrive as code on a branch, which fits how engineering teams already review work.
2. **Visual engineers.** People who design and build in the same codebase get one surface for both jobs.
3. **Small product teams.** A free open source app with your existing AI subscription keeps the extra cost low.
4. **Teams tired of mockup drift.** Designing in the real product removes the gap between the design file and the shipped screen.

## How to use Onlook

1. **Download the app.** Get Onlook from the official site for your Mac. Check the platform list first, because the docs describe Windows as planned.
2. **Connect your AI.** Sign in with the Claude or ChatGPT subscription you already pay for, or add an Anthropic API key for Claude.
3. **Add a codebase or start a draft.** Choose a project folder to design in real code, or pick New Draft to sketch without code.
4. **Design on the canvas.** Select elements, adjust the layout, and ask the agent in chat for larger changes in plain words.
5. **Review and send the branch.** Check the result, read the code change, and open a pull request for your team in the normal way.

## How to get the best results

1. **Start on a copy.** Onlook already works on a copy, but keep your own backup and branch habits. Beta software deserves a safety net.
2. **Ask for one change at a time.** Small requests produce small diffs that a developer can review with confidence.
3. **Use your real components.** Ask the agent to reuse existing components and styles instead of inventing new ones for each screen.
4. **Check responsive sizes.** View the canvas at phone and desktop widths before you send the branch. A layout that works once may break elsewhere.
5. **Review the code, not only the picture.** The canvas shows how it looks. The pull request shows what changed. Both checks matter.

## Prompts to try

These four prompts are ready to paste into the Onlook chat. Replace the bracketed parts with your own details.

1. **Improve a hero section.** "Make the hero on [page] clearer. Use our existing heading and button components, keep the copy, and show me the change." Good for a first safe task.
2. **Fix spacing.** "The cards on [page] feel crowded on mobile. Adjust spacing with our design tokens and check the phone width." Good for visual polish.
3. **Build a draft screen.** "Sketch a [settings] screen as a new draft using our colours and type scale. Do not change the codebase yet." Good for early ideas.
4. **Explain a component.** "Explain how [component] is built, which props it takes and where it is used in this project." Good for learning the codebase.

## Pros and cons

**Pros:** the app is free and open source, design happens in the real product, your original folder stays untouched, changes arrive as a reviewable branch, and you reuse the Claude or ChatGPT subscription you already pay for.

**Cons:** you still need that paid AI subscription for agent work. The docs describe a Mac app with Windows planned, so Windows and Linux teams must check the current download list. It is beta software with rough edges, and a real codebase with a working dev command is needed for the full workflow.

## Pricing

Prices checked 12 December 2026 on the official site and documentation.

- **Onlook app, free.** The desktop app is free to download and open source under the Apache 2.0 licence. No public paid price for the app was listed on the pages checked.
- **AI subscription, separate.** The agent runs on your Claude or ChatGPT subscription. Claude can also work with an Anthropic API key, billed by Anthropic. Check those providers for current prices.
- **Team plans, check the official site.** If your team needs admin controls or support, ask Onlook through the official site, because no public team price was verified for this page.

The honest total cost is the AI plan you already hold, plus your time to review branches. For a designer who already pays for Claude or ChatGPT, Onlook adds no new software bill.

## Responsible use

Onlook works on a copy of your code, but the agent still sends the parts of code it needs to Claude or ChatGPT under your subscription. Do not open a codebase that contains secrets in plain files, and never paste passwords or customer data into the chat. Review every branch before merging, run your tests, and treat AI written code with the same care as code from any new contributor.

## Onlook vs alternatives

**Figma Make** starts from design and prompts inside the Figma world. It suits teams whose source of truth is a design file. Onlook suits teams whose source of truth is the codebase itself.

**Lovable** builds web apps from prompts in the browser. It is fast for a new idea with no existing project. Onlook is built for an existing product with real components and a team review process.

**v0** generates interfaces from prompts and is strong for quick UI ideas. Onlook keeps the work inside your repository and branch workflow, which matters more when the product already exists.

### Compare at a glance

| Feature | Onlook | Figma Make | Lovable | v0 |
| --- | --- | --- | --- | --- |
| Free plan | Yes, free app | Check official site | Check official site | Check official site |
| Paid plans from | AI subscription separate | Check official site | Check official site | Check official site |
| Best for | Designing in a real codebase | Design led prototyping | New apps from prompts | Quick interface ideas |
| Open source | Yes, Apache 2.0 | No | No | No |
| Output | Code on a git branch | Check official site | Hosted app project | Generated interface code |

Prices checked 12 December 2026. Check each official site before you pay, because plans change.

## Watch: Onlook in action

No video with a verified length was found for this page, so no video is embedded here. Start with the official documentation and download page at https://www.onlook.com and try a New Draft before you open a real project.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, purpose, platforms, your original folder, data handling, drafts, open source, audience, team handoff and beta status.

## Source

Facts checked 12 December 2026 against the official Onlook site and documentation. Check again platform support before you download: https://www.onlook.com
