---
id: AIT-1485
title: chaiNNer
slug: chainner
description: "chaiNNer is a free open source desktop editor that links nodes into image pipelines for AI upscaling, face repair, batch work and video."
category: ai-image-tools
subcategory: AI Image Upscalers
topics: [image upscaling, node editor, image processing, batch processing]
entities: [chainner, openmodeldb, pytorch, onnx]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is chaiNNer free?"
    a: "Yes. chaiNNer is free and open source under the GPLv3 licence. There is no paid tier and no feature is locked behind a payment."
  - q: "What does chaiNNer do?"
    a: "It lets you build image processing pipelines by dragging nodes onto a canvas and connecting them. You press run and the chain processes your images."
  - q: "Which systems does chaiNNer support?"
    a: "chaiNNer runs on Windows, macOS and Linux. The project offers installers and portable builds, so you can also run it without a full install."
  - q: "Do I need a graphics card to use chaiNNer?"
    a: "No. A graphics card helps a lot with AI models, but chaiNNer can fall back to the processor when no supported graphics card is available. Work will simply take longer."
  - q: "Where do the AI models come from?"
    a: "The community shares super resolution models through OpenModelDB. You download a model file, load it in a node, and run it on your own images."
  - q: "Which model frameworks does chaiNNer support?"
    a: "chaiNNer supports PyTorch, NCNN, ONNX and TensorRT. Its Spandrel library covers model families such as ESRGAN, SPAN and OmniSR."
  - q: "Can chaiNNer process a whole folder at once?"
    a: "Yes. Batch nodes can process whole folders of images, work through video, or apply several models in turn. This is one of its strongest uses."
  - q: "Can chaiNNer work on video?"
    a: "Yes. It can read video frames, process them, and save video again in formats such as H.264, H.265, VP9 and FFV1."
  - q: "Is chaiNNer hard to learn?"
    a: "It has a real learning curve. The node canvas is visual and clear, but you need to learn what each node does and how image data flows between them."
  - q: "Can I use chaiNNer output for commercial work?"
    a: "Check each model licence first. chaiNNer itself is open source, but model licences vary, and some models limit commercial use. Only process images you have the rights to use."
vendor: chaiNNer-org
officialUrl: https://chaiNNer.app/
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [upscayl, comfyui, invokeai]
kind: tool
---

## Summary

chaiNNer is a free open source desktop editor for image processing pipelines. You drag nodes onto a canvas, connect them in order, and press run. It began as a tool for AI upscaling, and it still shines there. Today it also handles face repair, colour work, textures, pixel art, batch folders and video. It runs on Windows, macOS and Linux. There is no paid tier. The trade off is a learning curve, because you build the process yourself instead of pressing one button.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Node based image processing pipelines with AI upscaling at the core |
| Vendor | chaiNNer-org |
| Price | Free and open source under GPLv3, no paid tier |
| Platforms | Windows, macOS and Linux, with installers and portable builds |
| Model frameworks | PyTorch, NCNN, ONNX and TensorRT |
| Model source | Community super resolution models from OpenModelDB |
| Video output | H.264, H.265, VP9 and FFV1 |
| Official site | https://chaiNNer.app/ |
| Facts checked on | 12 December 2026 |

## What is chaiNNer?

chaiNNer is a desktop program built around a simple idea. Each step in an image task becomes a small box called a node. One node loads an image. Another node runs an AI model. Another node fixes colour. A final node saves the result. You connect the boxes with lines, and the image flows through them in order. When the chain looks right, you press run.

The project started with AI upscaling, and that history shows in its strengths. It runs community super resolution models through PyTorch, NCNN, ONNX and TensorRT. Its Spandrel library reads many model families, including ESRGAN, SPAN and OmniSR. Models come from OpenModelDB, where the community shares models trained for photos, art, textures and more. You pick the model that suits your image instead of accepting one fixed result.

