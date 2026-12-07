---
id: TLS-0166
title: URL Parser
slug: url-parser
description: "Break a URL into its parts: protocol, host, port, path, query and fragment. Paste any full URL and see each part on its own line."
category: web-development-tools
subcategory: ""
topics: [url, parser, web address, protocol, web development]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: url-parser
faq:
  - q: "What is the protocol?"
    a: "It is the first part of the address, like http or https. It tells the browser how to talk to the server, and https means the talk is protected."
  - q: "What is the host?"
    a: "It is the name of the site, like example.com. It may also show the port after a colon, like example.com:8080."
  - q: "What is the path?"
    a: "It is the part after the host that says which page or file you want, like /path/page. The home page has just a slash."
  - q: "What are the query and the fragment?"
    a: "The query is the part after the question mark, with keys and values. The fragment is the part after the hash mark, and it points to a spot on the page."
  - q: "Why does my address show an error?"
    a: "The tool needs a full address that starts with a protocol like http:// or https://. An address with no protocol, like example.com on its own, shows a plain error."
---

A web address packs a lot of information into one line: how to connect, which site to reach, which door to knock on, which page to ask for, and which spot on the page to jump to. This tool pulls those parts apart and shows each one on its own line, so you can read a long address at a glance.

## Try next

- {{link:TLS-0063}}
- {{link:TLS-0064}}

## How to use

Paste a full URL in the box and press Parse, or press Enter. The tool shows the protocol, the host, the port, the path, the query and the fragment, each on its own line. Press Try an example to see a sample address broken apart. Press Copy result to copy the parts as plain text, or Download result to save them as a text file. Press Clear to start again. If the input is empty or is not a full URL, the tool shows a plain error instead of a wrong answer. The parsing happens in your browser and your input is never sent anywhere.

## The logic

The tool reads the address the same way a browser does. The protocol is the part before the colon and the two slashes. The host is the name between those slashes and the next slash, and it keeps the port with it when a port is given. The port on its own is the number after the colon in the host. The path is everything from the first slash after the host up to the question mark or the hash mark. The query is the part after the question mark, and the fragment is the part after the hash mark. When a part is missing, the tool shows (none) for the port, the query and the fragment. The bars show how long each part is.

## Worked example

Press Try an example. The address is https://example.com:8080/path/page?x=1#top. The tool shows the protocol https:, the host example.com:8080, the port 8080, the path /path/page, the query x=1, and the fragment top. The longest part is the host, so its bar is the longest.

## What the result means

Each part tells you one thing about the address. The protocol tells you how the browser connects, the host tells you which site, the port tells you which door on the server, the path tells you which page, the query tells you what data the page was given, and the fragment tells you which spot on the page to jump to. If the port shows (none), the address uses the usual port for its protocol. Use these parts when you need to fix a broken link, build a link by hand, or explain an address to someone else.
