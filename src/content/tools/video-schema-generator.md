---
id: TLS-0078
title: Video Schema Generator
slug: video-schema-generator
description: Build VideoObject JSON-LD for a video page in your browser. Fill in the title, upload date, duration and video links, then copy the code.
category: seo-and-content-tools
subcategory: ""
topics: [seo, schema, video, json-ld, structured data]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: video-schema-generator
faq:
  - q: "What is VideoObject schema?"
    a: "VideoObject schema is a small block of JSON-LD code that tells search engines about a video. It names the title, description, upload date, duration, thumbnail and video file in a form search engines can read."
  - q: "How do I write the duration?"
    a: "Use the ISO 8601 form. PT2M30S means 2 minutes and 30 seconds, PT10M means 10 minutes and PT1H5M means 1 hour and 5 minutes. Type the value just like that in the duration field."
  - q: "What is the difference between the thumbnail URL and the content URL?"
    a: "The thumbnail URL points to the still image shown before the video plays. The content URL points to the video file itself. Both must be full web addresses."
  - q: "Does the tool check my live page?"
    a: "No. The tool builds JSON-LD from the fields you fill in. It does not check a live page, and it does not read any page on your site."
  - q: "Does the tool save or send my video details?"
    a: "No. The JSON-LD is built in your browser only, and your text never leaves your device."
---

A video page with plain text alone leaves search engines guessing about the title, the length and where the video file lives. VideoObject schema turns those same details into structured data, so search engines can read each part of it clearly. This tool builds that JSON-LD code for you from the fields you fill in. The JSON-LD is the output. The tool does not check a live page.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-0002}}

## How to use

Fill in the video name, a short description, the upload date, the duration in ISO 8601 form such as PT2M30S, the thumbnail URL and the content URL. The JSON-LD updates with every keystroke, so there is no button to press. The result tells you how many fields you filled in and how many lines the output has. Press Clear form to empty all the fields and start again. Press Copy result to copy the full JSON-LD, which you can paste into your page. Press Download result to save the code as a JSON file. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool builds a plain object with the context set to schema.org and the type set to VideoObject. The name and the content URL are always included, because a video needs both. The description, upload date, duration and thumbnail URL are added only when you fill them in. The duration is copied as typed, so type it in ISO 8601 form such as PT2M30S. The output is written with JSON.stringify using a 2 space indent, so the code is easy to read.

## Worked example

Take a short how to video called How to Make Tea. Fill in the name How to Make Tea, the description "A simple step by step guide to making a perfect cup of tea at home.", the upload date 2026-11-15, the duration PT2M30S, the thumbnail URL https://example.com/tea-thumb.jpg and the content URL https://example.com/tea-video.mp4. The tool builds JSON-LD with the @type VideoObject, the name How to Make Tea, the duration PT2M30S, the upload date 2026-11-15 and both URLs. All 6 fields are filled, and the output is ready to copy.

## What the result means

A ready result means the JSON-LD is complete and valid as text, and you can paste it into your page. A message that asks you to add a field means a required field is empty, so fill it in and the output will update. The name and the content URL are required, while the description, upload date, duration and thumbnail are optional but useful. The tool only builds the code. It does not promise that search engines will show a video rich result for your page, because that choice belongs to the search engine.
