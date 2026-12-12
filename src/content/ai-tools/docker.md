---
id: AIT-1065
title: Docker
slug: docker
description: "Docker packages apps in containers that run the same everywhere, with Desktop, Hub and Gordon AI help. Free Personal plan, paid from $9 a month."
category: ai-coding-tools
subcategory: Container Platforms
topics: [containers, devops, coding, deployment]
entities: [docker, docker-desktop, docker-hub, gordon]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Docker free to use?"
    a: "Yes, for some uses. Personal is free for personal use, education, noncommercial open source work and small businesses under 250 employees and under $10M revenue. Larger professional use needs a paid plan."
  - q: "How much does Docker Pro cost?"
    a: "Docker Pro costs $9 per user a month when billed yearly, or $11 per user a month when billed monthly. Prices were checked on 12 December 2026."
  - q: "What is Docker Desktop?"
    a: "Docker Desktop is the main app for macOS, Windows and Linux. It bundles Engine, the command line tool, Compose and BuildKit, with optional Kubernetes."
  - q: "What is Gordon in Docker?"
    a: "Gordon is the AI agent in Desktop and the command line tool, reached with docker ai. It explains concepts, writes Dockerfiles, debugs from logs and proposes actions for approval."
  - q: "Is Gordon free?"
    a: "Gordon is free with every account under a usage limit, about 180 questions a month in December 2026 readings. Paid Gordon tiers were withdrawn by 1 December 2026. Limits can change."
  - q: "What is Docker Model Runner?"
    a: "Model Runner runs AI models on your own machine, with APIs in the OpenAI and Ollama styles, so local apps can call a local model in a familiar way."
  - q: "What are Docker Sandboxes?"
    a: "Sandboxes give AI coding agents an isolated place to run code, instead of running directly on your machine. That keeps your files safer."
  - q: "What does the free Personal plan include on Docker Hub?"
    a: "On the Personal plan, Docker Hub includes 1 private repository and rate limited pulls. Scout covers 1 repository on that plan. Paid plans raise these limits."
  - q: "Does my company need a paid Docker plan?"
    a: "Personal use, education, noncommercial open source work and small businesses under 250 employees and under $10M revenue can use the free plan. Larger professional use needs a paid plan."
  - q: "Which systems does Docker run on?"
    a: "Docker Desktop runs on macOS, Windows and Linux. The same image can then run on other machines and servers that support Docker."
vendor: Docker
officialUrl: https://www.docker.com
pricing:
  free: true
  from: 9
  currency: USD
platforms: [macos, windows, linux, web]
factsCheckedOn: 2026-12-12
alternatives: [gitlab, netlify, render]
kind: tool
---

## Summary

Docker packages an app and everything it needs into a container. The container runs the same way on your laptop, on a teammate machine and on a server. That removes the problem where code works in one place and breaks in another. Desktop gives you the tools on macOS, Windows and Linux. Hub stores and shares images. Gordon, the AI agent inside Docker, explains, writes Dockerfiles and helps fix containers. The Personal plan is free for personal use and small businesses under the size limits. Paid plans start at $9 per user a month.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Packages apps in containers that run the same everywhere |
| Vendor | Docker |
| Free plan | Yes, Personal plan for personal use, education, noncommercial open source work and small businesses under 250 employees and under $10M revenue |
| Paid plans from | $9 per user a month billed yearly for Pro |
| AI agent | Gordon, in Desktop and the command line tool, free under a usage limit |
| Platforms | macOS, Windows, Linux and web |
| Official site | https://www.docker.com |
| Facts checked on | 12 December 2026 |

## What is Docker?

Docker is a platform for building, sharing and running containers. A container holds your app code with the libraries, settings and system files it needs. You describe how to build that package in a text file called a Dockerfile. Docker builds an image from those steps. You run the image as a container, and it behaves the same each time.

Software rarely breaks from code alone. It breaks because machines differ in library versions, tools or settings. A container carries those pieces with the app, so the gap mostly disappears. A new teammate starts with one command, and a server runs the image you tested.

