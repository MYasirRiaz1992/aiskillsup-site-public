---
id: AIT-0045
title: Google AI Studio
slug: google-ai-studio
description: "Google AI Studio is Google's free browser workspace for trying Gemini models, building apps from a prompt and getting a Gemini API key. Free to start."
category: ai-coding-tools
subcategory: ""
topics: [app-builder, coding, gemini]
entities: [google-ai-studio, gemini]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Google AI Studio free?"
    a: "Yes. Google AI Studio is free to use with rate limits. You pay only when you add API billing for higher limits and production use."
  - q: "What is Google AI Studio used for?"
    a: "It is Google's browser workspace for trying Gemini models, building apps from a prompt in Build mode, and getting a Gemini API key for your own code."
  - q: "How do I get a Gemini API key?"
    a: "Open aistudio.google.com, sign in with a Google account, click Get API key, then Create API key. New users get a default project and key after accepting the terms."
  - q: "What is the difference between Google AI Studio and the Gemini app?"
    a: "The Gemini app is a finished assistant for everyday use. AI Studio is the workbench behind it, for developers who test models, tune prompts and build apps."
  - q: "Which Gemini models are free in AI Studio?"
    a: "Gemini 4 Hydrogen is free. Neon and Argon need Google AI Pro and Ultra, and Carbon needs Ultra. The free tier has rate limits shown in AI Studio."
  - q: "Can Google AI Studio build Android apps?"
    a: "Yes. Build mode can build Android apps with sign-in and a database, and AI Studio guides you through installing the app on your phone."
  - q: "Does Google use my prompts to train models?"
    a: "On the free tier, Google can use your prompts and responses to improve its products. On the paid tier, your content is not used to improve products."
  - q: "How much does the Gemini API cost?"
    a: "The API is pay as you go per token. For example, Gemini 4 Neon costs $3 input and $15 output per 1 million tokens, and Carbon costs $4 input and $20 output. There is no monthly plan."
  - q: "What is Build mode in Google AI Studio?"
    a: "Build mode turns a plain-English description into a working web or Android app with a live preview. You can edit the code, share the app and publish it."
  - q: "Is Google AI Studio replacing Firebase Studio?"
    a: "Yes, in part. Google points Firebase Studio users to AI Studio for browser-based prototyping, and to Antigravity for code-first work. AI Studio now has Firestore and Authentication built in."
vendor: Google
officialUrl: https://aistudio.google.com
pricing:
  free: true
platforms: [web, ios, android]
factsCheckedOn: 2026-12-06
alternatives: [gemini, chatgpt, claude]
kind: tool
---

## Summary

Google AI Studio is Google's free browser workspace for working with Gemini models. You can chat with the models, tune prompts, build apps from a plain-English description, generate images and video, and get a Gemini API key for your own code. It is free to start, with paid API billing only when you need higher limits.

## Key facts

| | |
|---|---|
| What it does | Free browser workspace for trying Gemini models and building apps |
| Vendor | Google |
| Free plan | Yes, free with rate limits |
| Paid plans from | No monthly plan, API is pay as you go per token |
| Current models | Gemini 4 Hydrogen, Neon, Argon, Carbon |
| Platforms | Web, iOS, Android |
| Official site | https://aistudio.google.com |
| Facts checked on | 6 December 2026 |

## What is Google AI Studio?

Google AI Studio is the developer workbench for Gemini. It lives at aistudio.google.com and runs in the browser with just a Google account. There are four main parts: the Playground for chatting with models, Build mode for turning a description into an app, Generate media for images and video, and the API Keys page for connecting your own code to Gemini.

The Playground is a chat with every setting exposed: the model, system instructions, tools and safety settings. Build mode takes a prompt and returns a working web or Android app with a live preview, sign-in and a database, which you can edit, share and publish. The API Keys page gives you the key that connects your code, or tools such as Zapier and n8n, to the Gemini API.

AI Studio is not the Gemini app. The Gemini app is a finished assistant for everyday questions. AI Studio is the workshop behind it, built for people who test, tune and build with the models. It is also one of the two places Google points Firebase Studio users to, since it now has Cloud Firestore and Firebase Authentication built in.

