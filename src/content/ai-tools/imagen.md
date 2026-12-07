---
id: AIT-0082
title: Imagen
slug: imagen
description: "Imagen was Google's text-to-image model for sharp pictures from text prompts. It is now shut down, and Google points users to Nano Banana instead."
category: ai-image-tools
subcategory: ""
topics: [image-generation, text-to-image, google]
entities: [imagen, google]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Google
officialUrl: https://ai.google.dev/gemini-api/docs/imagen
pricing:
  free: false
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [midjourney, canva-ai, gemini]
kind: tool
faq:
  - q: Is Imagen still available?
    a: "No. Google shut down the Imagen models in the Gemini API. The official docs now say Imagen is a legacy model and point developers to Nano Banana for image generation."
  - q: What replaced Imagen?
    a: "Nano Banana, the image model inside Gemini. It generates and edits images from text prompts, and it works in the Gemini app, Google AI Studio and the Gemini API."
  - q: How much did Imagen cost?
    a: "Before the shutdown, Imagen 4 cost $0.02 per image on Fast, $0.04 on Standard and $0.06 on Ultra. There was no free tier for the API."
  - q: Can I still use Imagen in the Gemini app?
    a: "No, not as Imagen. Image generation in the Gemini app now runs on the Nano Banana models. Old Imagen tutorials still work if you swap in the new model name."
  - q: What was Imagen best at?
    a: "Sharp, detailed images and accurate text inside images, such as posters, signs and labels. Its typography was better than most rivals at the time."
  - q: Did Imagen images have a watermark?
    a: "Yes. Every Imagen image carried SynthID, an invisible watermark that software can detect. Google kept the watermark on all generated images."
  - q: Which prompts did Imagen accept?
    a: "English prompts only. The model did not accept prompts in other languages, which was a real limit for users outside English-speaking countries."
  - q: What was the highest resolution Imagen could make?
    a: "2K, or 2048 by 2048 pixels, on the Standard and Ultra tiers. Fast topped out at 1K. There was no direct 4K output."
  - q: Can I use old Imagen images commercially?
    a: "Images you generated while Imagen ran were yours to use under Google's terms at the time. Check the current Gemini terms before using them in new commercial work."
  - q: Where do I generate images with Google now?
    a: "In the Gemini app at gemini.google.com, in Google AI Studio, or through the Gemini API with a Nano Banana model such as gemini-2.5-flash-image."
---


## Summary

Imagen was Google's text-to-image model. You typed a description in plain English, and it turned it into a sharp, detailed picture, with unusually accurate text inside the image. It is now shut down. Google's own docs say the Imagen models are shut down and no longer available in the Gemini API, and they point everyone to Nano Banana, the image model inside Gemini, instead.

## Key facts

| | |
|---|---|
| What it does | Text-to-image generation, now shut down |
| Vendor | Google (DeepMind) |
| Free plan | No, the API had no free tier |
| Price when it ran | $0.02 per image (Fast), $0.04 (Standard), $0.06 (Ultra) |
| Current status | Shut down, no longer available in the Gemini API |
| Replacement | Nano Banana, the image model inside Gemini |
| Platforms | Web (Google AI Studio), API (now shut down) |
| Official site | https://ai.google.dev/gemini-api/docs/imagen |
| Facts checked on | 6 December 2026 |

## What is Imagen?

Imagen was Google's dedicated image generation model, built by Google DeepMind. It first appeared in 2022, and each new version raised the quality: sharper detail, richer light, fewer strange artefacts, and text inside images that actually spelled words correctly. Imagen 4 arrived in May 2025 in three tiers, Fast, Standard and Ultra, with output up to 2K resolution.

Imagen was strongest where other generators struggled. Posters, signs, labels, book covers and menus came out with clean, readable text, while rivals still mangled letters. It also handled photorealistic scenes well, with natural skin, believable light and clean compositions. Every image carried SynthID, Google's invisible watermark, so software could detect that an image was AI made.

Then Google retired it. The endpoints were deprecated on Vertex AI on 24 March 2026, and Imagen 4 shut down on the Gemini API on 17 August 2026. Google moved image generation into its Gemini-native models, the Nano Banana line, which generate and edit images inside a chat instead of through a separate image-only model. The official Imagen docs page now carries a warning box: "Imagen models are shut down. Use Nano Banana for image generation."

> **Tip:** If you follow an old Imagen tutorial, swap the model name. Use `gemini-2.5-flash-image` (or a Nano Banana 2 model such as `gemini-3.1-flash-image`) instead of any `imagen-4.0` model name, and use the content generation call instead of the old image generation call.

## Features

