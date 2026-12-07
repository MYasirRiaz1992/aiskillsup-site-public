---
id: TLS-0399
title: Business Card Maker
slug: business-card-maker
description: "Draw a simple business card in your browser. Enter your name, job title, phone and email, then download the finished card as a PNG image."
category: text-and-writing-utilities
subcategory: ""
topics: [business, card, contact, name, phone, email]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: business-card-maker
faq:
  - q: "What does the Business Card Maker do?"
    a: "It draws a business card on a canvas from your name, job title, phone and email. The card is 1050 by 600 pixels, and you can download it as a PNG image."
  - q: "Are my details sent anywhere?"
    a: "No. Your details are used only in the browser on your own device and never sent anywhere. Nothing leaves your device."
  - q: "What size is the downloaded card?"
    a: "The card is 1050 by 600 pixels, a wide card shape that works well as a digital card image you can share."
  - q: "What happens if I leave the email empty?"
    a: "The tool shows a plain message and asks you to enter your email. It does not draw a card with a missing detail, and it does not crash."
  - q: "How do I save the finished card?"
    a: "Press Download result to save the card as a PNG image on your device, or press Copy result to copy a short text summary of the card."
---

A business card tells people who you are and how to reach you, in a few short lines. This tool draws a simple one in your browser from your name, job title, phone and email. The card appears on a canvas at once, and the finished card downloads as a PNG image. Your details are used only in the browser and never sent anywhere.

## Try next

- {{link:TLS-0308}}
- {{link:TLS-0314}}

## How to use

Type your name, job title, phone and email in the four boxes. The card draws at once on the canvas below, with your name in large text, your job title under it, and your phone and email near the bottom. Press Try an example to see a card for Ayesha Khan. Press Download result to save the card as a PNG image, or Copy result to copy a short text summary. Press Clear to start again, or press Escape on your keyboard to clear. If you leave any box empty, or type an email with no @ sign, the tool shows a plain message.

## The logic

A business card has a fixed layout, so the tool places each detail in its own spot on a 1050 by 600 pixel canvas. A blue band runs across the top, with a thin purple line under it, and the card has a light border. Your name is drawn in large bold text, your job title in smaller blue text under it, and your phone and email in smaller grey text near the bottom. Each line is placed by its x and y position, so the card looks the same every time. The canvas is then saved as a PNG image, which keeps the text sharp.

## Worked example

Enter the name Ayesha Khan, the job title Customer Support Assistant, the phone +92 300 1234567, and the email ayesha@example.com. The card shows Ayesha Khan in large text, Customer Support Assistant in blue under it, then Phone: +92 300 1234567 and Email: ayesha@example.com near the bottom. The result line reads: Business card for Ayesha Khan, Customer Support Assistant. Phone: +92 300 1234567. Email: ayesha@example.com. Card size 1050 by 600 pixels.

## What the result means

The result line repeats the details on the card, so you can check the spelling before you download it. The canvas shows the card as it will download, with the blue band at the top and your details in place. If a line is missing from the card, its box was empty or the email had no @ sign, so check the boxes and type the detail again. If the name looks too long for the card, shorten it, because the text does not wrap on a card.
