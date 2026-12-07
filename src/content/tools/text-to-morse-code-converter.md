---
id: TLS-0035
title: Text to Morse Code Converter
slug: text-to-morse-code-converter
description: Turn any text into International Morse Code in your browser, free and instant. Paste your words and see the dots and dashes you can copy or download.
category: text-and-writing-utilities
subcategory: ""
topics: [text, morse, code, converter, communication]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: text-to-morse-code-converter
faq:
  - q: "What is Morse Code?"
    a: "Morse Code is a way to send letters and numbers with short and long signals, written as dots and dashes. It was used for telegraphs and radio, and it is still used by radio fans and learners today."
  - q: "How are words separated?"
    a: "Letters are separated by a single space, and words are separated by a slash with spaces around it, like ... --- ... for SOS. That keeps the word breaks clear."
  - q: "What happens to characters with no Morse code?"
    a: "They are skipped, and the tool tells you how many were skipped. Symbols like # or % have no standard Morse code, so they are left out of the result."
  - q: "Can I copy the Morse Code?"
    a: "Yes. Press Copy result to copy the dots and dashes, or Download result to save them as a text file, which you can paste into a message or a note."
  - q: "Does the tool save or send my text?"
    a: "No. The conversion runs in your browser only, and your text never leaves your device."
---

Morse Code sends letters and numbers with short and long signals, written as dots and dashes. It was the language of the telegraph and early radio, and it is still learned by radio fans, scouts and students today. This tool turns your text into Morse Code at once, right in your browser.

## Try next

- {{link:TLS-0001}}
- {{link:TLS-1250}}

## How to use

Click in the first box and type or paste your text. The Morse Code appears in the second box as you type. Letters are separated by spaces, and words are separated by a slash with spaces around it. Press Copy result to copy the code, or Download result to save it as a text file. Press Try an example to see the words Hello world turned into Morse Code. Press Clear to empty both boxes and start again. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

Each letter and digit has its own pattern of dots and dashes. The tool reads your text one character at a time, looks up the pattern, and joins the patterns with spaces. Words are joined with a slash so the word breaks stay clear. A character with no Morse code, such as # or %, is skipped, and the tool tells you how many characters were skipped. Common marks also have codes: a full stop is .-.-.-, a comma is --..--, a question mark is ..--.., an exclamation mark is -.-.--, and a slash is -..-.

| Letter | Code | Letter | Code |
| --- | --- | --- | --- |
| A | .- | N | -. |
| B | -... | O | --- |
| C | -.-. | P | .--. |
| D | -.. | Q | --.- |
| E | . | R | .-. |
| F | ..-. | S | ... |
| G | --. | T | `-` |
| H | .... | U | ..- |
| I | .. | V | ...- |
| J | .--- | W | .-- |
| K | -.- | X | -..- |
| L | .-.. | Y | -.-- |
| M | -- | Z | --.. |

| Digit | Code |
| --- | --- |
| 0 | ----- |
| 1 | .---- |
| 2 | ..--- |
| 3 | ...-- |
| 4 | ....- |
| 5 | ..... |
| 6 | -.... |
| 7 | --... |
| 8 | ---.. |
| 9 | ----. |

## Worked example

Take the word SOS. Paste it into the box and the tool shows ... --- ... The letter S is three dots, the letter O is three dashes, and the letter S is three dots again. Try the words Hello world next and check that the tool shows .... . .-.. .-.. --- / .-- --- .-. .-.. -.. The slash between the two groups marks the space between the words.

## What the result means

The dots and dashes are your text in Morse Code. Each group stands for one letter or digit, and the slash marks a space between words. If you read the groups back with the table above, you get your original text. A skipped character simply has no Morse code, so it leaves no group behind.
