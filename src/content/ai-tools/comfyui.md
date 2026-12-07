---
id: AIT-0252
title: ComfyUI
slug: comfyui
description: "ComfyUI is a free, open-source node-based app for running image, video and audio AI models on your own computer, with full control over every step."
category: ai-coding-tools
subcategory: ""
topics: [image generation, workflows, video generation]
entities: [comfyui, comfy-org]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is ComfyUI free?"
    a: "Yes. ComfyUI is free and open source under the GPL-3.0 license. The desktop app, the portable build and the source code all cost nothing."
  - q: "What is a node in ComfyUI?"
    a: "A node is one step in a workflow, such as loading a model, writing a prompt, sampling an image or saving a file. You connect nodes with lines, and data flows from left to right."
  - q: "Which models work in ComfyUI?"
    a: "Stable Diffusion 1.5, SDXL and SD 3.5, Flux, Wan video, LTX, Qwen image models and many more, plus partner nodes for commercial services such as Kling, HeyGen, MiniMax, Claude and Gemini."
  - q: "What is the latest ComfyUI version?"
    a: "Version 0.46.0, released 18 November 2026. It adds Kling 4.0 and MiniMax H3 image nodes, video deflicker, new image channel tools and partner model updates."
  - q: "How much VRAM do I need for ComfyUI?"
    a: "It depends on the model. SD 1.5 runs on 4 GB. SDXL needs about 8 GB. SD 3.5 Medium needs about 10 GB, and SD 3.5 Large needs about 16 to 20 GB."
  - q: "Can I share a ComfyUI workflow?"
    a: "Yes. A workflow is a JSON file, and every image ComfyUI saves carries its full workflow inside it. Drag an image back into ComfyUI to load the workflow that made it."
  - q: "Is ComfyUI hard to learn?"
    a: "It looks hard at first, because the screen is full of boxes and lines. In practice, you only need to learn about eight nodes to make your first image, and templates do the rest."
  - q: "Does ComfyUI work on a Mac?"
    a: "Yes. ComfyUI runs on Windows, Linux and macOS on Apple Silicon, using Metal. A dedicated GPU is strongly recommended on all three."
  - q: "What is ComfyUI Manager?"
    a: "ComfyUI Manager is a community add-on that installs custom nodes, models and missing parts for you. It turns a long manual setup into a few clicks."
  - q: "Can ComfyUI make videos?"
    a: "Yes. ComfyUI runs video models such as Wan 2.2 and LTX, plus image-to-video workflows, frame interpolation and video upscaling, all in the same node graph."
vendor: Comfy Org
officialUrl: https://www.comfy.org
pricing:
  free: true
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [stable-diffusion, automatic1111, flux]
kind: tool
---

## Summary

ComfyUI is a free, open-source app for running AI image, video and audio models on your own computer. Instead of buttons and sliders, you build a workflow from nodes, small boxes that each do one job, connected by lines. It gives you full control over every step, and it is the actively maintained interface for Stable Diffusion and Flux.

## Key facts

| | |
|---|---|
| What it does | Node-based app for running image, video and audio AI models locally |
| Vendor | Comfy Org |
| Free plan | Yes, free and open source under GPL-3.0 |
| Paid plans from | No paid plan for the app; partner API nodes bill per use |
| Current version | 0.46.0, released 18 November 2026 |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://www.comfy.org |
| Facts checked on | 6 December 2026 |

## What is ComfyUI?

ComfyUI is a visual interface for generative AI models. Most image apps hide the process behind a Generate button. ComfyUI shows it: you see the model loader, the prompt encoder, the sampler, the decoder and the image saver as boxes on a canvas, joined by lines that carry data from left to right. Change one box and you change one step, without touching the rest.

It started as an interface for Stable Diffusion, and it is now a full creative environment. It runs image models such as SD 1.5, SDXL, SD 3.5 and Flux, video models such as Wan and LTX, audio tools, and 3D workflows. Partner nodes also connect commercial services such as Kling, HeyGen, MiniMax, Claude, Gemini and OpenRouter, so you can mix local models and paid APIs in one workflow.

ComfyUI is free and open source under the GPL-3.0 license, built by Comfy Org. The desktop app is the recommended install, with portable and manual builds for people who want them. Workflows are JSON files, and every image ComfyUI saves carries its full workflow inside it, so you can drag an image back in and rebuild it exactly.

> **Tip:** Do not start from a blank canvas. Load a template workflow, change only the prompt and the model, and learn what each node does by watching the result change.

## Features

