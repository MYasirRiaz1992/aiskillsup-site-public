---
id: AIT-0685
title: Fooocus
slug: fooocus
description: "Fooocus is a free offline AI image generator for your own computer. It uses Stable Diffusion XL and needs little prompt skill to make strong images."
category: ai-image-tools
subcategory: AI Image Generators
topics: [image generation, stable diffusion, offline, open source]
entities: [fooocus, stable diffusion xl]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: Is Fooocus free?
    a: Yes. Fooocus is free and open source software that you download and run on your own computer. There is no paid plan and no official hosted service.
  - q: Where do I download Fooocus safely?
    a: Only from the official GitHub repository at github.com/lllyasviel/Fooocus. The project warns that lookalike Fooocus websites are fake and have no link to the real software.
  - q: What computer do I need for Fooocus?
    a: The project lists a minimum of 4 GB of Nvidia graphics memory. More graphics memory and system memory will make generation faster and more stable.
  - q: Does Fooocus work offline?
    a: Yes. After the first model download, Fooocus runs on your own machine without sending your prompts or images to a cloud service.
  - q: Which model does Fooocus use?
    a: Fooocus is built on Stable Diffusion XL. It ships with presets for general images, realistic photos and anime style art.
  - q: Is Fooocus still being developed?
    a: The project is in limited long term support with bug fixes only. It has no current plan to move to newer model families.
  - q: Can Fooocus edit an image I already have?
    a: Yes. You can upscale an image, make variations, repaint part of it with inpainting, or extend it with outpainting.
  - q: Can I use Fooocus images commercially?
    a: Check the licence of the model and any extra files you use before commercial work. The software is open source, but model terms can differ.
  - q: How is Fooocus different from Midjourney?
    a: Midjourney runs in the cloud and charges a subscription. Fooocus runs free on your own computer, but your hardware does the work.
  - q: How is Fooocus different from ComfyUI?
    a: ComfyUI gives you a node graph for full control. Fooocus hides most settings and focuses on the prompt and the image.
vendor: lllyasviel
officialUrl: https://github.com/lllyasviel/Fooocus
pricing:
  free: true
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-12
alternatives: [automatic1111, comfyui, stable-diffusion]
kind: tool
---

## Summary

Fooocus is a free AI image generator that runs on your own computer. You type a prompt, pick a style if you want one, and it makes the image with Stable Diffusion XL. It hides most technical settings, so a short prompt can still give a strong result. There is no subscription, no credit meter and no watermark.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Offline AI image generation with Stable Diffusion XL |
| Vendor | lllyasviel, open source project |
| Free plan | Yes, fully free with no paid plan |
| Paid plans from | None. The software is free |
| Minimum graphics memory | 4 GB Nvidia graphics memory |
| Platforms | Windows, Linux, macOS |
| Official site | https://github.com/lllyasviel/Fooocus |
| Facts checked on | 12 December 2026 |

## What is Fooocus?

Fooocus is image generating software built on Stable Diffusion XL, often shortened to SDXL. Many local image tools expose long lists of settings for samplers, steps, guidance and refiners. Fooocus takes the opposite path. It sets good defaults for you and keeps the screen close to one prompt box and one generate button. The idea is simple. You focus on the picture you want, not on the machinery behind it.

Under the surface, Fooocus expands short prompts with an offline prompt processing engine. A prompt as short as a house in a garden can become a fuller description with light, texture and composition cues before the model draws it. This is why beginners often get pleasing images on the first try, while a raw SDXL setup can look flat with the same short prompt.

Fooocus is also private by design. It runs on your machine, so your prompts and images stay with you after the models are downloaded. The trade off is hardware. Your graphics card does all the work, so speed and maximum size depend on your computer. The project is now in limited long term support with bug fixes only, and it has no current plan to move to newer model families. Treat it as a stable SDXL tool, not a fast moving platform.

One warning matters. The project says many fake Fooocus websites exist and that its GitHub page is the only official source. Download only from there.

## Features

1. **Prompt first generation.** Type what you want in plain words and generate. Sensible defaults handle the technical settings that other local tools ask you to tune by hand.
2. **Offline prompt expansion.** A built in prompt engine enriches short prompts with detail, so simple ideas produce richer images without long prompt engineering.
3. **Styles and presets.** General, realistic and anime presets ship with the software, along with many built in styles you can combine for different looks.
4. **Upscale and variation.** Take a result you like and make a larger version, or ask for a subtle or strong variation in the same direction.
5. **Inpainting and outpainting.** Repaint one part of an image, or extend the canvas up, down, left or right with new content that matches the scene.
6. **Image prompts.** Use an input image to guide the result, describe an image to get a prompt back, or use face swap tools in the image prompt area.

## Use cases

1. **Private image making.** A creator makes artwork at home with no account, no uploads and no monthly bill.
2. **Book and blog covers.** A writer tests cover ideas quickly, then upscales the best one for use.
3. **Product mockups.** A seller places a product idea in different scenes to check which look works before a photo shoot.
4. **Character art.** An artist explores a character in several styles, then refines the strongest version.
5. **Wallpapers and posters.** A user makes a tall or wide image at the right shape for a phone or a print.
6. **Fixing a photo.** A photographer repaints a distracting object out of a picture or extends a tight crop.
7. **Learning SDXL.** A beginner learns what prompts and styles do before moving to a full control tool.
8. **Offline work.** A traveller with a capable laptop keeps generating with no internet connection.

