---
id: GLS-0133
title: Password Manager
slug: password-manager
description: "A password manager stores all your passwords safely behind one master password. Learn how it works and why it beats reusing passwords."
category: security
topics: [password-manager, security, encryption]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Password Manager
shortDefinition: A tool that stores all your passwords in an encrypted vault that opens with one master password.
related: [encryption, two-factor-authentication, hashing, phishing]
faq:
  - q: "Is it safe to keep all my passwords in one place?"
    a: "Yes, if the manager is a trusted one. The vault is encrypted, so even the company cannot read it. The risk of one strong master password is far smaller than reusing weak passwords everywhere."
  - q: "What happens if I forget my master password?"
    a: "Most managers cannot reset it, because they cannot read your vault. Write the master password on paper and keep it somewhere safe, separate from your devices."
---

## What it means

A password manager is a tool that stores all of your passwords in one encrypted vault. The vault opens with a single master password, and the manager fills in your logins for you when you visit a site.

It solves the biggest password problem, which is reuse. Most people cannot remember a different strong password for every site, so they reuse one or two. When one site is breached, the same password opens all their other accounts. A password manager lets every site have its own long random password, and you only have to remember one.

Good managers also warn you about weak or reused passwords, and about passwords that appeared in a known breach. Many can store secure notes, card details, and the codes used for two-factor authentication.

## Example

A student uses the same password on ten sites. After a breach on one forum, she installs a password manager, lets it make a new random password for each site, and stores them all in the vault. Now a breach on any one site cannot open the other nine.

## Common confusion

People often think a password manager is the same as letting the browser save passwords, but the browser only stores them in plain form on the device. A password manager keeps them in an encrypted vault and makes a different random password for every site. It also warns you when a password is weak or has leaked. The browser save prompt does none of that.

## Learn more

To learn the basics of keeping your accounts safe, take {{link:CRS-0039}}.

## Related terms

- {{link:GLS-0120}}
- {{link:GLS-0122}}
- {{link:GLS-0121}}
- {{link:GLS-0123}}
