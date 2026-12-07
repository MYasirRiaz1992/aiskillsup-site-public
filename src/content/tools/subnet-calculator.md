---
id: TLS-0263
title: Subnet Calculator
slug: subnet-calculator
description: "Work out the network, broadcast address, netmask and usable hosts for any IPv4 subnet. Type an address and a prefix length to see the full subnet plan."
category: web-development-tools
topics: [subnet calculator, ip address, network, cidr, ipv4]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: subnet-calculator
faq:
  - q: "What is a subnet?"
    a: "A subnet is a smaller part of a larger IP network. It groups addresses together so devices on the same network can talk to each other directly."
  - q: "What does the prefix length mean?"
    a: "The prefix length, such as 24 in 192.168.1.0/24, says how many bits of the address mark the network. A bigger prefix means a smaller subnet with fewer addresses."
  - q: "Why are two addresses not usable as hosts?"
    a: "The first address is the network address and the last address is the broadcast address. Both are kept for the network itself, so the usable hosts are the addresses in between."
  - q: "What is the difference between a netmask and a wildcard mask?"
    a: "The netmask marks the network part of the address with ones. The wildcard mask is the opposite of the netmask, with ones where the host part sits."
  - q: "What does the chart show?"
    a: "The chart shows the total addresses, the usable hosts and the reserved addresses, so you can see at a glance how much of the subnet is free for devices."
---

A subnet plan tells you which addresses belong to a network and which ones you can give to devices. This free subnet calculator works it out for any IPv4 address and prefix length. Type an address and a prefix, and it shows the network address, the broadcast address, the netmask, the wildcard mask, the total addresses and the usable hosts.

## Try next

- {{link:TLS-1390}}
- {{link:TLS-0012}}

## How to use

Type an IPv4 address in the first box, for example 192.168.1.0. Type a prefix length from 0 to 32 in the second box, for example 24. Press Calculate subnet and the tool shows the network address, the broadcast address, the netmask, the wildcard mask, the total addresses, the usable hosts and the first and last usable host. Press Try an example to check the tool with 192.168.1.0/24. Press Clear to start again, Copy result to copy the plan, or Download result to save it as a text file.

## The logic

The tool reads your address as four numbers from 0 to 255 and turns it into one big number. The prefix length sets the size of the subnet block, which is 2 to the power of 32 minus the prefix. For a /24 the block is 256 addresses. The network address is the start of the block that holds your address, and the broadcast address is the last address in that block. The netmask has ones for the network bits, and the wildcard mask is the opposite. The usable hosts are the total addresses minus 2, for the network and broadcast addresses, except in very small subnets where the count is 0.

## Worked example

Use the example: 192.168.1.0 with prefix 24. The tool gives network 192.168.1.0, broadcast 192.168.1.255, netmask 255.255.255.0, wildcard mask 0.0.0.255, 256 total addresses and 254 usable hosts, from 192.168.1.1 to 192.168.1.254. With prefix 25 the same address gives 128 total addresses and 126 usable hosts. With prefix 32 the address gives 1 total address and 0 usable hosts, and the network and broadcast are both the address itself.

## What the result means

The network address is the first address of the subnet and the broadcast address is the last. Give your devices addresses between them, from the first usable host to the last usable host. If the usable host count is 0, the subnet has no room for a device address, so pick a smaller prefix number to get a bigger subnet.