Desktop is the app most people install first. It bundles Engine, the command line tool, Compose and BuildKit, with optional Kubernetes. Compose runs several containers together, such as an app plus a database. Hub stores and shares images in public or private repositories.

Newer parts focus on AI work. Gordon is an AI agent in Desktop and the command line tool. Model Runner runs models locally. Sandboxes isolate AI coding agents.

## Features

1. **Docker Desktop.** One app for macOS, Windows and Linux. It bundles Engine, the command line tool, Compose and BuildKit, with optional Kubernetes.
2. **Compose.** Many apps need more than one container. Compose describes the full set in one file, such as the app and a database, and starts them together with one command.
3. **Docker Hub.** Hub stores images online so you can share them or pull ready made images. The Personal plan includes 1 private repository and rate limited pulls. Scout covers 1 repository on that plan.
4. **Gordon AI agent.** Gordon became generally available in May 2026. It sits in Desktop and under the docker ai command. It explains concepts, writes Dockerfiles, debugs containers from logs and proposes actions for your approval.
5. **Model Runner.** Model Runner runs AI models locally. It provides APIs that match the OpenAI and Ollama styles, so your apps can call a local model in a familiar way and data can stay on your machine.
6. **Sandboxes.** Sandboxes isolate AI coding agents while they work. The agent runs code in a contained space instead of loose on your system, so your files stay safer.

## Use cases

1. **Ending setup pain.** A new developer pulls the project image and runs it in minutes, with no day spent matching library versions.
2. **Running a database locally.** A developer starts a database container for testing, then removes it. The main machine stays clean.
3. **Testing in a clean space.** A tester runs the app in a fresh container that matches production, so clean system bugs show up early.
4. **Sharing an app.** A freelancer sends an image instead of a long install guide. The client runs one command and sees the app as built.
5. **Moving to a server.** A small team builds an image once and runs that same image on their server. What they tested is what goes live.
6. **Learning with help.** A student asks Gordon to explain images and containers, then to write a first Dockerfile and explain each line.
7. **Fixing a broken container.** A container keeps restarting. The developer asks Gordon to read the logs, name the likely cause and propose a fix.
8. **Running AI tools safely.** A builder lets an AI coding agent work in a Sandbox and calls a local model through Model Runner.

## Best for

1. **Developers and small teams.** Docker removes setup drift between machines, and the free plan covers small businesses under the limits.
2. **Students and teachers.** Education use is free, and Gordon explains hard ideas in plain words.
3. **Open source builders.** Noncommercial open source work can use the free plan, and Hub makes images easy to share.
4. **AI builders.** Model Runner runs models locally, Sandboxes contain coding agents and Gordon helps with container work.

## How to use Docker

1. **Install Docker Desktop.** Download it from the official site for macOS, Windows or Linux. Open it once so Engine starts.
2. **Create a free account.** Sign up for the Personal plan if your use fits the free terms. An account also gives you Gordon and a private Hub repository.
3. **Write a Dockerfile.** Put a Dockerfile in your project folder. It lists the base image, files to copy and the start command. Ask Gordon to draft one if unsure.
4. **Build and run.** Build the image, then run it as a container. Open the app and confirm it works as expected.
5. **Share the image.** Push the image to Hub so teammates or a server can pull the same package. Use a private repository for private work.

## How to get the best results

1. **Keep images small.** Start from a lean base image and copy only what the app needs. Small images build and pull faster.
2. **Use Compose for multi part apps.** Describe the app and its services in Compose, so one command gives everyone the same setup.
3. **Ask Gordon with context.** Share the error message or log lines. Gordon answers better when it can see the real failure.
4. **Read before you approve.** Gordon proposes actions, but you stay in charge. Check what each step changes before you approve it.
5. **Pin your versions.** Name exact versions for base images and libraries. Your build then stays repeatable next month, not just today.

## Prompts to try