It now holds hundreds of nodes, for face repair, colour fixes, blur, resize, crop and blend work. Others handle game textures, normal maps, DDS files and pixel art. Math nodes, text pattern nodes for file names, and conditional branching add logic. Typed handles stop wrong connections, and errors appear on the node itself.

It is a hobby project from a small group of maintainers, with a Discord community around it. A Ko-fi page accepts donations, and nothing is gated behind payment. On first launch it downloads an isolated Python setup, and a dependency manager handles extra pieces. Saved chains can also run from the command line.

## Features

1. **Visual node canvas.** Drag nodes onto the canvas, connect them, and press run. Typed handles show what each connection accepts, and errors appear on the node that failed.
2. **Community AI models.** Run super resolution models from OpenModelDB through PyTorch, NCNN, ONNX and TensorRT. Spandrel covers families such as ESRGAN, SPAN and OmniSR.
3. **Face and colour repair.** Restore faces in old or damaged photos, then fix colour shifts that upscaling can introduce, all inside the same chain.
4. **Texture and pixel art tools.** Build normal maps, handle DDS files, and process pixel art with care for its sharp edges. Game artists use these nodes a lot.
5. **Batch and video processing.** Process whole folders, apply several models in turn, or work through video and save it as H.264, H.265, VP9 or FFV1.
6. **Logic, math and file naming.** Conditional branching picks a path based on the image. Math nodes adjust values, and text patterns build output file names for you.

## Use cases

1. **Upscaling old photos.** A family photo scan goes through a photo model, then a face repair node, then a colour fix, and saves at a larger size.
2. **Preparing images for print.** A small image is upscaled with a model trained for clean detail, checked at full size, and saved for a poster or book page.
3. **Improving game textures.** A modder upscales a texture set, rebuilds normal maps, and saves DDS files ready for the game.
4. **Cleaning pixel art.** A sprite is scaled with nodes that respect hard edges, so the art stays crisp instead of turning soft.
5. **Processing a whole folder.** A photographer runs one chain over hundreds of scans. Every file gets the same steps and a tidy name.
6. **Restoring video frames.** An old clip is read frame by frame, upscaled, and saved again as H.264 or H.265 video.
7. **Comparing models fairly.** The same image runs through three models side by side in one chain, so the best result is easy to spot.
8. **Building a repeat workflow.** A chain saved once can run again from the command line whenever new images arrive in a folder.

## Best for

1. **Hobbyists who like control.** You choose the model, the steps and the order. Nothing is hidden behind a single button.
2. **Game modders and texture artists.** Normal maps, DDS support and batch folders match the daily work of texture projects.
3. **Photo restorers.** Face repair plus colour fixes plus upscaling in one chain suits damaged family photos well.
4. **People with large batches.** Folders, video and repeat chains save hours compared with opening each image by hand.

## How to use chaiNNer

1. **Download and install.** Get the installer or portable build for Windows, macOS or Linux from the official site. On first launch, let it download its isolated Python setup.
2. **Get a model.** Visit OpenModelDB and download a super resolution model that matches your image type, such as photos, art or textures. Read its licence before you use it.
3. **Build your chain.** Drag in a load image node, a model node and a save image node. Connect them in order and point the model node at your downloaded model file.
4. **Press run and check.** Run the chain on one test image first. Zoom in and look at faces, edges and fine detail before you trust the result.
5. **Scale up with batch nodes.** Once one image looks right, swap in a folder node and a text pattern for file names. Then run the whole set at once.

## How to get the best results

1. **Match the model to the image.** A photo model on pixel art, or an art model on a face, gives odd results. OpenModelDB describes what each model was trained for.
2. **Test on one image first.** A single test run shows colour shifts and strange detail early, before a long batch repeats the same fault hundreds of times.
3. **Add a colour fix after upscaling.** Some models shift colour or contrast. A colour fix node after the model keeps the result close to the original.
4. **Use a graphics card when you can.** AI models run far faster on a supported graphics card. The processor fallback works, but large batches will take much longer.
5. **Keep your chains.** Save each working chain with a clear name. A saved chain turns a careful setup into a one click repeat job later.

