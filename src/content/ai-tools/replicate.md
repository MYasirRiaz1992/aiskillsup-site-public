---
id: AIT-0217
title: Replicate
slug: replicate
description: "Replicate runs thousands of open AI models through one API, billed per second of GPU time or per output, with no subscription and no servers to manage."
category: ai-coding-tools
topics: [api, models, image-generation]
entities: [replicate]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
vendor: Replicate
officialUrl: https://replicate.com
pricing:
  free: false
platforms: [web, api]
factsCheckedOn: 2026-12-06
alternatives: [hugging-face, openrouter, google-ai-studio]
kind: tool
faq:
  - q: Is Replicate free?
    a: "Not really. You can run select models for free at first, but after a bit you are asked to set up billing. No free credit amount is published, and there is no permanent free tier."
  - q: How does Replicate pricing work?
    a: "There is no subscription. Public models bill per second of hardware time, from $0.09 an hour on a small CPU to $5.49 on an H100, or per output, such as $0.025 per FLUX Dev image."
  - q: Who owns Replicate now?
    a: "Cloudflare bought Replicate, and it officially became part of Cloudflare on 1 December 2025. It still runs as its own site and API at replicate.com, with the same pricing pages."
  - q: How do I run a model on Replicate?
    a: "Create an account, copy your API token, and call replicate.run with the model name and inputs. Or try the model first in the playground on its page, which shows the API code for your run."
  - q: What is Cog?
    a: "Cog is Replicate's open-source tool for packaging a machine learning model into a container. It is how models are built for Replicate, and you can use it to deploy your own model."
  - q: Does Replicate charge for idle time?
    a: "On public models, no: you pay only while the model is processing your request, and setup and idle time are free. Private models and deployments bill for all time the instance is online."
  - q: How long does prepaid credit last?
    a: "Prepaid credit is valid for 1 year from the purchase date and is not refundable. Auto reload is optional, with a $5 threshold and a $15 minimum reload."
  - q: Can I fine-tune a model on Replicate?
    a: "Yes. Replicate supports fine-tuning, including the FLUX trainer for image models. Fine-tuned models run on Replicate like any other model."
  - q: What happens if a run fails?
    a: "Failed runs are not charged. Cancelled runs on official models may still be charged, so check the billing docs before you cancel a long run."
  - q: How fast is Replicate?
    a: "Cold boots add waiting time on public models, but setup time is free. Rate limits are about 600 predictions a minute on the standard tier."
---

## Summary

Replicate runs thousands of open AI models through one API. You pick a model, send a request, and pay only for what you run. There is no subscription, no GPU to rent and no server to manage. Image, video, audio and language models all sit behind the same endpoint, with prices shown up front on each model page.

## Key facts

| | |
|---|---|
| What it does | Run thousands of open AI models through one API, billed per use |
| Vendor | Replicate, part of Cloudflare since 1 December 2025 |
| Free plan | No, a few free runs, then billing is needed |
| Paid plans from | Pay per use, CPU from $0.09 an hour, H100 $5.49 an hour |
| Current offering | Public models, private models, deployments, fine-tuning |
| Platforms | Web, API, CLI |
| Official site | https://replicate.com |
| Facts checked on | 6 December 2026 |

## What is Replicate?

Replicate is a cloud platform for running machine learning models through an API. It was founded in 2019 by Ben Firshman and Andreas Jansson. Instead of renting GPUs, packaging model runtimes and maintaining inference servers, you call an API endpoint and get the output back.

The catalogue is the pitch. Thousands of public models cover image generation, video, audio, speech, 3D, music, voice cloning and language. Each model page shows its price up front, a playground to try it, and the API code for your run. Popular official models charge a fixed price per output: FLUX Dev costs $0.025 per image, FLUX Schnell about $3 per 1,000 images, Wan 2.1 video $0.25 per second at 720p. Other models bill per second of hardware time, from $0.09 an hour on a small CPU to $5.49 on an H100.

Replicate also hosts your own models. Models are built with Cog, Replicate's open-source packaging tool, and you can deploy them as private models or as always-on deployments. Fine-tuning is supported too, including the FLUX trainer for image models.

Replicate is not a model maker and it is not a chatbot. It is plumbing: the fastest route from finding a model to calling it in your app.

> **Tip:** Try the model in the playground first. The playground shows the inputs, the output and the cost estimate, and it shows the API code for your run, so you can copy it into your app without guessing the schema.

## Features

1. **One API for thousands of models.** Image, video, audio and language models all run behind the same endpoint, with the same auth and the same request shape.
2. **Playgrounds on every model page.** Type a prompt, press run, and see the output and the cost before you write any code.
3. **Per-output pricing on popular models.** Fixed prices per image, video second or token make costs easy to estimate before you build.
4. **Per-second hardware billing.** Other models bill per second of GPU or CPU time, and only while processing, so idle time on public models is free.
5. **Cog for your own models.** Package a model into a container with Cog and deploy it on Replicate, with the same API as public models.
6. **Fine-tuning.** Train a model on your own data, including the FLUX trainer for image models, and run the fine-tuned version through the API.

