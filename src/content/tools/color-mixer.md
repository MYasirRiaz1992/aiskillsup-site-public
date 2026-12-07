---
id: TLS-1460
title: Color Mixer
slug: color-mixer
description: "Mix any two colours and set the mix percent with a slider. Red and blue at 50 percent make purple, and you can copy the hex code."
category: image-and-design-utilities
topics: [color mixer, mix colours, blend colours, hex colour, colour tool]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: color-mixer
faq:
  - q: "How does the Color Mixer work?"
    a: "Pick two colours and set the mix percent with the slider. The slider sets how much of the second colour goes into the mix, and the tool shows the mixed colour and its hex code."
  - q: "What colour do red and blue make at 50 percent?"
    a: "Red #FF0000 and blue #0000FF at 50 percent make #800080, which is purple. Each channel is halfway between the two colours."
  - q: "What does the mix percent mean?"
    a: "The mix percent is the share of the second colour. At 0 percent you get the first colour, at 100 percent you get the second colour, and at 50 percent you get an even mix of both."
  - q: "What is a hex code?"
    a: "A hex code is a six digit code that names a colour, such as #FF0000 for red. The first two digits name the red part, the next two name the green part, and the last two name the blue part."
  - q: "Can I copy the mixed colour?"
    a: "Yes. Press Copy result to copy the summary with the hex code, or Download result to save it as a text file."
---

The Color Mixer blends any two colours into one new colour. Pick the two colours, move the slider to set how much of the second colour goes in, and the tool shows the mixed colour with its hex code. Designers use mixing to build colour palettes, to soften a strong colour, or to find the exact shade between two brand colours. The tool runs fully in your browser and needs no sign up.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Pick the first colour and the second colour with the colour boxes. Move the slider to set the mix percent, which is the share of the second colour. Press Mix colours and read the result under the buttons. The mixed colour shows in the preview box with its hex code. Press Try an example to mix red and blue at 50 percent, or press Clear to start again. Press Copy result to copy the summary, or Download result to save it as a text file.

## The logic

Every colour has a red, a green and a blue value, and each value runs from 0 to 255. To mix two colours, the tool blends each channel on its own. With a mix percent of 50, each channel is halfway between the two colours. Red #FF0000 has the values 255, 0 and 0, and blue #0000FF has the values 0, 0 and 255. Halfway gives 128, 0 and 128, which is the hex code #800080, purple. At 0 percent you get the first colour, at 100 percent you get the second colour, and any value in between gives a shade closer to one side.

## Worked example

Mix red #FF0000 and blue #0000FF at 50 percent. Press Try an example and the tool sets those colours for you. The red channel goes from 255 to 128, the green channel stays at 0, and the blue channel goes from 255 to 128. The answer is #800080, which is purple. Move the slider to 25 percent and the mix is closer to red, with the hex code #BF0040. Move it to 75 percent and the mix is closer to blue, with the hex code #4000BF.

## What the result means

The result is the colour you get by blending your two colours at the mix percent you picked. The hex code is the name of that colour, and you can use it in a website, a design tool, or a document. A low percent gives a colour close to the first colour, a high percent gives a colour close to the second colour, and 50 percent gives an even blend. Try small steps on the slider to find the exact shade you want.
