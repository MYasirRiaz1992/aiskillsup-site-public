---
id: TLS-0177
title: Semantic Version Calculator
slug: semantic-version-calculator
description: "Type a current version and pick major, minor, patch or prerelease. The tool shows the next version using the standard semver rule."
category: web-development-tools
subcategory: ""
topics: [semver, version, release, npm, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: semantic-version-calculator
faq:
  - q: "What is a semantic version?"
    a: "It is a version number with three parts, like 1.2.3: the major number, the minor number and the patch number. Each part tells you what kind of change the release holds."
  - q: "When do I use a major change?"
    a: "Use it when the change breaks old code, so people must change their own code to keep using your work. A major change adds 1 to the first number and sets the other two to 0."
  - q: "What is the difference between minor and patch?"
    a: "Minor adds a new feature that does not break old code, and it sets the patch number to 0. Patch fixes a bug only, and it adds 1 to the last number."
  - q: "What is a prerelease version?"
    a: "It is a test version before the real release, written with a dash and a tag, like 1.2.3-0. A prerelease change adds -0 to a plain version, or adds 1 to the number at the end of the tag."
  - q: "What if my version is not valid?"
    a: "The tool shows a plain error. Type a version in the form 1.2.3, with three numbers and dots between them, and the next version will appear."
---

Software versions follow a simple rule called semantic versioning, or semver. A version has three numbers, like 1.2.3: major, minor and patch. This tool takes your current version and the kind of change you made, and shows the next version using the standard semver rule.

## Try next

- {{link:TLS-0152}}
- {{link:TLS-0150}}

## How to use

Type the current version, like 1.2.3, then pick the change type: major for a breaking change, minor for a new feature, patch for a bug fix, or prerelease for a test version. The next version appears below as you type. Press Try an example to see 1.2.3 become 1.3.0 with a minor change. Press Copy result to copy the next version, or Download result to save it as a text file. Press Clear to start again.

## The logic

The version must have three numbers with dots between them, like 1.2.3, and may have a prerelease tag after a dash, like 1.2.3-0. A major change adds 1 to the first number and sets the minor and patch numbers to 0. A minor change adds 1 to the second number and sets the patch number to 0. A patch change adds 1 to the last number. A prerelease change adds -0 to a plain version, or adds 1 to the number at the end of the prerelease tag. If the version is not valid, the tool shows a plain error instead of a number. The visual shows three bars: the major, minor and patch numbers of the next version.

## Worked example

Press Try an example. The current version is 1.2.3 and the change type is minor, so the tool shows the next version 1.3.0. The minor number goes from 2 to 3, and the patch number goes back to 0. Change the type to major and the same version becomes 2.0.0. Change it to patch and it becomes 1.2.4. Change it to prerelease and it becomes 1.2.3-0. Type 1.2.3-0 with a prerelease change and it becomes 1.2.3-1.

## What the result means

The result is the next version number for your release. Use it as the new version in your project, so people can tell what kind of change the release holds. A new first number means breaking changes, a new second number means a new feature, and a new third number means a bug fix only. If the result shows an error instead, type the version in the form 1.2.3 and the next version will appear.