## Use cases

1. **Adding image generation to an app.** A developer wires FLUX into a product in an afternoon, paying $0.025 per image, with no GPU to manage.
2. **Video features.** A team adds text-to-video or image-to-video with Wan models, billed per second of video, and ships in days.
3. **Trying new models fast.** When a new model drops, a developer tests it in the playground and has it inside an app within the hour.
4. **Speech and audio.** A podcast tool transcribes episodes or clones a voice through the same API key as its image features.
5. **Prototyping AI features.** A startup tests five models for one feature, compares output and cost, and keeps the winner.
6. **Fine-tuning for a brand.** A company fine-tunes FLUX on its product photos, so generated images match its style.
7. **Deploying a private model.** A team deploys its own model on dedicated hardware for steady traffic, with webhooks for async results.
8. **Chaining models.** An app sends an image from one model straight into a video model, building a pipeline from two API calls.

## Best for

1. **Developers who want speed.** From finding a model to a working API call in minutes, with the sample code on the model page.
2. **Apps with spiky traffic.** Pay per use means the bill scales to zero when nobody is calling, with no monthly minimum.
3. **Image and video products.** The catalogue is strongest on image and video models, with clear per-output prices.
4. **Teams that deploy their own models.** Cog, private models and deployments cover the path from experiment to production.

## How to use Replicate

1. **Create an account at replicate.com.** Sign in with GitHub or email.
2. **Get your API token.** Open the API tokens page in account settings, generate a token, and copy it once. Store it safely.
3. **Set the token as an environment variable.** Add `REPLICATE_API_TOKEN` to your shell profile or a `.env` file, and keep that file out of version control.
4. **Try a model in the playground.** Pick a model, type a prompt, run it, and copy the API code shown on the page.
5. **Run it from code.** Install the client with `pip install replicate`, then call `replicate.run` with the model name and inputs.

```python
import replicate

output = replicate.run(
    "black-forest-labs/flux-dev",
    input={"prompt": "A lighthouse on a rocky coast at sunset, oil painting style"},
)
print(output)
```

## How to get the best results

1. **Check the price on the model page first.** Every model shows its own price or a cost estimate. FLUX Schnell at $3 per 1,000 images is far cheaper than FLUX 1.1 Pro at $0.04 each, so pick by need.
2. **Use the playground to tune inputs.** Try prompts and settings in the browser before you pay for runs from code.
3. **Control costs before you scale.** Replicate bills per use, so costs grow with traffic. Set a spending alert and test with small batches first.
4. **Use webhooks for long runs.** Async predictions with webhooks let your app carry on while a video or large job finishes, instead of holding a connection open.
5. **Download outputs quickly.** Inputs, outputs and logs of API predictions are deleted after an hour by default, so save what you need at once.

## Prompts to try

These three prompts are ready to paste into a model playground or your own app. Replace the bracketed parts with your own details.

1. **Product photo.** "A studio photo of [product] on a plain white background, soft shadows, high detail, square format." Good for testing FLUX Dev image quality and cost.
2. **Short video clip.** "A slow camera pan across [scene] at golden hour, cinematic, 5 seconds." Good for testing Wan video generation and per-second pricing.
3. **Transcribe and summarise.** "Transcribe this audio file, then summarise it in five bullet points with timestamps: [upload audio]." Good for chaining a speech model with a language model.

## Pros and cons

**Pros:** the fastest route from a model to a working API call, prices shown up front on every model page, no subscription and no idle cost on public models, strong image and video catalogue, Cog for deploying your own models, failed runs are not charged.

**Cons:** no real free tier, only a few free runs before billing is needed, and prepaid credit is valid for 1 year and is not refundable. Private models and deployments bill for all time online, including setup and idle time, which is a real behaviour change from public models. Cold boots add waiting time on public models. Costs are hard to forecast when a model bills per second and run times vary.

## Pricing

Replicate has no monthly plans. You only pay for what you use, from prepaid credit, or billed in arrears at the start of each month on some accounts. Prices checked 6 December 2026 against the pricing page as reported by independent roundups dated November and December 2026.

