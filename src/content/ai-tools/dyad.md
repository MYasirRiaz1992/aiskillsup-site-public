---
id: AIT-0890
title: Dyad
slug: dyad
description: "Dyad is a free open source AI app builder on your desktop. Build web apps with your own model keys, paid plans from $20 a month."
category: ai-coding-tools
subcategory: AI App Builders
topics: [app builder, coding agent, open source]
entities: [dyad]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Dyad free?"
    a: "Yes. The desktop builder is free and open source. You bring your own API key or run a local model, so generation costs whatever your provider charges, or nothing locally."
  - q: "How much is Dyad Pro?"
    a: "Pro is $20 a month with 200 AI credits, Pro modes and Academy access. Max is $79 a month with 900 credits."
  - q: "Where does my code live?"
    a: "In a folder on your own computer. You can open it in any editor, commit it to Git and deploy it anywhere."
  - q: "Which models can I use?"
    a: "Providers such as Gemini, OpenAI and Anthropic with your own keys, local models through Ollama, and a ChatGPT subscription on supported setups."
  - q: "Do I need Node.js?"
    a: "Yes. Dyad needs Node.js installed to run the JavaScript apps it generates."
  - q: "Can Dyad build apps with logins and a database?"
    a: "Yes. It integrates with Supabase and Neon for database, authentication and server functions."
  - q: "Does Dyad work on Linux?"
    a: "Linux support exists but is described as experimental. macOS and Windows are the main platforms."
  - q: "Is Dyad fully open source?"
    a: "Code outside the Pro folder is Apache 2.0. The Pro code uses a source available licence, so check the repository licence for detail."
  - q: "How is Dyad different from Lovable?"
    a: "Lovable is hosted and handles more for you. Dyad runs locally, keeps code on your machine and lets you choose the model."
  - q: "Can I deploy a Dyad app?"
    a: "Yes, through GitHub, Vercel or your own cloud hosting, because the output is a normal web project."
vendor: Dyad
officialUrl: https://www.dyad.sh
pricing:
  free: true
  from: 20
  currency: USD
platforms: [macos, windows, linux]
factsCheckedOn: 2026-12-12
alternatives: [lovable, bolt-new, v0]
kind: tool
---

## Summary

Dyad is a free open source AI app builder that runs on your own computer. You describe the web app you want, Dyad writes the code into a real folder on your machine, and you choose which AI model does the work. Paid plans add bundled AI credits and stronger agent modes.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Dyad is a free open source AI app builder that runs on your own computer |
| Vendor | Dyad |
| Free plan | Yes, full local builder with your own API key or local models |
| Paid plans | $20 a month Pro, $79 a month Max |
| Platforms | macos, windows, linux |
| Official site | https://www.dyad.sh |
| Facts checked on | 12 December 2026 |

## What is Dyad?

Dyad is a desktop app for building web applications by chatting with an AI model. Unlike hosted builders, your project lives on your computer as ordinary code in a folder you own. You can open it in any editor, put it in Git, and deploy it wherever you like. There is no Dyad cloud holding your app hostage.

The free plan is the full builder. You bring your own API key from a model provider such as Google, OpenAI or Anthropic, or you run a local model through Ollama at no cost. Dyad also works with a ChatGPT subscription on some setups. Because the model is your choice, your running cost is whatever your provider charges, and it can be zero with local models or a provider free tier.

Paid plans exist for people who do not want to manage keys. Pro bundles monthly AI credits that work across leading models and unlocks Pro modes for larger codebases plus Dyad Academy. Max raises the credit allowance and adds priority access to office hours. The code outside the Pro folder is Apache 2.0 licensed, while the Pro code uses a source available licence, so read the licence before you call the whole project open source in a legal document.

## Features

1. **Local first building.** Your app is a folder of real code on your Mac or Windows machine, with Linux support described as experimental. Preview, edit and deploy from your own setup.
2. **Your choice of model.** Connect Gemini, OpenAI, Anthropic and other providers with your own keys, or run local models through Ollama for private, free generation.
3. **Agent modes.** The free Basic Agent checks build errors, runs tests and debugs from logs, with a daily message cap reported at 20. Pro Agent adds web search, website cloning and image generation on Dyad credits.
4. **Real project tools.** Code is saved and run only after your approval, and the preview opens beside the chat so you can see each change before you keep it.
5. **Backend integrations.** Dyad connects to Supabase and Neon for database, authentication and server functions, so generated apps can have real user accounts and stored data.
6. **No lock in deployment.** Ship through GitHub, Vercel or your own cloud hosting. The output is a normal web project, not a file only Dyad can read.

## Use cases

1. **A first prototype.** A founder describes a booking app on Friday and tests it with users on Monday, without paying for a hosted builder.
2. **An internal tool.** An operations lead builds a stock checker that reads a database and shows low items in red.
3. **A client demo.** A freelancer builds a clickable demo, then hands the client the actual code folder.
4. **Learning to code.** A student asks for a small app, then reads the generated code to see how forms, routes and state work.
5. **Private experiments.** A developer runs a local model through Ollama so prompts and code never leave the machine.
6. **Rebuilding a spreadsheet.** A team turns a messy shared sheet into a small web app with proper forms and validation.
7. **Testing an idea cheaply.** A maker uses a provider free tier to build three versions and keeps only the one people understand.
8. **Extending an existing project.** A developer opens a generated app in their usual editor and keeps building by hand.

