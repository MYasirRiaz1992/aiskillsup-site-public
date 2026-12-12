---
id: AIT-1472
title: Pi-hole
slug: pi-hole
description: "Pi-hole is free open source DNS filtering software that blocks ad and tracker domains for a whole network from one small Linux device."
category: ai-security-tools
subcategory: DNS Filtering
topics: [dns-filtering, ad-blocking, network-security, privacy]
entities: [pi-hole, dns]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Pi-hole free?"
    a: "Yes. Pi-hole is free open source software. Donations help cover running costs, but there is no paid tier to unlock."
  - q: "Is Pi-hole an AI tool?"
    a: "No. Pi-hole is DNS filtering software. It is not generative AI and it has no prompt box. It checks domain names against lists and rules you choose."
  - q: "What hardware does Pi-hole need?"
    a: "The docs ask for at least 2 GB of free space, with 4 GB recommended, and 512 MB of RAM. A Raspberry Pi, old PC, virtual machine or NAS can work."
  - q: "Which operating systems does Pi-hole support?"
    a: "Alpine, Armbian OS, Debian, CentOS Stream, Fedora, Raspberry Pi OS and Ubuntu, in actively maintained versions. Docker is also an official route."
  - q: "Does Pi-hole block every ad?"
    a: "No. Pi-hole blocks domains, not every ad. Ads served from the same domain as the content can still load, and some apps can bypass it."
  - q: "What is FTL in Pi-hole?"
    a: "FTL is the resolver at the heart of Pi-hole. The pihole-FTL program answers DNS queries, keeps statistics and serves the web interface and API in version 6."
  - q: "What does gravity do in Pi-hole?"
    a: "Gravity downloads the lists you subscribe to and builds the local database of domains to block or allow. It runs on a schedule and can be run by hand."
  - q: "Can Pi-hole replace my router DHCP server?"
    a: "Yes. Pi-hole has an optional built in DHCP server. If you use it, turn off DHCP on the router first so two servers do not hand out addresses at once."
  - q: "Why did a site stop working after I added a list?"
    a: "A list may block a domain the site needs. Check the query log, allow the needed domain if you trust it, or remove the list that caused the problem."
  - q: "Should I expose Pi-hole to the internet?"
    a: "No. Pi-hole is made for a local network you manage. Keep the admin interface private, use a strong password and use a VPN away from home."
vendor: Pi-hole project
officialUrl: https://pi-hole.net
pricing:
  free: true
  currency: USD
platforms: [linux, docker, web]
factsCheckedOn: 2026-12-12
alternatives: [crowdsec, suricata, wazuh]
kind: tool
---

## Summary

Pi-hole is free open source DNS filtering software. You run it on one small Linux device. Phones, computers, TVs and other devices ask Pi-hole to look up domain names. If a domain is on a blocklist, Pi-hole stops the lookup. If it is allowed, Pi-hole passes the query on.

This cuts many ad and tracker domains for the whole network, with no blocker on every device. Pi-hole is not generative AI and has no prompt box. It follows lists and rules.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | DNS filtering for a local network |
| Vendor | Pi-hole project |
| Free plan | Yes, free open source software with donation support |
| Paid plans | None found on the official site |
| Current major version | Version 6 line, checked 12 December 2026 |
| Platforms | Supported Linux systems and Docker, with a web interface |
| Official site | https://pi-hole.net |
| Facts checked on | 12 December 2026 |

## What is Pi-hole?

DNS turns a domain name into an address a device can use. When an app wants ads or tracking, it often asks DNS for the domain that serves them. Pi-hole sits in that path. It checks each domain against its local database. A blocked domain does not resolve in the normal way, so content from that domain does not load.

The project calls Pi-hole a DNS sinkhole. It does not edit a web page or read your traffic. It answers name lookups and blocks the names your lists and rules tell it to block.

Version 6 is the current major line in December 2026. FTL means Faster Than Light. The pihole-FTL program is the resolver at the heart of Pi-hole and serves the web interface and REST API. The interface shows queries, clients, upstream servers and top domains.

