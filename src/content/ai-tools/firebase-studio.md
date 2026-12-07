---
id: AIT-0044
title: Firebase Studio
slug: firebase-studio
description: "Firebase Studio was Google's cloud workspace for building full-stack AI apps in the browser. It shuts down on 22 March 2027. Move your projects now."
category: ai-coding-tools
subcategory: ""
topics: [app-builder, coding, firebase]
entities: [firebase-studio, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Firebase Studio shutting down?"
    a: "Yes. Google announced the sunset on 19 March 2026. Firebase Studio shuts down on 22 March 2027, and all remaining workspace data is then permanently deleted."
  - q: "Can I still use Firebase Studio?"
    a: "Existing workspaces keep working until 22 March 2027, with critical security patches and Gemini model updates. New workspace creation and sign-ups stopped on 22 June 2026."
  - q: "Where should I move my Firebase Studio project?"
    a: "Google names two replacements: Google AI Studio for browser-based prototyping, and Google Antigravity for code-first, agent-led work in a desktop IDE. The choice depends on how you built your app."
  - q: "Do my Firebase services stop working too?"
    a: "No. Core Firebase services such as Cloud Firestore, Authentication and App Hosting keep working outside Firebase Studio. Only the Studio development environment is shutting down."
  - q: "How do I move a project to Google AI Studio?"
    a: "Click Move now at the top of your workspace, then Prepare for AI Studio, then Move to Google AI Studio. Your code opens in a new AI Studio workspace after a short conversion."
  - q: "How do I move a project to Antigravity?"
    a: "Export the project with Zip and Download or the Firebase CLI, open the folder in the Antigravity IDE, and run the migration agent with the @fbs-to-agy-export prompt."
  - q: "Will my apps that are already published keep running?"
    a: "Yes. Apps already deployed to Firebase App Hosting keep running. Only the Studio workspace and its data are deleted on 22 March 2027."
  - q: "Was Firebase Studio free?"
    a: "Yes. Firebase Studio was free during its preview, with no paid plan. The underlying Firebase services it used, such as Firestore and App Hosting, have their own pricing."
  - q: "What was Firebase Studio built on?"
    a: "Firebase Studio combined Project IDX, Genkit and Gemini in Firebase into one cloud workspace. It launched as a preview on 9 April 2025 at Google Cloud Next."
  - q: "Is my agent chat history migrated?"
    a: "No. Chat history is not part of the exported zip file. You can find the history files in the /home/user/.idx/ai directory of your workspace and zip that folder yourself."
vendor: Google
officialUrl: https://studio.firebase.google.com
pricing:
  free: true
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [google-ai-studio, cursor, github-copilot]
kind: tool
---

## Summary

Firebase Studio was Google's cloud-based workspace for building full-stack AI apps in the browser. It combined an AI prototyping agent, a full code editor and Firebase services in one place. Google announced on 19 March 2026 that it is shutting Firebase Studio down on 22 March 2027, and points users to Google AI Studio and Google Antigravity instead.

## Key facts

| | |
|---|---|
| What it does | Cloud workspace for building full-stack AI apps in the browser |
| Vendor | Google |
| Free plan | Yes, free during preview, no paid plan |
| Paid plans from | No paid plan |
| Status | Shutting down on 22 March 2027 |
| Platforms | Web |
| Official site | https://studio.firebase.google.com |
| Facts checked on | 6 December 2026 |

## What is Firebase Studio?

Firebase Studio was Google's agentic, cloud-based development environment. It launched as a preview on 9 April 2025 at Google Cloud Next, and it fused Project IDX, Genkit and Gemini in Firebase into one workspace that ran entirely in the browser. You could describe an app in plain words and get a working full-stack app, or open a full code editor and build it by hand.

The workspace came with Firebase built in: Cloud Firestore for data, Authentication for sign-in, and App Hosting for publishing. That combination made it fast to go from a prompt to a live app with a real database behind it.

Firebase Studio is now in its final months. Google is simplifying its AI developer tools and moving what it learned from the Studio preview into two flagship tools: Google AI Studio for browser-based prototyping, and Google Antigravity for code-first work on your own machine. New users cannot sign up, and the service shuts down on 22 March 2027.

> **Tip:** If you still have a project in Firebase Studio, move it now, not in March. The Move now button in your workspace starts the migration, and the export works best while the service is still fully running.

## Features

1. **App Prototyping agent.** Describe an app in natural language and get a working full-stack starting point with a preview.
2. **Full code editor.** A complete editor in the browser for reading and changing every file the agent wrote.
3. **Gemini agents.** Gemini built into the workspace to explain code, fix errors and help with the build.
4. **Firebase services built in.** Cloud Firestore, Authentication and App Hosting work straight from the workspace.
5. **One-click publish.** Publish the app to Firebase App Hosting from the workspace with the Publish button.
6. **GitHub sync.** Connect the project to GitHub to keep the code in your own repo.

## Use cases

1. **Prototyping an app idea.** A founder described an app in plain words and got a working prototype with a database in an afternoon.
2. **Building a full-stack demo.** A team built a demo with sign-in and real data to show a client, without setting up a local environment.
3. **Learning Firebase.** A student built a small app and learned Firestore, Authentication and hosting in one place.
4. **Testing an AI feature.** A developer added a Gemini-powered feature to an app and tested it live in the browser.
5. **Building a hackathon project.** A team built and shipped a working app in a weekend, all from the browser.
6. **Moving an idea to production.** A small team published an app to App Hosting and kept it running for real users.
7. **Trying Genkit flows.** A developer built AI back-end flows with Genkit inside the same workspace as the app.
8. **Migrating a project.** An existing user moves a Studio project to Google AI Studio or Antigravity before the shutdown.

## Best for

1. **Existing Firebase Studio users.** If your project lives there, this page tells you what happens next and where to move.
2. **Google AI Studio users.** The browser-based replacement for prompt-to-app prototyping, with Firestore and Authentication built in.
3. **Antigravity users.** The code-first replacement for agent-led development on your own machine.
4. **Firebase developers.** The core Firebase services keep working, and the migration paths keep your apps running.

## How to use Firebase Studio

1. **Open your existing workspace.** Sign in at studio.firebase.google.com. New sign-ups stopped on 22 June 2026, so only existing users can open a workspace.
2. **Check what your project needs.** If you built with the App Prototyping agent and want to stay in the browser, Google AI Studio is the path. If you built from a template or a repo and work in code, Antigravity is the path.
3. **Start the move.** Click Move now at the top of your workspace and follow the preparation step for your chosen destination.
4. **Move to AI Studio, or export for Antigravity.** For AI Studio, click Move to Google AI Studio and wait for the conversion. For Antigravity, use Zip and Download or the Firebase CLI to export the code.
5. **Publish from the new home.** In AI Studio, publish to App Hosting to keep your existing URL, or to Cloud Run for a new one. In Antigravity, ask the agent to publish the app.

## How to get the best results

1. **Move before March 2027.** The service shuts down on 22 March 2027 and remaining data is deleted for good. Do not leave the migration to the last week.
2. **Save your chat history separately.** The export zip does not include agent chat history. Zip the /home/user/.idx/ai folder yourself if you want to keep it.
3. **Secure your API key first.** Before you move to AI Studio and keep an App Hosting URL, store your Gemini API key as an environment variable in the App Hosting backend settings.
4. **Test the moved app.** Open the converted app in AI Studio or Antigravity, click through every page, and check sign-in, data and payments before you tell users.
5. **Keep your GitHub copy current.** If your project is synced to GitHub, push the latest code before you migrate, so you always have a copy outside Google's tools.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Prototype a recipe app.** "Build a recipe app where users enter the ingredients in their fridge and get recipe ideas. Save favourite recipes per user. Simple design, [green] theme." Good for testing the App Prototyping agent on a complete idea.
2. **Add sign-in to an app.** "Add sign-in to my app with email and Google. Only signed-in users can see their own data. Show a login page first." Good for learning how Authentication fits into a Studio app.
3. **Fix a broken page.** "This page shows an error when I click [the button]. Find the cause in the code, explain it in plain words, and fix it." Good for using the Gemini agent to debug a real problem.

## Pros and cons

**Pros:** a full workspace in the browser with no setup, Firebase services built in, a prototyping agent that built real apps, one-click publish to App Hosting, free during preview.

**Cons:** the service is shutting down, so no new user should start a project here. New workspaces and sign-ups stopped on 22 June 2026. Migration takes real work, and agent chat history does not move with the export. The product never left preview, so it had no service level agreement.

## Pricing

Firebase Studio was free during its preview, with no paid plan. Prices checked 6 December 2026.

- **Free, $0.** The full workspace was free to use during the preview. There was no paid tier.
- **Firebase services.** The services Studio used, such as Firestore, Authentication and App Hosting, have their own pricing, and those services keep working outside Studio.

There is no price to compare and no plan to buy. The only cost that matters now is the time to migrate before 22 March 2027.

### Monthly price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Firebase Studio monthly price: Free 0 dollars, no paid plan">
<title>Firebase Studio monthly price</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="170" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026.</text>
<text x="0" y="190" font-size="12" fill="#64748b">No paid plan. Shuts down 22 March 2027.</text>
</svg>

## Responsible use

> **Note:** Firebase Studio shuts down on 22 March 2027 and all remaining workspace data is permanently deleted. Do not store anything in a Studio workspace that you do not have copied elsewhere, and do not start a new project there.

Do not treat a preview product as permanent storage. Export your code, save your database contents, and keep a copy of your chat history if you need it. Check that your published apps keep running after the move, and update any links that point at a Studio workspace address.

## Firebase Studio vs alternatives

**Google AI Studio** is Google's own browser-based replacement. It builds apps from a prompt, now with Cloud Firestore and Firebase Authentication built in, and it is the fastest path from prompt to production. Choose it if you built with the App Prototyping agent and want to stay in the browser.

**Cursor** is a code editor with an AI agent, not a Google service. It fits developers who want full control over code on their own machine, and it has no shutdown date. It does not include Firebase hosting, so you set that up yourself.

**GitHub Copilot** works inside any editor and fits teams already on GitHub. Like Cursor, it is a coding helper rather than a hosted workspace, so it suits the code-first half of what Studio did, not the one-click prototype half.

### Compare at a glance

| | Firebase Studio | Google AI Studio | Cursor | GitHub Copilot |
|---|---|---|---|---|
| Free plan | Yes, free during preview | Yes, free with rate limits | Yes, limited Agent and Chat | Yes, 2,000 completions a month |
| Paid plans from | No paid plan | No monthly plan, API pay as you go | $8 a month (Plus) | $10 a month (Pro) |
| Best for | Existing users finishing a migration | Trying Gemini models and building apps | Developers who live in the editor | Teams on GitHub, any editor |
| Coding agent | Yes, App Prototyping agent and Gemini agents | Yes, Build mode agent | Agent mode and cloud agents | Agent mode and cloud agent |
| Image creation | Not stated | Yes, Generate media | No | No |
| Web search | Not stated | Yes, Search grounding | Not stated | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Firebase Studio in action

Two videos, both checked 6 December 2026:

- **Firebase Studio: How I Built and Deployed a Web App in One Tab** (YouTube, proflead). A walkthrough that creates a project, previews it and prepares it for deployment, all in the browser. [Watch on YouTube](https://www.youtube.com/watch?v=DzlvILoMYiQ)
- **Building AI Powered Experiences with Firebase Studio and Firebase Platform** (YouTube, Rody Davis, Google Developer Advocate). A demo-driven session on building AI features with Firebase Studio, the Gemini API and Genkit. [Watch on YouTube](https://www.youtube.com/watch?v=DqCWNREk7c4)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the shutdown, using Studio until then, the migration paths, Firebase services, moving to AI Studio, moving to Antigravity, published apps, the free plan, what it was built on and chat history.

## Source

Facts checked 6 December 2026 against Google's official sunset and migration guide: https://firebase.google.com/docs/studio/migrating-project
