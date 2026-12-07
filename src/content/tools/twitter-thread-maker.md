---
id: TLS-1503
title: Twitter Thread Maker
slug: twitter-thread-maker
description: "Split long text into short tweets of 280 characters. Paste your text, set the limit, and get numbered tweets with a count for each part."
category: seo-and-content-tools
topics: [twitter, thread, tweets, social media, writing]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: twitter-thread-maker
faq:
  - q: "How many characters can one tweet hold?"
    a: "One tweet can hold 280 characters. The tool splits your text so no tweet goes past the limit you set."
  - q: "Does the tool cut words in half?"
    a: "No. The tool keeps whole words together when it can. A single word longer than the limit is the only case where a word is split."
  - q: "Can I change the limit from 280?"
    a: "Yes. You can set any limit from 10 to 280 characters. A lower limit gives you more tweets with shorter text in each one."
  - q: "What does the chart show?"
    a: "The chart shows the length of each tweet as a bar, so you can see at a glance which tweets are full and which have room left."
  - q: "How do I post the thread?"
    a: "Copy the result, then paste each numbered tweet into Twitter in order. The numbers show you the right order for the thread."
---

A tweet can hold only 280 characters, so a long idea needs more than one tweet. This free Twitter thread maker splits your text into numbered tweets that each fit the limit. You paste your text, the tool does the split, and you post the tweets in order.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Paste your text into the box and keep the limit at 280, or set a lower limit if you want shorter tweets. Press Split into tweets and the tool shows each tweet with its number and character count. A chart below the result shows how full each tweet is. Press Try an example to see a sample split. Press Clear to start again, Copy result to copy the thread, or Download result to save it as a text file.

## The logic

The tool first cleans up extra spaces, then reads your text word by word. It adds words to the current tweet until the next word would go past the limit, then it starts a new tweet. Whole words stay together, so a tweet never ends in the middle of a word unless one single word is longer than the limit. In that rare case the long word is split across tweets so nothing is lost.

## Worked example

Take a text of 300 characters made of one long word. The limit is 280 characters. The tool puts the first 280 characters in tweet 1 and the last 20 characters in tweet 2. The result says total tweets: 2, and the chart shows the first bar full and the second bar short. With normal words the split lands on word edges instead, so the counts look like 276 and 24, or similar.

## What the result means

Each numbered tweet is ready to post, in order, and the count next to it tells you how many characters it uses. A tweet close to 280 is full, and a short last tweet is normal. If you want fewer tweets, raise the limit. If you want shorter tweets, lower the limit and split again.
