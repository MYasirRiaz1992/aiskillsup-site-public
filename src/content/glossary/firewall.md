---
id: GLS-0125
title: Firewall
slug: firewall
description: "A firewall is a guard that checks network traffic and blocks what is not allowed. Learn how it works and why every device needs one."
category: security
topics: [firewall, security, vpn]
entities: []
priority: P3
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
term: Firewall
shortDefinition: A guard that checks network traffic against a set of rules and blocks anything that is not allowed.
related: [vpn, malware, encryption, sql-injection]
faq:
  - q: "Does my computer already have a firewall?"
    a: "Yes. Windows, macOS and most routers have a built in firewall that is on by default. Leave it on, and only open a port when a program you trust asks for it."
  - q: "Does a firewall replace antivirus software?"
    a: "No. A firewall controls network traffic, while antivirus scans files on the device. They do different jobs, and a safe device needs both."
---

## What it means

A firewall is a guard that checks network traffic and blocks anything that is not allowed. It sits between a device or a network and the rest of the internet, and it applies a set of rules to every packet of data that tries to pass.

A simple rule might be "block all incoming connections except web traffic". A stricter rule might be "only let this one app talk to the internet". When traffic breaks a rule, the firewall drops it silently, so the attacker gets no answer at all.

Firewalls live in several places. Your operating system has one built in, your home router has one, and large companies run big firewall devices in front of their servers. Together they form the first wall around a network.

## Example

A student runs a small web server on a laptop for a class project. The laptop firewall allows only web traffic on port 80 and blocks everything else. A stranger on the internet tries to reach the laptop's file sharing port, but the firewall drops the attempt, and the files stay safe.

## Common confusion

People often think a firewall scans files for viruses, but that is the job of antivirus software. A firewall only controls network traffic. It decides which connections may enter or leave a device, and it never looks inside a file to check whether it is harmful.

## Learn more

To learn how traffic moves across the internet, take {{link:CRS-0001}}.

## Related terms

- {{link:GLS-0126}}
- {{link:GLS-0124}}
- {{link:GLS-0120}}
- {{link:GLS-0127}}
