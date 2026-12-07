---
id: TLS-0266
title: IPv4 to IPv6 Converter
slug: ipv4-to-ipv6-converter
description: "Convert any IPv4 address to its IPv6 mapped form in seconds. Type a valid IPv4 address and get the matching IPv6 address right away."
category: web-development-tools
topics: [ipv4 to ipv6 converter, ipv6, ipv4, ip address, network]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: ipv4-to-ipv6-converter
faq:
  - q: "What is an IPv4 mapped IPv6 address?"
    a: "It is an IPv6 address that carries an IPv4 address inside it, written as ::ffff: followed by the IPv4 address, such as ::ffff:192.168.1.1. It lets IPv6 software talk to an IPv4 address."
  - q: "What is the full hex form?"
    a: "The full form writes the four IPv4 numbers as two hex groups, such as ::ffff:c0a8:0101 for 192.168.1.1. It means the same address as the dotted mapped form."
  - q: "Does the converter change my address?"
    a: "No. The mapped address still points to the same IPv4 address. It only writes it in IPv6 form."
  - q: "What happens if I type an invalid address?"
    a: "The tool shows a plain error and asks for a valid IPv4 address, with four numbers from 0 to 255 joined by dots, such as 192.168.1.1."
  - q: "What does the chart show?"
    a: "The chart shows the four numbers of your IPv4 address as bars, so you can see the size of each part of the address at a glance."
---

IPv6 is the newer address system, but most networks still use IPv4. A mapped address bridges the two, so IPv6 software can reach an IPv4 address. This free IPv4 to IPv6 converter turns any IPv4 address into its mapped IPv6 form, in both the dotted form and the full hex form.

## Try next

- {{link:TLS-1390}}
- {{link:TLS-1413}}

## How to use

Type an IPv4 address in the box, for example 192.168.1.1. The address must have four numbers from 0 to 255 joined by dots. Press Convert to IPv6 and the tool shows the IPv6 mapped address and the full hex form. Press Try an example to check the tool with 192.168.1.1. Press Clear to start again, Copy result to copy the address, or Download result to save it as a text file.

## The logic

The tool reads your address as four numbers and checks that each one is from 0 to 255. If any part is missing, too big or not a number, it shows a plain error. For a valid address it builds the mapped form by putting ::ffff: in front of the same four numbers. It also builds the full form by writing the four numbers as two hex groups. The chart under the result shows the four numbers as bars.

## Worked example

Use the example: 192.168.1.1. The tool gives the mapped address ::ffff:192.168.1.1 and the full form ::ffff:c0a8:0101. The address 10.0.0.1 becomes ::ffff:10.0.0.1, with the full form ::ffff:0a00:0001. If you type an invalid address, such as 999.1.1.1 or 192.168.1, the tool shows a plain error and asks for a valid IPv4 address.

## What the result means

The mapped address is the IPv6 way to write your IPv4 address. Use the dotted form when you want it to stay easy to read, and use the full hex form when a system asks for plain hex groups. Both forms mean the same address, so pick the one your setup needs.
