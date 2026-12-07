---
id: CRS-017704
title: Types of Machine Learning
slug: types-of-machine-learning
description: Compare supervised, unsupervised, and reinforcement learning in plain English, see a clear example of each, and learn when each one fits best.
category: ai-and-machine-learning
topics: [machine learning, types of learning]
entities: []
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
faq:
  - q: What are the three main types of machine learning
    a: The three main types are supervised learning, unsupervised learning, and reinforcement learning, and each one learns from data in a different way.
  - q: What is supervised learning
    a: Supervised learning uses labelled examples, so the program learns the right answer for each example and then applies that pattern to new cases.
  - q: What is reinforcement learning
    a: Reinforcement learning uses rewards and penalties, so the program tries actions, learns which ones earn a reward, and then repeats the good ones.
course: artificial-intelligence-fundamentals
order: 4
previous: machine-learning-basics
next: neural-networks-explained-simply
---

In the last lesson, {{link:CRS-017703|Machine Learning Basics}}, you learned what a model is and how it is trained and tested. This lesson shows the three main ways that a model can learn. The three ways are supervised learning, unsupervised learning, and reinforcement learning. Each way fits a different kind of task.

## Supervised learning

Supervised learning is learning with answers. People give the program examples that already have the right answer attached. Each example has a label, which is the correct answer for that case. A photo labelled cat and an email labelled spam teach it the right answers. The program studies many labelled examples and learns the link between the case and its label. Then it uses that link on new cases that have no label yet.

This way fits tasks where the answer is clear and where people can label enough examples. It is good for sorting mail, guessing a price, and spotting a fault in a photo. The main cost is the labelling itself. People must label many examples by hand, and that takes time. If the labels are wrong, the program will learn the wrong link. For a wider view, see {{link:CRS-0018|AI for Beginners}}.

## Unsupervised learning

Unsupervised learning is learning without answers. People give the program many examples, but no labels at all. The program must find groups and patterns on its own. It may find that shoppers fall into three groups, one that buys small items often, one that buys large items rarely, and one that buys only in sales. No one told the program about those groups. It found them in the data.

This way fits tasks where you want to explore data and find hidden groups. A shop can use it to group customers and send each group a fitting offer. A team can use it to spot strange cases that do not fit any group, such as a charge that looks unlike all the others. The result is a useful map of the data. See {{link:CRS-0021}} for more on how models are used in practice.

## Reinforcement learning

Reinforcement learning is learning by trial and reward. The program tries an action, sees what happens, and earns a reward or a penalty. Good actions earn a reward, so the program learns to repeat them. Poor actions earn a penalty, so the program learns to avoid them. It learns from the results of its own actions.

This way fits tasks where the program must make a long series of choices. A game player learns which moves lead to a win. A pricing tool learns which price leads to more sales. Learning may need thousands of tries, which can be slow or costly. That is why people often train it in a safe simulation first. To learn more about the field, see {{link:CRS-0177|Artificial Intelligence Fundamentals}}.

## A worked example with real numbers

Imagine a small shop with 300 customers. First, supervised learning. The shop has 200 past orders, each labelled bought again or did not buy again. A model studies those 200 labels and learns the pattern. On 100 new customers, it predicts who will buy again. It gets 82 right and 18 wrong, which is 82 percent correct.

Second, unsupervised learning. The same shop looks at all 300 customers with no labels at all. The program finds three groups. Group A has 120 customers who buy small items every week. Group B has 90 customers who buy large items once a month. Group C has 90 customers who buy only in sales. The shop sends each group a fitting offer. There is no right answer to score, only groups that help the shop act.

Third, reinforcement learning. The shop tests two prices for a mug, 5 and 7. At price 5, it sells 100 mugs in a week and earns 500. At price 7, it sells 70 mugs and earns 490. Price 5 earns more, so it gets the reward. The program tries price 6 next. It sells 90 mugs and earns 540. That is the best result so far, so the program keeps price 6. For tools that can help you explore these ideas, see {{link:TLS-0001|AI Tools}}.

## Check what you learned

1. What is supervised learning.
**Answer:** Supervised learning uses labelled examples, so the program learns the right answer and applies it to new cases.

2. What is unsupervised learning.
**Answer:** Unsupervised learning uses examples with no labels, so the program finds groups and patterns on its own.

3. How does reinforcement learning work.
**Answer:** The program tries actions, earns a reward for good actions and a penalty for poor ones, and repeats the actions that earn the most reward.

4. A shop wants to group customers with no labels at all. Which type fits best, and why.
**Answer:** Unsupervised learning fits best, because it finds groups in data without any labels.

The next lesson is {{link:CRS-017705|Neural Networks Explained Simply}}. It shows how a network of simple units can learn the patterns you have met in this course.