1. **Text to image.** A plain English description became a finished picture in seconds, with no drawing skill needed.
2. **Three quality tiers.** Fast was cheapest and quickest, Standard balanced price and quality, and Ultra gave the best detail.
3. **Accurate text rendering.** Words inside images, on signs, posters and packaging, came out spelled correctly far more often than with rival models.
4. **Five aspect ratios.** Images came in 1:1, 3:4, 4:3, 9:16 and 16:9, so one prompt could feed a square post, a portrait poster or a wide banner.
5. **Up to 2K resolution.** Standard and Ultra produced images up to 2048 by 2048 pixels, sharp enough for most web and print use.
6. **SynthID watermarking.** Every image carried an invisible watermark that detection tools could read, which helped with honest labelling of AI images.

## Use cases

1. **Marketing visuals.** A marketer turned a product description into a hero image for a landing page in under a minute.
2. **Social media thumbnails.** A creator generated a bold, high-contrast thumbnail for a video, with the title text baked into the image.
3. **Product mockups.** A seller pictured a mug, a T-shirt or a bottle in a styled scene before spending money on a photo shoot.
4. **Posters and flyers.** A local club made an event poster with the date and venue spelled correctly in the artwork itself.
5. **Book and article covers.** An author generated cover art in a chosen style, then picked the best of four variations.
6. **Storyboards.** A video maker sketched out scenes shot by shot, so the crew could see the plan before filming.
7. **Concept art.** A game designer explored character and environment ideas quickly, then handed the best ones to an artist.
8. **Presentation images.** A teacher or analyst added a clean illustration to a slide instead of a generic stock photo.

## Best for

1. **Developers building image features.** The simple per-image price made it easy to budget, and the API fitted neatly into apps.
2. **Marketers who needed text in images.** Posters, ads and packaging mockups came out with readable words, which saved a round of editing.
3. **Designers exploring ideas.** Fast, cheap generations made it a good sketching tool before committing to a final design.
4. **Casual users inside Gemini.** People who just wanted a picture in a chat used Imagen through the Gemini app, free, with no API setup.

## How to use Imagen

Imagen itself is gone, so these steps follow the replacement Google recommends, Nano Banana in Google AI Studio.

1. **Open Google AI Studio.** Go to aistudio.google.com and sign in with a Google account. No card is needed to start.
2. **Pick an image model.** Choose a Nano Banana model, such as `gemini-2.5-flash-image`, from the model picker in Generate Media.
3. **Write a detailed prompt.** Describe the subject, the setting, the style, the light and the composition. "A ceramic coffee cup on a pale marble table, soft morning window light, three-quarter view" beats "a coffee cup".
4. **Set the size and shape.** Pick an aspect ratio that fits where the image will live, square for a feed post, wide for a banner, tall for a poster.
5. **Generate, then download.** Make a few variations, pick the best one, and download it. If the text is wrong or a detail is off, edit the prompt and run it again.

## How to get the best results

1. **Name the style up front.** "Watercolour illustration", "studio product photo" or "1970s film poster" steers the model far better than a bare subject.
2. **Put text in quotes.** When you need words in the image, write them in quotes and keep them short. Long sentences still trip image models.
3. **Describe light and mood.** "Golden hour", "soft overcast light" or "dramatic side light" changes the whole feel of a picture for free.
4. **Use a reference image.** Upload a photo or a sketch and ask the model to keep the composition, the character or the product while it changes the scene.
5. **Iterate in small steps.** Change one thing at a time, the background, the colour, the angle, so you can see what each change does instead of guessing.

## Prompts to try

These three prompts are ready to paste into Gemini or Google AI Studio. Replace the bracketed parts with your own details.

1. **Product shot.** "Studio product photo of [your product] on a plain light grey background, soft shadows, centred, lots of empty space at the top for a headline." Good for a clean shop or landing page image.
2. **Poster with text.** "Vintage travel poster for [place], bold flat colours, large title text at the top reading '[title]', art deco style, 3:4 portrait." Good for testing how well the model spells your words.
3. **Storybook scene.** "Warm watercolour illustration of [a character] in [a place], gentle morning light, soft edges, children's picture book style, 16:9." Good for a friendly, soft image for a blog or a presentation.

## Pros and cons

**Pros:** very low per-image prices, starting at $0.02; the best text rendering of its time; fast generations, 2 to 4 seconds on Fast; clean 2K output; an invisible watermark built in.

**Cons:** it is shut down, so nothing here can be used today. It accepted English prompts only. It could not edit an image, only generate from scratch. Fast topped out at 1K, and there was no direct 4K output. The API had no free tier.

