---
id: CRS-017710
title: How to Write Good Prompts
slug: how-to-write-good-prompts
description: Learn how to write clear prompts that get useful answers from AI, with before and after examples you can copy, test and improve right away.
category: ai-and-machine-learning
topics: [prompt writing, artificial intelligence, beginner]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is a prompt in simple words
    a: A prompt is the text you type to ask an AI tool for help, and a good prompt says what you want, who it is for, and how the answer should look.
  - q: Why does a clear prompt give a better answer
    a: A clear prompt gives the model more to work with, so it guesses less about your goal and spends its words on the answer you actually need.
  - q: How long should a good prompt be
    a: A good prompt is as long as it needs to be, often two to five short sentences, with the goal, the audience, the shape of the answer and one clear limit.
course: artificial-intelligence-fundamentals
order: 10
previous: generative-ai-and-large-language-models
next: ai-tools-you-can-use-today
---

In the last lesson you learned how a large language model builds an answer one word at a time. Now you learn how to steer that building. The steering tool is the prompt, which is the text you type to ask for help. A vague prompt gives a vague answer. A clear prompt gives a useful answer. The difference is not luck. It is a small skill, and you can learn it in this lesson.

Think of asking a friend for help with shopping. If you say "buy some food", your friend must guess what you like, how much to spend and when you need it. If you say "buy bread, milk and eggs for breakfast tomorrow, and spend less than 500 rupees", your friend knows exactly what to do. A prompt works the same way. The model cannot read your mind. It can only read your words.

This lesson builds on {{link:CRS-017709|Generative AI and Large Language Models}}, where you saw how a model predicts words, and on {{link:CRS-017707|Natural Language Processing}}, where you saw how a computer reads language.

## The five parts of a good prompt

A good prompt has five parts, and you can remember them with five short questions. First, what do you want, which is the task. Second, who is it for, which is the audience. Third, what should it look like, which is the shape. Fourth, what tone should it use, which is the voice. Fifth, what are the limits, which are the rules the answer must follow. You do not need all five parts every time, but a short prompt with three of them will beat a long prompt with none of them.

The task is the verb in your request. Say "write", "summarise", "list", "explain" or "compare", and name the topic in plain words. The audience is the reader, such as a ten year old child, a new student or a busy shop owner. The shape is the form of the answer, such as three bullet points, a short table or five quiz questions with answers. The voice is the feel, such as friendly, formal, simple or funny. The limits are the edges, such as a word count or a rule like "use simple words only".

Here is a small test you can run on any prompt before you send it. Read it once and ask if a stranger could do the job from your words alone. If the stranger would need to ask you three questions first, your prompt needs three more facts. Add them, then send it. That one habit will lift the quality of your answers more than any clever trick.

## Before and after: three examples

The best way to learn prompting is to see the same request written badly and then written well. Here are three pairs you can copy and test with a popular AI chatbot.

Example 1 is about a summary. The weak prompt is "Summarise this." The model does not know what "this" is, how long the summary should be, or who will read it. The strong prompt is "Summarise the text below in 3 short sentences for a 12 year old student. Use simple words and keep only the main idea." Now the answer is short, plain and on target.

Example 2 is about a study plan. The weak prompt is "Help me study." The model does not know the subject, the time you have, or your level. The strong prompt is "Make a 5 day study plan for basic maths. I can study 30 minutes each evening. I am a beginner. Give one topic and one short practice task for each day." Now the plan is real and usable.

Example 3 is about an email. The weak prompt is "Write an email." The model does not know who the email is for or why you write it. The strong prompt is "Write a polite email to my teacher. I missed class on Monday because I was ill. Ask what homework I missed. Keep it under 80 words and use a friendly tone." Now the email sounds like you wrote it with care.

Notice what changed in each pair. The strong prompt did not use fancy words. It added facts. It named the reader, the length and the shape. It gave the model a clear job instead of a vague wish. That is the whole secret of good prompting. Add facts, and the answer gets better.

## Worked example: fixing a weak answer step by step

Imagine you want ideas for a school poster about saving water. You start with a weak prompt and you improve it in rounds.

1. You type the weak prompt "Give me poster ideas." The model gives 10 long ideas full of hard words, and only 2 of them fit a school poster.
2. You add the audience and the shape. You type "Give me 5 poster ideas about saving water for primary school children. Use one short sentence for each idea." Now 4 of the 5 ideas fit, and the words are simpler.
3. You add the tone. You type "Give me 5 poster ideas about saving water for primary school children. Use one short sentence for each idea. Use a fun and friendly tone." Now all 5 ideas fit.
4. You pick the best idea, which is "Turn off the tap while you brush your teeth", and you ask for more in that style. You type "Give me 5 more ideas like the tap idea, about water at home, in the same short and fun style." Now you have 5 more ideas that match the winner.
5. You test the result by reading the 10 ideas out loud. You keep 6, you fix 3 with small edits, and you drop 1 that is too hard for young children.
6. In total you spent about 8 minutes, and you ended with 9 usable poster ideas, while the first weak prompt gave you only 2 usable ideas in the same time.

This routine has a name you can remember, which is ask, check, add, ask again. Most weak answers are fixed in one or two rounds, not ten. If the answer is still weak after three rounds, the problem is often the goal itself. Stop and write down what you really want in one sentence, then build a fresh prompt from that sentence.

## Common prompt mistakes

There are five mistakes that show up again and again. The first is asking two jobs at once, such as "summarise this and write a poem about it and plan my week". Split the jobs and ask one at a time. The second is using vague words such as good, nice or better without saying what good means for you. Say what good looks like, such as "short" or "under 100 words". The third is forgetting the reader, so the answer is written for an expert when you needed it for a beginner.

The fourth mistake is trusting the first answer too much. A model can write a smooth answer that has a wrong date, a wrong number or a made up source. Check facts that matter in a trusted place before you share them, just as you learned in {{link:CRS-017709|Generative AI and Large Language Models}}. The fifth mistake is sharing private facts in a prompt, such as your full name, address, passwords or bank facts. Leave those out. Give the model only the facts it needs to do the job, and nothing more.

One more habit will save you time. Keep a small note of prompts that worked well for you. Write the prompt, the job it did, and one line about why it worked. After a few weeks you will have a personal set of good prompts for emails, study, summaries and plans. If you want a deeper guide to this skill, read {{link:GDE-0011|How to Fix a Bad AI Answer by Improving the Prompt}}.

## Check what you learned

1. What are the five parts of a good prompt?
**Answer:** The task, the audience, the shape of the answer, the voice or tone, and the limits or rules the answer must follow.
2. In example 2, what facts did the strong study plan prompt add that the weak prompt missed?
**Answer:** It added the subject, which was basic maths, the time of 30 minutes each evening, the level of beginner, and the shape of one topic and one practice task for each day.
3. In the poster example, how many usable ideas did the weak prompt give, and how many did the fix give in the end?
**Answer:** The weak prompt gave 2 usable ideas, and the fix gave 9 usable ideas after about 8 minutes of work.
4. What should you do if an answer is still weak after three rounds of fixing?
**Answer:** Stop and write down what you really want in one sentence, then build a fresh prompt from that sentence.

You now know how to write a clear prompt, how to fix a weak answer, and which mistakes to avoid. That is a skill you will use in every lesson that follows. The next step in the course is {{link:CRS-017711|AI Tools You Can Use Today}}, where you will meet real tools, see what each one is good at, and learn how to pick the right tool for each job.