> **Tip:** Start in the Playground with Gemini 4 Hydrogen. It is free and fast, and it is enough for most tests. Switch to a stronger model only when the task needs it, because the stronger models are paid.

## Features

1. **Playground.** Chat with any Gemini model, set system instructions, and test tools such as Search and Maps grounding.
2. **Build mode.** Describe an app in plain English and get a working web or Android app with a live preview, code you can edit, and sharing.
3. **API Keys page.** Create and manage Gemini API keys, watch usage and rate limits, and set up paid billing when you need it.
4. **Generate media.** Create images and video from text prompts with Gemini's media models.
5. **Stream and Live.** Talk to Gemini in real time by voice, share your screen or camera, and get help with what is on your screen.
6. **Official SDKs.** Connect your own code with Google's GenAI SDKs for Python, JavaScript, Go, Java and C++.

## Use cases

1. **Testing a prompt.** A developer tries a system prompt with different models and settings before putting it into production code.
2. **Building a prototype app.** A founder describes an app and gets a working version with sign-in and a database in minutes.
3. **Getting an API key.** A developer creates a free Gemini API key and connects it to a side project or a no-code tool.
4. **Comparing models.** A team runs the same task on Hydrogen, Neon and Carbon to see which model is worth paying for.
5. **Building an Android app.** A small team builds a time clock app with login, installs it on phones, and shares it without the Play Store.
6. **Making images and video.** A creator generates images for a post or a short video clip from a text prompt.
7. **Learning the Gemini API.** A student follows the quickstart, makes a first API call, and sees the response in minutes.
8. **Moving from Firebase Studio.** An existing Studio user moves a prototype into AI Studio and keeps building in the browser.

## Best for

1. **Developers trying Gemini.** The fastest free way to test models, prompts and the API.
2. **Founders who prototype.** A working app from one prompt, with sign-in and a database, at no cost to start.
3. **Students and learners.** Free access to strong models, with no card needed to begin.
4. **Teams moving from Firebase Studio.** The browser-based replacement Google recommends for prompt-to-app work.

## How to use Google AI Studio

1. **Open aistudio.google.com and sign in.** Use a Google account and accept the Terms of Service. New users get a default project and API key.
2. **Pick a mode.** Use the Playground to chat and test, or open Build mode to make an app from a description.
3. **Choose a model.** Start with Gemini 4 Hydrogen, which is free. Pick a stronger model when the task needs it.
4. **Build or test.** In Build mode, describe the app and watch the preview appear. In the Playground, write your prompt and adjust the settings.
5. **Get a key or publish.** Click Get API key to use Gemini in your own code, or publish your built app to share it.

## How to get the best results

1. **Set system instructions.** Tell the model its role and rules once, for example "answer in short bullet points", instead of repeating it in every message.
2. **Start free, pay only when it matters.** Hydrogen handles most tests. Move to paid API billing when you hit rate limits or need the strongest models.
3. **Pick a mode before you build.** In Build mode, Plan is for brainstorming, Default is for a normal build, and Max puts in the most effort.
4. **Restrict your API key.** Use Add restrictions and limit the key to the Gemini API only, so a leaked key cannot be used for anything else.
5. **Keep the key out of your code.** Save it as an environment variable, never in client-side code, a screenshot or a chat message.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Build a trip planner.** "Build a trip planner app for [a weekend in Lisbon]. It shows a day-by-day plan on a map, with places to eat and the cost of each day. Sign-in with Google." Good for testing Build mode with maps and data.
2. **Test a system prompt.** "You are a friendly coding tutor. Explain [recursion] in plain English with one short code example, then ask me one question to check I understood." Good for trying system instructions in the Playground.
3. **Build a dashboard.** "Build a dashboard that reads [my Google Sheet of sales] and shows live invoice cards that sync both ways. Clean design, [blue] theme." Good for testing AI Studio's Google integrations.

## Pros and cons

**Pros:** free to start with no card, the newest Gemini models in one place, Build mode turns a prompt into a real app, a free API key for your own code, official SDKs in five languages, no install needed.

**Cons:** the free tier has rate limits that are not published on a static page, and the strongest models are paid only. Free-tier prompts can be used to improve Google's products. The interface packs a lot in, so a first visit can feel crowded.

## Pricing

