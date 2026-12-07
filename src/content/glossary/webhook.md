---
id: GLS-0137
title: Webhook
slug: webhook
description: "A webhook is an automatic message one app sends another when something happens. Learn how webhooks work, when to use them, and see an example."
category: automation-and-work
topics: [webhook, api, automation]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Webhook
shortDefinition: "An automatic message one app sends to another app when a chosen event happens."
related: [api, trigger, automation]
faq:
  - q: "How is a webhook different from an API?"
    a: "With an API you ask for data when you want it. With a webhook the other app sends you data the moment an event happens, so you do not need to keep asking."
  - q: "Do webhooks need a server?"
    a: "Yes. The app that gets the webhook needs a web address on a server that can listen for the message and act on it."
---
## What it means

A webhook is an automatic message that one app sends to another app when a chosen event happens. The message is sent at once, without anyone asking for it.

The difference from a normal API call is who starts the talk. With an API, your app asks the other app for news. With a webhook, the other app tells your app when something happens. That saves time and work, because your app does not need to keep asking.

Webhooks are used for events that matter now. A shop sends a webhook when a new order is paid. A code site sends a webhook when new code is pushed. A form sends a webhook when a person fills it in. The app that gets the message can then start its own job, such as sending an email or updating a record.

To use a webhook, you give the first app a web address to send the message to. That address must belong to a server that is ready to listen and act on the message.

## Example

A small shop uses a payment app and an email app. When a customer pays, the payment app sends a webhook to the shop server. The server reads the message, then tells the email app to send a receipt to the customer. The receipt goes out seconds after the payment, with no one touching a button.

## Common confusion

People often mix up a webhook and an API. With an API, your app asks the other app for news when you want it. With a webhook, the other app sends you a message the moment an event happens, and you do not ask at all. A webhook is a push, while an API call is a pull.

## Learn more

To learn how apps send data to each other over HTTP, take {{link:CRS-0037}}.

## Related terms

- {{link:GLS-0001}}
- {{link:GLS-0138}}
- {{link:GLS-0135}}
