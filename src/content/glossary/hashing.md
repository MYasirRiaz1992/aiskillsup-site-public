---
id: GLS-0121
title: Hashing
slug: hashing
description: "Hashing turns any text into a fixed length code that cannot be reversed. Learn how it stores passwords safely and checks files are unchanged."
category: security
topics: [hashing, security, encryption]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Hashing
shortDefinition: A one way process that turns any input into a fixed length code that cannot be turned back.
related: [encryption, password-manager, database, sql-injection]
faq:
  - q: "Why do websites store a hash of my password instead of the password itself?"
    a: "A hash lets the site check your password without ever storing it. When you sign in, the site hashes what you typed and compares it with the stored hash. A stolen database then holds no usable passwords."
  - q: "Can two different inputs give the same hash?"
    a: "In theory yes, but with a good hash function it is so unlikely that it does not matter in practice. The chance is far smaller than guessing a password by luck."
---

## What it means

Hashing is a one way process that turns any text into a fixed length code called a hash. The same input always gives the same hash, and even a tiny change in the input gives a completely different hash. The hash cannot be turned back into the original text.

Hashing is how websites store passwords safely. A site never keeps your real password. It keeps the hash, and when you sign in it hashes what you typed and checks that the two hashes match. If someone steals the database, they get hashes, not passwords.

Hashing also checks that files have not changed. A download page lists the hash of a file, and after downloading you can hash your copy and compare. If the two hashes match, the file arrived exactly as it was sent.

## Example

A student signs up for a forum with the password "sunny-day-42". The forum stores only the hash, a long string of letters and numbers. Later the forum is hacked, but the attacker finds hashes, not passwords, and the student's real password stays safe.

## Common confusion

People often mix up hashing with encryption, because both turn text into code that looks random. The difference is that hashing is one way. A hash cannot be turned back into the original text, while encryption can be reversed with the right key. That is why websites store a hash of your password instead of the password itself.

## Related terms

- {{link:GLS-0120}}
- {{link:GLS-0133}}
- {{link:GLS-0054}}
- {{link:GLS-0127}}
