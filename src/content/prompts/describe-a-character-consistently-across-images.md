---
id: PRM-0046
title: Describe a character consistently across images
slug: describe-a-character-consistently-across-images
description: "Keep one character looking the same in every image by describing the face, hair and outfit once, then placing them in a new scene."
category: image-and-video-generation
topics: [images, characters, consistency]
entities: [midjourney, gemini, chatgpt]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Write an image prompt that shows the same character in a new scene. The character is [character description] and always wears [clothing]. In this image the character is [action] in [setting]. Keep the face, hair and outfit exactly the same as the character description, and match the style [art style]. Reply with the image prompt only."
worksWith: [midjourney, gemini, chatgpt]
variables: [character description, clothing, action, setting, art style]
faq:
  - q: "What do I put in place of [character description]?"
    a: "Describe the face and hair in one sentence, for example 'a 10 year old girl with curly red hair and freckles'. Use the same words every time."
  - q: "Can I use this prompt with a free AI image tool?"
    a: "Yes. It works with the free plans of Gemini and ChatGPT, and with Midjourney on a paid plan. Paste the prompt, fill in the brackets, and send it."
  - q: "Why must I repeat the same description?"
    a: "Image tools do not remember your last image. The same words for the face, hair and outfit each time keep the character looking the same."
---
## Summary

This prompt keeps one character looking the same across many images. You describe the face, hair and outfit once, then say what the character is doing and where. The AI returns a prompt that repeats the character description exactly, so the face, hair and outfit stay the same in every new scene.

## The prompt

```
Write an image prompt that shows the same character in a new scene. The
character is [character description] and always wears [clothing]. In
this image the character is [action] in [setting]. Keep the face, hair
and outfit exactly the same as the character description, and match the
style [art style]. Reply with the image prompt only.
```

## When to use

- You are making a story with the same character in many images.
- You need a character to look the same in a comic or a book.
- You want a series of images for one person or mascot.
- You are testing a character design across different scenes.

## How to adapt

Replace [character description] with the face and hair, for example 'a 10 year old girl with curly red hair and freckles'. Replace [clothing] with the outfit, for example 'a blue denim jacket and yellow boots'. Replace [action] with what the character does, for example 'reading under a big tree'. Replace [setting] with the place, for example 'a sunny park'. Replace [art style] with the style, for example 'soft watercolour'.

## Example in

```
Write an image prompt that shows the same character in a new scene. The
character is a 10 year old girl with curly red hair and freckles and
always wears a blue denim jacket and yellow boots. In this image the
character is reading under a big tree in a sunny park. Keep the face,
hair and outfit exactly the same as the character description, and match
the style soft watercolour. Reply with the image prompt only.
```

## Example out

A soft watercolour image of a 10 year old girl with curly red hair and freckles, wearing a blue denim jacket and yellow boots. She sits reading under a big tree in a sunny park, a book open on her lap. Her face, hair and outfit match the character description exactly. Gentle light, green grass, warm and quiet mood. No text in the image.

## Why it works

The prompt repeats the fixed traits, face, hair and outfit, and then changes only the action and the setting. That split tells the model what must stay the same and what may change. The art style line keeps the look steady across pictures in a series.

## Variations

**Close portrait.** Ask for a head and shoulders portrait in the same style. Use this when you need a profile picture or a cover that shows the face clearly.

**New outfit, same face.** Keep the face and hair but change the clothing for a new scene. Use this when the story moves to a new season or a new place.

## When it fails

It fails when the character description is vague, such as "a girl", because each new image will invent a different girl. It also fails when the setting asks for too much, like a crowd, which pulls attention from the character. Write the description once in full detail and reuse it word for word.

## Works with

Works with Midjourney, Gemini and ChatGPT.
