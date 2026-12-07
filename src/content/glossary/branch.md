---
id: GLS-0051
title: Branch
slug: branch
description: "A branch is a separate line of work in a repository. Learn how branches let you work safely, how they are named, and when to merge them back."
category: programming
topics: [branch, programming, git]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Branch
shortDefinition: "A separate line of work in a repository that lets you change code without touching the main line."
related: [commit, merge-conflict, pull-request, version-control]
faq:
  - q: "What is the main branch?"
    a: "It is the branch that holds the working version of the project, usually called main or master. Other branches start from it and merge back into it when their work is done."
  - q: "When should I make a new branch?"
    a: "Make a new branch for each separate job, such as one feature or one bug fix. That keeps each change small, easy to review, and easy to undo."
---

## What it means

A branch is a separate line of work in a repository. It starts from the main code, and you can change files on the branch without touching the main line.

Branches let you try ideas safely. You can build a new feature, fix a bug, or test a change on a branch. If the work goes wrong, you can throw the branch away and the main code is untouched.

When the work is done and tested, the branch is merged back into the main line, usually through a pull request. Teams often give each branch a clear name, such as fix-login-bug or add-search.

## Example

A team is building a new search box. One developer makes a branch called add-search and builds it there. The main code keeps working for everyone else. When the search box is ready, the branch is merged in.

## Common confusion

People mix up a branch with a copy of the whole project. A branch is a light pointer to a line of work, not a full second copy of the files. You switch branches to work on one feature without touching the main code. The main code stays safe until you merge the branch back.

## Learn more

To learn branching in Git, take {{link:CRS-0014}}.

## Related terms

- {{link:GLS-0052}}
- {{link:GLS-0050}}
- {{link:GLS-0049}}
- {{link:GLS-0048}}
