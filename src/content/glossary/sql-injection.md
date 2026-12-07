---
id: GLS-0127
title: SQL Injection
slug: sql-injection
description: "SQL injection is an attack that sneaks database commands into a web form. Learn how it works, what damage it can do, and the simple fix that stops it."
category: security
topics: [sql-injection, security, database]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: SQL Injection
shortDefinition: An attack that sneaks database commands into a web form so the database runs them as its own code.
related: [xss, csrf, database, query]
faq:
  - q: "How does a login form let an attacker in without a password?"
    a: "If the form pastes the typed text straight into a database query, the attacker can type code that changes the query. The classic trick makes the query always true, so the database accepts the login."
  - q: "What is the fix for SQL injection?"
    a: "Use prepared statements, also called parameterised queries. The database then treats user input as data only, never as code, so injected commands cannot run."
---

## What it means

SQL injection is an attack on a website that stores data in a database. The attacker types database commands into a normal web form, such as a login box or a search box. If the site builds its database query by pasting the typed text straight into the query, the database runs the attacker's commands as if they were its own code.

The damage can be large. An attacker can log in without a password, read private data such as emails and card numbers, change records, or delete whole tables. Many famous data breaches started with this one weakness.

The fix is simple and well known. Developers must use prepared statements, where the database treats user input as data only and never as code. Input should also be checked and limited to what the field expects, such as only letters for a name.

## Example

A shop site has a login form. An attacker types a small piece of SQL into the username box that turns the password check into "always true". The site built its query by pasting the input in, so the database accepts the login. The attacker is now inside the shop's admin area without knowing any password.

## Common confusion

People often mix up SQL injection with XSS, because both are injection attacks on websites. The difference is the target. SQL injection sends commands to the database behind the site, while XSS plants a script that runs in the browsers of other visitors. One attacks the data, the other attacks the users.

## Learn more

To learn how databases and queries work, take {{link:CRS-0032}}.

## Related terms

- {{link:GLS-0128}}
- {{link:GLS-0129}}
- {{link:GLS-0054}}
- {{link:GLS-0060}}
