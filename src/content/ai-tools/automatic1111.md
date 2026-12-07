---
id: AIT-0253
title: AUTOMATIC1111
slug: automatic1111
description: "AUTOMATIC1111 is a free, open-source web interface for Stable Diffusion. It runs in your browser and turns text prompts into images on your own computer."
category: ai-coding-tools
subcategory: ""
topics: [image generation, web interface, stable diffusion]
entities: [automatic1111, stable-diffusion]
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: "Is AUTOMATIC1111 free?"
    a: "Yes. AUTOMATIC1111 is free and open source under the AGPL-3.0 license. The source code and the web interface cost nothing."
  - q: "Is AUTOMATIC1111 still developed?"
    a: "Effectively no. The last release was v1.10.1 on 9 February 2025, and the last commit to the main code was on 27 July 2024. Active development continues in Forge Neo instead."
  - q: "Which models work in AUTOMATIC1111?"
    a: "Stable Diffusion 1.5 and SDXL work best. SD 3.5 Medium has limited support. Flux checkpoints cannot load at all, because AUTOMATIC1111 does not include the code Flux needs."
  - q: "How much VRAM do I need?"
    a: "The minimum is 4 GB of VRAM. SD 1.5 runs on a 4 GB card, and 2 GB has been reported to work with low settings. SDXL needs about 8 GB."
  - q: "How do I install AUTOMATIC1111?"
    a: "Install Python 3.10.6 and Git, clone the repository from GitHub, then run webui-user.bat on Windows or webui.sh on Linux or macOS. The script downloads the model and opens the interface at http://127.0.0.1:7860."
  - q: "What is the difference between AUTOMATIC1111 and ComfyUI?"
    a: "AUTOMATIC1111 uses plain buttons and tabs, which is easier for a first image. ComfyUI uses nodes, which gives more control and is still actively developed. Beginners start with AUTOMATIC1111, serious users move to ComfyUI."
  - q: "Can I use AUTOMATIC1111 commercially?"
    a: "Yes, under the AGPL-3.0 license, as long as you follow its terms. The models you load have their own licenses too, so check those as well."
  - q: "What is ControlNet in AUTOMATIC1111?"
    a: "ControlNet is an extension that guides the image with a pose, a sketch, a depth map or an edge map. Install it from the Extensions tab, then use it to control the composition of your images."
  - q: "Can AUTOMATIC1111 make videos?"
    a: "Not on its own. AUTOMATIC1111 is a still-image interface. For video, use ComfyUI with a video model such as Wan or LTX."
  - q: "What is Forge Neo?"
    a: "Forge Neo is the community fork that continues active development of the AUTOMATIC1111 interface, with support for newer models. It is the recommended path for users who want the same simple interface with new features."
vendor: AUTOMATIC1111
officialUrl: https://github.com/AUTOMATIC1111/stable-diffusion-webui
pricing:
  free: true
platforms: [web, linux, macos, windows]
factsCheckedOn: 2026-12-06
alternatives: [comfyui, stable-diffusion, flux]
kind: tool
---

## Summary

AUTOMATIC1111 is a free, open-source web interface for Stable Diffusion. It runs in your browser and turns text prompts into images on your own computer. It is the easiest way to start with local image generation, but development has effectively stopped, so use it for SD 1.5 and SDXL, not for newer models.

## Key facts

| | |
|---|---|
| What it does | Web interface for running Stable Diffusion locally |
| Vendor | AUTOMATIC1111 |
| Free plan | Yes, free and open source under AGPL-3.0 |
| Paid plans from | No paid plan |
| Current version | v1.10.1, released 9 February 2025 |
| Development status | Effectively frozen since July 2024 |
| Platforms | Web, Linux, macOS, Windows |
| Official site | https://github.com/AUTOMATIC1111/stable-diffusion-webui |
| Facts checked on | 6 December 2026 |

## What is AUTOMATIC1111?

AUTOMATIC1111, often called A1111, is the web interface that made Stable Diffusion easy. It is a Gradio web app: you install it on your computer, it opens in your browser at http://127.0.0.1:7860, and you generate images with plain buttons, tabs and text boxes. No command line is needed once it is running.

It became the standard interface for Stable Diffusion because it is simple and complete. Text to image, image to image, inpainting, outpainting, upscaling, face fixing, LoRAs, ControlNet and an API all live in one window. Thousands of extensions and tutorials were written for it, so almost every question about it already has an answer online.

The important fact for new users is that development has effectively stopped. The last release was v1.10.1 on 9 February 2025, and the last commit to the main code was on 27 July 2024. It works well for SD 1.5 and SDXL, which is what most of its library was built for. It does not support Flux at all, and SD 3.5 support is limited. Active development of this interface continues in the community fork Forge Neo.