1. **Node-based workflows.** Every step is a visible node. You can see, save, share and reuse the exact process that made an image, which no button-based app can do.
2. **Runs almost any open model.** SD 1.5, SDXL, SD 3.5, Flux, Qwen image models, Wan video, LTX and many more all run in the same app.
3. **Partner nodes for paid APIs.** Nodes for Kling, HeyGen, MiniMax, Claude, Gemini and OpenRouter bring commercial models into the same workflow as your local ones.
4. **Custom nodes from the community.** ComfyUI Manager installs thousands of community nodes for ControlNet, upscaling, face fixing, animation and more, in a few clicks.
5. **Workflows saved inside images.** Every output image carries its workflow. Drag it back into ComfyUI to reload the exact setup, or share it with a friend.
6. **Video, audio and 3D.** Beyond still images, ComfyUI runs video generation, image-to-video, frame interpolation, text-to-speech and 3D asset workflows.

## Use cases

1. **Learning image generation.** A beginner learns how diffusion actually works by seeing each step as a node, instead of guessing what a Generate button does.
2. **A repeatable art pipeline.** An artist saves a workflow that produces a consistent style, then runs it on hundreds of prompts with the same settings.
3. **Video from a still image.** A creator turns a generated picture into a short video clip with a Wan image-to-video workflow.
4. **Upscaling old work.** A designer upscales a small image to 4K with a dedicated upscaler workflow, keeping the detail sharp.
5. **Adding a character with a LoRA.** A storyteller loads a character LoRA into a workflow and keeps the same face across a whole comic.
6. **Mixing local and paid models.** A studio drafts images locally for free, then sends the best ones to a paid API node for a final high-quality pass.
7. **Batch production.** A seller generates a whole product catalogue in one batch run, with the same prompt template and different product names.
8. **Research and experiments.** A researcher tests a new sampler, a new model or a new control method by swapping one node and comparing the output.

## Best for

1. **Power users and tinkerers.** If you want control over every step, ComfyUI is the tool. If you want one button, use a simpler app.
2. **Artists with a repeatable style.** Saved workflows keep a style steady across hundreds of images, which matters for comics, brands and series.
3. **Video creators.** Image-to-video, video upscaling and frame work all live in the same app as the image tools.
4. **Developers and researchers.** The open workflow format makes experiments reproducible, and the API lets you run workflows from code.

## How to use ComfyUI

1. **Install the desktop app.** Download ComfyUI from comfy.org/download. It is free and runs on Windows, macOS and Linux. The desktop app is the recommended install.
2. **Download a model.** Download SD 3.5 Medium from Hugging Face, accepting the license conditions, and put the all-in-one file with text encoders in the models folder. ComfyUI Manager can also fetch models for you.
3. **Load a template workflow.** Open ComfyUI in your browser and load the SD 3.5 example workflow. It already connects the model loader, the prompt, the sampler and the image saver.
4. **Write a prompt and run it.** Type a prompt in the CLIP Text Encode node, set the size to 1024 by 1024, and press Queue Prompt. Your first image appears in a few seconds to a minute.
5. **Save and share the workflow.** Use the menu to save the workflow as JSON. Every image you save already carries it, so drag any output image back in to reload it.

## How to get the best results

1. **Learn eight nodes first.** Load Checkpoint, CLIP Text Encode, Empty Latent, KSampler, VAE Decode, Save Image, Load LoRA and Upscale. Those eight cover most jobs.
2. **Use templates, not blank canvases.** Templates from the ComfyUI site and the community already solve common jobs. Copy one and change the prompt.
3. **Keep one change at a time.** Change the prompt, or the seed, or the sampler, but not all three at once, or you will not know what improved the image.
4. **Use the right sampler for the model.** SD 3.5 works well with the Euler sampler and about 28 steps. Large Turbo needs only about 4 steps. The wrong step count wastes time or ruins detail.
5. **Let ComfyUI Manager handle missing parts.** When a workflow shows a missing node or model error, use Manager to install it instead of hunting files by hand.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **A product shot.** "Product photo of [product], on a clean white background, soft studio light, centred, high detail, advertising photo." Good for a first workflow test.
2. **A cinematic scene.** "A lone lighthouse in a storm, huge waves, dark clouds, lightning, cinematic, dramatic light, detailed." Good for testing sampler and steps.
3. **A character with a LoRA.** "Portrait of [character], [style], soft light, plain background, looking at the viewer." Load a character LoRA node first, at a strength of 0.6 to 0.8.

## Pros and cons

**Pros:** free and open source, full control over every step, workflows are shareable and reproducible, runs almost any open model, video and audio as well as images, huge community of custom nodes.

**Cons:** the interface looks scary at first, with boxes and lines everywhere. Setup takes longer than a simple app, because you manage model files yourself. Some workflows need many files in exactly the right folders. Version 0.46.0 removed DirectML support, so older Windows GPU setups need CUDA now. Partner API nodes bill per use through their own services.

