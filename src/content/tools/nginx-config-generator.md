---
id: TLS-0172
title: Nginx Config Generator
slug: nginx-config-generator
description: "Fill in a server name, root folder, port and proxy settings to build an nginx server block. Copy or download the text to use in your own config file."
category: web-development-tools
subcategory: ""
topics: [nginx, server, config, web server, proxy]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: nginx-config-generator
faq:
  - q: "What is an nginx server block?"
    a: "It is a short block of text that tells nginx how to serve one site. It names the port, the server name, the root folder, and how to handle each request."
  - q: "What is a server name?"
    a: "It is the domain name of your site, like example.com. Nginx uses it to know which site a visitor asked for when one server hosts more than one site."
  - q: "What is the root folder?"
    a: "It is the folder on the server where your site files live, like /var/www/html. Nginx serves files from that folder when no proxy is set."
  - q: "When should I use a proxy pass?"
    a: "Use it when your app runs on its own, like a Node app on port 3000, and you want nginx to send visitors to it. Fill in the app address, like http://localhost:3000, and leave the root folder out."
  - q: "Does the tool run or test the config?"
    a: "No. It only builds the text from the values you fill in. It does not run or test the config, so check the file and test it with nginx yourself before you use it."
---

Nginx serves a site from a server block, a short block of text that names the port, the server name, the root folder and how to handle requests. Writing it by hand is easy to get wrong, because a missing semicolon or a wrong line breaks the whole file. This tool builds the server block from the values you fill in, and you can copy or download the finished text.

## Try next

- {{link:TLS-0066}}
- {{link:TLS-0063}}

## How to use

Fill in the server name first, for example example.com, and the port, for example 80. Then fill in the root folder, for example /var/www/html, if nginx should serve files, or fill in the proxy pass, for example http://localhost:3000, if nginx should send visitors to your app. The tool builds the server block as you type and shows it below the form, with bars for the number of lines and characters. Press Try an example to fill in a plain file site. Press Copy result to copy the text, or Download result to save it as a text file. Press Clear to start again, or press Escape in a field to clear the form. The tool does not run or test the config.

## The logic

The tool writes a server block with listen for the port and server_name for the domain. If you gave a proxy pass, it writes a location block with proxy_pass and the address you gave, and it leaves the root folder out. If you did not give a proxy pass, it writes the root folder and a location block with try_files, which tells nginx to serve the file if it exists and show a 404 page if it does not. The server name and the port are required. If either one is empty, the tool shows a plain error and asks you to fill it in.

## Worked example

Press Try an example. The server name is example.com, the root folder is /var/www/html, and the port is 80, with no proxy pass. The tool builds a server block with listen 80, server_name example.com, root /var/www/html, and a location block with try_files $uri $uri/ =404. Fill in a proxy pass of http://localhost:3000 instead, and the location block changes to proxy_pass http://localhost:3000, with no root line.

## What the result means

Each line in the result is one setting for the site. Listen is the port, server_name is the domain, root is the folder with your files, and the location block says what nginx does with each request. A try_files line means nginx serves files itself, while a proxy_pass line means nginx sends the request to your app. If a line is missing, check that you filled in that value.