> **Tip:** If you only want SD 1.5 and SDXL, AUTOMATIC1111 is still the simplest way to start. If you want SD 3.5, Flux or video, use ComfyUI instead.

## Features

1. **Simple tabbed interface.** Text to image, image to image, extras and extensions are plain tabs. You learn it in minutes, with no nodes or graphs.
2. **Text to image.** Type a prompt, pick a size and a model, and generate. A seed control lets you reproduce an image exactly.
3. **Image to image.** Feed in a picture and a prompt to redraw it in a new style, with a strength slider for how much changes.
4. **Inpainting and outpainting.** Paint over part of a picture to replace it, or extend the canvas beyond the original edges.
5. **X/Y/Z plot.** Compare prompts, samplers, steps and seeds on one grid, so you can see which setting works best in a single run.
6. **Extensions, including ControlNet.** A built-in extension browser installs ControlNet for pose and depth control, face restoration, upscalers and hundreds more add-ons.

## Use cases

1. **A first local image.** A beginner installs it on Windows in five steps and generates a first picture the same evening.
2. **A quick thumbnail.** A creator generates a video thumbnail with a simple prompt, without opening a heavy app.
3. **Comparing samplers.** An artist runs an X/Y/Z plot to compare samplers and step counts on one grid, then keeps the best settings.
4. **Restoring a photo.** A family uses inpainting and the face restoration tools to repair an old photo.
5. **A consistent character.** A storyteller loads a character LoRA and keeps the same face across a comic, with the same seed and settings.
6. **Testing a fine-tune.** A model maker loads a new checkpoint and runs a standard prompt set to check the quality before sharing it.
7. **An API for scripts.** A developer calls the built-in API with the `--api` flag, so a script can generate images without opening the browser.
8. **Offline image work.** A user on a slow connection generates everything locally, with no upload and no per-image bill.

## Best for

1. **Complete beginners.** The plain interface is the easiest way to run Stable Diffusion for the first time.
2. **SD 1.5 and SDXL users.** It is built for these models, with the largest library of fine-tunes, LoRAs and extensions of any interface.
3. **Low-end hardware.** It runs on a 4 GB graphics card, and 2 GB has been reported to work with low settings, which newer interfaces cannot match.
4. **Quick one-off images.** When you want one picture fast, the simple tabs beat setting up a node workflow.

## How to use AUTOMATIC1111

1. **Install Python 3.10.6 and Git.** Download Python 3.10.6 from python.org and Git from git-scm.com. During the Python install, tick "Add Python to PATH". Newer Python versions are not supported.
2. **Clone the repository.** Open a terminal and run `git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui.git`. Then move into the new folder.
3. **Start the app.** On Windows, double-click `webui-user.bat`. On Linux or macOS, run `./webui.sh`. The script downloads the SD 1.5 model on first run and opens the interface at http://127.0.0.1:7860.
4. **Write your first prompt.** In the txt2img tab, type a prompt, for example "a lighthouse on a rocky coast at sunset, oil painting, warm light". Set the size to 512 by 512 and press Generate.
5. **Refine the result.** Change the seed for a new variation, add a negative prompt for things you do not want, or try a different sampler. Install ControlNet from the Extensions tab when you want pose or depth control.

## How to get the best results

1. **Use the right size for the model.** SD 1.5 works best at 512 by 512. SDXL works best at 1024 by 1024. The wrong size gives stretched or broken images.
2. **Use a negative prompt.** List what you do not want, such as "blurry, extra fingers, watermark, low quality". It removes the most common flaws.
3. **Fix the seed to compare changes.** Keep the same seed while you change one thing at a time, so you can see what each change actually does.
4. **Add a face fixer for portraits.** Enable GFPGAN or CodeFormer in the settings for faces, and enable an upscaler such as RealESRGAN in the Extras tab for the final image.
5. **Do not fight it for new models.** If you need Flux or full SD 3.5 support, switch to ComfyUI or Forge Neo instead of forcing AUTOMATIC1111 to do a job it was not built for.

## Prompts to try

These three prompts are ready to paste. Replace the bracketed parts with your own details.

1. **A product shot.** "Product photo of [product], on a clean white background, soft studio light, centred, high detail, advertising photo." Good for a first SD 1.5 test at 512 by 512.
2. **A landscape painting.** "A mountain lake at dawn, mist over the water, pine trees, oil painting, warm morning light, detailed." Good for testing colour and light.
3. **A character portrait.** "Portrait of [character description], [style, for example watercolour], soft light, plain background, looking at the viewer." Good for testing faces, with GFPGAN enabled.

## Pros and cons

**Pros:** free and open source, the easiest interface for a first image, the largest library of extensions and tutorials, runs on a 4 GB graphics card, built-in API with the `--api` flag, X/Y/Z plot for comparing settings.

