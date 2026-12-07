---
id: GLS-0050
title: Merge Conflict
slug: merge-conflict
description: "A merge conflict happens when two changes touch the same lines. Learn why conflicts happen, how to read the markers, and how to fix them safely."
category: programming
topics: [merge-conflict, programming, git]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Merge Conflict
shortDefinition: "A clash that happens when two sets of changes edit the same lines in the same file."
related: [branch, pull-request, version-control, commit]
faq:
  - q: "How do I know which change to keep?"
    a: "Read both versions and think about what the code should do. Sometimes one is right. Sometimes you need parts of both. If you are unsure, ask the person who made the other change."
  - q: "Can a merge conflict break my code?"
    a: "A conflict itself cannot break anything, because the merge stops until you fix it. The danger is picking the wrong lines, so always test the program after you resolve a conflict."
---

## What it means

A merge conflict happens when two sets of changes edit the same lines in the same file, and the version control system cannot decide which one to keep. It stops and asks you to choose.

The file gets markers that show both versions. Your job is to read them, pick the right lines, or combine them, and then remove the markers. Then you save the result as a new commit.

Conflicts are normal in team work. They happen most when two people edit the same part of a file at the same time. Pulling the latest changes often, and working on different parts of a file, keeps them rare.

## Example

Ana and Bilal both change the same line in the welcome message. Ana writes Hello, welcome! and Bilal writes Welcome to our site! When Bilal tries to merge, Git stops with a conflict. He picks one line, removes the markers, and the merge finishes.

## Common confusion

People mix up a merge conflict with a bug in the code. A merge conflict is not broken code. It means two people changed the same lines in different ways, and the tool cannot pick one. You read both versions and choose what to keep, and the code runs fine again once you resolve it.

## Learn more

To learn how to resolve conflicts in Git, take {{link:CRS-0014}}.

## Related terms

- {{link:GLS-0051}}
- {{link:GLS-0049}}
- {{link:GLS-0048}}
- {{link:GLS-0052}}