Gravity builds the blocking database. You subscribe to blocklists and allowlists, and gravity downloads them into the local database FTL uses. The docs say Pi-hole has no built in list of advertisers. Install offers a list, and you can add, remove or disable lists later. What Pi-hole blocks depends on your lists.

You do not need a Raspberry Pi. A Raspberry Pi, old PC, virtual machine, NAS or Docker host can work. The host needs a static IP address or DHCP reservation.

## Features

1. **Network wide DNS filtering.** One install can serve many devices. Point router DHCP settings at Pi-hole and devices use it for DNS. This can reach apps and smart TVs where a browser extension cannot run.
2. **Blocklists and allowlists.** Subscribe to community lists, then allow or deny single domains or families of domains with pattern rules. Allowlists fix services caught by a broad list.
3. **Gravity database.** Gravity collects subscribed lists into one local database for fast checks. It runs on a schedule and can be run by hand after list changes.
4. **Web interface and query log.** Admin pages show what was asked, which device asked and what Pi-hole did. The log helps you find why a site broke.
5. **Groups for different devices.** Put clients into groups with their own lists and domains, such as stricter rules for child tablets and lighter rules for a work laptop.
6. **Optional DHCP server and API.** Pi-hole can hand out addresses if you want settings in one place. Its REST API has built in documentation for scripts and home tools.

## Use cases

1. **A quieter home network.** A family runs Pi-hole on a small board computer. Phones, laptops and the TV use it for DNS, so many ad and tracker domains stop loading.
2. **Smart TV control.** A user cannot install a blocker on a TV. Pi-hole can still block known tracker domains the TV asks for, if the TV uses Pi-hole for DNS.
3. **A small office.** A team runs Pi-hole on a local server. Devices share the same DNS rules and an admin can fix a broken service with an allow rule.
4. **Learning DNS.** A student installs Pi-hole in a virtual machine. The query log shows the many domains one app contacts.
5. **Stricter rules for some devices.** A parent puts child devices in one group with extra lists. Adult devices use another group with fewer blocks.
6. **Finding a chatty device.** A device makes odd queries all night. The log shows its domains, so the owner can update, reset or remove it.
7. **A lab network.** A tester points test machines at Pi-hole and blocks or allows domains to see how software behaves when a service cannot be reached.
8. **Use away from home.** Pair Pi-hole with a VPN such as WireGuard, as the official site describes. A phone can then use the home Pi-hole on mobile data or public Wi-Fi.

## Best for

1. **Home users who manage their router.** If you can change DHCP or DNS settings, one install can cover many devices.
2. **Privacy minded households.** Pi-hole runs on your hardware and your query log stays on your network unless you share it.
3. **Small teams with basic network skills.** One DNS filter and one admin page can serve a small office, if someone owns updates and fixes.
4. **Open source fans.** The code and docs are public and donations support the project. You can inspect how it works.

## How to use Pi-hole

1. **Choose the host.** Pick a supported Linux system or Docker. The docs ask for at least 2 GB of free space, 4 GB recommended, and 512 MB of RAM. Use a static IP address or DHCP reservation.
2. **Install Pi-hole.** Use the official installer or Docker route. The installer asks a few questions and gives the web interface address. Set a strong admin password.
3. **Point devices at Pi-hole.** Set Pi-hole as DNS in router DHCP settings, set it on single devices, or use its DHCP server. If Pi-hole handles DHCP, turn off router DHCP first.
4. **Check the dashboard and log.** Confirm queries are arriving. Test sites and apps. If something breaks, search the log for blocked domains from that device.
5. **Tune lists slowly.** Start with the offered list or a small set you trust. Add one list at a time, run gravity if needed and test again.

## How to get the best results

