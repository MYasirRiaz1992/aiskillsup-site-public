---
id: CRS-017706
title: What Is Deep Learning
slug: what-is-deep-learning
description: Learn what deep learning is, how layered neural networks find patterns in images, sound and text, and where you already meet it in daily life.
category: ai-and-machine-learning
topics: [deep learning, artificial intelligence, beginner]
entities: []
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is deep learning in simple words
    a: Deep learning is a way for computers to learn from examples using many layers of simple maths, so the computer can spot patterns in images, sound and text on its own.
  - q: Is deep learning the same as machine learning
    a: No, deep learning is one part of machine learning, and it uses large layered networks that learn features by themselves instead of needing a person to list every feature first.
  - q: Do I need to know maths to understand deep learning
    a: No, you only need the big idea, which is that each layer looks for simple patterns first and later layers join those patterns into bigger and more useful ideas.
course: artificial-intelligence-fundamentals
order: 6
previous: neural-networks-explained-simply
next: natural-language-processing
---

You have already met neural networks, so now you can meet the idea that sits on top of them. Deep learning is the name for neural networks with many layers. The word deep means many layers, not hard or clever. Each layer does a small job, and the layers work as a team.

This lesson builds on {{link:CRS-017705|Neural Networks Explained Simply}}, where you saw how a single network learns from examples. It also links back to {{link:CRS-017701|What Is Artificial Intelligence}}, which gave you the big picture of the field.

## What deep learning means in plain words

Deep learning is a way for a computer to learn from lots of examples. The computer does not get a long list of rules from a person. Instead it gets examples and a goal, then it adjusts itself until it gets better at the goal. The tool it uses is a neural network with many layers. One layer alone can do very little. Many layers together can do a lot.

Picture a photo of a bicycle. The first layer might notice edges. The next layer might join edges into shapes. A later layer might join shapes into parts, like a wheel or a frame. The last layer might say this is a bicycle. Nobody told the network what a wheel looks like. It found that idea by seeing many photos.

## How layers work together

A layer takes in numbers, changes them a little, and passes the result on. The first layer takes the raw input, such as the brightness of each dot in a photo. It looks for simple patterns, like a dark line next to a light area. It passes a short summary to the next layer. That layer looks for corners and curves. The next layer looks for bigger patterns, such as eyes or wheels. Each step keeps the detail that helps.

Training is the slow part. The network starts with random settings, so its first guesses are wrong most of the time. It compares each guess with the right answer, works out how wrong it was, and nudges its settings a little. It repeats this over thousands or millions of examples. Slowly the guesses get better. This is the same learning loop you met in {{link:CRS-017702|How Machine Learning Works}}.

## Worked example: teaching a computer to spot a cat

Imagine you want a program that can tell a photo of a cat from a photo of a dog. You collect 10,000 photos, with 5,000 cats and 5,000 dogs. You use 7,000 photos for training, 2,000 photos for checking progress, and 1,000 photos for a final test. The final test photos are kept apart so the result is honest.

1. You feed the 7,000 training photos to the network in batches of 100.
2. At first the network is right about half the time, which is no better than a coin toss.
3. After each batch, it compares its guesses with the true labels and nudges its settings.
4. After one full pass, it is right about 68 times in 100.
5. After ten full passes, it is right about 91 times in 100.
6. After twenty full passes, it is right about 94 times in 100, so you stop training.
7. On the final test of 1,000 unseen photos it is right 93 times in 100, so it learned a real skill.

What did each layer learn? The first layers learned to find edges and fur. The middle layers learned ears, eyes and noses. The later layers joined those parts into a cat face or a dog face. If you showed the network a photo of a fox, it might guess dog. That mistake shows the network learns looks, not meanings.

## Where you already meet deep learning

You meet deep learning every day, even if you never see the name. When your phone unlocks by looking at your face, a deep network is matching the shape of your face. When a photo app groups your pictures by person, a deep network is sorting faces. When a voice assistant understands your spoken words, a deep network is turning sound into text.

Deep learning is strong when examples are plentiful and the pattern is hard to write as rules. It is weak when examples are few or a mistake would be costly. A doctor still checks the work of a medical scan tool. If you want more background, read {{link:CRS-017703|Types of Machine Learning}}.

## Deep learning and simple machine learning

Simple machine learning often needs a person to pick the useful features first. Deep learning skips that hand made list and learns its own features from the photos, layer by layer. That strength comes with a cost. Deep networks need more data, more time and more computer power, and they are harder to explain. Use a simple model when the features are clear and the answer must be easy to explain. Use deep learning when the input is messy, like photos, sound or long text, and you have plenty of examples.

## Check what you learned

1. What does the word deep mean in deep learning?
**Answer:** It means the neural network has many layers between the input and the answer, with each layer adding a little meaning.
2. What do the first layers of a photo network usually find?
**Answer:** They find simple patterns such as edges, lines and patches of light and dark.
3. In the cat and dog example, how many photos were kept apart for the final test, and what score showed real learning?
**Answer:** 1,000 photos were kept apart for the final test, and a score of 93 right in 100 showed the network had learned a real skill.
4. When is a simple model a better choice than deep learning?
**Answer:** A simple model is better when the useful features are clear, examples are few, and the answer must be easy to explain.

You now know what deep learning is, how its layers build meaning step by step, and where it fits beside simpler tools. The next lesson moves from pictures to words. In {{link:CRS-017707|Natural Language Processing}} you will learn how computers read, sort and answer human language, which is the skill behind chatbots, search and translation.
