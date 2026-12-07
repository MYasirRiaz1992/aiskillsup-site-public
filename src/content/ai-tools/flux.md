---
id: AIT-0078
title: Flux
slug: flux
description: "Flux is Black Forest Labs' pay-as-you-go image model family. FLUX 3.1 makes a 1 MP image in about 3 seconds, from $0.015 per image."
category: ai-image-tools
subcategory: ""
topics: [image generation, api, open weights]
entities: [flux]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Flux free?"
    a: "No. The hosted Flux models are pay as you go, with no free tier. Some Klein open-weights models can be run on your own hardware under their licence."
  - q: "How much does FLUX 3.1 cost?"
    a: "Fast mode costs $0.015 per 1 MP image and Quality mode $0.030. At 4K the price is $0.11 in Fast and $0.28 in Quality. A launch offer cuts prices by 50 percent until 17 December 2026."
  - q: "What is the latest Flux model?"
    a: "FLUX 3.1 Image, launched 3 December 2026. It generates or edits a 1 MP image in about 3 seconds in Fast mode."
  - q: "How is Flux different from Midjourney?"
    a: "Flux is a model family sold per image through an API, with no subscription and no app of its own. Midjourney is a subscription app with a gallery and community."
  - q: "Can I use Flux images commercially?"
    a: "Yes. Images made through the official API are commercially usable. Check the licence for open-weights models before you ship a product built on them."
  - q: "What is FLUX Kontext?"
    a: "Kontext is the editing line of the Flux family. It edits an existing image from a plain-language instruction, keeping the rest of the image the same."
  - q: "Does Flux have a free plan?"
    a: "No free tier is offered for the hosted API or Image Studio. The Klein models are open weights, so you can run them yourself at your own compute cost."
  - q: "Where do I use Flux?"
    a: "In the BFL Image Studio in your browser, through the BFL API, or through the MCP server that connects Flux to assistants such as Claude, ChatGPT and Cursor."
  - q: "Can Flux render text in images?"
    a: "Yes. The Flex variant is the family's best at typography and text rendering, and FLUX 3.1 handles signs, labels and short text well."
  - q: "What is FLUX 3 Image Klein?"
    a: "Klein is the small open-weights model in the FLUX 3 family, from $0.009 per 1K image through the API, built for fast drafts and self-hosting."
vendor: Black Forest Labs
officialUrl: https://blackforestlabs.ai
pricing:
  free: false
platforms: [web]
factsCheckedOn: 2026-12-06
alternatives: [midjourney, gemini, canva-ai]
kind: tool
---

## Summary

Flux is the family of image models from Black Forest Labs, the German lab founded by the researchers behind Stable Diffusion. There is no subscription and no app with a gallery. You pay per image, through an API or a browser studio, and you get some of the fastest and most controllable image generation available. The current model, FLUX 3.1 Image, makes a 1 MP image in about 3 seconds, from $0.015 per image.

## Key facts

| | |
|---|---|
| What it does | Pay-as-you-go image generation and editing models |
| Vendor | Black Forest Labs |
| Free plan | No, pay per image only |
| Price from | $0.015 per 1 MP image (FLUX 3.1 Fast mode) |
| Current model | FLUX 3.1 Image, launched 3 December 2026 |
| Platforms | Web Image Studio, API, MCP server |
| Official site | https://blackforestlabs.ai |
| Facts checked on | 6 December 2026 |

## What is Flux?

Flux is not one app. It is a family of image models that Black Forest Labs sells to developers and creators. The lab is based in Germany and was founded by the researchers behind the original Stable Diffusion work. Its models power image features inside many other apps, and you can also use them directly in the BFL Image Studio or through the BFL API.

The family has three generations in use. FLUX 3.1 Image is the current flagship, launched 3 December 2026, only seven weeks after FLUX 3 Image. FLUX 3 Image is the multimodal model that also handles video and audio. FLUX.2 is the previous generation, still sold through the API, with Pro, Flex, Max and Klein variants. FLUX.1 Kontext is the editing line.

Flux is the wrong pick if you want a finished consumer app with a gallery, presets and a chat window. It is the right pick if you want to build image generation into a product, generate images at volume, or pay exactly for what you use.

> **Tip:** Start in Fast mode for drafts and switch to Quality mode for the final image. The two modes cost $0.015 and $0.030 per 1 MP image, so a draft costs half as much as the keeper.

## Features

