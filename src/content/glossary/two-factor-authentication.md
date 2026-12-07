---
id: GLS-0122
title: Two-Factor Authentication
slug: two-factor-authentication
description: "Two-factor authentication asks for a second proof of identity besides your password. Learn how it works and why it stops most account theft."
category: security
topics: [two-factor-authentication, security, password-manager]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Two-Factor Authentication
shortDefinition: A login step that asks for a second proof of identity, such as a code from your phone, besides your password.
related: [password-manager, phishing, social-engineering, encryption]
faq:
  - q: "What counts as the second factor?"
    a: "It can be something you have, like a code from an authenticator app or a text message, or something you are, like a fingerprint. A password alone is only one factor."
  - q: "Does two-factor authentication make my account fully safe?"
    a: "No, but it makes theft far harder. Even if someone learns your password, they still need your phone or your fingerprint to sign in, and most attackers give up at that point."
---

## What it means

Two-factor authentication, often shortened to 2FA, is a login step that asks for a second proof of identity besides your password. The first factor is something you know, your password. The second factor is usually something you have, such as a code from an app on your phone, or something you are, such as a fingerprint.

It exists because passwords leak. They are guessed, phished, or stolen in data breaches. With 2FA turned on, a stolen password is not enough. The attacker would also need your phone, and that is much harder to get.

The most common second factor is a six digit code that changes every 30 seconds, made by an authenticator app. Some sites send the code by text message, but an app code is safer, because text messages can be intercepted.

## Example

A student turns on 2FA for her email. A week later someone in another country tries to sign in with her password, which leaked in a breach. The site asks for a code from her phone. The attacker does not have it, so the sign in fails, and the student gets a warning about the attempt.

## Common confusion

People often think that answering a security question counts as a second factor. It does not. A security question is just another thing you know, like a password, so it adds no new proof. A real second factor must be something you have, like your phone, or something you are, like a fingerprint.

## Learn more

To learn the basics of keeping your accounts safe, take {{link:CRS-0039}}.

## Related terms

- {{link:GLS-0133}}
- {{link:GLS-0123}}
- {{link:GLS-0134}}
- {{link:GLS-0120}}
