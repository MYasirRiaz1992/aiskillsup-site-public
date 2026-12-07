---
id: AIT-0251
title: Stable Diffusion
slug: stable-diffusion
description: "Stable Diffusion is Stability AI's open family of text-to-image models. Download the weights free and generate images on your own computer."
category: ai-coding-tools
subcategory: ""
topics: [image generation, open-weight models, text-to-image]
entities: [stable-diffusion, stability-ai]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is Stable Diffusion free?"
    a: "Yes. The weights are free to download, and the Community License covers research, personal use and commercial use under $1 million in annual revenue. Above that you need an Enterprise license."
  - q: "What is the latest Stable Diffusion version?"
    a: "Stable Diffusion 3.5, released in October 2024, is still the newest family as of December 2026. It comes in three variants: Large, Large Turbo and Medium. There is no Stable Diffusion 4."
  - q: "Which Stable Diffusion 3.5 model should I pick?"
    a: "Pick Medium for a consumer GPU, since it needs about 10 GB of VRAM. Pick Large for the best quality on a strong GPU with 16 to 20 GB of VRAM. Pick Large Turbo for the fastest images, in about 4 steps."
  - q: "Can I use Stable Diffusion commercially?"
    a: "Yes, if your annual revenue is under $1 million. The Community License covers commercial use below that line, and you own your outputs. Above $1 million you need an Enterprise license."
  - q: "Do I own the images I generate?"
    a: "Yes. Under the Community License you own the images you generate with Stable Diffusion, including for commercial use below the $1 million revenue line."
  - q: "How much VRAM do I need?"
    a: "SD 3.5 Medium needs about 10 GB of VRAM excluding text encoders. SD 3.5 Large needs about 16 to 20 GB. Older SD 1.5 runs on a 4 GB card."
  - q: "What is the difference between SDXL and SD 3.5?"
    a: "SDXL came out in July 2023 with 3.5 billion parameters and a huge library of community fine-tunes. SD 3.5 is newer, with better prompt following and text rendering, but a smaller library of add-ons."
  - q: "Can I run Stable Diffusion without a GPU?"
    a: "Yes, on a CPU, but it is slow. A modern CPU can generate an image in minutes. A GPU is strongly recommended for regular use."
  - q: "What is the Stability AI API price?"
    a: "The API charges per image. As of November 2026, SD 3.5 Medium costs $0.035 an image, Large Turbo $0.04 and Large $0.065. Check the official price page before you pay."
  - q: "Can I fine-tune Stable Diffusion?"
    a: "Yes. The weights are open, so you can fine-tune them and train LoRAs on them. Fine-tuned derivatives can be shared under the same Community License terms."
vendor: Stability AI
officialUrl: https://stability.ai
pricing:
  free: true
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [flux, midjourney, adobe-firefly]
kind: tool
---

## Summary

Stable Diffusion is Stability AI's family of open text-to-image models. You download the weights free and generate images on your own computer, with no per-image bill and no account needed. The newest family is Stable Diffusion 3.5, free for commercial use under $1 million in annual revenue.

## Key facts

| | |
|---|---|
| What it does | Open text-to-image models for generating and editing pictures |
| Vendor | Stability AI |
| Free plan | Yes, weights are free to download |
| Paid plans from | No monthly plan; hosted API from $0.025 an image |
| Current models | Stable Diffusion 3.5 Large, Large Turbo and Medium, October 2024 |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://stability.ai |
| Facts checked on | 6 December 2026 |

## What is Stable Diffusion?

Stable Diffusion is the open image model family that made AI art possible on a home computer. Stability AI released the first version in 2022, and it became the foundation of the whole open image ecosystem: thousands of fine-tunes, LoRAs, tools and apps are built on it. You type a text prompt, and the model draws a picture from it, on your own hardware, with no cloud account in the loop.

The newest family is Stable Diffusion 3.5, released in October 2024. It comes in three variants. Large has 8.1 billion parameters and is the quality pick. Large Turbo is a distilled version that finishes a picture in about 4 steps instead of 28. Medium has 2.5 billion parameters and runs on a consumer graphics card. All three use a diffusion transformer design with three text encoders, which gives better prompt following and readable text in images than the older models.

There is no Stable Diffusion 4. As of December 2026, SD 3.5 is still the newest family, nearly two years after launch. Stability's 2026 releases went elsewhere: Stable Audio 3.0 in May and the Brand Studio platform in April.

> **Tip:** Start with SD 3.5 Medium. It runs on a normal gaming GPU, it is the easiest model to set up, and it is good enough for most art, thumbnails and illustrations.

## Features