These four prompts are for Gordon. Replace the bracketed parts with your own details.

1. **Explain a concept.** "Explain the difference between an image and a container in simple words, with one everyday example."
2. **Write a Dockerfile.** "Write a Dockerfile for a [language] app that starts with [start command] and listens on port [port]. Explain each line."
3. **Debug from logs.** "This container keeps restarting. Here are the last log lines: [paste logs]. What is the likely cause and what fix do you propose?"
4. **Shrink an image.** "My image for [app name] is larger than I want. Suggest changes to make it smaller and explain the trade off of each change."

## Pros and cons

**Pros:** containers run the same way everywhere, ending a whole class of setup bugs. Desktop bundles the core tools in one install. Hub makes sharing simple. Gordon explains, writes and debugs in plain words and asks before acting. The free plan is generous for learners and small businesses under the limits.

**Cons:** Docker has a learning curve, and ideas like images, volumes and networks take time. The free plan has real limits, with 1 private repository, rate limited pulls and Scout on 1 repository. Larger companies must pay. Gordon has a usage limit that can change. Containers also add a layer to manage, which is more than a tiny static site needs.

## Pricing

Prices checked 12 December 2026, in US dollars.

- **Personal, free.** For personal use, education, noncommercial open source work and small businesses under 250 employees and under $10M in revenue. Hub includes 1 private repository and rate limited pulls. Scout covers 1 repository.
- **Pro, $9 per user a month billed yearly, or $11 billed monthly.** For professional use beyond the free terms.
- **Team, $15 per user a month billed yearly, or $16 billed monthly.** For teams of up to 100 users.
- **Business, $24 per user a month.** For larger organisations that need the top tier.
- **Gordon.** Free with every account under a usage limit, about 180 questions a month in December 2026 readings. Paid Gordon tiers were withdrawn by 1 December 2026 according to December readings. Limits can change, so check the official site.

Past 250 employees or $10M revenue, the free terms no longer cover professional use.

## Responsible use

Check the licence terms before using Docker at work. The free plan covers personal use, education, noncommercial open source work and small businesses under 250 employees and under $10M revenue. Larger professional use needs a paid plan.

Treat Gordon like a helpful junior teammate. Its suggestions can be wrong, so read each proposed action before approval and never approve a command you do not understand. Keep passwords and keys out of images, because anyone who pulls an image may find them. Use private repositories for private work, prefer a Sandbox for AI coding agents, and pull base images only from sources you trust.

## Docker vs alternatives

**GitLab** is a broad platform for hosting code and project work. Docker focuses on the container itself, wherever your code lives.

**Netlify** hosts websites and web apps with little server care. Docker suits apps needing a full controlled environment or the same package on many machines.

**Render** runs apps and services for you, reducing server management. Docker gives you the portable package and leaves where it runs to you.

### Compare at a glance

| Feature | Docker | GitLab | Netlify | Render |
| --- | --- | --- | --- | --- |
| Main job | Build, share and run containers | Code hosting and project platform | Website and web app hosting | Cloud hosting for apps and services |
| Free plan | Yes, Personal plan with size limits | Check official site | Check official site | Check official site |
| Paid plans from | $9 per user a month billed yearly | Check official site | Check official site | Check official site |
| AI help | Gordon agent in Desktop and command line | Check official site | Check official site | Check official site |
| Runs on your machine | Yes, Desktop for macOS, Windows and Linux | Check official site | Check official site | Check official site |
| Best for | Portable apps and local AI work | Teams centred on code hosting | Publishing websites fast | Hosted apps with low server care |

Docker prices checked 12 December 2026. Rival prices change often, so check each official site before you pay.

## Watch

No verified video is listed here yet. For current guides and product tours, use the official Docker site and its documentation: https://www.docker.com

## Frequently asked questions

Rendered from the frontmatter by the template.

## Source

Facts and prices checked 12 December 2026 against the official Docker site and December 2026 readings of its pages. Prices and limits change, so check before you pay: https://www.docker.com
