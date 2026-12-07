---
id: TLS-1450
title: CSS Container Query Generator
slug: css-container-query-generator
description: "Build a CSS container query snippet from a container name and a size. Enter the name, the minimum width and the rules, then copy the snippet."
category: web-development-tools
topics: [css, container query, responsive design, css generator, container]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: css-container-query-generator
faq:
  - q: "What is a container query?"
    a: "A container query is a CSS rule that applies when a container, not the whole screen, reaches a size. It lets a card or a block change its own layout based on the space it has."
  - q: "How is a container query different from a media query?"
    a: "A media query looks at the screen width. A container query looks at the width of a named container, so the same card can look different in a wide sidebar and in a narrow column."
  - q: "Do I need to set up the container first?"
    a: "Yes. The element you query needs container-type set in CSS, for example container-type: inline-size, and a container-name that matches the name in the query."
  - q: "What can I put inside the query?"
    a: "You can put any CSS rules that style the content inside the container, for example a larger font size, a different layout or a change of colour."
  - q: "Does this tool send my CSS anywhere?"
    a: "No. The snippet is built in your browser only, from the name, size and rules you type."
---

A container query lets a block of content change its style based on the space it has, not the size of the whole screen. That is useful for cards and widgets that appear in different places on a page: the same card can show a compact layout in a narrow column and a wider layout in a main column. This generator builds the query snippet for you, so you only need the container name, the minimum width and the rules you want inside.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-1440}}

## How to use

Enter the container name, for example card. Enter the minimum width in pixels. Type the CSS rules you want inside the query, one per line, for example font-size: 1.25rem; Press Build container query and read the snippet under the buttons. Press Try an example to build the worked example, or press Clear to start again. Press Copy result to copy the snippet, or Download result to save it as a text file.

## The logic

The tool checks the container name first: it must start with a letter and hold only letters, numbers, hyphens and underscores, so the CSS stays valid. It checks that the minimum width is above zero. It then builds the snippet in a fixed template: the line @container, the name, the size in brackets as (min-width: 400px), then your rules inside curly brackets, each on its own line. The output is plain text, so you can paste it into any style sheet. The tool does not check your rules for you, so keep them as plain CSS declarations.

## Worked example

Use the container name card and a minimum width of 400 pixels, with the rule font-size: 1.25rem; The tool builds this snippet: @container card (min-width: 400px), then the rule font-size: 1.25rem; inside curly brackets. That means when the card container is at least 400 pixels wide, the text inside it uses a font size of 1.25rem. Change the width to 600 and the rule only applies once the container reaches 600 pixels.

## What the result means

The result is a ready to paste CSS snippet. The first line names the container and the size that turns the rules on. The lines inside the curly brackets are the styles that apply once the container reaches that size. Before the size is reached, those styles do not apply. Paste the snippet into your style sheet, and make sure the container element has container-type and the same container-name, or the query will not run.