## Pricing

ComfyUI is free. There is no paid plan for the app itself.

- **Desktop app, $0.** Free and open source under GPL-3.0, from comfy.org. The portable build and the source code are also free.
- **Run locally, $0 plus hardware.** SD 1.5 runs on 4 GB of VRAM. SDXL needs about 8 GB. SD 3.5 Medium needs about 10 GB, and SD 3.5 Large needs about 16 to 20 GB.
- **Partner API nodes, pay per use.** Nodes for Kling, HeyGen, MiniMax, Claude, Gemini and OpenRouter call paid services. You pay those providers at their own rates, only when you use them.
- **Comfy Cloud, separate service.** Comfy Org offers a hosted cloud option for users without a GPU. It is a separate service with its own pricing, not part of the free app.

### VRAM needed at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of VRAM needed in gigabytes: SD 1.5 4 GB, SDXL 8 GB, SD 3.5 Medium 10 GB, SD 3.5 Large 20 GB">
<title>VRAM needed for popular models</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">SD 1.5</text>
<rect x="130" y="10" width="60" height="18" fill="#2563eb" />
<text x="196" y="22" font-size="14" fill="#0f1e3d">4 GB</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">SDXL</text>
<rect x="130" y="50" width="120" height="18" fill="#2563eb" />
<text x="256" y="62" font-size="14" fill="#0f1e3d">8 GB</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">SD 3.5 Medium</text>
<rect x="130" y="90" width="150" height="18" fill="#2563eb" />
<text x="286" y="102" font-size="14" fill="#0f1e3d">10 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">SD 3.5 Large</text>
<rect x="130" y="130" width="300" height="18" fill="#7c3aed" />
<text x="436" y="142" font-size="14" fill="#0f1e3d">20 GB</text>
<text x="0" y="170" font-size="12" fill="#64748b">VRAM needed in gigabytes, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** ComfyUI runs models on your computer, so you are responsible for what you generate. Do not create deepfakes, non-consensual imagery or misleading content, and respect the license of every model you run.

Each model you load has its own license. Stable Diffusion 3.5, for example, is free for commercial use only under $1 million in annual revenue. Check the license of a model before using its output in paid work. Do not download model files from untrusted sources, since model files can carry malicious code.

## ComfyUI vs alternatives

**Stable Diffusion** is a model family, not an app. You need an interface such as ComfyUI to run it. ComfyUI is the interface; Stable Diffusion is the model inside it.

**AUTOMATIC1111** is the older, simpler interface for Stable Diffusion. It is easier for a first image, with plain buttons and tabs. ComfyUI is more powerful and still actively developed, while AUTOMATIC1111 has been frozen since July 2024. Beginners start with AUTOMATIC1111; serious users move to ComfyUI.

**Flux** is a model family, not an app. Flux runs inside ComfyUI, and ComfyUI is one of the best ways to run it. The two are partners, not rivals.

### Compare at a glance

| | ComfyUI | AUTOMATIC1111 | Stable Diffusion | Flux |
|---|---|---|---|---|
| What it is | Node-based interface | Button-based interface | Open image model family | Open image model family |
| Free plan | Yes, free and open source | Yes, free and open source | Yes, weights free | Yes, weights free |
| Paid plans from | No paid plan | No paid plan | No monthly plan | No monthly plan |
| Best for | Full control, video, repeats | First image, simple setup | Local control, business use | Best open image quality |
| Runs video | Yes | No | Through an interface | Through an interface |
| Still developed | Yes, v0.46.0 Nov 2026 | No, frozen since Jul 2024 | Yes, SD 3.5 Oct 2024 | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: ComfyUI in action

Two videos, both checked 6 December 2026:

- **ComfyUI Tutorial for Beginners: Images, LoRAs and Video** (YouTube, Promptus). A step-by-step beginner guide covering the first image, image to image, a LoRA character, upscaling and image to video. [Watch on YouTube](https://www.youtube.com/watch?v=IXjkEAKNLJA)
- **MiniMax H3 ComfyUI: Build Your First Workflow for Beginners Step by Step** (YouTube). Builds a complete video workflow from a blank canvas, with free workflow and model downloads. [Watch on YouTube](https://www.youtube.com/watch?v=JIV6KyjHO_8)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what a node is, which models work, the latest version, VRAM needs, sharing workflows, difficulty, Mac support, ComfyUI Manager and video.

## Source

Facts checked 6 December 2026 against Comfy Org's pages and release notes, as reported by independent roundups dated November 2026. Re-check on the official site before publishing: https://www.comfy.org
