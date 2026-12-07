---
id: TLS-0179
title: Fake User Generator
slug: fake-user-generator
description: "Make a fake user profile in your browser, with a made up name, username, email, age, job and city. The data is fake and is not a real person."
category: web-development-tools
subcategory: ""
topics: [fake user, fake profile, mock data, testing, user]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: fake-user-generator
faq:
  - q: "What does this tool make?"
    a: "It makes one fake user profile with a made up name, username, email, age, job and city. You can press the button again to make a new one."
  - q: "Is this a real person?"
    a: "No. Every value is picked from a short built in list of made up values. It is not a real person, and you must not use it to pretend to be someone."
  - q: "Why would I need a fake user?"
    a: "You need one when you test a sign up form, a profile page or a user list. A fake user lets you see how the page looks without typing in any real person details."
  - q: "Can I use the email to sign up somewhere?"
    a: "No. The email ends in example.com, which is a made up domain for examples. It is not a real mailbox, and the profile is not a real account."
  - q: "Does the tool send anything anywhere?"
    a: "No. The profile is made in your browser and never sent anywhere. It is not saved either, so copy or download it before you leave the page."
---

When you test a sign up form or a profile page, you need a user to fill it in. Using your own details or a real person details is not a good idea for a test. This tool makes a fake user profile in the browser, with a made up name, username, email, age, job and city, so you can test your page safely.

## Try next

- {{link:TLS-0057}}
- {{link:TLS-0063}}

## How to use

Press Generate user and the fake profile appears below, with one line for each field. Press Try an example to make a sample profile. Press Copy result to copy the profile as plain text, or Download result to save it as a text file. Press Clear to start again. The data is made up and is not a real person, and you must not use it to pretend to be someone.

## The logic

The tool picks each value from a short built in list. The name is a first name plus a last name. The username and the email are made from that name in lower case, and the email ends in example.com. The age is a whole number from 18 to 67. The job and the city are picked from their own lists. The visual shows two bars: one for the age out of 100, and one for the length of the name.

## Worked example

Press Try an example. The tool makes one fake user profile with six lines: name, username, email, age, job and city. In our test with a fixed first pick, the profile was Ava Smith, username ava.smith, email ava.smith@example.com, age 18, job Teacher, and city Karachi. Your own result will pick different values, because the picks are random each time.

## What the result means

The result is a made up profile you can use to test a form or a page. If a field looks wrong for your test, just press Generate user again for a new profile. If the result is empty, press Generate user once more. Remember that the profile is not a real person, so do not use it to sign up, log in, or pretend to be someone.
