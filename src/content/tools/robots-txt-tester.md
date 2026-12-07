---
id: TLS-0061
title: Robots.txt Tester
slug: robots-txt-tester
description: Test pasted robots.txt rules in your browser, free and instant. See whether a URL path is allowed or blocked for the user agent you choose.
category: seo-and-content-tools
subcategory: ""
topics: [seo, robots.txt, crawling, search, google]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: robots-txt-tester
faq:
  - q: "What is a robots.txt file?"
    a: "It is a small text file at the root of a website that tells search engine crawlers which parts of the site they may visit and which parts they should stay away from."
  - q: "What does this tool test?"
    a: "It tests the rules you paste, not a live robots.txt file. You paste the rules, pick a user agent and type a URL path, and it says whether that path is allowed or blocked."
  - q: "What is a user agent?"
    a: "A user agent is the name of the crawler or browser that visits the site, such as Googlebot. The star means the rules apply to all crawlers."
  - q: "What happens when an Allow rule and a Disallow rule both match?"
    a: "The longest matching rule wins. If both rules are the same length, the Allow rule wins, so the path is allowed."
  - q: "Does the tool save or send my rules?"
    a: "No. The test is worked out in your browser only, and your rules never leave your device."
---

A robots.txt file tells search engine crawlers which pages they may visit and which pages they should leave alone. A small mistake in that file can block a whole section of a website from search results, so it is worth testing the rules before you rely on them. This tool tests the rules you paste and says whether a URL path is allowed or blocked for the crawler you choose. It tests the pasted rules only, not a live robots.txt file.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-0057}}

## How to use

Click in the rules box and paste your robots.txt rules, one rule per line. Type the user agent in the second box, or leave the star, which means the rules apply to all crawlers. Type the URL path you want to test in the third box, such as /private/page.html. The result updates with every keystroke, so there is no button to press. The tool says Allowed or Blocked, and names the rule that decided it. Press Clear rules to empty the boxes and start again. Press Copy result to copy a short line with the result, which you can paste into a form or a message. Your rules stay on your own device the whole time, because the tool runs in your browser only.

## The logic

The tool reads the pasted rules into groups. Each group starts with one or more User-agent lines, followed by Allow and Disallow lines. A group that names the user agent you typed takes priority, and the star group applies to every agent. For the path you typed, the tool looks at the rules in the matching group. A rule matches when the start of the path matches the rule pattern. The star in a pattern stands for any text, and a dollar sign at the end of a pattern means the path must end there. The longest matching rule wins, and if two rules tie, the Allow rule wins. If no rule matches, the path is allowed by default. A Disallow line with nothing after it blocks nothing.

## Worked example

Take these rules: User-agent star, Disallow /private/, Allow /private/public.html. Test the path /private/page.html and the tool says Blocked, because the rule Disallow /private/ matches it. Test the path /private/public.html and the tool says Allowed, because the Allow rule is longer than the Disallow rule, so it wins. Test the path /about.html and the tool says Allowed, because no rule matches it, so it is allowed by default.

## What the result means

An Allowed result means the crawler you picked may visit that path under the rules you pasted. A Blocked result means the rules keep that crawler away, so the page may not appear in search results. If a page is blocked by mistake, shorten the Disallow rule so it covers less, or add a longer Allow rule for the page you want to keep open. Always test the exact path, because a rule that blocks a folder blocks every page inside it.
