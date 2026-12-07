---
id: PRM-0044
title: Write a prompt for a YouTube thumbnail
slug: write-a-prompt-for-a-youtube-thumbnail
description: "Turn a video idea into a thumbnail prompt that gives you a bold high contrast image with clear text, easy to read at small size."
category: image-and-video-generation
topics: [images, thumbnails, youtube]
entities: [midjourney, gemini, chatgpt]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write an image prompt for a YouTube thumbnail about [video topic]. The thumbnail should show [main subject] with a bold [main colour] background, large readable text that says [thumbnail text], and one clear emotion on the face if a person is shown. Keep it simple, high contrast and easy to read at small size. Reply with the image prompt only."
worksWith: [midjourney, gemini, chatgpt]
variables: [video topic, main subject, main colour, thumbnail text]
faq:
  - q: "What do I put in place of [video topic]?"
    a: "Write what the video is about in a few words, for example 'how to bake sourdough bread at home'. The thumbnail will match the video."
  - q: "Can I use this prompt with a free AI image tool?"
    a: "Yes. It works with the free plans of Gemini and ChatGPT, and with Midjourney on a paid plan. Paste the prompt, fill in the brackets, and send it."
  - q: "How long should the thumbnail text be?"
    a: "Keep [thumbnail text] to 3 words or fewer, for example 'EASY SOURDOUGH'. Short text stays readable when the thumbnail is small."
---
## Summary

This prompt turns a video idea into a thumbnail prompt. You give the video topic, the main subject, the background colour and the short text for the image. The AI returns a prompt that asks for a bold high contrast thumbnail with large readable text, easy to read at small size on YouTube.

## The prompt

```
Write an image prompt for a YouTube thumbnail about [video topic]. The
thumbnail should show [main subject] with a bold [main colour]
background, large readable text that says [thumbnail text], and one
clear emotion on the face if a person is shown. Keep it simple, high
contrast and easy to read at small size. Reply with the image prompt
only.
```

## When to use

- You are about to publish a video and need a thumbnail.
- You want a thumbnail that stands out in search results.
- You need the same bold style for every video in a series.
- You want to test thumbnail ideas before you design one.

## How to adapt

Replace [video topic] with what the video is about, for example 'how to bake sourdough bread at home'. Replace [main subject] with what to show, for example 'a golden loaf of bread on a wooden board'. Replace [main colour] with one bold colour, for example 'warm orange'. Replace [thumbnail text] with 3 words or fewer, for example 'EASY SOURDOUGH'.

## Example in

```
Write an image prompt for a YouTube thumbnail about how to bake
sourdough bread at home. The thumbnail should show a golden loaf of
bread on a wooden board with a bold warm orange background, large
readable text that says EASY SOURDOUGH, and one clear emotion on the
face if a person is shown. Keep it simple, high contrast and easy to
read at small size. Reply with the image prompt only.
```

## Example out

A bold YouTube thumbnail about baking sourdough bread at home. A golden loaf of bread on a wooden board fills the centre, on a warm orange background. Large white text reads EASY SOURDOUGH across the top. A happy baker smiles beside the loaf. High contrast, simple shapes, no clutter. Easy to read at small size, bright, warm and inviting to viewers.

## Why it works

A thumbnail is read in a second, so the prompt asks for only three things: one subject, one bold colour and one short line of text. The model keeps the picture simple because the prompt bans clutter. The line about small size forces large shapes and large text, which is what survives on a phone screen.

## Variations

**Face first.** Ask for a large face with a clear emotion as the main subject. Use this when the video is about a person or a reaction and the face will pull the click.

**No text version.** Drop the thumbnail text and ask for the subject alone. Use this when the video title already says it all and the picture must do the talking.

## When it fails

It fails when the text is too long, because long words shrink and blur at small size. It also fails when the subject and the background share the same colour, so the subject sinks into the background. Keep the text under four words and pick a background colour that contrasts with the subject.

## Works with

Works with Midjourney, Gemini and ChatGPT.
