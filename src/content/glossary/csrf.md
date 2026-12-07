---
id: GLS-0129
title: CSRF
slug: csrf
description: "CSRF is an attack that tricks your browser into sending a request you never meant to make. Learn how it works and why a secret token on each form stops it."
category: security
topics: [csrf, security, cookie]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: CSRF
shortDefinition: An attack that tricks a logged in browser into sending a request to a site without the user knowing.
related: [xss, sql-injection, cookie, https]
faq:
  - q: "What does CSRF stand for?"
    a: "Cross-Site Request Forgery. The attacker forges a request, meaning they make your browser send a request that looks real, to a site where you are already signed in."
  - q: "How is CSRF different from XSS?"
    a: "XSS plants a script that runs in your browser on the real site. CSRF does not run code on the site at all; it tricks your browser into sending a request to the site from somewhere else."
---

## What it means

CSRF stands for Cross-Site Request Forgery. It is an attack that tricks your browser into sending a request to a site where you are already signed in, without you knowing. The site trusts the request because it carries your login cookie, so it runs the action as if you asked for it.

The attack usually starts on a different page. You visit a harmful page, and it quietly loads an image or a form that points to the real site. Your browser sends the request, with your cookie attached, and the real site changes your email, your password, or sends money, all without you clicking anything on that site.

The fix is a CSRF token. The real site puts a secret random token in every form, and checks it on every request. A harmful page cannot know the token, so its forged request is rejected.

## Example

A student is signed into her bank in one tab and opens a forum link in another tab. The forum page hides a form that asks the bank to change her email address. Her browser sends the request with her bank cookie, but the bank checks the CSRF token, finds none, and refuses the change.

## Common confusion

People often mix up CSRF with XSS, because both attacks use a site the user trusts. The difference is that CSRF runs no code on the site. It only tricks the browser into sending a forged request from another page. XSS does the opposite and plants a script on the site itself, which then runs in the visitor's browser.

## Learn more

To learn how browsers send requests to servers, take {{link:CRS-0011}}.

## Related terms

- {{link:GLS-0128}}
- {{link:GLS-0127}}
- {{link:GLS-0009}}
- {{link:GLS-0003}}
