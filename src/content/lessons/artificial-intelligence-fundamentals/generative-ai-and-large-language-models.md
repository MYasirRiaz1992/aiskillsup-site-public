---
id: CRS-017709
title: Generative AI and Large Language Models
slug: generative-ai-and-large-language-models
description: Learn what large language models are, how they predict the next word, what generative AI can make, and how to use these tools with care.
category: ai-and-machine-learning
topics: [generative ai, large language models, beginner]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is generative AI in simple words
    a: Generative AI is AI that makes new things, such as text, pictures, music or code, by learning patterns from many examples and then creating fresh work in the same style.
  - q: What is a large language model
    a: A large language model is a large deep learning system trained on huge amounts of text, so it can predict likely next words and write fluent sentences in answer to a prompt.
  - q: Does a large language model understand what it writes
    a: No, it predicts likely words from patterns in its training, so it can write smooth text without truly knowing facts or meaning, which is why its answers need checking.
course: artificial-intelligence-fundamentals
order: 9
previous: computer-vision-basics
next: how-to-write-good-prompts
---

So far you have met AI that sorts, finds and reads. Now you meet AI that makes things. When you type a short request and a chatbot writes a poem, a summary or a piece of code, you are using generative AI. The engine behind most of that text is called a large language model. This lesson explains what that engine is, how it works, what it can make, and where you must stay careful.

Think of a musician who has heard thousands of songs. When asked to play something new, they do not copy one old song. They join patterns they have heard into a fresh tune. A large language model works in a similar way with words. It has read huge amounts of text and learned which words tend to follow which other words. When you give it a prompt, it builds an answer one word at a time.

This lesson builds on {{link:CRS-017706|What Is Deep Learning}} and {{link:CRS-017707|Natural Language Processing}}, because a large language model is a deep network trained on text.

## What generative AI means

Generative AI is AI that creates new content instead of only sorting or naming old content. It can write text, make pictures, compose music, draft code and suggest designs. The word generative means it generates, which is a plain way of saying it makes something new. The new thing is not a copy of one old example. It is a fresh mix of patterns the system learned during training.

A text model makes words. An image model makes pictures from a written request. A music model makes tunes from a style or a mood. A code model writes small programs from a plain language request. All of them learn patterns from many examples, then create new work that follows those patterns. The prompt picks which style to use.

It helps to keep one clear line in mind. Generative AI is good at fluent and plausible work, and it is weaker at true and checked work. A fluent sentence is not the same as a true sentence. A pretty picture is not the same as a real photo. A confident answer is not the same as a right answer. Hold that line in mind through the whole lesson, because it guides every good habit that follows.

## What a large language model is

A large language model is a large deep learning system trained on huge amounts of text. The word large points to three things at once. The training text is huge, often many billions of words. The network itself is huge, with many layers and many settings to adjust. And the computer power used in training is huge too. All three sizes work together to let the model learn the fine patterns of language.

The model learns by playing a simple game over and over. It reads a piece of text, hides the next word, and tries to guess it. At first its guesses are poor. Over millions of tries it gets better, because it learns which words tend to follow which other words in each kind of writing. It learns grammar, common facts, styles and tones, all from the same guessing game.

When you use the model, you give it a prompt, which is your text request. The model reads your prompt, then it writes an answer one word at a time. At each step it looks at all the words so far and picks a likely next word. It does not plan the whole answer in advance the way a person plans an essay. That is why the same prompt can give a different answer each time.

## Worked example: how an answer is built word by word

Imagine you type this prompt into a popular AI chatbot: "Write a two sentence summary of why the sky is blue." The model does not fetch a stored summary. It builds one from scratch, word by word.

1. The model reads your prompt and turns it into numbers, just as you saw in the language lesson.
2. It picks "The" as the first word, with a chance of about 60 in 100.
3. After "The", it picks "sky" as the next word, with a chance of about 70 in 100, because the prompt is about the sky.
4. It keeps going, picking "looks", then "blue", then "because", and each pick depends on all the words before it.
5. After about 35 words it reaches two full sentences, and the whole answer took less than a second to build.
6. If you ask again, the model may pick "Sunlight" first instead of "The", and then the whole summary will take a different path, even though the meaning stays close.
7. You read the answer, check the science in a trusted source, and find that the key fact is right, which is that air scatters blue light more than other colours, so the summary is useful.

This example shows the strength and the weak spot in one view. The model writes smooth and clear text very fast. Yet it is guessing likely words, not checking facts. If the training text had a common error, the model may repeat that error in smooth words. Give a clear prompt, and check any fact that matters before you use it.

## What generative AI can make

Text is the most common output. A model can draft emails, summaries, stories, lesson plans, product notes and simple reports. It can rewrite a rough draft in a clearer style, shorten a long page, or turn bullet notes into full sentences. Image tools can make pictures from a written description, such as a poster, a logo idea or a scene for a story. Music tools can make short tunes in a chosen style. Code tools can write small functions, explain a piece of code, or suggest a fix for a common error.

These uses share one pattern, which is that the model gives you a first draft fast, and you improve it. A teacher might ask for five quiz questions, then pick the best three. A shop owner might ask for three product descriptions, then keep the one that fits the shop voice. In each case the model saves time at the start, and the person adds judgement at the end.

## Where you must stay careful

Generative AI has real limits, and knowing them keeps you safe. The first limit is that it can make up facts. It may invent a quote, a date, a name or a source that sounds real but is not. This is often called a hallucination, but a plainer name is a confident guess that is wrong. Always check facts that matter, such as dates, numbers, names and health advice, in a trusted source before you share them.

The second limit is that it can repeat bias from its training text. If the training text shows one group of people in one kind of job more often, the model may repeat that pattern in its answers. The third limit is that it does not know your private facts. It does not know your school, your business or your family unless you tell it, so never type private details such as passwords, addresses or bank facts into a chatbot. The fourth limit is that its knowledge has a cut off, so it may not know about very recent events.

A good rule is to ask three questions before you trust an answer. First, does this fact matter, and can I check it in a trusted place. Second, is this fair, or does it repeat an old bias. Third, did I share anything private to get this answer. For more on safe use, read {{link:GDE-0008|What AI Can and Cannot Do Today}} and {{link:GDE-0010|How to Spot AI Generated Misinformation}}.

## Check what you learned

1. What does a large language model do when it writes an answer?
**Answer:** It builds the answer one word at a time, picking a likely next word at each step based on all the words before it.
2. In the sky example, how many words did the summary have, and what key fact needed checking?
**Answer:** The summary had about 35 words, and the key fact to check was that air scatters blue light more than other colours.
3. What is one common mistake a generative model can make with facts?
**Answer:** It can invent a quote, a date, a name or a source that sounds real but is not, so facts that matter must be checked in a trusted source.
4. Why should you never type private details into a chatbot?
**Answer:** Because the model does not need your passwords, addresses or bank facts to help, and private details should stay out of a tool you do not control.

You now know what generative AI makes, how a large language model predicts words, and where to stay careful. The next lesson turns that knowledge into a skill you can use every day. In {{link:CRS-017710|How to Write Good Prompts}} you will learn how to write clear requests that get useful answers from a chatbot, with before and after examples you can try right away.
