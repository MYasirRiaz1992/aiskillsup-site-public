---
id: GLS-0052
title: Commit
slug: commit
description: "A commit is a saved snapshot of your changes with a short message. Learn what a commit stores, how to write a good message, and why small commits help."
category: programming
topics: [commit, programming, git]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Commit
shortDefinition: "A saved snapshot of a set of changes, stored with a short message about what changed."
related: [branch, version-control, repository, pull-request]
faq:
  - q: "What makes a good commit message?"
    a: "A short line that says what changed and why. Start with a verb, such as Add, Fix or Update, and keep it under about 50 characters. If more detail is needed, add a longer note below the first line."
  - q: "Can I undo a commit?"
    a: "Yes. You can undo the last commit, change its message, or go back to an earlier commit. Version control keeps the history, so undoing is safe as long as you have not shared the commit yet."
---

## What it means

A commit is a saved snapshot of a set of changes in a repository. It stores what changed, who made the change, when it was made, and a short message about it.

Commits are the small steps of a project's history. A good habit is to commit often, with each commit holding one small, complete change. That makes the history easy to read and easy to undo.

A commit message should say what changed and why, in a few words. Fix crash when list is empty is a good message. Stuff tells the next reader nothing.

## Example

A student finishes a new page on her website. She saves a commit with the message Add contact page with form. Later she can look at the history and see exactly when the contact page was added and what it held.

## Common confusion

People mix up a commit with saving a file. Saving a file only writes it to disk. A commit records a snapshot of the change in the repository history, with a message that says what changed and why. You can save many times without a commit, because a commit is the point you choose to record.

## Learn more

To learn commits in Git, take {{link:CRS-0014}}.

## Related terms

- {{link:GLS-0051}}
- {{link:GLS-0048}}
- {{link:GLS-0047}}
- {{link:GLS-0049}}
