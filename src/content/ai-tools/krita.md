---
id: AIT-0960
title: Krita
slug: krita
description: "Krita is a free open source painting app for artists. Add the AI Diffusion plugin to generate, fill and upscale art inside your canvas."
category: ai-image-tools
subcategory: AI Painting Tools
topics: [painting, illustration, inpainting]
entities: [krita, comfyui, kde]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Krita free?"
    a: "Yes. The full Krita program is free from krita.org. There is no trial, no watermark and no subscription for the program itself."
  - q: "Is Krita an AI image generator?"
    a: "No. Krita itself is a painting program. AI generation comes from the separate Krita AI Diffusion plugin, which you install on top of Krita."
  - q: "What does the AI Diffusion plugin do?"
    a: "It adds generative fill, inpainting, object removal, outpainting, guided generation, live painting and upscaling inside your Krita canvas."
  - q: "Do I need ComfyUI to use AI in Krita?"
    a: "For local generation, yes. The plugin connects to a local ComfyUI backend that runs the image models on your own computer."
  - q: "What computer do I need for local AI generation?"
    a: "A graphics card with roughly 6 GB of video memory or an Apple Silicon Mac is recommended. Weaker hardware will be slow or may not run the models."
  - q: "Which Krita version does the plugin need?"
    a: "Krita 5.2 or newer from krita.org. The plugin page warns against the Store, Steam and Flatpak builds for this use."
  - q: "Can I sell art made with Krita?"
    a: "Yes. Commercial use is allowed. The open source licence covers the program code, not the artwork you create with it."
  - q: "Why do the Steam and Store builds cost money?"
    a: "Those builds are priced to support development. They are the same program you can download free from krita.org."
  - q: "Is there a paid online option for the plugin?"
    a: "Yes. An optional online service sells tokens for generation without local hardware. Confirm the current token price on the plugin page before you pay."
  - q: "Which systems does Krita run on?"
    a: "Krita runs on Windows, macOS and Linux. Download the build for your system from the official site at krita.org."
vendor: Krita Foundation
officialUrl: https://krita.org
pricing:
  free: true
  currency: USD
platforms: [windows, macos, linux]
factsCheckedOn: 2026-12-12
alternatives: [affinity, photopea, comfyui]
kind: tool
---

## Summary

Krita is a free open source painting app built for artists. It comes from the KDE community and the Krita Foundation, and the full program is free from krita.org. There is no trial, no watermark and no subscription. On its own, Krita is a painting program, not an AI generator. The AI part comes from a separate free plugin called Krita AI Diffusion. That plugin connects Krita to a local ComfyUI backend and adds generative fill, inpainting, object removal, outpainting, guided generation, live painting and upscaling inside the canvas. Local generation has no credit meter.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Free painting app, with AI generation through a separate plugin |
| Vendor | Krita Foundation, from the KDE community |
| Price | Free from krita.org, with no trial and no watermark |
| AI plugin | Krita AI Diffusion, free and open source, installed separately |
| AI backend | Local ComfyUI for generation on your own computer |
| Hardware guide | Graphics card with roughly 6 GB of video memory, or Apple Silicon |
| Platforms | Windows, macOS, Linux |
| Official site | https://krita.org |
| Facts checked on | 12 December 2026 |

## What is Krita?

Krita is a digital painting program made for illustrators, concept artists, comic artists and animators. It gives you brushes, layers, masks and colour tools. Artists use it for character art, covers, game art and illustrations.

The most important point on this page is simple. Krita itself is not an AI image generator. Install Krita alone and you get a painting app and nothing more. The AI features come from Krita AI Diffusion, a free open source plugin released under the GPL version 3 licence. The plugin is a separate install. It talks to ComfyUI, which runs image models on your computer, and brings the results back into your Krita layers. You sketch, select an area, describe what should appear, and the plugin fills it.

Your drawing leads, and the AI fills gaps, removes objects, extends edges or adds detail where you point. Generation runs locally, so there is no credit meter and your files stay on your machine. The trade off is hardware and setup. Local models need a capable graphics card, and setup takes more effort than opening a website.

## Features

1. **Free painting program.** No trial, watermark or subscription. Commercial use is allowed, and the licence covers the code, not your artwork.
2. **Generative fill and inpainting.** Select part of the canvas, describe what should go there, and the plugin fills it to blend with the surroundings.
3. **Object removal and outpainting.** Remove an unwanted object and fill the space behind it, or extend the canvas with matching scenery.
4. **Guided generation with ControlNet.** Your sketch or pose steers the result, so layouts stay close to your intent.
5. **Live painting.** The result updates as you paint, refining rough shapes into a more finished image.
6. **Upscaling and local generation.** Upscale with added detail for print. Local ComfyUI generation has no credit meter.

## Use cases