1. **Downloadable weights.** The model files are free to download from Hugging Face. You run them locally with ComfyUI, AUTOMATIC1111 or plain Python code.
2. **Text to image.** Type a prompt and get a picture, up to 1 megapixel native resolution on SD 3.5, with good prompt following and readable text.
3. **Image to image.** Feed in an existing picture and a prompt, and the model redraws it in a new style, with a strength control for how much changes.
4. **Inpainting and outpainting.** Paint over part of a picture to replace it, or extend the canvas beyond the edges of the original image.
5. **Fine-tuning and LoRAs.** Train a LoRA on a style, a character or a product, then use it with the base model. Thousands of community LoRAs already exist.
6. **A huge ecosystem.** SD 1.5 and SDXL have years of community add-ons: ControlNet for pose and depth control, upscalers, face fixers and thousands of fine-tuned checkpoints.

## Use cases

1. **Book and blog covers.** An author generates a cover image in minutes instead of hiring a designer for a first draft.
2. **Game art and textures.** A game developer generates concept art, textures and sprites, then edits the best ones by hand.
3. **Product mockups.** A seller creates product shots and lifestyle images for a shop listing without a photo studio.
4. **Storyboards.** A filmmaker turns a script into a sequence of images to plan shots before filming.
5. **Social media art.** A creator makes thumbnails, posters and profile art in a consistent style, with a LoRA trained on their brand.
6. **Learning image AI.** A student studies how diffusion models work by running a real open model locally, with full access to the weights.
7. **Restoring old photos.** A family restores and upscales old photos with the inpainting and upscaling tools built around the models.
8. **Building an image app.** A developer builds a product on the open weights or the API, without depending on one closed image service.

## Best for

1. **Hobbyists and artists.** Free weights, no per-image bill, and a huge library of community models and styles.
2. **Privacy-first users.** Your prompts and images stay on your own computer. Nothing is sent to Stability AI when you run the weights locally.
3. **Developers building products.** Open weights mean you can fine-tune, self-host and ship without API lock-in, below the $1 million revenue line.
4. **Budget creators.** A one-time GPU purchase replaces a monthly image subscription, and the API costs as little as $0.025 an image when you need the cloud.

## How to use Stable Diffusion

1. **Install a user interface.** Install ComfyUI from comfy.org. It is the actively maintained interface for SD 3.5. The desktop app is the easiest route on Windows, macOS and Linux.
2. **Accept the license and download a model.** On Hugging Face, open the SD 3.5 Medium page, sign in and accept the Community License conditions. Download the all-in-one file that includes the text encoders, and put it in the models folder.
3. **Open ComfyUI and load a workflow.** ComfyUI opens in your browser. Load the SD 3.5 example workflow, which already connects the model, the prompt, the sampler and the image saver.
4. **Write your first prompt.** Type a clear prompt, for example "a lighthouse on a rocky coast at sunset, oil painting, warm light". Set the size to 1024 by 1024 and press Queue Prompt.
5. **Refine the result.** Change the seed for a new variation, add a negative prompt for things you do not want, or raise the steps for more detail. Save the prompts that work.

## How to get the best results

1. **Be specific about style and light.** "A portrait, soft window light, film photo" gives a better image than "a portrait", because the model has more to work with.
2. **Use a negative prompt.** List what you do not want, such as "blurry, extra fingers, watermark, low quality". It removes the most common flaws.
3. **Fix the seed to compare changes.** Keep the same seed while you change one thing at a time, so you can see what each change actually does.
4. **Use Large Turbo for drafts, Large for finals.** Turbo gives a fast preview in 4 steps. When the composition is right, run the same prompt on Large for the final image.
5. **Add a LoRA for a consistent style.** A style LoRA at a strength of 0.6 to 0.8 keeps a character or brand look steady across many images, which a plain prompt cannot do.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **A product shot.** "Product photo of [product], on a clean white background, soft studio light, centred, high detail, advertising photo." Good for shop listings.
2. **A landscape painting.** "A mountain lake at dawn, mist over the water, pine trees, oil painting, warm morning light, detailed." Good for testing colour and light.
3. **A character portrait.** "Portrait of [character description], [style, for example watercolour], soft light, plain background, looking at the viewer." Good for testing faces and style.

## Pros and cons

**Pros:** weights are free to download, free commercial use under $1 million in revenue, you own your outputs, huge community of models and LoRAs, runs fully offline, fine-tuning allowed.

**Cons:** SD 3.5 is nearly two years old and newer open models such as Flux and Qwen image models beat it on image quality in public comparisons. Large needs 16 to 20 GB of VRAM. Text in images is better than SDXL but still not perfect. The license has a $1 million revenue line, so big companies need an Enterprise license. Model downloads on Hugging Face are gated behind a license acceptance.

## Pricing

