---
id: PRM-0049
title: Write a prompt for architectural or interior visuals
slug: write-a-prompt-for-architectural-or-interior-visuals
description: "Describe a room or a building and get an architectural visual prompt with the style, features, viewpoint and light, photo realistic."
category: image-and-video-generation
topics: [images, architecture, interiors]
entities: [midjourney, gemini, chatgpt]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write an image prompt for an architectural visual of [space]. The space is a [room type] in a [style] style, with [key features]. Show it from [viewpoint] in [lighting], with a [mood] mood. Keep the lines clean and the image photo realistic. Reply with the image prompt only."
worksWith: [midjourney, gemini, chatgpt]
variables: [space, room type, style, key features, viewpoint, lighting, mood]
faq:
  - q: "What do I put in place of [space]?"
    a: "Write the space in a few words, for example 'a small living room'. The AI will build the visual around it."
  - q: "Can I use this prompt with a free AI image tool?"
    a: "Yes. It works with the free plans of Gemini and ChatGPT, and with Midjourney on a paid plan. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I describe the viewpoint?"
    a: "Replace [viewpoint] with a simple angle such as 'a wide corner view' or 'from the doorway'. One clear angle keeps the image natural."
---
## Summary

This prompt turns a short room description into an architectural visual. You give the space, the room type, the style, the key features, the viewpoint, the lighting and the mood. The AI returns a prompt that asks for clean lines and a photo realistic image, ready to send to an image tool.

## The prompt

```
Write an image prompt for an architectural visual of [space]. The space
is a [room type] in a [style] style, with [key features]. Show it from
[viewpoint] in [lighting], with a [mood] mood. Keep the lines clean and
the image photo realistic. Reply with the image prompt only.
```

## When to use

- You want to see a room idea before you buy furniture.
- You are planning a renovation and need a visual to share.
- You need a concept image for a client or a portfolio.
- You want to test a style in a room you already have.

## How to adapt

Replace [space] with the space, for example 'a small living room'. Replace [room type] with the room, for example 'living room'. Replace [style] with the style, for example 'modern Scandinavian'. Replace [key features] with the main items, for example 'a light wood floor, a grey sofa and large windows'. Replace [viewpoint] with the angle, for example 'a wide corner view'. Replace [lighting] with the light, for example 'soft daylight'. Replace [mood] with the feeling, for example 'calm and airy'.

## Example in

```
Write an image prompt for an architectural visual of a small living
room. The space is a living room in a modern Scandinavian style, with a
light wood floor, a grey sofa and large windows. Show it from a wide
corner view in soft daylight, with a calm and airy mood. Keep the lines
clean and the image photo realistic. Reply with the image prompt only.
```

## Example out

A photo realistic architectural visual of a small living room in a modern Scandinavian style. Light wood floor, a grey sofa and large windows, shown from a wide corner view in soft daylight. The mood is calm and airy, with clean lines and a tidy, lived in feel. Natural colours, sharp detail, no people, no text. A few plants and a soft rug make the room feel warm and lived in.

## Why it works

The prompt gives the model the facts an architect would give: room type, style, features, viewpoint, lighting and mood. A fixed viewpoint stops the model from inventing a strange angle. The photo realistic line and the clean lines line push the result toward a real room instead of a drawing.

## Variations

**Top down plan view.** Ask for a view from above that shows the room layout. Use this when you need to show how the furniture fits, not how it looks.

**Evening version.** Change the lighting to warm evening light with lamps on. Use this when you want to show how the room feels at night.

## When it fails

It fails when the key features list is too long, because the model drops some features or crowds the room. It also fails when the viewpoint is vague, such as "a nice angle". List at most five features and name the viewpoint plainly, like "wide corner view".

## Works with

Works with Midjourney, Gemini and ChatGPT.
