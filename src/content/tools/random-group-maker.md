---
id: TLS-0967
title: Random Group Maker
slug: random-group-maker
description: "Split students into random groups with a seed, so the same seed always gives the same groups, for fair group work in class."
category: student-tools
topics: [random groups, group maker, classroom, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: random-group-maker
faq:
  - q: "What is a seed?"
    a: "It is a number that starts the shuffle. The same seed always gives the same shuffle, so the groups are repeatable."
  - q: "What if the students do not split evenly?"
    a: "The tool shows an error. Change the group count so the students split evenly, such as 4 groups for 20 students."
  - q: "Why use random groups?"
    a: "Random groups mix abilities and friendships, so every group has a fair chance and students meet new classmates."
  - q: "Can I make groups of a set size instead?"
    a: "Not with this tool. Pick the group count so the size works out, such as 5 groups of 4 for 20 students."
  - q: "What units does the tool use?"
    a: "Students and groups for the inputs. The seed has no unit."
---

Split students into random groups. Type the students, the number of groups and a seed number, and the tool shows the groups.

## Try next

- {{link:TLS-0939}}
- {{link:TLS-0940}}

## How to use

Type the students separated by commas, the number of groups and a seed number. Press Make random groups. The tool shows the students, the groups, the size of each group and the first group. Press Try an example to split 20 students into 4 groups with seed 42. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool shuffles the students with a seeded random order, then deals them into groups. 20 students split into 4 groups give 5 students per group.

## Worked example

Take 20 students split into 4 groups with seed 42. The shuffle mixes the list, then the first 5 go to group 1, the next 5 to group 2, and so on.

## What the result means

The result is a fair split that no one can argue with. The same seed always gives the same groups, so you can repeat a split or make a new one with a new seed.
