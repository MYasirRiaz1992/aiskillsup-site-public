---
id: TLS-0265
title: IP Range Calculator
slug: ip-range-calculator
description: "Count how many IPv4 addresses sit between two addresses. Type a start and an end address to see the total count and the first and last address."
category: web-development-tools
topics: [ip range calculator, ip address, network range, ipv4, address count]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ip-range-calculator
faq:
  - q: "What is an IP range?"
    a: "An IP range is every address from a start address to an end address, including both ends. For example, the range from 192.168.1.1 to 192.168.1.10 holds 10 addresses."
  - q: "Does the count include the start and end addresses?"
    a: "Yes. Both the start address and the end address count as part of the range, so a range from one address to the same address holds 1 address."
  - q: "What if the start address comes after the end address?"
    a: "The tool shows a plain error and asks you to type a start address that is the same as or before the end address. Swap the two addresses and try again."
  - q: "Can the range cross into a new third number, such as from 192.168.1.250 to 192.168.2.5?"
    a: "Yes. The tool counts across the whole range, so it counts the rest of the first group plus the start of the next group."
  - q: "What does the chart show?"
    a: "The chart shows the total addresses in the range, with a bar for the total and a marker for the start and end addresses."
---

When you plan a network, you often need to know how many addresses a block holds. This free IP range calculator counts them for you. Type a start address and an end address, and it shows the total count plus the first and last address in the range.

## Try next

- {{link:TLS-1390}}
- {{link:TLS-0057}}

## How to use

Type the start address in the first box, for example 192.168.1.1. Type the end address in the second box, for example 192.168.1.10. Press Calculate range and the tool shows the start address, the end address and the total addresses in the range. Press Try an example to check the tool with 192.168.1.1 to 192.168.1.10. Press Clear to start again, Copy result to copy the count, or Download result to save it as a text file.

## The logic

The tool reads each address as four numbers from 0 to 255 and turns it into one big number, so addresses can be compared and counted in order. It checks that the start number is not bigger than the end number. If it is, the tool shows a plain error. If the order is fine, the total is the end number minus the start number plus 1, because both ends count. The chart under the result shows the total as a bar, with a marker for the start and end addresses.

## Worked example

Use the example: start 192.168.1.1 and end 192.168.1.10. The tool gives 10 total addresses. A range from 10.0.0.1 to 10.0.0.1 gives 1 total address, because the start and the end are the same address. If you type a start address after the end address, such as start 192.168.1.10 and end 192.168.1.1, the tool shows an error and asks for a start address that comes first.

## What the result means

The total is the number of addresses you have to work with in that range. If you need addresses for 20 devices and the total is 10, the range is too small, so widen it by moving the end address further out. If the tool shows an error, check that you did not swap the start and end addresses.