**Cons:** development is effectively frozen since July 2024. It cannot load Flux checkpoints at all, and SD 3.5 support is limited. The interface looks dated next to modern apps. It makes still images only, with no video. Python 3.10.6 is required, and newer Python versions are not supported.

## Pricing

AUTOMATIC1111 is free. There is no paid plan.

- **Download, $0.** Free and open source under AGPL-3.0, from GitHub. The web interface costs nothing.
- **Run locally, $0 plus hardware.** The minimum is 4 GB of VRAM. SD 1.5 runs on a 4 GB card, and 2 GB has been reported to work with low settings. SDXL needs about 8 GB.
- **Models, $0.** SD 1.5 and SDXL weights are free to download from Hugging Face, under their own licenses.

### Checkpoint file size at a glance

<svg width="100%" height="180" viewBox="0 0 480 180" role="img" aria-label="Bar chart of checkpoint file sizes in gigabytes: SD 1.5 4 GB, SD 3.5 Medium 5 GB, SDXL 7 GB, SD 3.5 Large 16 GB">
<title>Checkpoint file sizes</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">SD 1.5</text>
<rect x="130" y="10" width="75" height="18" fill="#2563eb" />
<text x="211" y="22" font-size="14" fill="#0f1e3d">4 GB</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">SD 3.5 Medium</text>
<rect x="130" y="50" width="94" height="18" fill="#2563eb" />
<text x="230" y="62" font-size="14" fill="#0f1e3d">5 GB</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">SDXL</text>
<rect x="130" y="90" width="131" height="18" fill="#2563eb" />
<text x="267" y="102" font-size="14" fill="#0f1e3d">7 GB</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">SD 3.5 Large</text>
<rect x="130" y="130" width="300" height="18" fill="#7c3aed" />
<text x="436" y="142" font-size="14" fill="#0f1e3d">16 GB</text>
<text x="0" y="170" font-size="12" fill="#64748b">Checkpoint file size in gigabytes, checked 6 December 2026.</text>
</svg>

## Responsible use

> **Note:** AUTOMATIC1111 runs models on your computer, so you are responsible for what you generate. Do not create deepfakes, non-consensual imagery or misleading content, and respect the license of every model you load.

The app itself is AGPL-3.0, but the models you load have their own licenses. SD 3.5, for example, is free for commercial use only under $1 million in annual revenue. Check the license of a model before using its output in paid work. Do not download checkpoint files from untrusted sources, since model files can carry malicious code.

## AUTOMATIC1111 vs alternatives

**ComfyUI** is the node-based interface that replaced AUTOMATIC1111 as the actively developed choice. It gives more control, runs video and supports new models such as Flux. AUTOMATIC1111 is easier for a first image, but ComfyUI is the better long-term choice.

**Stable Diffusion** is a model family, not an app. AUTOMATIC1111 is one interface for running it. You need an interface to use the models, and AUTOMATIC1111 is the simplest one for SD 1.5 and SDXL.

**Flux** is a model family that AUTOMATIC1111 cannot run at all. If you want Flux, use ComfyUI. AUTOMATIC1111 is the right interface only for SD 1.5, SDXL and, with limits, SD 3.5 Medium.

### Compare at a glance

| | AUTOMATIC1111 | ComfyUI | Stable Diffusion | Flux |
|---|---|---|---|---|
| What it is | Button-based interface | Node-based interface | Open image model family | Open image model family |
| Free plan | Yes, free and open source | Yes, free and open source | Yes, weights free | Yes, weights free |
| Paid plans from | No paid plan | No paid plan | No monthly plan | No monthly plan |
| Best for | First image, simple setup | Full control, video, repeats | Local control, business use | Best open image quality |
| Runs Flux | No | Yes | Through an interface | Through an interface |
| Still developed | No, frozen since Jul 2024 | Yes, v0.46.0 Nov 2026 | Yes, SD 3.5 Oct 2024 | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: AUTOMATIC1111 in action

Two videos, both checked 6 December 2026:

- **How To Install Stable Diffusion AUTOMATIC1111 WebUI on Windows in 5 Steps** (YouTube). A short install guide covering Python, Git and the first generation on Windows. [Watch on YouTube](https://www.youtube.com/watch?v=7auOOOqGyt8)
- **How to Install Stable Diffusion on Mac (M1/M2/M3/M4) - AUTOMATIC1111 Full Tutorial** (YouTube). A full Mac install tutorial for Apple Silicon machines. [Watch on YouTube](https://www.youtube.com/watch?v=75XjAA7PHKY)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, frozen development, which models work, VRAM needs, install steps, ComfyUI, commercial use, ControlNet, video and Forge Neo.

## Source

Facts checked 6 December 2026 against the AUTOMATIC1111 GitHub repository and release notes, as reported by independent roundups dated November 2026. Re-check on the official site before publishing: https://github.com/AUTOMATIC1111/stable-diffusion-webui
