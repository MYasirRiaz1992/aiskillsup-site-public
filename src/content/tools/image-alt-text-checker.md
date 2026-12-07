---
id: TLS-0059
title: Image Alt Text Checker
slug: image-alt-text-checker
description: Check the alt text of images in pasted HTML in your browser, free and instant. See which images have alt text and which ones are missing it.
category: seo-and-content-tools
subcategory: ""
topics: [seo, images, alt text, html, accessibility]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: image-alt-text-checker
faq:
  - q: "What is alt text?"
    a: "Alt text is a short description of an image, written in the alt attribute of the image tag. Screen readers read it aloud, and search engines use it to understand the image."
  - q: "What does this tool check?"
    a: "It reads the image tags in the HTML you paste and lists each one as present, missing or empty, based on whether it has alt text that is not blank."
  - q: "What is the difference between missing and empty alt text?"
    a: "Missing means the image tag has no alt attribute at all. Empty means the alt attribute is there but has no text in it. Both need a fix unless the image is only decoration."
  - q: "How should I write good alt text?"
    a: "Write a short plain sentence that says what the image shows, such as a cat sitting in the sun. Keep it under about 125 characters and skip words like image of."
  - q: "Does the tool save or send my HTML?"
    a: "No. The checks are worked out in your browser only, and your text never leaves your device."
---

Alt text is the short description that sits behind an image on a page. People who cannot see the image hear the alt text read aloud by a screen reader, and search engines read it to understand what the image shows. Images without alt text leave those readers with nothing, so every image that carries meaning should have a short clear description. This tool reads the image tags in the HTML you paste and lists which images have alt text and which ones do not. It checks the pasted HTML only, not a live page.

## Try next

- {{link:TLS-0005}}
- {{link:TLS-0010}}

## How to use

Click in the text box and paste HTML with img tags. The results update with every keystroke, so there is no button to press. The tool shows the total number of images found, how many have alt text, and how many are missing it, and lists each image with its file name and its alt text status. Press Clear HTML to empty the box and start again. Press Copy result to copy a short line with the totals, which you can paste into a form or a message. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool reads the pasted HTML and pulls out every img tag. For each image it looks for the src attribute and the alt attribute. If the alt attribute is there and has text in it, the image is marked as present. If the alt attribute is there but has no text, the image is marked as empty. If there is no alt attribute at all, the image is marked as missing. The totals add up the images in each group, and the bar chart shows how many images fall in each group. Long file names are shortened in the list so they fit on a phone screen.

## Worked example

Take HTML with three images: one called cat.jpg with the alt text A cat sitting in the sun, one called dog.jpg with no alt attribute, and one called bird.jpg with an empty alt attribute. Paste it into the box and the tool shows 3 images found, 1 with alt text, 1 missing alt text and 1 empty alt text. The cat image is marked present, the dog image is marked missing, and the bird image is marked empty. Add alt text to the dog image, such as A dog running in the park, and the totals change to 2 with alt text and 1 missing.

## What the result means

A result where every image has alt text means readers who use a screen reader and search engines can both understand your images. A missing result means you should add an alt attribute with a short description of the image. An empty result means you should either write a description, or leave it empty on purpose only if the image is pure decoration that adds no meaning to the page.
