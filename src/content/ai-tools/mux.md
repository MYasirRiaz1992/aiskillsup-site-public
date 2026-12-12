---
id: AIT-1713
title: Mux
slug: mux
description: "Mux is a video API for upload, encoding, streaming and analytics. Free plan with 100,000 delivery minutes a month, paid credit plans from $20."
category: ai-video-tools
subcategory: Video APIs
topics: [video api, streaming, video analytics]
entities: [mux]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Mux free?"
    a: "Yes. The Free plan includes up to 10 stored on demand videos and 100,000 delivery minutes a month, with no card required."
  - q: "How much does Mux cost after Free?"
    a: "Pay as you go is metered by minutes with a $20 monthly usage credit. Launch is $20 a month for $100 of credit."
  - q: "Does Mux support live video?"
    a: "Yes, on pay as you go and credit plans. The Free plan is on demand only."
  - q: "What is Mux Robots?"
    a: "Mux Robots is the AI workflow layer for summaries, chapters, thumbnails, moderation and caption translation."
  - q: "Are captions included?"
    a: "On demand captions are listed as free. Live captions include 6,000 free minutes a month, then a per minute rate."
  - q: "Do I need a developer to use Mux?"
    a: "Yes. Mux is an API, so a developer connects upload and playback to your site or app."
  - q: "What does delivery cost?"
    a: "The first 100,000 delivery minutes each month are free, then delivery starts at $0.0008 per minute."
  - q: "Is the player free?"
    a: "Yes. The pricing page lists Mux Player and Mux Data analytics as free."
  - q: "Can I protect paid videos?"
    a: "Yes. Use signed playback and your own login rules for member only content."
  - q: "Who is Mux best for?"
    a: "Product teams that want video inside their own app without building streaming infrastructure."
vendor: Mux
officialUrl: https://www.mux.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-13
alternatives: [vimeo, youtube, cloudflare-workers]
kind: tool
---

## Summary

Mux is a video API for developers. You upload video, and Mux encodes, stores and streams it to your viewers, with a player and analytics included. The Free plan includes 100,000 delivery minutes a month and up to 10 stored videos.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Mux is a video API for developers. |
| Vendor | Mux |
| Free plan | Yes |
| Paid plans from | $20 a month |
| Platforms | web, api |
| Official site | https://www.mux.com |
| Facts checked on | 13 December 2026 |

## What is Mux?

Mux is video infrastructure, not a video editor and not a public video site. Your app keeps its own design and audience, while Mux handles the hard parts behind playback: encoding, storage, adaptive streaming and delivery.

The Free plan is built for building and testing. It includes up to 10 stored on demand videos, 100,000 free delivery minutes each month and 100,000 free Mux Robots units. No credit card is required to start. Live video needs a paid usage plan.

Mux Robots adds AI workflows on your video, such as caption translation, summaries, chapters, key moments, moderation and thumbnails. Mux Data analytics and the Mux Player are listed as free on the pricing page. Costs after the free allowances are metered by minutes, so a popular video costs more than a quiet one.

Before you commit a product to Mux, model three numbers: stored minutes, delivered minutes and live minutes. A small course library with loyal viewers behaves very differently from a public feed with short clips and heavy sharing. Use the Free plan to prove upload, playback, captions and analytics with real content, then estimate the bill at ten times your test traffic. That step prevents a surprise when a launch succeeds. Also decide who owns video operations in your team, because encoding choices, access rules and moderation need an owner even when the platform is managed.

## Features

1. **Video upload and encoding.** Send a video file through the API and Mux prepares it for streaming at several quality levels.
2. **Adaptive streaming.** Viewers get a quality level that fits their connection, which cuts buffering.
3. **Mux Player.** Use a ready player in your site or app, or bring your own player.
4. **Mux Data analytics.** See playback quality and viewer engagement so you can fix buffering and drop off.
5. **Captions.** On demand captions are listed as free, and live captions include 6,000 free minutes a month.
6. **Mux Robots AI workflows.** Generate summaries, chapters, thumbnails, moderation checks and caption translation through an API.

## Use cases

1. **Course platform.** A teacher sells lessons and streams them inside the course site, not on a public channel.
2. **Fitness app.** Workouts stream to paying members with quality that adapts to each phone connection.
3. **User generated video.** A community app lets members upload clips and plays them back safely.
4. **Product demos.** A software company hosts demo videos and measures where viewers stop watching.
5. **Live events.** A team streams a launch or class to customers through its own site on a paid plan.
6. **Internal training.** A company keeps training videos private behind its own login.
7. **Media site.** A publisher embeds video with analytics on playback quality.
8. **AI video search.** A team uses summaries and chapters so viewers can jump to the right moment.