## Best for

1. **Builders who want to own the code.** Your files stay local and portable from the first prompt.
2. **People with API keys already.** If you already pay a model provider, Dyad adds no second meter in free Build mode.
3. **Privacy minded teams.** Local models keep prompts and code on your own hardware.
4. **Tinkerers.** Model choice, local running and open code make Dyad easy to bend to your workflow.

## How to use Dyad

1. **Download Dyad.** Install the desktop app for macOS or Windows from the official site. Linux builds exist but are experimental.
2. **Install Node.js.** Dyad needs Node.js to run the JavaScript apps it generates. The quickstart lists this as a prerequisite.
3. **Connect a model.** Add an API key from your chosen provider, sign in with a supported subscription, or point Dyad at a local Ollama model.
4. **Describe your app.** Say what it does, who uses it, and what data it stores. Approve the plan and the code Dyad writes.
5. **Preview, fix and deploy.** Test in the preview, ask for changes in plain words, then deploy through GitHub, Vercel or your own host.

## How to get the best results

1. **Start small.** Ask for one screen and one job first. A working small app beats a broken large one, and you can add features in later prompts.
2. **Name your data.** Say what records exist and which fields matter. Clear data shapes produce cleaner code and fewer rewrites.
3. **Pick the right model for the job.** Use a strong model for architecture and debugging, and a cheaper or local model for small text and style changes.
4. **Commit early and often.** Put the folder in Git before big changes. When an AI edit goes wrong, you can roll back in seconds.
5. **Read the diff.** Approve code you understand. If a change looks strange, ask Dyad to explain it before you accept it.

## Prompts to try

These four prompts are ready to paste or adapt. Replace the bracketed parts with your own details.

1. **Build a tracker.** "Build a habit tracker with a weekly grid, streak counts and local storage. Keep the design simple and mobile friendly."
2. **Add accounts.** "Add email sign in with Supabase, a profile page, and a rule that users only see their own records."
3. **Fix a bug.** "The save button does nothing on mobile. Find the cause, fix it, and tell me which file changed."
4. **Restyle it.** "Make the dashboard calmer. Use a white background, one accent colour, larger text and more space between cards."

## Pros and cons

**Pros:** the builder is free, your code stays local and portable, you choose the model, and local running can make generation cost nothing.

**Cons:** you must manage API keys or a local model setup, provider charges still apply on free plan generation, Linux is experimental, and the Pro code licence is not plain Apache 2.0. Hosted rivals are simpler for total beginners.

## Pricing

Dyad is free to download and use. Prices below were read from the official site and December 2026 readings of its pricing page.

**Free, $0.** The local open source builder for macOS and Windows, bring your own API key or local models, community support, no sign up needed. You pay your model provider, or nothing with local models.

**Pro, $20 a month.** 200 AI credits a month across leading models, Pro modes for large codebases, Pro Agent features and full Dyad Academy access. Credits can be reloaded at the same price.

**Max, $79 a month.** 900 AI credits a month, everything in Pro, and prioritised office hours access.

Dyad lists monthly prices only, with no annual discount or team seat pricing published. Check the official pricing page before you pay, because credits and modes change often.

## Responsible use

Generated code can contain security holes, weak validation and licence problems. Review authentication, database rules and payment code by hand, and never paste production secrets into a prompt. If you use a cloud model, your prompts go to that provider under its terms. Use a local model when the code or data must stay on your machine.

## Dyad vs alternatives

**Lovable** Lovable is hosted and simpler. You build in the browser and it handles hosting and backend pieces for you, with credits that also cover cloud costs. Dyad is local, free as a builder, and leaves hosting and keys to you. Choose Lovable for speed, Dyad for ownership.

**Bolt.new** Bolt.new also builds in the browser and is fast for quick prototypes with a free tier. Dyad keeps the project on your disk and lets you swap models freely, which suits longer lived projects.

**v0** v0 by Vercel is strong on polished interface generation inside the Vercel world. Dyad is a full local app builder with backend integrations and no platform tie. Design led teams may prefer v0, code ownership led builders may prefer Dyad.

### Compare at a glance

| Feature | Dyad | lovable | bolt-new | v0 |
|---|---|---|---|---|
| Free plan | Yes, full builder | Yes, daily credits | Yes | Yes |
| Paid plans from | $20 a month | Check official site | Check official site | Check official site |
| Where code lives | Your computer | Hosted cloud | Hosted cloud | Hosted cloud |
| Model choice | Your keys or local | Built in | Built in | Built in |
| Best for | Owning your app code | Fast hosted building | Quick prototypes | Polished interfaces |

Prices checked 12 December 2026. Check the official site before you pay, because prices change.

## Watch: Dyad in action

No verified video is listed here, because video lengths could not be confirmed. Start with the official site and its documentation or product tour: https://www.dyad.sh

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main features, limits and alternatives.

## Source

Facts and prices checked 12 December 2026 against the Dyad official site and December 2026 readings of its pricing page. Re-check before you pay: https://www.dyad.sh
