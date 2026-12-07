---
id: CRS-017703
title: Machine Learning Basics
slug: machine-learning-basics
description: Learn the basic ideas behind machine learning in plain English, see how a model finds patterns, and try a small prediction example yourself.
category: ai-and-machine-learning
topics: [machine learning, beginner]
entities: []
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What is machine learning in simple words
    a: Machine learning is a way for a computer to learn patterns from data and then use those patterns to make a guess about a new case.
  - q: What is a model in machine learning
    a: A model is the result of training, a set of learned patterns that a program uses to sort new cases, spot problems, or make a prediction.
  - q: How is machine learning different from fixed rules
    a: Fixed rules come from a person who writes each rule by hand, while machine learning finds its own patterns by studying many examples in data.
course: artificial-intelligence-fundamentals
order: 3
previous: how-ai-learns-from-data
next: types-of-machine-learning
---

In the last lesson, {{link:CRS-017702|How AI Learns from Data}}, you saw how a program studies examples. This lesson names that idea. The name is machine learning. You will learn what a model is, how it is trained, and how people test it. You will also try a prediction. No code is needed.

## What machine learning is

Machine learning is a way for a computer to learn from data instead of following only fixed rules. A person gives the program many examples. The program looks for patterns in those examples. Then it uses the patterns to work on new cases.

Think of a shop that wants to guess if a customer will return a shirt. Fixed rules might say that all large shirts are returned, but that rule will be wrong often. Machine learning looks at past orders instead. It may find that returns are more common when the size is wrong and the order was placed late at night. The program learned those patterns from the data itself. For a wider view of the field, see {{link:CRS-0018|AI for Beginners}}.

## What a model is

A model is the result of training. It is the set of patterns that the program learned, stored in a form that a computer can use. You show it a new case, and it answers based on what it learned. It can sort a new email, guess a price, or flag a case that looks strange.

A model only knows the patterns in its training data. If the data was narrow, the model will be narrow too. If the data was wrong, the model will be wrong too. A good model is useful, but it still needs a person to check its work on important choices. See {{link:CRS-0177|Artificial Intelligence Fundamentals}} for how models fit into the full course.

## How a model is trained and tested

Training has three plain parts. First, people split the data into two groups. One group is for training, and the other group is for testing. A common split is 80 percent for training and 20 percent for testing. Second, the program studies the training group and builds a model. Third, people test the model on the test group, which the program has never seen.

This split matters. If people test on the same data they trained on, the score will look too good. The model may have memorised those cases instead of learning a real pattern. Testing on fresh data shows the truth. If the score is low, people change the data or collect more examples, and then they train again. You will meet the main kinds of learning in {{link:CRS-017704|Types of Machine Learning}}.

## A worked example with real numbers

Imagine five students and their study time before a test. Ana studied 1 hour and scored 50, Ben 2 hours and 60, Cara 3 hours and 70, Dan 4 hours and 80, and Eli 5 hours and 90. Each extra hour adds about 10 points. The model learns that the score starts near 40 and rises by 10 for each hour of study.

Now a new student, Fay, studies 6 hours. The model uses the pattern to guess her score. It starts at 40, adds 10 times 6, and gives 100. That is the prediction. If Fay scores 96, the model was close, with an error of 4 points. If she scores 70, the model was far off, and something else may matter, such as sleep. If ten new students study 6 hours and score between 92 and 100, the pattern is strong. If their scores range from 60 to 100, the pattern is weak. For a tool that can help you test ideas, see {{link:TLS-0003}}.

## Common mistakes to avoid

First, do not trust a model too much. A model gives a guess, not a fact. The second mistake is to train on too little data. A model that has seen only ten cases will be shaky. The third mistake is to train on the wrong data. A model trained on one town will not know another town well. The fourth mistake is to forget the test group. Without fresh tests, you cannot know if the model learned a real pattern. See {{link:GDE-0010}} for how to ask well.

## Check what you learned

1. What is machine learning in one simple sentence.
**Answer:** Machine learning is a way for a computer to learn patterns from data and use them on new cases.

2. What is a model.
**Answer:** A model is the set of learned patterns that a program uses to sort, flag, or predict new cases.

3. Why do people test a model on fresh data it has never seen.
**Answer:** Fresh data shows if the model learned a real pattern or only memorised the training cases.

4. In the study example, what score does the model predict for 6 hours of study.
**Answer:** It predicts 100, from 40 plus 10 times 6.

The next lesson is {{link:CRS-017704|Types of Machine Learning}}. It shows the three main ways that models learn, with a clear example of each.