## Best for

1. **Developers.** A clean API replaces building encoding and streaming by hand.
2. **Course and membership sites.** Video stays inside your product and brand.
3. **Apps with user uploads.** Encoding and delivery scale without your own video servers.
4. **Teams that need analytics.** Playback quality data helps fix real viewer problems.

## How to use Mux

1. **Create a free account.** Sign up at mux.com. No credit card is required to start.
2. **Upload a test video.** Add an on demand video through the dashboard or API.
3. **Add the player.** Embed Mux Player or connect your own player to the playback ID.
4. **Check analytics.** Watch delivery minutes and playback quality in the dashboard.
5. **Plan for growth.** Move to pay as you go or a credit plan before you pass 10 stored videos or need live video.

## How to get the best results

1. **Start on Free, then measure.** Build with 10 videos first and learn your real delivery minutes before paying.
2. **Use basic quality where it fits.** Basic input encoding is listed as free, which suits many on demand libraries.
3. **Watch storage as well as views.** Stored minutes cost money each month, so delete test assets you no longer need.
4. **Add captions.** Captions help accessibility and search, and on demand captions are listed as free.
5. **Protect paid content.** Use signed playback for videos that only paying users should see.

## Prompts to try

These four prompts and searches are ready to use. Replace the details with your own project.

1. **Upload request.** "Upload this lesson video and return a playback ID for members only." Good for a fast first result you can refine.
2. **Summary request.** "Summarise this training video and list chapters with time stamps." Good for a fast first result you can refine.
3. **Thumbnail request.** "Find the clearest thumbnail frames from this product demo." Good for a fast first result you can refine.
4. **Moderation request.** "Check this user uploaded clip for unsafe content before publishing." Good for a fast first result you can refine.

## Pros and cons

**Pros:** the Free plan is generous for building, delivery minutes are free up to 100,000 a month, and player plus analytics are included. AI workflows sit on the same platform.

**Cons:** Free stores only 10 videos and covers on demand only, live needs paid usage, and metered pricing means a viral video raises the bill. You also need a developer to wire Mux into your product.

## Pricing

Mux pricing checked on the official pricing page on 13 December 2026. Prices are in US dollars and usage is metered by minutes.

- **Free, $0.** Up to 10 stored videos, on demand only, 100,000 free delivery minutes a month and 100,000 free Mux Robots units a month. No credit card required.

- **Pay as you go, $0 plus usage.** No storage limit, on demand and live video, 100,000 delivery minutes before credits, and a $20 monthly usage credit.

- **Launch, $20 a month for $100 of credit.** Credit plans include the free delivery minutes and Robots units. Usage past the credit is billed at usage rates.

- **Scale, $500 a month for $1,000 of credit.** For larger apps with steady usage.

Usage rates start at free input for basic quality, storage from $0.0024 per minute, and delivery from $0.0008 per minute after the free minutes. Mux Data and Mux Player are listed as free.

### Price at a glance

| Plan | Price | What you get |
| --- | --- | --- |
| Free | $0 | 10 videos, 100,000 delivery minutes |
| Pay as you go | Usage based | $20 monthly usage credit |
| Launch | $20 a month | $100 of usage credit |

Prices checked 13 December 2026. Check the official site before you pay, because prices and plan rules change.

## Responsible use

Use signed playback and access rules for paid or private video. Moderate user uploads before publishing, add captions for accessibility, and tell users how viewing data is used. Keep API tokens on your server, never in public code.

## Mux vs alternatives

**Vimeo.** Vimeo is a hosted video platform with its own player and showcase tools. Mux is an API for teams building video into their own product.

**YouTube.** YouTube is free and brings an audience, but ads, recommendations and rules sit outside your control. Mux keeps playback inside your app.

**Cloudflare Workers.** Cloudflare Workers runs code at the edge and can sit beside a video stack. Mux is the specialist video layer for encoding, streaming and analytics.

### Compare at a glance

| Feature | Mux | Vimeo | YouTube | Cloudflare Workers |
| --- | --- | --- | --- | --- |
| Free plan | Yes, 10 videos | Yes | Yes | Yes |
| Paid plans from | $20 a month Launch | Check official site | Free with ads | Check official site |
| Live video | Paid usage plans | Check official site | Yes | Not a video host |
| Main job | Video API | Video hosting | Public video platform | Edge code |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: Mux in action

Start with the official site and help pages at https://www.mux.com for current product tours and guides. No video is linked here, because a verified video length was not available when this page was checked.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering price, free use, limits and best fit.

## Source

Facts and prices checked 13 December 2026 against the official Mux site and pricing or licence pages. Check again before publishing or paying: https://www.mux.com
