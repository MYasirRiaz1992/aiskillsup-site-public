---
id: GLS-0117
title: Environment Variable
slug: environment-variable
description: "An environment variable is a named setting stored outside your code. Learn how it keeps secrets safe and lets the same app run in different places."
category: devops-and-cloud
topics: [environment-variable, deployment, staging-environment]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Environment Variable
shortDefinition: "A named setting stored outside the code that the app reads when it starts."
related: [deployment, staging-environment, container, serverless]
faq:
  - q: "Why not just write the setting in the code?"
    a: "Settings change between places, and secrets in code can leak when code is shared. A variable keeps the code the same everywhere and lets each place supply its own values."
  - q: "Where do I set an environment variable?"
    a: "On your own computer you set it in the terminal or a local file. On a server or cloud service you set it in the service settings, where the app can read it at start up."
---

## What it means

An environment variable is a named setting stored outside your code. It is a simple pair: a name and a value, like DATABASE_URL or API_KEY. The app reads the value when it starts, and uses it to know where to connect or which secret to use.

The same code runs in many places: on your laptop, on a staging server, and on the live servers. Each place needs different settings. The laptop uses a small test database. The live site uses the real one. If the settings were written in the code, you would need a different copy of the code for each place. With environment variables, the code stays the same, and each place supplies its own values.

Secrets are the best reason to use them. A password or an API key must never sit in shared code, because anyone who sees the code would see the secret. Stored as an environment variable, the secret lives only on the machine that needs it.

Good habits are simple: give each variable a clear name in capital letters, keep a list of the names the app needs, and never share the real values in chat or in code.

## Example

A chat app needs a secret key to send messages. The developer stores the key as an environment variable on the server. The code reads it at start up, and the secret never appears in the shared code.

## Common confusion

People mix environment variables up with settings saved in the code. A setting in the code is fixed for every place the app runs. An environment variable lives outside the code and changes per place. Secrets must never sit in the code; they belong in environment variables or a secret store.

## Learn more

To learn how to work with settings on the command line, take {{link:CRS-0013}}.

## Related terms

- {{link:GLS-0118}}
- {{link:GLS-0119}}
- {{link:GLS-0107}}
- {{link:GLS-0111}}
