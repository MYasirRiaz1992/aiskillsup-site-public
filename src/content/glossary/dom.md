---
id: GLS-0015
title: DOM
slug: dom
description: "The DOM is the browser's map of a web page as a tree of elements, which JavaScript can read and change. Learn how the DOM works and why scripts need it."
category: web
topics: [dom, web, javascript]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: DOM
shortDefinition: "The browser's map of a web page as a tree of elements, which JavaScript can read and change."
related: [front-end, spa, ssr, responsive-design]
faq:
  - q: "What does DOM stand for?"
    a: "Document Object Model. It is the model the browser builds from the HTML of a page."
  - q: "Can I change the DOM without JavaScript?"
    a: "No. The page itself is fixed HTML. JavaScript is the tool that reads and changes the DOM while the page is open."
---

## What it means

DOM stands for Document Object Model. When a browser loads a page, it reads the HTML and builds the DOM, a tree of elements that shows how the page is put together. The top of the tree is the whole document, and below it sit the head and body, then headings, paragraphs, pictures and buttons.

JavaScript uses the DOM to work with the page. A script can find an element, read its text, change its colour, hide it, or add a new one. When you click a button and a menu opens, a script changed the DOM to show the menu.

The DOM is a live copy, not the HTML file itself. Changing the DOM changes what you see on the screen, but it does not change the file on the server. If you reload the page, the browser builds the DOM again from the original HTML.

## Example

A page has a button that says Show answer. When you click it, a script finds the hidden answer in the DOM and changes it from hidden to shown. The page now shows the answer, even though the HTML file on the server never changed.

## Common confusion

People mix up the DOM with the HTML file. The HTML file is the text the browser reads. The DOM is the live tree the browser builds from that text, and JavaScript changes the tree, not the file.

## Learn more

To learn how scripts read and change a page, take {{link:CRS-0008}}.

## Related terms

- {{link:GLS-0011}}
- {{link:GLS-0016}}
- {{link:GLS-0017}}
- {{link:GLS-0014}}
