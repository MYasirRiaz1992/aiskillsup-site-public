---
id: GLS-0128
title: XSS
slug: xss
description: "XSS is an attack that plants harmful scripts into a web page so they run in other people's browsers. Learn how it works and how sites stop it."
category: security
topics: [xss, security, front-end]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: XSS
shortDefinition: An attack that plants a harmful script into a web page so it runs in the browsers of other visitors.
related: [sql-injection, csrf, cookie, front-end]
faq:
  - q: "What does XSS stand for?"
    a: "Cross-Site Scripting. The short form is XSS instead of CSS because CSS already means Cascading Style Sheets, so the letter X is used to avoid confusion."
  - q: "Can XSS steal my login session?"
    a: "Yes. A planted script can read your session cookie and send it to the attacker, who can then use it to act as you on that site. That is why sites must never show user input as raw code."
---

## What it means

XSS stands for Cross-Site Scripting. It is an attack that plants a harmful script into a web page, so the script runs in the browsers of other people who visit that page. The script runs with the trust of the real site, so the browser treats it as safe.

The attack starts where a site shows user input back on a page, such as a comment box or a search box. If the site does not clean the input, an attacker can type a script instead of plain text. Every visitor who opens that page then runs the attacker's script.

A planted script can steal session cookies, change what the page shows, or send the visitor to a fake login page. The fix is to escape user input before showing it, so the browser treats it as text, and to use a content security policy that limits which scripts may run.

## Example

A student posts a comment on a class forum. The comment contains a script that sends the reader's session cookie to the attacker. The forum shows the comment as raw code instead of plain text, so every classmate who reads the post runs the script, and the attacker collects their sessions.

## Common confusion

People often mix up XSS with CSRF, because both attacks use a trusted site. In XSS, a harmful script is planted on the site and runs in the visitor's browser. In CSRF, no script runs on the site at all. The attacker only tricks the browser into sending a request the user never meant to make.

## Learn more

To learn how scripts work in the browser, take {{link:CRS-0008}}.

## Related terms

- {{link:GLS-0127}}
- {{link:GLS-0129}}
- {{link:GLS-0009}}
- {{link:GLS-0011}}