1. **Start small.** More lists do not always mean better blocking. A huge list can break logins, shops and streaming. Add lists one by one and keep notes.
2. **Use the query log first.** Note the time and device when an app fails. Look for blocked domains, allow only what is needed and test again.
3. **Keep the host stable.** Use a wired network if you can and keep the address fixed. Back up with Teleporter before big changes.
4. **Plan for failure.** If the host stops, devices may lose DNS. Keep a second Pi-hole or a quick way to point the router to another DNS server.
5. **Update with care.** Read release notes, back up and update at a quiet time. Version 6 changed key parts, so old guides may not match.

## Prompts to try

Pi-hole has no prompt box. These are planning prompts for a separate chatbot. Replace the bracketed parts with your details.

1. **Plan the install.** "I want to run Pi-hole on [device] with [operating system]. My router is [router model]. Give me a plan, settings to check and risks to avoid."
2. **Explain a broken app.** "After I enabled Pi-hole, [app or site] stopped working on [device]. The log shows these blocked domains: [paste domains]. Which is most likely needed and why?"
3. **Choose lists.** "I use Pi-hole for [home or small office] and care about [ads, trackers, safety or child devices]. What list types should I try first and what should I avoid?"
4. **Write a recovery plan.** "My Pi-hole runs on [device]. Help me write a backup and recovery plan for [number] users if DNS stops."

## Pros and cons

**Pros:** Pi-hole is free and open source. It covers devices that cannot run a browser blocker. It runs on modest hardware. The web interface and query log make DNS visible. Groups and allowlists give fine control.

**Cons:** Pi-hole blocks domains, not all ads. Ads from the same domain as the content can still appear. Encrypted DNS and hard coded DNS can bypass it. Wrong blocklists break sites and services. If the host fails, DNS can fail. You must secure the admin interface and keep the system updated.

## Pricing

Pi-hole is free. The docs call it free open source software powered by support. Donations help cover recurring costs that volunteers would otherwise pay. Donation does not unlock a paid tier.

There is no pricing from amount, because there is no paid plan on the official site. Your costs are the device, power, storage and time. If you own a suitable small computer, software cost is zero. Checked 12 December 2026.

## Responsible use

Only run Pi-hole on networks you manage or have clear permission to manage. Tell people on the network that DNS filtering is in place. A query log can reveal when someone is awake and which services they use, so treat it as private data and limit admin access.

Secure the admin interface with a strong password. Keep Pi-hole on the local network and do not expose it to the internet as an open DNS server. Use a VPN away from home. Keep the system updated.

Pi-hole is one layer, not a full security product. It does not scan files or fix weak passwords. Test list changes and keep a way back.

## Pi-hole vs alternatives

**CrowdSec** guards servers and services by looking for hostile behaviour and blocking bad actors. Pi-hole is narrower. It filters DNS for network clients. Choose CrowdSec for attacks on a service and Pi-hole for ad and tracker domains.

**Suricata** inspects network traffic for threats and odd patterns. That is deeper and more complex than DNS filtering. Pi-hole does not inspect packets. Suricata fits a security team, Pi-hole fits a home or small office.

**Wazuh** monitors endpoints and logs and helps a team respond. Pi-hole does none of that. It answers DNS and shows query data. Wazuh fits an organisation with security duties, Pi-hole fits a network owner who wants DNS control.

### Compare at a glance

| Feature | Pi-hole | CrowdSec | Suricata | Wazuh |
| --- | --- | --- | --- | --- |
| Main job | DNS filtering | Block hostile actors | Inspect network traffic | Monitor endpoints and logs |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | None, donation supported | Check official site | Check official site | Check official site |
| Best for | Homes and small networks | Servers and services | Security teams | Organisations with monitoring needs |
| Blocks ad domains | Yes, by list | Not its main job | Not its main job | Not its main job |

Rival prices say check official site because this page verified Pi-hole only.

## Watch: Pi-hole in action

No verified video is listed here. Start with the official site and docs, which show the current version 6 interface and install routes: [Pi-hole official site](https://pi-hole.net).

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering cost, AI claims, hardware, supported systems, limits, FTL, gravity, DHCP, broken sites and safe access.

## Source

Facts checked 12 December 2026 against the official Pi-hole site and documentation. Official site: https://pi-hole.net
