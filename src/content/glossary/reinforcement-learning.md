---
id: GLS-0091
title: Reinforcement Learning
slug: reinforcement-learning
description: "Reinforcement learning teaches an agent by reward and punishment as it tries things. Learn how it works and see a simple example."
category: ai
topics: [reinforcement-learning, ai, machine-learning]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Reinforcement Learning
shortDefinition: "Learning where an agent tries actions and improves from rewards for good results."
related: [machine-learning, supervised-learning, ai-agent, training-data]
faq:
  - q: "What is the reward in reinforcement learning?"
    a: "A number that tells the agent how good its last action was. Good actions get a high reward, bad actions get a low one, and the agent learns to chase high rewards."
  - q: "Where is reinforcement learning used?"
    a: "In games, robots, and tuning AI chat models. It is used when the right answer is not known in advance, only the goal."
---

## What it means

Reinforcement learning teaches an agent by reward. The agent tries an action, sees the result, and gets a reward if the result was good. Over many tries, it learns which actions lead to the best rewards.

Think of training a dog. You reward the dog when it sits, and it soon sits on command. Reinforcement learning works in a similar way, but the agent is software, and the reward is a number.

This method is used to train game players, robots, and to tune chat models so their answers are more helpful. It needs many tries, so it works best in a simulation where mistakes are cheap.

## Example

A team trains a small robot to walk using reinforcement learning. In a simulation, the robot tries many leg movements. Falling gives a low reward, moving forward gives a high one. After thousands of tries, the robot walks without falling, and the team copies the skill to the real robot.

## Common confusion

People mix reinforcement learning up with supervised learning. Supervised learning learns from examples with correct answers. Reinforcement learning learns by trial and error, getting a reward for good moves and a penalty for bad ones. It is how game-playing programs learn, because there is no fixed right answer to copy.

## Learn more

To learn the basics of AI from the start, take {{link:CRS-0018}}.

## Related terms

- {{link:GLS-0071}}
- {{link:GLS-0089}}
- {{link:GLS-0084}}
- {{link:GLS-0086}}