1. **Concept art exploration.** Use live painting to test lighting and colour moods from a rough sketch.
2. **Fixing problem areas.** Generate options for a hand or face, then paint over the best result.
3. **Comic and manga pages.** Draw panels by hand and fill backgrounds with generative fill.
4. **Extending an image.** Grow the canvas for a banner or cover with matching scenery.
5. **Removing distractions.** Clear a sign or stranger from the frame and rebuild the area behind it.
6. **Game art and textures.** Add detail to a base texture with guided generation and upscaling.
7. **Learning digital painting.** Learn brushes and layers without a subscription, then add the plugin.
8. **Client illustration work.** Take paid commissions with no software cost.

## Best for

1. **Artists who want control.** You draw first and AI assists. Your layers stay in charge.
2. **Artists on a budget.** The program and plugin are free, and local generation has no credit meter.
3. **Privacy minded creators.** Local generation keeps your images and prompts on your own machine.
4. **Linux users.** A full painting program on Linux, Windows and macOS.

## How to use Krita

1. **Download Krita from krita.org.** Get Krita 5.2 or newer. Avoid Store, Steam and Flatpak builds for plugin use.
2. **Install the AI Diffusion plugin.** Download the free plugin and follow its install steps. It is a separate install.
3. **Connect the ComfyUI backend.** Follow the plugin guide and let it download the models it needs.
4. **Paint or open your artwork.** Use layers so your original stays safe, then select the area to change.
5. **Generate, then paint over.** Place the best result on its own layer and paint over it.

## How to get the best results

1. **Start from your own drawing.** Guided generation respects your pose far better than a prompt alone.
2. **Select small areas for fixes.** One problem at a time gives cleaner results than half the canvas.
3. **Write clear, plain prompts.** Name the subject, style and lighting. Change one thing and generate again.
4. **Keep generated work on its own layer.** Mask or delete it without harming the original.
5. **Finish by hand.** A few minutes with a brush blends AI work into your painting.

## Prompts to try

Replace the bracketed parts with your own details.

1. **Fill a background.** "Painted background of [place], soft evening light, loose brush strokes, no people." Select the background first.
2. **Fix a detail.** "Close view of [object or body part], matching the surrounding painting style, natural light." Select only the problem area.
3. **Extend the scene.** "Continue the landscape with [new scenery], same colours and lighting as the existing image." Grow the canvas first.
4. **Explore a mood.** "Rough colour study of [scene], [time of day] light, bold shapes, painterly style." Use with live painting.

## Pros and cons

**Pros:** Fully free, commercial use allowed, and the plugin is free too. Local generation has no credit meter, files stay on your computer, and the artist stays in control inside real layers.

**Cons:** Krita alone has no AI features, so the plugin needs separate setup. Local generation needs roughly 6 GB of video memory or Apple Silicon, and results still need hand finishing.

## Pricing

Krita is free from krita.org, with no trial, watermark or subscription. The plugin is free too, and local generation has no credit meter.

Steam and Store builds carry a price to support development. The program is the same free download, with no extra features.

An optional online service sells tokens for people without suitable hardware. Readings on 12 December 2026 reported 10 EUR for 5000 tokens, with some free tokens for new accounts. Confirm the price on the plugin page.

## Responsible use

You are responsible for what you publish. Check generated areas for errors and details that copy another artist too closely, and be honest about AI help where a client or platform asks.

Do not imitate a living artist in a way that misleads buyers, and only use reference images you have the right to use.

## Krita vs alternatives

**Affinity** is a polished paid suite for photo editing and design. Krita wins on price and painting focus, and the plugin adds local AI generation.

**Photopea** runs in the browser for quick edits with no install. Krita is better for serious painting, large canvases and offline work.

**ComfyUI** is the backend behind the plugin, with deep node based control. Krita wraps that power in a painting canvas. Many people use both.

### Compare at a glance

| Feature | Krita | Affinity | Photopea | ComfyUI |
| --- | --- | --- | --- | --- |
| Price | Free | Check official site | Check official site | Check official site |
| Main strength | Painting with AI help in the canvas | Photo editing and design suite | Browser based photo editing | Deep control of image models |
| AI generation | Through the free AI Diffusion plugin | Check official site | Check official site | Yes, node based workflows |
| Runs on | Windows, macOS, Linux | Check official site | Web browser | Windows, macOS, Linux |
| Best for | Artists who paint and want control | Designers who want a paid suite | Quick edits with no install | Power users who build workflows |

Prices for rivals change often. Check the official site for each program before you pay.

## Watch: Krita in action

We have not verified a specific video for this page, so we will not link one we cannot stand behind. See https://krita.org and the plugin page for current screenshots and guides.

## Frequently asked questions

The ten questions and answers are stored in the frontmatter and rendered by the template.

## Source

Facts checked on 12 December 2026 against the official Krita site and plugin pages: https://krita.org