Stable Diffusion weights are free. There is no monthly plan for the models themselves. Stability AI sells a hosted API for users who do not want to run a GPU.

- **Download, $0.** SD 3.5 weights on Hugging Face, under the Stability AI Community License. Free for research, personal use and commercial use under $1 million in annual revenue.
- **Run locally, $0 plus hardware.** Medium needs about 10 GB of VRAM. Large needs about 16 to 20 GB.
- **Hosted API, from $0.025 an image.** As of November 2026, SD 3.5 Medium costs $0.035 an image, Large Turbo $0.04 and Large $0.065. The flagship Stable Image Ultra service costs $0.08 an image. Check the official price page before you pay.
- **Enterprise license, custom price.** Companies above $1 million in annual revenue need an Enterprise license from Stability AI.

### API price per image at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Stable Diffusion API prices per image in dollars: SD 3.5 Medium 0.035, Large Turbo 0.04, Large 0.065, Stable Image Ultra 0.08">
<title>Stable Diffusion API prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">SD 3.5 Medium</text>
<rect x="130" y="10" width="131" height="18" fill="#2563eb" />
<text x="267" y="22" font-size="14" fill="#0f1e3d">$0.035</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">SD 3.5 Large Turbo</text>
<rect x="130" y="50" width="150" height="18" fill="#2563eb" />
<text x="286" y="62" font-size="14" fill="#0f1e3d">$0.04</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">SD 3.5 Large</text>
<rect x="130" y="90" width="244" height="18" fill="#2563eb" />
<text x="380" y="102" font-size="14" fill="#0f1e3d">$0.065</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Stable Image Ultra</text>
<rect x="130" y="130" width="300" height="18" fill="#7c3aed" />
<text x="436" y="142" font-size="14" fill="#0f1e3d">$0.08</text>
<text x="0" y="170" font-size="12" fill="#64748b">API price in US dollars per image, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** You own the images you generate, but you are still responsible for them. Do not generate images that mislead people, copy a living artist's style for sale, or depict real people in false situations. Check the Community License rules before using images in paid work.

Do not use Stable Diffusion to create deepfakes, non-consensual imagery or misleading content. Respect the license: commercial use is free only under $1 million in annual revenue, and you must follow the acceptable-use rules. If you share a fine-tuned model, share it under the same license terms.

## Stable Diffusion vs alternatives

**Flux** is Black Forest Labs' open image model. It beats SD 3.5 on image quality and prompt following in most public comparisons, but its Dev license is non-commercial only, which is stricter than SD 3.5's revenue-threshold license. Stable Diffusion is the freer choice for a business.

**Midjourney** is the quality leader for many artists, with the best out-of-the-box look. It is a closed subscription service with no downloadable weights and no free plan. Stable Diffusion is the choice when you want to own the model and pay nothing per image.

**Adobe Firefly** is Adobe's image model, built for commercial safety with training data Adobe says is licensed. It is easy to use inside Photoshop and Adobe Express. Stable Diffusion is the choice when you want open weights, local control and no subscription.

### Compare at a glance

| | Stable Diffusion | Flux | Midjourney | Adobe Firefly |
|---|---|---|---|---|
| What it is | Open image model family | Open image model family | Closed image service | Commercial image model |
| Free plan | Yes, weights free | Yes, weights free | No free plan | Yes, daily generations |
| Paid plans from | No monthly plan | No monthly plan | $10 a month | $9.99 a month |
| Best for | Local control, business use | Best open image quality | Best out-of-the-box look | Adobe app users |
| Runs locally | Yes | Yes | No | No |
| License | Community License, free under $1M | Non-commercial for Dev | Closed, subscription | Commercially safe |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Stable Diffusion in action

Two videos, both checked 6 December 2026:

- **Stable Diffusion 3.5 Large vs FLUX Dev: Which Makes Better Images? Compared on the Same Prompts** (YouTube). A full comparison of SD 3.5 Large and Flux Dev on the same 62 prompts, with the best sampler and scheduler settings. [Watch on YouTube](https://www.youtube.com/watch?v=-zOKhoO9a5s)
- **Zero to Hero Stable Diffusion 3 Tutorial with Amazing SwarmUI SD Web UI that Utilizes ComfyUI** (YouTube). A long beginner tutorial covering install, model files, text encoders and first generations. [Watch on YouTube](https://www.youtube.com/watch?v=HKX8_F1Er_w)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, the latest version, which model to pick, commercial use, image ownership, VRAM needs, SDXL, CPU use, API prices and fine-tuning.

## Source

Facts checked 6 December 2026 against Stability AI's pages and model cards, as reported by independent roundups dated November 2026. Re-check on the official site before publishing: https://stability.ai
