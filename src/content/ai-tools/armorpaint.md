---
id: AIT-2061
title: ArmorPaint
slug: armorpaint
description: "ArmorPaint is stand alone PBR texture painting software for 3D models, with node based materials, ray traced baking and a free source code build."
category: ai-image-tools
subcategory: 3D Texture Painting Software
topics: [3d texture painting, pbr materials, procedural materials, texture baking]
entities: [armorpaint, pbr painting, blender, unreal engine, unity]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "What is ArmorPaint used for?"
    a: "ArmorPaint is stand alone software for painting PBR textures on 3D models. You drag and drop a model into the app, paint on its surface in the viewport, build materials with nodes, and export texture maps for a game engine or renderer."
  - q: "Is ArmorPaint free?"
    a: "The source code is free under a zlib licence, so you can compile your own build at no cost. Ready made desktop binaries cost 19 US dollars as a one time payment with updates included in December 2026 readings. Compiling takes technical skill and time."
  - q: "How much does ArmorPaint cost?"
    a: "December 2026 readings of official pricing put desktop binaries at 19 US dollars one time with updates included. The iOS version was 17.99 US dollars and the Android version was 19.99 US dollars. The source code build is free if you compile it yourself."
  - q: "Is there a free trial?"
    a: "No trial was listed in the December 2026 pricing readings. The free route is the source code build, which you compile yourself under the zlib licence. Check the official site before you pay, because offers can change."
  - q: "Which computers does ArmorPaint run on?"
    a: "Desktop readings list Windows 10 and later, Linux and macOS on Apple silicon. The desktop app is portable with no install step and is under 5MB in the official reading. Experimental iOS and Android versions also exist, so treat mobile as unfinished."
  - q: "What graphics hardware do I need?"
    a: "Painting is GPU accelerated. Official readings describe 4K painting on a medium integrated GPU and textures up to 16K on a high end GPU. Neural nodes recommend at least 6GB of VRAM. Your real limit depends on your graphics hardware and texture size."
  - q: "What are the neural nodes in ArmorPaint?"
    a: "Neural nodes run locally after you download the models. Readings list FLUX 2 klein for text to image and image editing, DA3MONO for turning an image into PBR maps, and Real-ESRGAN for upscaling. They need downloads and a suitable GPU, with 6GB of VRAM recommended."
  - q: "Does ArmorPaint work with Blender, Unreal Engine and Unity?"
    a: "Yes. Readings describe live link plugins for Blender, Unreal Engine and Unity, so texture work can move between ArmorPaint and those tools. Check the official site for the plugin version that matches your host app before you rely on it in production."
  - q: "Can ArmorPaint sculpt models?"
    a: "Sculpting is in development in the official reading, so do not buy ArmorPaint today expecting a finished sculpting tool. Its proven job is PBR texture painting, material building and baking. Use a dedicated sculpting app for shaping the model itself."
  - q: "How many computers can I use ArmorPaint on?"
    a: "Seat limits were not published in the December 2026 pricing readings. Read the licence terms on the official store or site before you install it across a team, and ask the vendor if the terms do not answer your case."
vendor: ArmorPaint
officialUrl: https://armorpaint.org
pricing:
  free: true
  from: 19
  currency: USD
platforms: [windows, macos, linux, ios, android]
factsCheckedOn: 2026-12-13
alternatives: [blender, krita, gimp]
kind: tool
---

## Summary

ArmorPaint is stand alone PBR texture painting software for 3D models. You drag and drop a model in and paint on its surface with instant viewport feedback. Node based tools build procedural materials, brushes and fill layers, while GPU acceleration supports 4K painting on a medium integrated GPU and textures up to 16K on a high end GPU. Ray traced baking helps you judge the final look, and live link plugins connect to Blender, Unreal Engine and Unity. December 2026 readings put desktop binaries at 19 US dollars one time with updates included, while the source code is free under a zlib licence if you compile it yourself. Neural nodes add local image generation, image to PBR conversion and upscaling after model downloads, but they need a suitable GPU.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Stand alone PBR texture painting for 3D models |
| Vendor | ArmorPaint |
| Free route | Source code free under a zlib licence, compile it yourself |
| Desktop price | 19 US dollars one time, updates included in readings |
| Mobile price | iOS 17.99 US dollars, Android 19.99 US dollars in readings |
| Trial | No trial listed in December 2026 pricing readings |
| Platforms | Windows, macOS, Linux, plus experimental iOS and Android |
| Texture size | 4K on a medium integrated GPU, up to 16K on a high end GPU |
| Official site | https://armorpaint.org |
| Facts checked on | 13 December 2026 |

