---
id: TLS-0401
title: ID Card Maker
slug: id-card-maker
description: "Make a simple ID card for a person in your browser. Type the name, role, ID number and organisation, see the card drawn, then save it as a PNG image."
category: text-and-writing-utilities
subcategory: ""
topics: [card, identity, badge, organisation, name]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: id-card-maker
faq:
  - q: "What does the ID Card Maker do?"
    a: "It draws a simple ID card on a canvas from the details you type: name, role, ID number and organisation. The card is 1000 by 640 pixels, ready to download as a PNG image."
  - q: "Do my details leave my browser?"
    a: "No. The details are used only in your browser on your own device and never sent anywhere. The card is drawn on your own device."
  - q: "Which details do I have to type?"
    a: "All four: name, role, ID number and organisation. The card draws only when every box has something in it, so no line is left blank."
  - q: "How do I save the card?"
    a: "Press Download result to save the card as a PNG image. You can print it, share it, or keep it as a file on your device."
  - q: "Is this an official identity card?"
    a: "No. It is a simple card for fun, for a class, or for a small group or event. It is not an official identity document and it has no security features."
---

An ID card shows who a person is at a glance: a name, a role, an ID number and the name of the organisation. This tool draws one for you in your browser from the details you type, on a canvas 1000 by 640 pixels, and lets you save it as a PNG image. Your details are used only in your browser and never sent anywhere.

## Try next

- {{link:TLS-0308}}
- {{link:TLS-0012}}

## How to use

Type the name in the first box, for example Aisha Khan. Then type the role, for example Teacher, the ID number, for example EMP-1024, and the organisation, for example AISkillsUp Academy. The card draws at once when all four boxes have something in them, with the organisation on a coloured band at the top, the name in large text, the role below it, and the ID number near the bottom. Press Try an example to see a card for Aisha Khan. Press Copy result to copy the card details as text, or Download result to save the card as a PNG image. Press Clear to start again, or press Escape on your keyboard to clear.

## The logic

The tool draws the card on a canvas, which is a drawing area in the browser 1000 pixels wide and 640 pixels high. It fills the background white, paints a blue band across the top for the organisation name, then writes each detail in turn: the name in large bold text, the role in smaller grey text, a line, then the label ID NUMBER with the number in bold below it. The text positions are fixed, so every card has the same neat layout no matter which details you type.

## Worked example

Type the name Aisha Khan, the role Teacher, the ID number EMP-1024 and the organisation AISkillsUp Academy. The card shows AISkillsUp Academy on the blue band at the top, Aisha Khan in large text, Teacher below it, and EMP-1024 as the ID number near the bottom. Download the card and you get a PNG image 1000 by 640 pixels with all four details on it.

## What the result means

The result is a picture of an ID card with your four details on it. If the card does not draw, one of the four boxes is still empty, so fill it in and the card appears. The text below the card lists the same details in plain text, which you can copy. The downloaded PNG is a simple card for a class, a small group or an event, not an official identity document.