1. **Text-to-image at speed.** FLUX 3.1 Image makes a 1 MP image in about 3 seconds in Fast mode, 3.2 seconds in Quality mode, and goes up to 16 MP (about 4K).
2. **Instruction editing.** Edit a photo by describing the change in plain words. Brush a mask over one spot and only that spot changes, while the rest of the image stays the same.
3. **Reference images.** Attach up to 10 reference images, so a product, person or place stays consistent across generations and edits.
4. **Bounding boxes and masks.** Place objects with up to 32 bounding boxes, set exact hex colours, and rewrite the text inside a photo.
5. **Web-grounded prompts.** FLUX 3 Image searches the web by default to ground prompts about real things, so a prompt about a real place or product starts from facts, not guesses.
6. **Open weights.** The Klein models are open weights you can download and run on your own hardware, with fine-tuning and LoRA rights under the licence.

## Use cases

1. **Product photos.** A shop generates studio-grade product shots from one prompt, then fixes a detail with a masked edit instead of a new shoot.
2. **App and website visuals.** A developer calls the API to generate a hero image, an avatar or a background on demand, inside their own product.
3. **Advertising images.** A marketer makes a set of ad variants with the same product and different scenes, at a known cost per image.
4. **Game and film concept art.** An artist explores characters, sets and moods quickly, then refines the best direction in Quality mode.
5. **Catalog images at scale.** A retailer generates thousands of consistent catalog images, paying per image with no seat fees.
6. **Photo fixes and edits.** A photographer changes a sign, a colour or a background detail in seconds, without opening an editor.
7. **Developer image pipelines.** A team wires Flux into a workflow through the API or the MCP server, so an assistant such as Claude or Cursor can generate images.
8. **Training data images.** A research team generates synthetic images under the Synthetic Data licence for AI training datasets.

## Best for

1. **Developers building image features.** A clean API, per-image pricing and an MCP server make Flux easy to wire into an app.
2. **E-commerce teams.** Product photos at scale, with edits that cost cents and no subscription to manage.
3. **Product photographers.** Fast fixes and variants without a reshoot, with masks that protect the rest of the image.
4. **Agencies needing volume pricing.** No seat fees means the bill follows the work, and licences cover teams that ship at volume.

## How to use Flux

1. **Create an account at bfl.ai.** Sign up with your email and add a card to buy credits. One credit equals $0.01, and you are charged only for images that are delivered.
2. **Open Image Studio.** Pick FLUX 3.1 Image as the model, then choose Fast mode for drafts or Quality mode for finals.
3. **Type a prompt or upload a photo.** Describe the image you want, or upload a photo and brush the area you want to change.
4. **Set the size and references.** Pick the output size from 1K to 4K, and attach reference images if a product or person must stay consistent.
5. **Generate and download.** Check the result, run a masked edit if one detail is wrong, and download the keeper. Failed or moderated generations are not charged.

## How to get the best results

1. **Write the prompt like a photo brief.** Name the camera, the light, the subject and the mood. "Studio product photo, soft shadow to the left, centred" beats "a nice bottle".
2. **Use Fast for drafts, Quality for finals.** Most prompts need two or three tries. Drafts at $0.015 keep the cost of exploring low.
3. **Mask the edit, do not regenerate.** Brush only the spot that is wrong and describe the change. The rest of the image stays untouched.
4. **Attach a reference for consistency.** One reference image of the product keeps it looking the same across a whole set of scenes.
5. **Set exact colours with hex codes.** Flux accepts hex colour control, so a brand colour comes out as the brand colour, not a near match.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Product photo.** "Studio product photo of a matte black water bottle on a white background, soft shadow to the left, centred, photorealistic, 4K." Good for a clean catalog shot with no shoot.
2. **Masked edit.** "Change the label on this bottle to read PURE SPRING in white sans serif letters. Keep the bottle, lighting and background exactly the same." Good for fixing one detail without remaking the image.
3. **Scene.** "A cosy bookshop interior at dusk, warm lamps, wooden shelves full of books, a cat asleep on the counter, cinematic light, photorealistic." Good for a warm, detailed scene with strong light.

## Pros and cons

**Pros:** no subscription or seat fees, clear per-image pricing, very fast generation, strong editing controls with masks and bounding boxes, open weights for self-hosting, web-grounded prompts for real subjects.

**Cons:** no free tier, no consumer app or gallery, 4K images cost far more than 1K ones, FLUX 3.1 is not open-weight, and the API needs some technical skill to use well.

## Pricing

Flux is pay as you go. There are no subscriptions and no seat fees. One credit equals $0.01, and the same rates apply in the API and the Image Studio. Prices checked 6 December 2026.