## What is ArmorPaint?

A 3D model needs more than shape. Its surface needs colour, shine, roughness and detail before it looks like wood, metal or stone. PBR, short for physically based rendering, describes those qualities with texture maps a renderer or game engine can read.

ArmorPaint is built for that surface work. You drag and drop a model in and paint straight onto it in the viewport, seeing each stroke on the curved surface at once.

Materials are node based. You can build a procedural material from nodes, reuse it as a brush or fill layer, and tune settings until the surface reads correctly. Scratched metal or dusty stone can come from a setup you reuse across models.

The app leans on the GPU, with 4K painting on a medium integrated GPU and textures up to 16K on a high end GPU. Ray traced baking and viewport rendering help with occlusion and judging light. Edge wear tools age hard edges where paint would rub away.

Live link plugins for Blender, Unreal Engine and Unity move work between apps. Neural nodes run locally after model downloads and can generate images, turn an image into PBR maps and upscale textures. Sculpting is in development, so shaping models still belongs elsewhere.

## Features

1. **Direct painting on the model.** Drag and drop a model into the viewport and paint on its surface with instant feedback. You judge colour and material response on the real shape as each stroke lands.
2. **Node based procedural materials.** Build materials, brushes and fill layers from nodes, then tune the settings instead of repainting by hand. One worn metal setup can serve many props.
3. **GPU accelerated high resolution painting.** Readings describe 4K painting on a medium integrated GPU and textures up to 16K on a high end GPU. Your graphics hardware sets the practical limit.
4. **Ray traced baking and viewport.** Ray tracing supports baking and the viewport, so surface light looks closer to the final render. Edge wear tools add believable ageing on exposed edges.
5. **Live link plugins.** Plugins for Blender, Unreal Engine and Unity connect ArmorPaint to common modelling and game tools. Paint here and check the result in the host app.
6. **Local neural nodes.** After model downloads, neural nodes run on your own machine. Readings list FLUX 2 klein for text to image and editing, DA3MONO for image to PBR conversion and Real-ESRGAN for upscaling, with 6GB of VRAM recommended.

## Use cases

1. **Game prop texturing.** Paint crates, barrels and tools with procedural wear so repeated props look lived in.
2. **Character clothing and gear.** Texture jackets, boots and armour directly on the character, checking seams in the viewport.
3. **Environment surfaces.** Stone walls, doors and metal panels get material work with roughness variation for a game level.
4. **Product visualisation.** Give a bottle, chair or device a believable finish and check it under ray traced light.
5. **Blender scene assets.** Paint in ArmorPaint and use the live link plugin to see the result in the scene.
6. **Unreal Engine or Unity projects.** Texture hero assets, bake maps and send the result into the engine.
7. **Photo to material starting points.** Feed a reference image to DA3MONO for first PBR maps, then paint over them.
8. **Learning PBR painting cheaply.** Compile the free source or buy the low cost binary and learn without a subscription.

## Best for

1. **Indie game artists.** A 19 US dollar desktop price, or a free source build, suits small teams on a tight budget.
2. **Blender, Unreal Engine and Unity users.** Live link plugins make it a focused painting companion beside a modelling app or engine.
3. **Artists who like procedural materials.** Node based materials reward people who build reusable surface recipes.
4. **Technical users happy to compile.** The free zlib route suits people who can build software themselves.

## How to use ArmorPaint

1. **Get the app and check your GPU.** Buy the binary or compile the free source. Confirm your GPU suits your texture size.
2. **Drag and drop your model.** Bring the model in and check its UV layout, because painting depends on clean UVs.
3. **Build or pick a material.** Create a node based material, such as painted metal, and apply it as a fill layer.
4. **Paint detail and wear.** Add hand marks, edge wear and roughness variation, judging the surface under ray traced light.
5. **Bake, export and check in the host app.** Bake maps, export textures, or use a live link plugin to check the result in the host app.

## How to get the best results

1. **Start with clean UVs.** Stretched UVs show in every stroke. Fix the unwrap before you paint.
2. **Match texture size to hardware and need.** Use 4K where detail matters and smaller maps for background props.
3. **Build materials in layers.** Lay a base first, then add dirt and wear on separate layers.
4. **Judge roughness, not only colour.** Check shine and roughness under changing light as you paint.
5. **Treat neural output as a starting point.** Generate a first pass, then clean seams and detail by hand.

## Prompts to try

These prompts suit the neural nodes, and each one still needs hand cleanup afterwards.

