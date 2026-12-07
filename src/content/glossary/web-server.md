---
id: GLS-0010
title: Web Server
slug: web-server
description: "A web server is a computer that stores a website's files and sends them to a browser when someone asks for a page. Learn how it works."
category: web
topics: [web-server, web, server]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Web Server
shortDefinition: "A computer that stores a website's files and sends them to a browser when someone asks for a page."
related: [hosting, back-end, http, cdn]
faq:
  - q: "Is a web server a computer or a program?"
    a: "It is both. The name means the computer that serves the site, and also the program on it, such as Nginx or Apache, that answers browser requests."
  - q: "What is the difference between a web server and hosting?"
    a: "Hosting is the service of renting space on a server. The web server is the computer and program that does the actual work of sending pages."
---

## What it means

A web server is a computer that stores the files of a website and sends them to anyone who asks. When you type an address into your browser, your browser asks the web server for that page. The server finds the file and sends it back, usually in less than a second.

The same name also means the program that does this work. Common web server programs are Nginx and Apache. They listen for requests, find the right file, and send it. If the page needs work done first, such as reading a database, the web server passes the request to the back-end program.

A web server must be on all the time, because a visitor can arrive at any hour. That is why sites live on servers in data centres, not on a home computer. The server also keeps logs of every visit, which helps the site owner see what is popular and spot problems.

## Example

A school puts its timetable page on a web server. A parent opens the page from home, and the browser asks the server for the file. The server sends the timetable page, and the parent reads it. The school's own computers could all be off, and the page would still load.

## Common confusion

People mix up a web server with hosting. Hosting is the service of renting space for your files. A web server is the computer or program that stores those files and sends them to browsers.

## Learn more

To see how a server answers browser requests, take {{link:CRS-0036}}.

## Related terms

- {{link:GLS-0006}}
- {{link:GLS-0012}}
- {{link:GLS-0002}}
- {{link:GLS-0007}}
