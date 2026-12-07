---
id: GLS-0120
title: Encryption
slug: encryption
description: "Encryption turns readable text into secret code that only the right key can unlock. Learn how it works, where it is used, and why it keeps your data safe."
category: security
topics: [encryption, security, https]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Encryption
shortDefinition: A way to turn readable data into secret code that only someone with the right key can read.
related: [hashing, https, ssl-certificate, vpn]
faq:
  - q: "Is encryption the same as hashing?"
    a: "No. Encryption can be reversed with the right key, so the original text can be read again. Hashing is one way, and the original text cannot be got back from the hash."
  - q: "Do I need encryption for a small website?"
    a: "Yes. Any site that takes a password, an email address or a payment must use encryption, and HTTPS gives every site encryption for free through a certificate."
---

## What it means

Encryption is a way to turn readable data into secret code. Only someone with the right key can turn the code back into the original data. If anyone else gets hold of the coded data, it looks like random letters and numbers, and it tells them nothing.

Encryption is used everywhere on the web. When you visit a site with HTTPS, your browser and the site agree on a key, and everything you send is encrypted on the way. That is why a password or card number typed into a secure site cannot be read by someone watching the network.

Encryption also protects stored data. Phones, laptops and cloud storage encrypt files at rest, so a stolen device does not give away its contents. Messaging apps encrypt chats end to end, so only the sender and the receiver can read them.

## Example

A student sends a message with a photo to a friend. The messaging app encrypts the photo before it leaves the phone. The photo travels across the internet as secret code, and only the friend's phone can unlock it. Even the company that runs the app cannot see the photo.

## Common confusion

People often mix up encryption with hashing, because both turn readable text into unreadable code. The difference is that encryption can be reversed. With the right key, the original text comes back, so encryption protects data that must be read again later. Hashing is one way only, so it is used to check things like passwords, not to hide data that must be recovered.

## Learn more

To learn how encryption protects data on the web, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0121}}
- {{link:GLS-0003}}
- {{link:GLS-0008}}
- {{link:GLS-0126}}
