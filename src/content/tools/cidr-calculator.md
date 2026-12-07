---
id: TLS-0264
title: CIDR Calculator
slug: cidr-calculator
description: "Turn any CIDR prefix into its address count, netmask and wildcard mask. Type a prefix from 0 to 32 and see how many addresses it holds."
category: web-development-tools
topics: [cidr calculator, cidr notation, ip address, netmask, ipv4]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: cidr-calculator
faq:
  - q: "What is CIDR notation?"
    a: "CIDR notation writes an IP address with a slash and a prefix length, such as 192.168.1.0/24. The prefix length says how many bits of the address mark the network."
  - q: "What does a /24 mean?"
    a: "A /24 means the first 24 bits mark the network and the last 8 bits mark the hosts. It holds 256 addresses in total, with 254 usable hosts."
  - q: "How many addresses does a /16 hold?"
    a: "A /16 holds 65536 addresses in total, with 65534 usable hosts. Its netmask is 255.255.0.0."
  - q: "What is the biggest CIDR block?"
    a: "A /0 is the biggest block. It holds 4294967296 addresses, which is every IPv4 address, and its netmask is 0.0.0.0."
  - q: "What does the chart show?"
    a: "The chart shows the total addresses, the usable hosts and the reserved addresses, so you can see at a glance how much of the block is free for devices."
---

CIDR notation packs a whole network into one short line, but the prefix number alone does not say how many addresses it holds. This free CIDR calculator turns any CIDR address into its full plan. Type an address like 192.168.1.0/24 and it shows the network, the broadcast address, the netmask, the wildcard mask, the total addresses and the usable hosts.

## Try next

- {{link:TLS-1390}}
- {{link:TLS-0027}}

## How to use

Type a CIDR address in the box, for example 192.168.1.0/24. The address part must be a valid IPv4 address and the prefix after the slash must be from 0 to 32. Press Calculate CIDR and the tool shows the network address, the broadcast address, the netmask, the wildcard mask, the total addresses and the usable hosts. Press Try an example to check the tool with 192.168.1.0/24. Press Clear to start again, Copy result to copy the plan, or Download result to save it as a text file.

## The logic

The tool splits your text at the slash into the address part and the prefix part. The address count is 2 to the power of 32 minus the prefix, so a /24 gives 256 and a /16 gives 65536. The netmask is built from the prefix, with ones for the network bits, and the wildcard mask is the opposite of the netmask. The network address is the start of the block that holds your address, and the broadcast address is the last address in the block. The usable hosts are the total addresses minus 2, for the network and broadcast addresses.

## Worked example

Use the example: 192.168.1.0/24. The tool gives network 192.168.1.0, broadcast 192.168.1.255, netmask 255.255.255.0, wildcard mask 0.0.0.255, 256 total addresses and 254 usable hosts. A /16 gives 65536 total addresses and netmask 255.255.0.0. A /0 gives 4294967296 total addresses and netmask 0.0.0.0, which is every IPv4 address.

## What the result means

The total addresses tell you how big the block is, and the usable hosts tell you how many devices it can hold. The netmask is what you type into a router or a device when you set up the network. If the block is too small for your devices, use a smaller prefix number, which gives a bigger block.