## Prompts to try

chaiNNer has no prompt box, because you build chains rather than type instructions. These planning prompts work in a separate chatbot. Use them to plan a chain before you build it.

1. "I want to upscale old family photo scans in chaiNNer. Suggest a node chain in order, including face repair and colour fixes, and explain each step in plain words."
2. "I am upscaling game textures and need normal maps and DDS output. Plan a chaiNNer chain for a whole folder and suggest a file naming pattern."
3. "Explain the difference between ESRGAN, SPAN and OmniSR models for photo upscaling, and tell me how to compare them fairly on one test image."
4. "My chaiNNer batch will process 500 scanned pages. List checks I should run on one page first so the whole batch does not repeat a mistake."

## Pros and cons

**Pros**

- Completely free and open source, with nothing gated behind payment.
- Huge choice of community models for photos, art, textures and pixel art.
- One chain can upscale, repair faces, fix colour and save a whole folder.
- Runs on Windows, macOS and Linux, with portable builds available.
- Errors show on the node itself, which makes faults easier to find.

**Cons**

- A real learning curve. You must learn nodes and image flow yourself.
- AI models run slowly without a supported graphics card.
- Model licences vary, so you must check each model before commercial use.
- It is a small hobby project, so support comes from the community.
- First launch downloads extra pieces, which takes time and disk space.

## Pricing

chaiNNer is free and open source under GPLv3. There is no paid tier, subscription or locked features. Installers and portable builds cost nothing. Donations through Ko-fi are optional and unlock nothing. Your real costs are time, disk space for models, and hardware. A graphics card helps, though the processor fallback keeps it usable.

## Responsible use

Only process images you have the rights to use. Upscaling grants no rights, and restored faces still belong to the people in them. Check each model licence before commercial work, because licences vary. Be honest about restored images. AI upscaling invents plausible detail, so a restored face may show detail that was never there. Label restored work when accuracy matters.

## chaiNNer vs alternatives

Upscayl is the simpler choice for quick upscaling. It wraps similar AI models in a clean window with far fewer decisions. Choose Upscayl when you want a bigger image fast. Choose chaiNNer when you want to choose models, add repair steps, and process folders or video in one chain. Check the official site for current Upscayl pricing and platform details.

ComfyUI also uses a node canvas, but its heart is image generation with diffusion models. It suits people who create images from prompts and want deep control over that process. chaiNNer suits people who process images they already have. The two tools can sit side by side, with ComfyUI creating and chaiNNer finishing. Check the official site for current ComfyUI details.

InvokeAI focuses on a friendly studio for image generation and editing, with a canvas and model management aimed at artists. It is easier to approach than a raw node editor. chaiNNer goes deeper on processing existing images, batch work and texture tasks. Pick based on whether you create new images or improve ones you hold. Check the official site for current InvokeAI details.

### Compare at a glance

| Tool | Main focus | Price |
| --- | --- | --- |
| chaiNNer | Node pipelines for upscaling and image processing | Free |
| Upscayl | Simple one click AI upscaling | Check official site |
| ComfyUI | Node based image generation | Check official site |
| InvokeAI | Image generation studio for artists | Check official site |

## Watch: chaiNNer in action

We have not verified a specific video for this page, so we do not link one here. The official site at [chaiNNer.app](https://chaiNNer.app/) shows the editor and links to downloads and community channels where you can see chains in use.

## Frequently asked questions

Answers to common questions are rendered from the frontmatter of this page.

## Source

Facts on this page were checked against the official chaiNNer site at [https://chaiNNer.app/](https://chaiNNer.app/) on 12 December 2026. Model details refer to OpenModelDB listings, and each model licence should be read on its own page before use.