- **Free runs, $0.** You can run select models for free at first, but after a bit you are asked to set up billing. No free credit amount is published.
- **CPU Small, $0.09 an hour.** $0.000025 per second, for light pre and post-processing.
- **CPU, $0.36 an hour.** $0.000100 per second, for heavier CPU-only work.
- **Nvidia T4, $0.81 an hour.** $0.000225 per second, 16GB of GPU memory, for small image and audio models.
- **Nvidia L40S, $3.51 an hour.** $0.000975 per second, 48GB, for mid-size image and video work.
- **Nvidia A100 80GB, $5.04 an hour.** $0.001400 per second, for LLMs, SDXL and video.
- **Nvidia H100 or H200, $5.49 an hour.** $0.001525 per second, 80GB, the fastest tier listed.
- **Per-output examples.** FLUX Dev $0.025 per image, FLUX 1.1 Pro $0.04, FLUX Schnell $3 per 1,000 images, Wan 2.1 image-to-video $0.25 per second at 720p.

Prepaid credit is valid for 1 year and is not refundable. Auto reload is optional, with a $5 threshold and a $15 minimum reload.

### Hardware price at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of Replicate hardware prices per hour: CPU 0.36 dollars, T4 0.81 dollars, L40S 3.51 dollars, A100 5.04 dollars, H100 5.49 dollars">
<title>Replicate hardware prices per hour</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">CPU</text>
<rect x="70" y="10" width="18" height="18" fill="#2563eb" />
<text x="94" y="22" font-size="14" fill="#0f1e3d">$0.36</text>
<text x="0" y="52" font-size="14" fill="#0f1e3d">T4</text>
<rect x="70" y="40" width="41" height="18" fill="#2563eb" />
<text x="117" y="52" font-size="14" fill="#0f1e3d">$0.81</text>
<text x="0" y="82" font-size="14" fill="#0f1e3d">L40S</text>
<rect x="70" y="70" width="176" height="18" fill="#2563eb" />
<text x="252" y="82" font-size="14" fill="#0f1e3d">$3.51</text>
<text x="0" y="112" font-size="14" fill="#0f1e3d">A100</text>
<rect x="70" y="100" width="252" height="18" fill="#2563eb" />
<text x="328" y="112" font-size="14" fill="#0f1e3d">$5.04</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">H100</text>
<rect x="70" y="130" width="275" height="18" fill="#7c3aed" />
<text x="351" y="142" font-size="14" fill="#0f1e3d">$5.49</text>
<text x="0" y="170" font-size="12" fill="#64748b">Hardware price in US dollars per hour, checked 6 December 2026. Many models bill per output instead.</text>
</svg>

## Responsible use

> **Note:** Your API token is a password for your account. Keep it out of source control and out of screenshots, and delete it at once if it leaks. Never paste it into a public file or a shared chat.

Do not generate misleading images, fake videos or non-consensual deepfakes with Replicate models. Check the licence and the content policy on each model before you use it commercially. Download your outputs within the hour, because Replicate deletes them by default. Check model output before publishing, especially images and video that could mislead people. For health, legal or financial work, treat model output as a starting point and check with a qualified person.

## Replicate vs alternatives

**Hugging Face** is the better place to find and compare models, with the largest open catalogue, datasets and free courses. Replicate is the faster route to a working API call, with per-second billing and no server to manage.

**OpenRouter** covers 600 plus models from 80 plus providers, including closed models, behind one key. Replicate is stronger on image and video models and on deploying your own model with Cog, while OpenRouter is stronger on chat models and routing.

**Google AI Studio** is the simplest way to try Gemini models for free, with a generous free tier. Replicate has no real free tier, but its catalogue covers thousands of models from every lab, not just Google's.

### Compare at a glance

| | Replicate | Hugging Face | OpenRouter | Google AI Studio |
|---|---|---|---|---|
| Free plan | A few free runs only | Yes, Hub and Spaces | Yes, free models | Yes, free tier |
| Paid from | Pay per use, no monthly fee | $9 a month (PRO) | Pay per use, 5.5% fee on credits | Pay per token |
| Catalogue | Thousands of models | 2M plus open models | 600 plus models, 80 plus providers | Google models only |
| Billing | Per second or per output | Per hour or per request | Provider list price | Per token |
| Deploy your own model | Yes, with Cog | Yes, Endpoints | No | No |
| Idle cost on public models | Free | N/A | N/A | N/A |

Prices checked 6 December 2026. Check the official site before you build a budget, because prices change.

## Watch: Replicate in action

One video, checked 6 December 2026:

- **Built This Week Ep1: How We Built an AI Video Studio in 3 Days** (YouTube, Built This Week). Jordan Metzner and Sam Nadler show how they plug new image and video models into their own apps through Replicate: copy the API sample and schema, paste them into Replit, and the model usually works out of the box. [Watch on YouTube](https://www.youtube.com/watch?v=jJCpCU9Hfog)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free runs, pricing, Cloudflare ownership, running a model, Cog, idle time, credit validity, fine-tuning, failed runs and speed.

## Source

Facts and prices checked 6 December 2026 against the Replicate pricing page and billing docs as reported by independent roundups dated November and December 2026. Re-check on the official site before building: https://replicate.com
