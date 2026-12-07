---
id: TLS-0234
title: ROT13 Encoder
slug: rot13-encoder
description: "Turn text into ROT13 code, or turn ROT13 code back into plain text. Encoding and decoding are the same step, all in your browser."
category: web-development-tools
subcategory: ""
topics: [rot13, cipher, encoder, code, letters]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: rot13-encoder
faq:
  - q: "What is ROT13?"
    a: "ROT13 is a simple cipher that moves each letter 13 places forward in the alphabet. A becomes N, B becomes O, and so on. It is often used to hide spoilers or puzzle answers."
  - q: "How do I decode ROT13 text?"
    a: "Run the same step again. Because 13 is half of 26, moving a letter 13 places twice brings it back to where it started, so the same button both encodes and decodes."
  - q: "What happens to spaces and numbers?"
    a: "They stay the same. Only letters move. Capital letters stay capital, and small letters stay small."
  - q: "Is ROT13 safe for real secrets?"
    a: "No. It is an old simple cipher for fun and learning, not for keeping real secrets safe. Anyone can reverse it in seconds."
  - q: "What do the bars under the result show?"
    a: "They show the most common letters in the result and how often each one appears. The longest bar is the letter that appears most often."
---

ROT13 is a simple cipher that moves each letter 13 places forward in the alphabet. Because 13 is half of 26, running it a second time brings every letter back to where it started, so the same step both encodes and decodes. It is an old simple cipher for fun and learning, not for keeping real secrets safe.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Type your text and press Run ROT13. To decode, paste ROT13 text and press the same button. Press Try an example to run ROT13 on the word hello. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again. Pressing Enter while the Run button is active runs the tool, and Escape clears everything.

## The logic

Each letter moves 13 places forward: a becomes n, b becomes o, and n wraps back to a. Capital letters stay capital, small letters stay small, and spaces, numbers and punctuation stay exactly the same. Run the step again on the output and each letter moves 13 more places, which is 26 in total, so it lands back on the original letter. The bars under the result count the letters in the output, so you can see which letters appear most often.

## Worked example

Press Try an example. The tool runs ROT13 on the word hello, and the result is uryyb. Each letter moves 13 places: h becomes u, e becomes r, l becomes y, and o becomes b. Run ROT13 on uryyb and the result is hello again.

## What the result means

The result is your text with every letter moved 13 places. If the text looks like nonsense letters, the step worked. The letter bars show the most common letters in the output. ROT13 is easy to reverse, so use it for puzzles, jokes and hiding spoilers, not for private messages.
