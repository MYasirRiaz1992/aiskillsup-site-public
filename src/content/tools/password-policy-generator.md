---
id: TLS-0238
title: Password Policy Generator
slug: password-policy-generator
description: "Build a clear password policy document from your own values for length, character types, expiry and lockout, then copy or download it as text."
category: web-development-tools
subcategory: ""
topics: [password, policy, security, generator, document]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: password-policy-generator
faq:
  - q: "What does the Password Policy Generator do?"
    a: "It turns the values you fill in, such as minimum length, required character types, expiry in days and lockout after failed tries, into a short plain password policy document."
  - q: "What is a good minimum password length?"
    a: "12 characters is a good starting point for most teams. Longer passwords are harder to guess, and 12 is easy to remember with a phrase or a password manager."
  - q: "What does expiry in days mean?"
    a: "It is how long a password stays valid before the user must pick a new one. A value of 90 means a new password every 90 days, and 0 means passwords do not expire."
  - q: "What does lockout after failed tries mean?"
    a: "It is how many wrong tries are allowed before the account is locked for a time. A value of 5 means the account locks after 5 wrong tries in a row."
  - q: "Does the policy leave my browser?"
    a: "No. Everything runs in your browser. Nothing is sent to a server and nothing is saved. You copy or download the document yourself."
---

A password policy is a short set of rules that tells people how strong their passwords must be and when they must change them. This tool builds that document from the values you fill in: minimum length, required character types, expiry in days, and lockout after failed tries. You can copy it or download it as a text file.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Fill in the minimum password length, tick the character types you want to require, and fill in the expiry in days and the lockout after failed tries. The policy appears at once. Press Try an example to fill in a sample policy with a length of 12, all four character types, expiry of 90 days and lockout after 5 tries. Press Copy result to copy the policy, or Download result to save it as a text file. Press Clear to go back to the starting values. If a value is out of range, the tool shows a plain message that tells you the allowed range.

## The logic

The tool checks each value before it builds the document. Minimum length must be a whole number from 8 to 64. Expiry must be a whole number from 0 to 365 days. Lockout must be a whole number from 1 to 20 tries. At least one character type must be ticked. Then it writes the policy as six numbered lines: minimum length, required character types, expiry, lockout, no reuse of the last 5 passwords, and do not share a password with anyone. The bars under the result show the four numbers you picked, so you can compare them at a glance.

## Worked example

Press Try an example. The sample values are:

```text
Minimum length: 12
Character types: uppercase, lowercase, numbers, symbols
Expiry: 90 days
Lockout: 5 tries
```

The policy starts with the line "1. Minimum length: 12 characters." and the line "4. Lockout: the account is locked after 5 failed tries." Change the length to 16 and the first line changes to 16 characters at once.

## What the result means

The result is a plain policy document you can share with a team or keep for your own site. The length line sets the shortest password allowed. The character types line sets what a password must contain. The expiry line sets how often passwords change, and the lockout line sets how many wrong tries lock an account. If a rule looks too strict or too loose for your team, change the value and the document updates at once.