1. **Worn painted metal.** "Old painted steel panel, chipped edges, light rust in corners, flat even lighting, repeating texture." Convert it, then repaint.
2. **Stone wall surface.** "Rough cut stone blocks with mortar lines, soft daylight, no shadows, tileable texture." Check scale against your model.
3. **Leather for gear.** "Dark brown worn leather, fine creases, scuffed edges, flat lighting, repeating texture." Convert it and tune roughness by hand.
4. **Upscale a small map.** "Upscale this 1K fabric texture to 4K and keep the weave pattern sharp." Compare at full size, because upscaling can invent wrong detail.

## Pros and cons

**Pros:** ArmorPaint focuses on one job and does it directly on the model, with instant viewport feedback. Node based procedural materials, brushes and fill layers make surfaces reusable across assets. GPU acceleration reaches 4K on a medium integrated GPU and up to 16K on a high end GPU in official readings. Ray traced baking, edge wear and live link plugins for Blender, Unreal Engine and Unity cover the path from painting to engine. The desktop binary is a low one time price with updates included, the source is free under a zlib licence, and the portable desktop app is under 5MB with no install step. Neural nodes run locally after downloads, so generated starting points stay on your machine.

**Cons:** the free route needs compiling, which is a real barrier if you have never built software. There is no trial listed, so the paid binary is a small leap of faith. Mobile builds on iOS and Android are experimental and should not anchor a production pipeline. GPU quality matters a great deal, and neural nodes recommend at least 6GB of VRAM plus model downloads. Sculpting is still in development, so you need another app for shaping models. Seat limits were not published in the pricing readings, which matters for teams.

## Pricing

December 2026 readings of official pricing show a low one time desktop price, a free source route and separate mobile prices. No trial was listed, and seat limits were not published.

| Option | Price in readings | Notes |
| --- | --- | --- |
| Desktop binaries | 19 US dollars | One time payment, updates included |
| Source code | Free | Zlib licence, compile it yourself |
| iOS version | 17.99 US dollars | Experimental build |
| Android version | 19.99 US dollars | Experimental build |
| Trial | None listed | Free route is the source build |

The honest reading is simple. Paying 19 US dollars buys convenience, because someone else has built and packaged the app for you. Compiling the source costs nothing but your time and skill. Mobile prices are close to desktop, yet those builds are experimental, so desktop is the safer first purchase. Confirm current prices and licence terms on the official site before you pay.

## Responsible use

Check the licence for the route you choose. The source code is offered under a zlib licence, and the paid binaries carry their own terms, so read them before commercial or team use.

Use reference photos and generated images with care. Do not lift textures from games, films or other artists and pass them off as your own work. If a neural node helps create a starting texture, clean it up, make it yours and follow the model terms.

Keep project files backed up. Texture work is hours of judgement on a surface, and a lost file cannot be repainted from memory.

## ArmorPaint vs alternatives

**Blender** is a full 3D suite with modelling, sculpting, rendering and some texture painting. Choose Blender when you need the whole pipeline in one app. Choose ArmorPaint when you want a focused stand alone PBR painting tool beside Blender, linked by its plugin. Check official site for current details.

**Krita** is a painting app known for 2D art and illustration. Choose Krita for drawing and painting flat artwork. Choose ArmorPaint when the canvas is a 3D model surface and you need PBR maps, baking and edge wear. Check official site for current details.

**GIMP** is a general image editor for flat images and photo work. Choose GIMP for editing texture images in 2D. Choose ArmorPaint when you need to paint on the model itself and see material response in the viewport. Check official site for current details.

### Compare at a glance

| Feature | ArmorPaint | Blender | Krita | GIMP |
| --- | --- | --- | --- | --- |
| Main strength | PBR painting on 3D models | Full 3D suite | 2D painting and illustration | Flat image editing |
| Price | From 19 US dollars, source free | Check official site | Check official site | Check official site |
| Node based materials | Yes, materials, brushes, fill layers | Check official site | Check official site | Check official site |
| Platforms | Windows, macOS, Linux, experimental mobile | Check official site | Check official site | Check official site |

Prices and terms checked 13 December 2026 for ArmorPaint only. Check each official site before you commit, because plans and terms change.

## Watch: ArmorPaint in action

We have not verified a specific video for this page, so we do not list one. Start from the official ArmorPaint site, where the project presents the app, its features and its pricing: https://armorpaint.org

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free source build, desktop and mobile prices, the missing trial, GPU needs, neural nodes, live link plugins, sculpting status and seat limits.

## Source

Facts checked 13 December 2026 against the official ArmorPaint site and December 2026 readings of official pricing, including stand alone PBR painting, node based materials, GPU texture limits, ray traced baking, live link plugins, neural nodes, platform support, binary and mobile prices and the free zlib source route: https://armorpaint.org
