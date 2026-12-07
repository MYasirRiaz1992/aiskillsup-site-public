---
id: TLS-0010
title: Word Frequency Counter
slug: word-frequency-counter
description: "Find the most used words in your text, with a ranked table of the top 10 words and a bar chart of the top 5, free in your browser."
category: text-and-writing-utilities
subcategory: ""
topics: [writing, words, frequency, text, analysis]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: word-frequency-counter
faq:
  - q: "Does the tool treat The and the as the same word?"
    a: "Yes. All words are changed to lower case before counting, so The, THE and the all count as the word the."
  - q: "How does the tool handle punctuation?"
    a: "Punctuation is ignored. The words cat, cat. and cat, all count as the word cat, because the marks around the word are taken out first."
  - q: "How many words does the table show?"
    a: "The table shows the 10 most frequent words, ranked from most used to least used. The bar chart shows the top 5 words."
  - q: "What does the number of different words tell me?"
    a: "It tells you how varied your words are. A text with many different words uses rich language, while a text with few different words repeats the same words a lot."
  - q: "Does the tool save or send my text?"
    a: "No. The counts are worked out in your browser only, and your text never leaves your device."
---

Writers, teachers and SEO workers all want to know which words appear most in a text. A writer can spot a word they repeat too much, a teacher can see the key words in a student essay, and an SEO worker can check that a page uses its main keyword often enough. This tool counts every word and ranks the most used ones in a clear table, with a bar chart of the top 5.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0001}}

## How to use

Click in the text box and type, or paste text you already have. The counts update with every keystroke, so there is no button to press. The table below the box shows the 10 most frequent words with their counts, and the bar chart shows the top 5. The total words and the number of different words appear above the table. Press Clear text to empty the box and start again. Press Copy result to copy a short line with the most frequent words, which you can paste into your notes. Your text stays on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool first changes all the text to lower case, so The and the count as the same word. It then takes out punctuation, so cat, cat. and cat, all count as the word cat. The words are split on spaces and line breaks, and each word is counted. The list is then sorted by count, from most used to least used, with words that tie sorted in alphabetical order. The table shows the first 10 words from that sorted list, and the bar chart shows the first 5, with each bar sized to match its count.

## Worked example

Take the text, The cat sat on the mat. The cat slept. Paste it into the box and the tool shows 9 total words and 6 different words. The table shows the at the top with a count of 3, then cat with a count of 2, then sat, on, mat and slept, each with a count of 1. The bar chart shows the with the longest bar, because 3 is the biggest count. The word the wins even though it starts one sentence with a capital T, because the tool counts words without caring about capital letters.

## What the result means

The top words show what your text is really about, and they often include the main topic words. If a filler word like very or just sits at the top, you may be repeating it too much, so try cutting some of them out. If your main keyword is missing from the top 10, add it a few more times in a natural way. A high number of different words means varied language, while a low number means the text repeats the same words.
