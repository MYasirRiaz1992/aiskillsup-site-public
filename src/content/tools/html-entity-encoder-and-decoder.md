---
id: TLS-0098
title: HTML Entity Encoder and Decoder
slug: html-entity-encoder-and-decoder
description: Turn special characters into HTML entities, or turn entities back into plain text. It runs in your browser only, and nothing you paste is sent anywhere.
category: web-development-tools
subcategory: ""
topics: [html, entities, encoding, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: html-entity-encoder-and-decoder
faq:
  - q: "What is an HTML entity?"
    a: "An HTML entity is a short code that stands for a character, such as &amp; for the ampersand sign. Browsers show the character, but the code itself never starts a tag or breaks the page."
  - q: "When should I encode text?"
    a: "Encode text when you want to show code or special characters on a page without the browser reading them as markup. For example, to show a less than sign as plain text, encode it to &lt;."
  - q: "When should I decode text?"
    a: "Decode text when you copy HTML source that is full of entity codes and you want the plain characters back, for example to read the text or to paste it into an editor."
  - q: "Which entities does the tool handle?"
    a: "It encodes the ampersand, less than, greater than, quote and apostrophe signs, plus any character outside plain English text, into a numeric code. It decodes named entities such as &amp;, &lt;, &gt;, &quot;, &apos;, &nbsp; and &copy;, plus numeric codes such as &#65; and &#x41;."
  - q: "Does the tool save or send my text?"
    a: "No. The conversion happens in your browser only. Nothing you paste is sent anywhere or saved to a server."
---

Some characters have a special job in HTML. A less than sign starts a tag, and an ampersand starts an entity, so showing them as plain text needs a safe code instead. This tool turns special characters into those safe codes, and it can also turn the codes back into plain text when you need to read them.

## Try next

- {{link:TLS-0092}}
- {{link:TLS-0027}}

## How to use

Pick Encode or Decode from the mode list, then paste your text into the top box. The result appears in the box below at once, with no button to press. The character counts show how many characters the text had before and after conversion. Press Copy result to copy the result, which you can paste into your page or editor. Press Download result to save it as a text file. If the box is empty, the tool shows a plain message that asks you to paste some text, instead of failing. Your text stays on your own device the whole time, because the tool runs in your browser only and nothing is sent anywhere.

## The logic

Encoding reads the text one character at a time. The ampersand becomes &amp;, less than becomes &lt;, greater than becomes &gt;, a double quote becomes &quot;, and an apostrophe becomes &apos;. Any character outside plain English text, such as an accented letter, becomes a numeric code with its character number. Decoding works the other way: it reads each entity code in one pass and swaps it for the plain character, so a code that holds an ampersand is never read twice. Named codes and numeric codes, in decimal or in hex, are all handled the same way.

## Worked example

Pick Encode and paste this text into the box:

```
<b>Hi & bye</b>
```

The tool gives back exactly this:

```
&lt;b&gt;Hi &amp; bye&lt;/b&gt;
```

Each less than and greater than sign becomes its entity code, and the ampersand becomes &amp;. The letters and spaces stay the same. Paste that result back with Decode picked, and the tool gives back the plain text you started with. The character count goes from 15 characters before to 31 characters after, and the bars show that change.

## What the result means

An encoded result with entity codes means the text is safe to paste into an HTML page, because no character in it can start a tag by mistake. A decoded result with plain characters means the text is ready to read or to edit. If the result still shows an entity code after decoding, that code is not one of the named or numeric forms the tool knows, so check its spelling. If the tool shows the message asking you to paste some text, the box is empty, so paste your text and try again.
