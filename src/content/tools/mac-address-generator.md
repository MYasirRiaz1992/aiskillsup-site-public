---
id: TLS-0267
title: MAC Address Generator
slug: mac-address-generator
description: "Create a random MAC address in standard uppercase hex form. Pick a local unicast address or a plain random one and copy it with one press."
category: web-development-tools
topics: [mac address generator, mac address, network, hardware address, random generator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: mac-address-generator
faq:
  - q: "What is a MAC address?"
    a: "A MAC address is a hardware address for a network device. It has 6 bytes written as uppercase hex pairs joined with colons, such as 99:72:DA:AB:2C:86."
  - q: "What does the seed do?"
    a: "The seed is a number that starts the random number maker. The same seed always gives the same MAC address, so you can repeat an address, while a blank seed gives a fresh random one each time."
  - q: "What is a local unicast address?"
    a: "A local unicast address is a MAC address meant for local use, not one set by a maker. Its first byte has its second hex digit as 2, 6, A or E, which marks it as local and unicast."
  - q: "Can I use a made up MAC address on a real device?"
    a: "You can use one for tests, labs and mock setups. Do not copy a real device address, and check your network rules before you use a made up address on a live network."
  - q: "What does the chart show?"
    a: "The chart shows the six bytes of the address as bars, so you can see the size of each byte at a glance."
---

A MAC address marks a network device, and test setups often need a fresh one. This free MAC address generator makes a random address in standard uppercase hex form. You can make a plain random address or a local unicast one, and you can use a seed number to repeat the same address.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Leave the seed box blank for a fresh random address, or type a whole number such as 42 to repeat the same address. Tick the local unicast box if you want a local unicast address, where the second digit of the first byte is 2, 6, A or E. Press Generate MAC address and the tool shows the address and its type. Press Try an example to check the tool with seed 42. Press Clear to start again, Copy result to copy the address, or Download result to save it as a text file.

## The logic

The tool uses a small seeded random maker called mulberry32. It takes the seed number and makes six bytes, each from 0 to 255, in a fixed order, so the same seed always gives the same six bytes. Each byte is written as two uppercase hex digits, and the six pairs are joined with colons. For a local unicast address, the tool fixes the first byte so its lowest bit is 0 and its next bit is 1, which makes the second hex digit 2, 6, A or E. With a blank seed, the tool picks a fresh random seed each time.

## Worked example

Use the example: seed 42 with the local unicast box left off. The tool gives the MAC address 99:72:DA:AB:2C:86. Run it again with the same seed 42 and you get the same address, 99:72:DA:AB:2C:86, every time. Tick the local unicast box with seed 42 and the tool gives 9A:72:DA:AB:2C:86, where the second digit of the first byte is A, which marks it as local unicast.

## What the result means

The address is ready to copy into a test setup, a lab config or a mock device list. If you need the same address again later, keep the seed number, because the same seed always gives the same address. If you need a new address, leave the seed blank and press Generate again.
