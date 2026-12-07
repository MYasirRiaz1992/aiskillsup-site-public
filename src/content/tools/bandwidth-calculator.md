---
id: TLS-0268
title: Bandwidth Calculator
slug: bandwidth-calculator
description: "Work out how much data your connection moves in a set time. Enter your speed in Mbps and the time in seconds to see the total in MB and GB."
category: web-development-tools
topics: [bandwidth calculator, data transfer, internet speed, Mbps, download size]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bandwidth-calculator
faq:
  - q: "What is bandwidth?"
    a: "Bandwidth is how fast your connection can move data, measured in Mbps, which means megabits per second. A higher number means data moves faster."
  - q: "Why does the tool divide by 8?"
    a: "Speed is measured in bits, but file sizes are measured in bytes. There are 8 bits in 1 byte, so the tool divides the total bits by 8 to get MB."
  - q: "What is the difference between MB and GB?"
    a: "GB is a bigger unit than MB. There are 1024 MB in 1 GB, so 750 MB is about 0.73 GB."
  - q: "Can I use minutes instead of seconds?"
    a: "No. The time box takes seconds only. To use minutes, multiply the minutes by 60 first. For example, 5 minutes is 300 seconds."
  - q: "Why do I get an error for 0 speed or 0 time?"
    a: "With 0 speed no data moves, and with 0 time nothing has time to move. The tool needs a speed above 0 Mbps and a time above 0 seconds to work out an answer."
---

Your internet speed tells you how fast data moves, but it does not tell you how much data moves in a minute or an hour. This free bandwidth calculator turns speed and time into a plain data total. Enter your speed in Mbps and a time in seconds, and the tool shows how many MB and GB move in that time.

## Try next

- {{link:TLS-1506}}
- {{link:TLS-1496}}

## How to use

Type your connection speed in Mbps in the first box, for example 100. Type the time in seconds in the second box, for example 60. Press Calculate and the tool shows the data moved in MB and GB, plus the total in megabits, with a small bar chart. Press Try an example to check the tool with 100 Mbps for 60 seconds. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool first works out the total in megabits by multiplying speed by time. Then it divides by 8, because 8 bits make 1 byte, to get MB. It divides MB by 1024 to get GB. If speed or time is 0 or less, the tool shows an error, because no data can move without speed or time.

## Worked example

Use 100 Mbps for 60 seconds. First multiply 100 by 60 to get 6000 megabits. Divide 6000 by 8 to get 750 MB. Divide 750 by 1024 to get about 0.73 GB. The result reads: 100 Mbps for 60 seconds moves 750 MB (0.73 GB). Try 10 Mbps for 10 seconds and you get 100 megabits, which is 12.5 MB.

## What the result means

The MB total is the size of the data that moves in the time you entered. A bigger speed or a longer time gives a bigger total. Use it to check if a video call, a file upload or a backup fits in your data plan. If the total is bigger than your plan allows, use a shorter time or a lower quality setting that needs less data.
