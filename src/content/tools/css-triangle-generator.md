---
id: TLS-0118
title: CSS Triangle Generator
slug: css-triangle-generator
description: Make a CSS triangle with the border trick in seconds. Pick a direction, set the size and color, then copy the ready CSS for your page.
category: web-development-tools
subcategory: ""
topics: [css, triangle, borders, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-triangle-generator
faq:
  - q: "What does the CSS triangle generator do?"
    a: "It builds the CSS for a triangle made with borders. You pick a direction, a width, a height and a color, and the tool gives you the ready code to paste into your style sheet."
  - q: "How does a border make a triangle?"
    a: "A box with zero width and zero height has no area of its own, so only its borders show. When three borders are clear and one border has a color, the colored border shows as a triangle shape."
  - q: "What do width and height change?"
    a: "Width sets how wide the base of the triangle is, and height sets how tall it is. For a triangle that points up or down, the side borders are each half the width. For one that points left or right, the top and bottom borders are each half the height."
  - q: "Can I use the triangle for an arrow or a pointer?"
    a: "Yes. Small triangles are often used as arrows on menus, tooltips and dropdowns. Set a small size, pick the direction the arrow should point, and place the element where you need it."
  - q: "Does the tool save or send my choices?"
    a: "No. The CSS is built in your browser only. Nothing you type is sent anywhere or saved to a server."
---

A CSS triangle is a handy trick for arrows, pointers and small shapes on a page. It uses no image file and no extra code. The shape comes from the borders of a box with no width and no height, and this tool builds that CSS for you in seconds.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0001}}

## How to use

Pick a direction from the list: up, down, left or right. Type a width and a height in pixels. Pick a color with the color picker or type a hex code. The preview shows the triangle at once, and the CSS appears in the box below. Press Copy result to copy the CSS, or Download result to save it as a text file. Press Try an example to fill in a triangle that points up, 100 pixels wide and 100 pixels tall, in blue. Press Clear to start again. If a size is missing or out of range, or the color is not a hex code, the tool shows a plain message that tells you what to fix.

## The logic

The triangle is a box with width zero and height zero. Three of its borders are clear, and the border on the side the triangle points away from has a color. For a triangle that points up, the left and right borders are clear and each is half the width, while the bottom border has the color and the full height. For a triangle that points down, the top border has the color instead. For a triangle that points left, the top and bottom borders are clear and each is half the height, while the right border has the color and the full width. For a triangle that points right, the left border has the color instead. The bars below the output compare the width and the height.

## Worked example

Set the direction to up, the width to 100, the height to 100, and the color to #2563eb. The tool gives back exactly this:

```
.triangle {
  width: 0;
  height: 0;
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
  border-bottom: 100px solid #2563eb;
}
```

The width and height are both zero, so the box itself takes no space. The left and right borders are each 50 pixels, which is half of 100, and they are clear. The bottom border is 100 pixels tall and blue, so it shows as a triangle that points up.

## What the result means

The CSS in the output box is ready to paste into your style sheet. Add it to an element with the class triangle, and the shape will show on your page. If the triangle points the wrong way, change the direction and copy the new CSS. If it looks too big or too small, change the width or height and check the preview again. If the tool shows a message instead of CSS, fix the size or the color it names and try again.
