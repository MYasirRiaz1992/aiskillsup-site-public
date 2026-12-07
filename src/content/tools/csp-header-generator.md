---
id: TLS-1455
title: CSP Header Generator
slug: csp-header-generator
description: "Build a Content-Security-Policy header from the directives you pick, free in your browser. Copy the header and paste it into your site settings."
category: web-development-tools
topics: [content security policy, csp, security headers, web security, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: csp-header-generator
faq:
  - q: "What is a Content-Security-Policy header?"
    a: "It is a header your site sends with each page. It tells the browser which sources are allowed for scripts, styles, images and other parts, so bad code from other places is blocked."
  - q: "What does 'self' mean in a policy?"
    a: "'self' means only your own site. A rule like script-src 'self' lets scripts from your own pages run, and blocks scripts loaded from other sites."
  - q: "What does 'none' mean in a policy?"
    a: "'none' means nothing is allowed for that part. A rule like object-src 'none' blocks all plugins and embeds, which is the safe choice for most sites."
  - q: "Where do I put the header?"
    a: "You add it in your hosting or server settings, where response headers are set. The exact place depends on your host, so check its guide for custom headers."
  - q: "Can a strict policy break my site?"
    a: "Yes, it can. If your site loads a script, font or image from another site, that part will stop working until you allow its source. Test the policy on a test copy first."
---

A Content-Security-Policy header, often called CSP, is a set of rules your site sends with each page. It tells the browser which sources are allowed for scripts, styles, images, fonts and other parts. When a page tries to load something from a source that is not allowed, the browser blocks it. That simple rule stops many attacks where bad code is slipped into a page, because the bad code comes from a source your policy never allowed.

## Try next

- {{link:TLS-1392}}
- {{link:TLS-0012}}

## How to use

Pick a source for each part of the page: default, script, style, image, font, connect and object. The safe start is 'self' for most parts and 'none' for objects. Tick Upgrade insecure requests if you want the browser to change plain http links to https. Type an extra directive if you need one, such as frame-ancestors 'none'. Press Generate CSP header and read the answer under the buttons. Press Try an example to see a basic safe header, or press Clear to start again. Press Copy result to copy the header, or Download result to save it as a text file.

## The logic

The tool joins your choices into one header line. It starts with Content-Security-Policy, then lists each directive in a fixed order: default-src, script-src, style-src, img-src, font-src, connect-src and object-src. Each directive is followed by its source, and the parts are split with a semicolon and a space. The upgrade rule and any extra directive are added at the end when you set them.

## Worked example

Keep default-src as 'self' and script-src as 'self', with the other parts on their safe starts. Press Generate CSP header. The tool shows a header starting with "Content-Security-Policy: default-src 'self'; script-src 'self'". You can check the answer: the header name comes first, then each rule in order, and each rule names the part and the source it allows.

## What the result means

The result is a header line you can paste into your hosting or server settings. It is a starting point, not a final answer for every site. If your site loads a font, a video or a script from another site, that part will be blocked until you allow its source. Test the header on a test copy of your site, open each page, and check that images, styles and scripts still load.
