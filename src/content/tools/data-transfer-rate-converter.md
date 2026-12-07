---
id: TLS-0475
title: Data Transfer Rate Converter
slug: data-transfer-rate-converter
description: Convert data transfer rates between bits, kilobits, megabits and gigabits per second and bytes, kilobytes, megabytes and gigabytes per second.
category: converter-tools
subcategory: ""
topics: [data transfer, internet speed, conversion, units, bandwidth]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: data-transfer-rate-converter
faq:
  - q: "How many megabytes per second is 100 megabits per second?"
    a: "100 megabits per second is 12.5 megabytes per second, because 100 divided by 8 is 12.5."
  - q: "How many megabits per second is 1 megabyte per second?"
    a: "1 megabyte per second is 8 megabits per second, because 1 byte is 8 bits."
  - q: "How many bytes per second is 1 kilobyte per second?"
    a: "1 kilobyte per second is 1000 bytes per second, because this tool uses decimal steps of 1000."
  - q: "How many megabytes per second is 1 gigabyte per second?"
    a: "1 gigabyte per second is 1000 megabytes per second."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

Internet speed, download speed and network speed are all the same kind of number, but they are written in different units. A broadband plan may promise 100 megabits per second, a download may show megabytes per second, and a file transfer may be listed in kilobytes per second, so the numbers are easy to mix up. This converter changes a data transfer rate from one unit to another in one step, so you can compare plans, downloads and transfers fairly.

## Try next

- {{link:TLS-0467}}
- {{link:TLS-0470}}

## How to use

Type the transfer rate in the first box. Then choose the unit you are starting from in the From list, and the unit you want in the To list. There are eight units to pick from, four measured in bits per second and four measured in bytes per second. Press Convert and read the answer under the buttons. If the two units are the same, the answer is the same number. Press Swap units if you want to turn the conversion round without typing the number again. If the box is empty, the tool asks you to enter a value first.

## The logic

Every unit in the tool is stored as a fixed number of bytes per second, using decimal steps of 1000. A bit per second is 0.125 bytes per second, a byte per second is 1 byte per second, a kilobyte per second is 1000 bytes per second, and a megabyte per second is 1,000,000 bytes per second. A kilobit per second is 125 bytes per second, a megabit per second is 125,000 bytes per second, and a gigabit per second is 125,000,000 bytes per second. To convert, the tool first changes your number into bytes per second, then changes those bytes per second into the unit you asked for. That is why the tool shows the answer to six decimal places at most.

## Worked example

A broadband plan promises 100 megabits per second. How many megabytes per second is that? Enter 100, choose Megabits per second as the first unit and Megabytes per second as the second, and press Convert. The tool shows 100 megabits per second is 12.5 megabytes per second. You can check the answer by hand, since 100 divided by 8 is 12.5, which matches the tool. The same rule works the other way, since 1 megabyte per second is 8 megabits per second, and 1 gigabyte per second is 1000 megabytes per second.

## What the result means

The answer tells you the same speed in a unit that matches what you are looking at. A download that shows megabytes per second can be compared with a plan that promises megabits per second once both are in the same unit. Use the result to judge whether a download is running at the speed you pay for, or to work out how long a file will take to move. If the answer looks far too big or too small, check that you picked the right units, and remember that 8 bits make 1 byte.
