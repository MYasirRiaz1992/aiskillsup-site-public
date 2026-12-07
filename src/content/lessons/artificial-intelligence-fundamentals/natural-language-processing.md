---
id: CRS-017707
title: Natural Language Processing
slug: natural-language-processing
description: Learn how computers read human language, from splitting text into words to guessing meaning, and how chatbots and search use these skills every day.
category: ai-and-machine-learning
topics: [natural language processing, artificial intelligence, beginner]
entities: []
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is natural language processing in simple words
    a: Natural language processing is the skill that lets a computer read, sort and answer human language, so it can search text, translate words and hold a simple chat.
  - q: Why is human language hard for computers
    a: Human language is hard because words change meaning with context, sentences can be vague, and people use slang, jokes and short forms that break simple rules.
  - q: What is the difference between natural language processing and a chatbot
    a: Natural language processing is the set of skills, and a chatbot is one tool that uses those skills to read your message and write a useful reply.
course: artificial-intelligence-fundamentals
order: 7
previous: what-is-deep-learning
next: computer-vision-basics
---

In the last lesson you saw how deep learning finds patterns in photos. Now we turn to words. Every day you type messages, search the web and read email. A computer sees all of that as plain text, yet it still manages to search it, sort it and answer it. The skill behind that is called natural language processing, often shortened to NLP. It is the part of AI that works with human language.

A computer does not read the way you read. It counts words, spots patterns and learns from millions of examples. From those patterns it can guess what a sentence means and what answer might help.

It builds on {{link:CRS-017706|What Is Deep Learning}}, because modern language tools use the layered networks you met there. It also connects to {{link:CRS-017702|How Machine Learning Works}}, where you saw how a system learns from examples instead of fixed rules.

## What natural language processing does

Natural language processing is a set of skills that lets a computer work with words. The word natural means the language people use in daily life, as opposed to the strict code that programmers write for machines. The computer takes in text or speech, breaks it into parts, looks for patterns, and then does something useful with it.

There are four common jobs. The first is understanding, which means working out what a sentence is about and what the speaker wants. The second is sorting, which means putting text into groups, such as spam or not spam, happy or unhappy, sports or politics. The third is finding, which means pulling out useful facts, such as names, dates and places. The fourth is writing, which means producing new text, such as a summary, a reply or a translation.

You use these jobs all the time. Email spam sorting, search results and chatbot answers all use them.

## How a computer breaks text into pieces

A computer starts by cutting the text into small pieces, and this step is called tokenising. A token is usually a word, but it can also be a part of a word or a punctuation mark. The sentence "I love learning about AI" might become five tokens, one for each word. This step looks simple, but it matters a lot, because the rest of the system works with these pieces.

Next the computer turns each token into numbers. Words that appear in similar places get numbers that sit close together. So the numbers for cat and dog sit closer than the numbers for cat and bicycle. This idea is called a word vector, but you only need the big idea, which is that meaning becomes a place on a map.

Then the system looks at the order of the words. The sentence "the dog bit the man" means something very different from "the man bit the dog", even though the words are the same. That is why a chatbot can tell that the word bank in "river bank" means something different from the word bank in "money bank". It reads the neighbours, not just the single word.

## Why human language is tricky

Human language is full of traps for a system built on rules. One trap is words with many meanings. The word light can mean not heavy, not dark, or a lamp. Only the sentence around it tells you which one is meant. Another trap is short forms and slang. People write "brb", "lol" and "gonna" in messages, and a system trained only on books would fail on those words. A third trap is feeling and tone. The sentence "Great, another meeting" can be happy or tired, and only the context tells you which one it is.



## Worked example: sorting customer messages

Imagine a small shop gets 1,000 customer messages each week. The owner wants to sort them into order questions, complaints and praise. Doing this by hand takes about 5 hours a week. A simple NLP tool can do most of it in minutes.

1. You collect 2,000 old messages that a person has already sorted, with 800 order questions, 600 complaints and 600 praise notes.
2. You split them into 1,600 messages for training and 400 messages for testing.
3. The tool cuts each message into word tokens. Words like refund and broken point to complaints, while words like thanks and great point to praise.
4. You train the tool on the 1,600 messages, and it learns the word patterns for each group.
5. You test it on the 400 unseen messages, and it sorts 348 of them right, which is 87 in 100.
6. Most of the 52 mistakes are mixed messages, such as "Thanks for the fast reply, but the item arrived broken".
7. You add a rule that mixed messages go to a person for review, and now only 60 messages a week need a human, which saves about 4 hours of work each week.

The tool is fast and mostly right, and it saves real time. Yet it struggles where a person would not. The fix is a good workflow, where the tool does the easy sorting and a person handles the mixed messages.

## Where you meet NLP every day

A search engine uses NLP to guess what you mean, even when you mistype a word. An email app uses it to sort spam, suggest short replies and warn you when you forget an attachment. A voice assistant uses it to turn your speech into text, work out what you asked for, and speak an answer back.

Translation tools show how far the skill has come. An older tool translated word by word, which often produced broken sentences. A modern tool reads the whole sentence, guesses the meaning, and then writes a natural sentence in the other language. If you want a deeper look at how chatbots use these skills, read {{link:GDE-0007|How to Start Learning to Code}}.

There is also a quiet use that many people miss, which is accessibility. Speech to text helps people who cannot type easily, and text to speech helps people who cannot read a screen easily. For the big picture of the field, look back at {{link:CRS-017701|What Is Artificial Intelligence}}.

## Check what you learned

1. What are the four common jobs of natural language processing?
**Answer:** Understanding what a sentence means, sorting text into groups, finding useful facts such as names and dates, and writing new text such as a summary or a reply.
2. What is a token?
**Answer:** A token is a small piece of text, usually a word, that a computer cuts a sentence into before it starts to work with the words.
3. In the shop example, how many of the 400 test messages did the tool sort right, and what happened to the mixed messages?
**Answer:** It sorted 348 of the 400 test messages right, and mixed messages were sent to a person for review instead of being sorted by the tool.
4. Why can the word bank mean two different things?
**Answer:** Because the meaning of a word depends on the words around it, so river bank and money bank use the same word in different senses.

You now know how computers break language into pieces, how meaning depends on context, and where NLP helps in daily life. The next lesson moves from words to pictures. In {{link:CRS-017708|Computer Vision Basics}} you will learn how a computer reads an image, what it can spot in a photo, and where seeing machines still need a human eye.