## Best for

1. **Beginners with a graphics card.** The simple screen removes most of the learning curve that local image tools are known for.
2. **Privacy minded creators.** Prompts and images never leave the machine, which suits personal or client work.
3. **People who dislike subscriptions.** The software is free, so the only cost is the hardware you already own and the power it uses.
4. **SDXL fans.** If you like the SDXL look and its large model community, Fooocus is a calm way to use it.

## How to use Fooocus

1. **Download from the official GitHub page.** Use only github.com/lllyasviel/Fooocus. Ignore lookalike sites that ask for payment or a login.
2. **Install and launch.** On Windows, the release package keeps setup short. On other systems, follow the repository instructions for your platform.
3. **Wait for the first model download.** The preset model downloads once. After that, generation can run offline.
4. **Type a prompt and generate.** Start simple, such as a lighthouse at dawn, then add detail about light, mood and style.
5. **Refine the result.** Upscale the best image, try a variation, or repaint and extend parts until it fits your need.

## How to get the best results

1. **Write the subject first.** Put the main subject at the start of the prompt, then add place, light and mood. Clear order helps the model.
2. **Use styles with restraint.** One or two styles usually look better than a long stack that fights itself.
3. **Generate several, then pick.** Make a small batch, choose the strongest frame, and spend your time refining that one.
4. **Use image prompts for control.** When words alone miss the composition, guide the result with a reference image.
5. **Check hands, text and faces.** Image models still fail on small detail. Zoom in before you publish or print.

## Prompts to try

These four prompts are ready to paste. Replace the bracketed parts with your own details.

1. **Calm landscape.** "A small cabin beside a still lake at dawn, soft mist, warm light in one window, pine forest behind." Good for wallpapers and covers.
2. **Product scene.** "A ceramic mug on a wooden table near a bright window, steam rising, soft shadows, clean background." Good for shop and blog images.
3. **Character portrait.** "Portrait of a young cartographer with a brass compass, detailed coat, warm studio light, painted style." Good for stories and games.
4. **City mood.** "A quiet street after rain at night, reflections on wet stone, one open bookshop with golden light." Good for posters and social posts.

## Pros and cons

**Pros:** completely free, private and offline, simple screen, strong results from short prompts, useful editing tools for upscale, variation, inpainting and outpainting, and access to the wide SDXL model world.

**Cons:** you need a capable graphics card, and weak hardware means slow work. The project is in bug fix only support, so do not expect new model families. Setup still asks more of you than a cloud tool, and fake download sites are a real risk if you search carelessly.

## Pricing

Fooocus is free. There is no paid plan, no subscription and no official hosted service. You download the open source software and run it on your own computer.

- **Free, $0.** Full software with generation, styles, upscale, variation, inpainting and outpainting on your own hardware.
- **Paid plans.** None from the project. Any site charging you for Fooocus itself is not the official source.

Your real costs are indirect. A suitable graphics card, electricity and your time are the price of local generation. If you use extra models or files from elsewhere, check their licences before commercial use.

## Responsible use

Only download Fooocus from the official GitHub repository. Do not create images that impersonate real people, fake events or mislead buyers. If you animate or copy a real person, get clear consent first. Check model licences before selling work, and label AI images where your platform or client requires it. Local tools give you freedom, and that freedom comes with full responsibility for what you publish.

## Fooocus vs alternatives

**Automatic1111** is the classic local SDXL interface. It exposes far more settings and extensions. Fooocus is easier for a first good image, while Automatic1111 suits users who want deep control.

**ComfyUI** builds generation as a node graph. It is powerful for repeatable pipelines and new models. Fooocus is calmer for everyday prompting and quick edits.

**Stable Diffusion** is the model family itself, used through many interfaces. Fooocus is one friendly front door to SDXL, with defaults and prompt help built in.

### Compare at a glance

| Feature | Fooocus | Automatic1111 | ComfyUI | Stable Diffusion |
| --- | --- | --- | --- | --- |
| Free plan | Yes, fully free | Yes, fully free | Yes, fully free | Depends on the service |
| Paid plans from | None | None | None | Check official site |
| Best for | Simple local SDXL images | Deep settings and extensions | Node workflows | The base model family |
| Runs offline | Yes | Yes | Yes | Depends on the setup |
| Learning curve | Low | Medium | High | Varies |

Prices checked 12 December 2026. Check the official site before you download, and use only the official repository.

## Watch: Fooocus in action

No verified video is listed here, because video length could not be confirmed from a reliable source. Start from the official repository, where the readme shows examples and install steps: https://github.com/lllyasviel/Fooocus

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, safe download, hardware, offline use, the SDXL model, support status, editing, commercial use, Midjourney and ComfyUI.

## Source

Facts checked 12 December 2026 against the official Fooocus GitHub repository and its readme, including the free offline design, SDXL base, 4 GB minimum Nvidia graphics memory, limited long term support status and the warning about fake websites. Re-check before downloading: https://github.com/lllyasviel/Fooocus
