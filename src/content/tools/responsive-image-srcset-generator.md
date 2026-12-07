---
id: TLS-0129
title: Responsive Image Srcset Generator
slug: responsive-image-srcset-generator
description: Build responsive image code with srcset and sizes from your image address and widths, then copy the code or download it for your page.
category: web-development-tools
subcategory: ""
topics: [responsive, images, srcset, html, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: responsive-image-srcset-generator
faq:
  - q: "What does srcset do?"
    a: "Srcset gives the browser a list of the same image at different widths. The browser picks the size that fits the screen, so a phone loads a small file and a wide screen loads a large one."
  - q: "What widths should I type?"
    a: "Type the widths your layout really needs, for example 400, 800 and 1200. Three or four widths cover most pages. Very small widths below 100 and widths above 8000 are left out."
  - q: "What is the sizes value?"
    a: "Sizes tells the browser how wide the image shows on the page. The default says the image is full width on screens up to 600 pixels wide and 800 pixels wide on larger screens."
  - q: "Do I need a plain image address too?"
    a: "The code uses the address you type to build each size. The preview on the page shows the image at your widest size so you can check it looks right."
  - q: "Does the tool upload my image?"
    a: "No. The tool only builds the code in your browser. Your image stays where it already is, and nothing is sent anywhere."
---

A photo that looks sharp on a wide screen can be far too heavy for a phone. A phone on a slow link should load a small file, while a desktop should load a large one. Responsive images solve this with srcset, a list of the same image at different widths, so the browser picks the size that fits. This tool builds that code for you from your image address and the widths you type.

## Try next

- {{link:TLS-0099}}
- {{link:TLS-0127}}

## How to use

Type the address of your image, for example https://example.com/photo.jpg. Type the widths you want, split by commas, for example 400, 800, 1200. Type a short alt text that says what the image shows, and keep or change the sizes value. The code updates as you type, and the preview shows the image at your widest size. Press Try an example to fill in a sample image. Press Copy result to copy the code, or Download result to save it as a file. Press Clear to empty the fields and start again.

## The logic

Each width you type becomes one entry in the srcset list. The tool adds ?w= and the width to your image address, then adds the width with a w after it, for example photo.jpg?w=800 800w. Widths are sorted from small to large, repeats are dropped, and widths below 100 or above 8000 are left out. The sizes value tells the browser how wide the image shows, so it can pick the right entry before it loads anything. Alt text is kept in the code so screen readers can describe the image.

## Worked example

Take the image at https://example.com/photo.jpg, widths 400, 800 and 1200, alt text A photo, and the sizes value (max-width: 600px) 100vw, 800px. The tool builds this code:

```html
<img srcset="https://example.com/photo.jpg?w=400 400w, https://example.com/photo.jpg?w=800 800w, https://example.com/photo.jpg?w=1200 1200w" sizes="(max-width: 600px) 100vw, 800px" alt="A photo">
```

A phone that is 400 pixels wide picks the 400w entry, and a wide screen picks the 1200w entry. The widest image is 1200px, and the code is 1 line.

## What the result means

The code is one image tag you can paste into your page. The browser reads the sizes value, works out how wide the image will show, and loads the smallest entry that still looks sharp. The bars below the code show each width, so you can see at a glance how the sizes step up. If a width is missing from the list, check that it is a number between 100 and 8000 and that it is split from the others by a comma or a space.