## Pricing

Imagen charged per image, with no monthly plan and no free tier for the API. Prices checked 6 December 2026, from Google's pricing page as reported before the shutdown.

- **Imagen 4 Fast, $0.02 per image.** The cheapest option, up to 1K resolution, best for bulk work such as thumbnails.
- **Imagen 4 Standard, $0.04 per image.** Up to 2K resolution, the balanced choice for most work.
- **Imagen 4 Ultra, $0.06 per image.** Up to 2K resolution, the highest quality of the three.

Image generation inside the Gemini app was free with limits while Imagen ran, and it still is: Nano Banana in the Gemini app costs nothing for casual use, with paid plans raising the limits. Developers using the Gemini API now pay per token for Nano Banana models instead of per image.

### Price per image at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Imagen 4 prices per image before shutdown: Fast 2 cents, Standard 4 cents, Ultra 6 cents">
<title>Imagen 4 prices per image</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Fast</text>
<rect x="70" y="10" width="100" height="18" fill="#2563eb" />
<text x="176" y="22" font-size="14" fill="#0f1e3d">$0.02</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Standard</text>
<rect x="70" y="50" width="200" height="18" fill="#2563eb" />
<text x="276" y="62" font-size="14" fill="#0f1e3d">$0.04</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Ultra</text>
<rect x="70" y="90" width="300" height="18" fill="#7c3aed" />
<text x="376" y="102" font-size="14" fill="#0f1e3d">$0.06</text>
<text x="0" y="140" font-size="12" fill="#64748b">US dollars per image, the prices before the shutdown.</text>
<text x="0" y="160" font-size="12" fill="#64748b">Imagen is shut down. Image generation now runs on Nano Banana.</text>
</svg>

## Responsible use

> **Note:** Do not strip the SynthID watermark from old Imagen images, and do not present an AI image as a real photograph. Label AI images clearly when they could mislead, especially in news, reviews or advertising.

Do not use Imagen-style generation to fake photos of real people, real events or real products. Do not generate images that copy a living artist's distinctive style and sell them as that artist's work. Check every image before you publish it: hands, text, logos and small details can still come out wrong. Remember that a model can repeat biases from its training data, so review images of people with care.

## Imagen vs alternatives

**Midjourney** is still running and is the better choice for art-directed, painterly images, but it has no free plan and starts at $10 a month. Imagen was cheaper per image while it ran, and its text rendering was stronger.

**Canva AI** is a design suite, not just an image model. It generates images inside a full editor with templates, text tools and layouts, and it has a free plan. It is the better pick when the image is only part of a finished design.

**Gemini** is where Imagen's work now lives. The Gemini app generates and edits images with Nano Banana, free with limits, and paid plans start at $4.99 a month. If you want what Imagen did, Gemini is the direct replacement.

### Compare at a glance

| | Imagen | Midjourney | Canva AI | Gemini |
|---|---|---|---|---|
| Free plan | No, the API had no free tier | No, paid plans only | Yes, limited monthly AI allowance | Yes, with image generation |
| Paid plans from | Was $0.02 per image | $10 a month (Basic) | $18 a month (Pro) | $4.99 a month (AI Plus) |
| Best for | No longer available, use Gemini | Art-directed images, concept art | Everyday design work, non-designers | Google apps users |
| Coding agent | None | None | None | Antigravity (was Code Assist) |
| Image creation | Yes, while it ran | Yes | Yes, Dream Lab | Yes |
| Web search | No | Not stated | Not stated | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Imagen in action

Two videos, both checked 6 December 2026. Both were recorded while Imagen 4 ran, so the screens show the old model, but the prompting lessons still apply to Nano Banana.

- **How to Create 2K Pictures with Imagen 4 with Gemini AI** (YouTube, AsapGuide). A step-by-step walkthrough of generating 2K images in the Gemini app. [Watch on YouTube](https://www.youtube.com/watch?v=HUtNrervYbM)
- **Imagen 4 Is Here: Where and How to Use Gemini Imagen 4 for Free** (YouTube, Pocketful of AI). Where Imagen lived inside Gemini and AI Studio, and how to get started without paying. [Watch on YouTube](https://www.youtube.com/watch?v=u6AulbwsRmQ)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering whether Imagen still works, what replaced it, what it cost, its best features, the watermark, the language limit, resolution, commercial use and where to generate images with Google now.

## Source

Facts checked 6 December 2026 against Google's official Gemini API docs, which state that the Imagen models are shut down and point to Nano Banana, and against Google's Gemini API pricing page as reported before the shutdown: https://ai.google.dev/gemini-api/docs/imagen
