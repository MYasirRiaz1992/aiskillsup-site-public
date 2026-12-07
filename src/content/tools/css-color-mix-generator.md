---
id: TLS-1449
title: CSS Color Mix Generator
slug: css-color-mix-generator
description: "Mix two colours and get the CSS color-mix() code plus the result colour. Pick the colours and the share, and the mix is computed in your browser."
category: web-development-tools
topics: [css, color mix, colour, color-mix, css generator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-color-mix-generator
faq:
  - q: "What is CSS color-mix()?"
    a: "color-mix() is a CSS function that blends two colours. You name the colour space, the two colours and the share of the first colour, and the browser works out the mixed colour."
  - q: "What does the percent mean in this tool?"
    a: "The percent is the share of the first colour in the mix. At 50 percent the two colours count the same. At 100 percent you get the first colour, and at 0 percent you get the second colour."
  - q: "What colour space does the tool use?"
    a: "The tool builds color-mix(in srgb, ...) and mixes the red, green and blue channels in that space. The result hex code matches that mix."
  - q: "Does the mix happen on a server?"
    a: "No. The mix is computed in your browser only. Nothing you type is sent anywhere."
  - q: "Can I use the result in my style sheet?"
    a: "Yes. Copy the color-mix() code from the result and paste it where a colour goes in CSS, or use the result hex code if you want a fixed colour."
---

Mixing colours by hand is slow, and guessing the result is hard. CSS color-mix() does the blend for you: you name two colours and how much of the first colour to use, and the browser works out the colour in between. This generator builds the color-mix() code and shows the result as a hex code, so you can use it straight away in your style sheet or copy the code as it is.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-1441}}

## How to use

Pick the first colour with the colour picker, or type its hex code in the box under it. Do the same for the second colour. Enter the share of the first colour in percent, from 0 to 100. Press Mix colours and read the mixed colour and the CSS code under the buttons. Press Try an example to mix red and blue at 50 percent, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

A colour is made of three channels: red, green and blue, each from 0 to 255. The tool reads both hex codes into those three numbers. It then blends each channel on its own: the mixed channel is the first colour channel times the share, plus the second colour channel times the rest. At 50 percent, each channel is the plain average of the two. The three mixed channels are then written back as a hex code, and the color-mix() code is built from the two input colours and the percent you chose.

## Worked example

Mix red, which is #FF0000, and blue, which is #0000FF, at 50 percent. The red channel is 255 times 0.5 plus 0 times 0.5, which is 128 after rounding. The green channel is 0. The blue channel is 0 times 0.5 plus 255 times 0.5, which is 128 after rounding. The mixed colour is therefore #800080, a purple. The CSS code is color-mix(in srgb, #FF0000 50%, #0000FF). Move the percent to 75 and the mix leans toward red; move it to 25 and it leans toward blue.

## What the result means

The result gives you two things: the mixed colour as a hex code, and the color-mix() code that makes it. The hex code is the fixed colour you get from that mix, and the color-mix() code is the live CSS that asks the browser to do the same blend. Use the hex code when you want one fixed colour, and use the color-mix() code when you want the mix to stay clear in your style sheet and easy to change later.
