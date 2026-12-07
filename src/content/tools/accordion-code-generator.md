---
id: TLS-0133
title: Accordion Code Generator
slug: accordion-code-generator
description: Build accordion HTML and CSS from the sections you type, preview it live on the page, then copy the code or download it.
category: web-development-tools
subcategory: ""
topics: [html, css, accordion, layout, web]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: accordion-code-generator
faq:
  - q: "What is an accordion?"
    a: "An accordion is a list of titles that open one at a time to show more text. It is used for FAQs, so a long list of answers fits on one short page."
  - q: "How do I type my sections?"
    a: "Type one section per line, as Title | Body text. The title goes before the upright line, and the body text goes after it."
  - q: "How many sections can I add?"
    a: "Up to 10 sections. Lines with no title are skipped, and a line with a title but no body text still gets a section with an empty body."
  - q: "Does the accordion need JavaScript?"
    a: "No. The code uses the details and summary tags, which open and close in the browser on their own. The CSS only sets the borders and spacing."
  - q: "Does the tool save my text?"
    a: "No. The code is built in your browser only, and your sections never leave your device."
---

A long FAQ page can feel endless when every answer shows at once. An accordion keeps the page short by showing only the titles, and each title opens to show its answer when the reader clicks it. This tool builds accordion HTML and CSS from the sections you type, and shows a live preview you can open and close.

## Try next

- {{link:TLS-0099}}
- {{link:TLS-0128}}

## How to use

Type your sections in the box, one per line, in the form Title | Body text. The title goes before the upright line and the body text goes after it. The preview and the code update as you type. Press Try an example to fill in two sample sections. Press Copy result to copy the code, or Download result to save it as a file. Press Clear to empty the box and start again.

## The logic

The tool reads the box one line at a time and splits each line at the first upright line. The part before it is the title and the part after it is the body text. Each section becomes a details block with a summary for the title and a paragraph for the body. The details and summary tags open and close in the browser on their own, so no script is needed. The CSS adds a border around each block, space below it, and padding inside the title and the body text.

## Worked example

Type these two lines:

```
What is AI? | AI is software that can learn from data.
How do I start? | Start with one small project and learn as you build.
```

The tool builds 2 sections and 24 lines of code:

```html
<div class="accordion">
  <details>
    <summary>What is AI?</summary>
    <p>AI is software that can learn from data.</p>
  </details>
  <details>
    <summary>How do I start?</summary>
    <p>Start with one small project and learn as you build.</p>
  </details>
</div>
```

```css
.accordion details {
  border: 1px solid #ccc;
  margin-bottom: 8px;
}
.accordion summary {
  cursor: pointer;
  padding: 12px;
  font-weight: 700;
}
.accordion p {
  padding: 0 12px 12px;
  margin: 0;
}
```

Click a title in the preview and its answer opens below it.

## What the result means

The code is one HTML block and one CSS block you can paste into your page. The HTML holds all your sections, and the CSS sets how they look. A reader clicks a title to open it and clicks it again to close it, and each section works on its own. The bars below the code show each section and the lines of code. If a section is missing, check that its line has a title before the upright line.
