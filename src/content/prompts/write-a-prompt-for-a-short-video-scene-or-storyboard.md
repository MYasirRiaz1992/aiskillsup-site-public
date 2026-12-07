---
id: PRM-0045
title: Write a prompt for a short video scene or storyboard
slug: write-a-prompt-for-a-short-video-scene-or-storyboard
description: "Describe one short scene and get a video prompt with the setting, action, camera move, light and mood, ready to send to a video tool."
category: image-and-video-generation
topics: [video, storyboards, scenes]
entities: [midjourney, gemini, chatgpt]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write a video prompt for a short scene about [scene topic]. The scene lasts [length] seconds and shows [what happens]. The camera moves [camera movement], the lighting is [lighting], and the mood is [mood]. Describe the setting, the action and the sound in order. Reply with the video prompt only."
worksWith: [midjourney, gemini, chatgpt]
variables: [scene topic, length, what happens, camera movement, lighting, mood]
faq:
  - q: "What do I put in place of [scene topic]?"
    a: "Write the scene in a few words, for example 'a morning coffee ritual'. The AI will build the setting and action around it."
  - q: "Can I use this prompt with a free AI video tool?"
    a: "Yes. It works with the free plans of Gemini and ChatGPT, and with Midjourney on a paid plan. Paste the prompt, fill in the brackets, and send it."
  - q: "How do I describe the camera movement?"
    a: "Replace [camera movement] with a simple move such as 'slow push in', 'static shot' or 'gentle pan left'. One move per scene works best."
---
## Summary

This prompt turns a short scene idea into a full video prompt. You give the topic, the length, what happens, the camera move, the lighting and the mood. The AI returns a prompt that describes the setting, the action and the sound in order, ready to send to a video tool.

## The prompt

```
Write a video prompt for a short scene about [scene topic]. The scene
lasts [length] seconds and shows [what happens]. The camera moves
[camera movement], the lighting is [lighting], and the mood is [mood].
Describe the setting, the action and the sound in order. Reply with the
video prompt only.
```

## When to use

- You want to make a short video but do not know how to describe it.
- You are planning a scene for a video or an advert.
- You need a storyboard line for each scene in a video.
- You want to test a video idea before you film it.

## How to adapt

Replace [scene topic] with the scene, for example 'a morning coffee ritual'. Replace [length] with the seconds, for example 8. Replace [what happens] with the action, for example 'a hand pours coffee into a cup as steam rises'. Replace [camera movement] with one move, for example 'slow push in'. Replace [lighting] with the light, for example 'soft morning light'. Replace [mood] with the feeling, for example 'calm and warm'.

## Example in

```
Write a video prompt for a short scene about a morning coffee ritual.
The scene lasts 8 seconds and shows a hand pouring coffee into a cup as
steam rises. The camera moves slow push in, the lighting is soft morning
light, and the mood is calm and warm. Describe the setting, the action
and the sound in order. Reply with the video prompt only.
```

## Example out

An 8 second video of a morning coffee ritual. A quiet kitchen in soft morning light. A hand pours coffee into a white cup as steam rises slowly. The camera pushes in gently, close on the cup. Warm calm mood, soft sounds of pouring coffee and a quiet room. No music, no text on screen, no fast cuts, just the quiet ritual.

## Why it works

The prompt lists the scene in the order a camera sees it: setting, action and sound. The model gets one action, one camera move and one mood, so the scene stays focused. The fixed length stops the model from adding extra shots that would not fit in the time.

## Variations

**Two shots.** Ask for two short shots that cut from wide to close. Use this when one shot feels flat and you need a change of view to hold the viewer.

**Silent version.** Drop the sound and ask for a purely visual scene. Use this when music will be added later and the sound must not clash with it.

## When it fails

It fails when the action is too big for the length, like a full chase in eight seconds. It also fails when the camera move and the mood disagree, such as a fast pan in a calm scene. Keep one action per scene and match the camera speed to the mood.

## Works with

Works with Midjourney, Gemini and ChatGPT.