Google AI Studio itself is free to use. The Gemini API behind it has a free tier and a paid tier. Prices checked 6 December 2026.

- **Free, $0.** AI Studio access, limited access to certain models, free input and output tokens on the free tier, with rate limits shown in AI Studio. Your content on the free tier can be used to improve Google's products.
- **Paid, pay as you go.** Higher rate limits, context caching, the Batch API at half cost, and access to the most advanced models. Content is not used to improve products. You set up billing on the API Keys page and prepay at least $5 in credits.
- **API prices per 1 million tokens.** Gemini 4 Neon: $3 input, $15 output. Gemini 4 Carbon: $4 input, $20 output. Carbon and Neon are not available on the free tier. Batch pricing cuts these costs in half.
- **Enterprise, custom.** Powered by the Gemini Enterprise Agent Platform, with dedicated support, advanced security, provisioned throughput and volume discounts.

There is no monthly subscription. You pay per token only when you use the paid tier.

### API input price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Gemini API input prices per 1 million tokens: Hydrogen free 0 dollars, Neon 3 dollars, Carbon 4 dollars">
<title>Gemini API input prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Hydrogen</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Neon</text>
<rect x="70" y="50" width="225" height="18" fill="#2563eb" />
<text x="301" y="62" font-size="14" fill="#0f1e3d">$3</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Carbon</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$4</text>
<text x="0" y="170" font-size="12" fill="#64748b">API input price per 1M tokens in US dollars, checked 6 December 2026.</text>
<text x="0" y="190" font-size="12" fill="#64748b">Hydrogen is free. No monthly plan.</text>
</svg>

## Responsible use

> **Note:** On the free tier, Google can use your prompts and responses to improve its products. Do not send passwords, private customer data or trade secrets through the free tier, and restrict your API key to the Gemini API only.

Treat AI Studio as a workshop, not a vault. Keep API keys as environment variables, never in code you share. Check model output before you ship it, especially facts, prices and code. For health, legal or financial decisions, treat the output as a starting point and check with a qualified person.

## Google AI Studio vs alternatives

**Gemini** is Google's finished assistant app, with plans from $4.99 a month. It is the better choice for everyday use inside Google's products. AI Studio is the better choice for developers who test models, tune prompts and build with the API.

**ChatGPT** is the broader generalist with Codex, deep research and image creation. AI Studio is narrower but free to start, and it is the direct way to build with Google's newest models.

**Claude** is often preferred for long documents and careful writing, with Claude Code for agentic coding. AI Studio is the better fit when the work runs on Gemini models or needs a free API key.

### Compare at a glance

| | Google AI Studio | Gemini | ChatGPT | Claude |
|---|---|---|---|---|
| Free plan | Yes, free with rate limits | Yes | Yes | Yes |
| Paid plans from | No monthly plan, API pay as you go | $4.99 a month (AI Plus) | $8 a month (Go) | $20 a month (Pro) |
| Best for | Trying Gemini models and building apps | Google apps users | Everyday work, drafting, coding | Long documents, careful writing |
| Coding agent | Yes, Build mode agent | Antigravity (was Code Assist) | Codex | Claude Code |
| Image creation | Yes, Generate media | Yes | Yes | No |
| Web search | Yes, Search grounding | Yes | Yes | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Google AI Studio in action

Two videos, both checked 6 December 2026:

- **The New Google AI Studio Can Build Anything (Full Tutorial)** (YouTube, Your AI Workflow). A hands-on tutorial that builds real apps with Gemini 4 Neon and Hydrogen, including an Android time clock app and a trip planner on Google Maps. [Watch on YouTube](https://www.youtube.com/watch?v=qILbkkGhzWE)
- **Master Google's AI Studio in just 20 minutes (best-kept secret in AI)** (YouTube, No Code MBA). A beginner guide to the chat, image generation, video creation and app building tabs, all free. [Watch on YouTube](https://www.youtube.com/watch?v=RFWnp0si5n0)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what it is used for, getting an API key, the Gemini app, free models, Android apps, training data, API cost, Build mode and Firebase Studio.

## Source

Facts and prices checked 6 December 2026 against the official Gemini API pricing page: https://ai.google.dev/gemini-api/docs/pricing
