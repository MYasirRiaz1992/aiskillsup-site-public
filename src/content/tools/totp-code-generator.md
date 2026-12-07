---
id: TLS-0237
title: TOTP Code Generator
slug: totp-code-generator
description: "Make a 6 digit TOTP code from a Base32 secret you type in, with a 30 second countdown bar, all in your browser and never sent anywhere."
category: web-development-tools
subcategory: ""
topics: [totp, security, authentication, code, two-factor]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: totp-code-generator
faq:
  - q: "What does the TOTP Code Generator do?"
    a: "It takes a Base32 secret you type in and makes the 6 digit code that changes every 30 seconds, the same kind of code an authenticator app shows for two factor sign in."
  - q: "Where do I get a Base32 secret?"
    a: "The site or app that offers two factor sign in shows you the secret when you turn it on, often as a QR code with the secret written under it. Type that secret here."
  - q: "Does my secret leave my browser?"
    a: "No. Your secret is typed by you and never sent anywhere. The code is made in your browser with the built in crypto tools, and nothing is saved."
  - q: "Why does the code change every 30 seconds?"
    a: "The code is built from the current time, cut into 30 second steps. When the next step starts, the code changes, so an old code stops working after a short time."
  - q: "What if the code does not work on the site?"
    a: "Check that the secret is typed right, with no extra space, and that your device clock is right. A wrong secret or a wrong clock gives a different code."
---

A TOTP code is the 6 digit code an authenticator app shows when you sign in with two factor authentication. This tool makes that code from a Base32 secret you type in. The secret is typed by you and never sent anywhere, and the code changes every 30 seconds, with a countdown bar that shows how long the current code lasts.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Type your Base32 secret into the box. The code appears at once, with a countdown bar that shows the seconds left before it changes. Press Try an example to use the sample secret JBSWY3DPEHPK3PXP. Press Copy result to copy the code, or Download result to save it as a text file. Press Clear to empty the box. Press Enter to make the code again, or Escape to clear it. If the secret has a letter or digit that is not valid Base32, the tool shows a plain message and asks you to check it.

## The logic

The tool reads your Base32 secret and turns it into bytes with its own Base32 decoder. It takes the current Unix time, which is the number of seconds since 1 January 1970, and divides it by 30 to get the current time step. It then makes an HMAC with SHA-1 from the secret and the time step, using the built in crypto tools. From that result it picks 4 bytes and turns them into a number, then keeps the last 6 digits as the code. The countdown bar shows 30 minus the seconds passed in the current step, so you can see when the code will change.

## Worked example

Press Try an example. The sample secret is JBSWY3DPEHPK3PXP, which is the Base32 form of the word Hello with an exclamation mark. At Unix time 0 the code is 282760. At Unix time 59 the code is 996554, because Unix time 59 sits in the second 30 second step, so the code is different. In the live tool the code always comes from the current time, so it changes every 30 seconds.

## What the result means

The result is a 6 digit code that is valid only for the current 30 second step. Type it into the site or app before the countdown bar runs out. If the bar is nearly empty, wait for the next code and use that one instead. If the code never works, the secret is likely typed wrong or your device clock is off, because the code depends on both.
