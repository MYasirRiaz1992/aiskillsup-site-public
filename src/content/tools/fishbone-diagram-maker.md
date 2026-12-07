---
id: TLS-0911
title: Fishbone Diagram Maker
slug: fishbone-diagram-maker
description: "Build a fishbone diagram from a problem and its cause categories, to map every possible cause and find the one that matters most."
category: calculator-tools
topics: [fishbone diagram, root cause, safety, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: fishbone-diagram-maker
faq:
  - q: "What is a fishbone diagram?"
    a: "It is a diagram that maps the causes of a problem, with the problem at the head and the cause categories as bones coming off the spine."
  - q: "What are the usual categories?"
    a: "People, Process, Equipment, Materials, Environment and Management are common. Use the ones that fit your problem."
  - q: "How do I list the categories?"
    a: "Type them separated by commas, such as People, Process, Equipment, Materials, Environment, Management. Each comma starts a new bone."
  - q: "How do I find the real cause?"
    a: "List every possible cause under each bone, then test them one by one with evidence until the real cause shows up."
  - q: "Is this a formal analysis tool?"
    a: "No. This tool builds a draft diagram for thinking through a problem. A formal analysis needs evidence and a competent person."
---

Build a fishbone diagram. Type the problem and the cause categories, separated by commas, and the tool counts the bones for your diagram.

## Try next

- {{link:TLS-0868}}
- {{link:TLS-0842}}

## How to use

Type the problem, then the cause categories separated by commas. Press Build fishbone diagram. The tool shows the problem, the bone count and the first category. Press Try an example to build the example for late deliveries with six categories. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool splits the categories on commas and counts them. A diagram with 6 cause categories generates 6 bones, one per category.

## Worked example

Take the problem of late deliveries with the categories People, Process, Equipment, Materials, Environment and Management. The tool counts 6 categories, so the diagram has 6 bones.

## What the result means

The result gives you the bones of a fishbone diagram. Each bone holds the causes in one category, so the team can see every possible cause at a glance.