- **FLUX 3.1 Image Fast, $0.015 per 1 MP image.** Quality mode costs $0.030 per 1 MP image. At 4K (16 MP) the price is $0.11 in Fast and $0.28 in Quality. Reference images and prompts are included at no extra charge.
- **Launch offer.** Prices are cut by 50 percent from 3 to 17 December 2026, then by 25 percent through 31 December 2026. After that the list rates apply.
- **FLUX 3 Image, $0.048 per 1K image.** FLUX 3 Image Klein costs $0.009 per 1K image. Text-to-image and editing cost the same.
- **FLUX.2 Pro, $0.03 per megapixel.** FLUX.2 Flex costs $0.05 to $0.06 per megapixel, FLUX.2 Max $0.07 per megapixel, FLUX.2 Klein $0.014 to $0.015 per image.
- **FLUX.1 Kontext Pro, $0.04 per image.** Kontext Max costs $0.08 per image.
- **FLUX 3 Video, from $0.15 per second.** HD video costs $0.15 a second and 4K costs $0.41 a second, with audio included.
- **Open weights licences.** Builder and Platform licences cover the Klein models for self-hosting, with monthly image allowances and fine-tuning rights. Professional and Enterprise licences are priced on request.

Rejected requests, failed generations and outputs held back by moderation are not charged.

### API price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Flux API prices per 1 megapixel image: FLUX 3.1 Fast 0.015 dollars, FLUX 3.1 Quality 0.030 dollars, FLUX 3 Image 0.048 dollars, FLUX.2 Pro 0.030 dollars">
<title>Flux API prices per 1 MP image</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">3.1 Fast</text>
<rect x="90" y="10" width="94" height="18" fill="#2563eb" />
<text x="190" y="22" font-size="14" fill="#0f1e3d">$0.015</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">3.1 Quality</text>
<rect x="90" y="50" width="188" height="18" fill="#2563eb" />
<text x="284" y="62" font-size="14" fill="#0f1e3d">$0.030</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">3 Image</text>
<rect x="90" y="90" width="300" height="18" fill="#7c3aed" />
<text x="396" y="102" font-size="14" fill="#0f1e3d">$0.048</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">2 Pro</text>
<rect x="90" y="130" width="188" height="18" fill="#2563eb" />
<text x="284" y="142" font-size="14" fill="#0f1e3d">$0.030</text>
<text x="0" y="170" font-size="12" fill="#64748b">Price per 1 MP image in US dollars, checked 6 December 2026. 50 percent off until 17 December 2026.</text>
</svg>

## Responsible use

> **Note:** Flux has no free tier, so every image costs money, even a test. Draft in Fast mode at $0.015 an image and switch to Quality mode only for the final version.

Do not use Flux to fake product photos, documents or photos of real people, or to create misleading images that look like real events. The web grounding and reference controls make fakes more convincing, which is exactly why they need care. Keep the rights to any reference images you upload, and check the licence for open-weights models before you ship a product built on them.

## Flux vs alternatives

**Midjourney** is the subscription rival. It is an app with a gallery, styles and a community, starting at $10 a month, and it suits artists who want a finished tool. Flux suits builders who want a model behind their own product, with no monthly bill.

**Gemini** carries Nano Banana inside the Gemini app. It is free with limits and strong at editing your own photos and keeping a face consistent. Flux is the better pick for per-image API pricing, open weights and volume work.

**Canva AI** is a design suite. Dream Lab makes images, but the value is the full workflow of layouts, text and publishing. Flux wins when the image itself is the product, or when you need an API and a licence to run the model yourself.

### Compare at a glance

| | Flux | Midjourney | Gemini | Canva AI |
|---|---|---|---|---|
| Free plan | No, pay per image only | No, paid plans only | Yes, with image generation | Yes, limited monthly AI allowance |
| Paid plans from | $0.015 per 1 MP image (3.1 Fast) | $10 a month (Basic) | $4.99 a month (AI Plus) | $18 a month (Pro) |
| Best for | Developers and volume image work | Art-directed images, concept art | Google apps users | Everyday design work, non-designers |
| Coding agent | None | None | Antigravity (was Code Assist) | None |
| Image creation | Yes | Yes | Yes | Yes, Dream Lab |
| Web search | Yes, FLUX 3 Image grounds prompts | Not stated | Yes | Not stated |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Flux in action

Two videos, both checked 6 December 2026:

- **FLUX 3.1 Just Made AI Images in 3 Seconds, Explained** (YouTube, Frontier Tech Explained). A careful breakdown of the speed claim, the two modes, the price and the independent rankings, with sources from Black Forest Labs. [Watch on YouTube](https://www.youtube.com/watch?v=SSQufNKUtyI)
- **FLUX 3.1 Makes Images in 3 Seconds for 1.5 Cents** (YouTube, Reyan AI). A short explainer on the launch, the Fast and Quality prices, the editing controls and who the model suits best. [Watch on YouTube](https://www.youtube.com/watch?v=5bzZjyWZIAk)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free tier, FLUX 3.1 pricing, the latest model, Midjourney, commercial use, Kontext, where to use Flux, text rendering and the Klein model.

## Source

Facts and prices checked 6 December 2026 against the official Black Forest Labs pricing page and the FLUX 3.1 launch announcement of 3 December 2026, with independent coverage dated 4 December 2026. Re-check on the official site before publishing: https://blackforestlabs.ai
