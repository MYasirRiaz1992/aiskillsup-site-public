---
id: AIT-1545
title: AdGuard Home
slug: adguard-home
description: "AdGuard Home is a free open source DNS server that blocks ads and trackers on every device in your home network, with no app per device."
category: ai-security-tools
subcategory: DNS Filtering
topics: [dns-filtering, ad-blocking, privacy, network-security]
entities: [adguard-home, adguard]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is AdGuard Home free?"
    a: "Yes. AdGuard Home is free and open source. There is no paid tier for AdGuard Home itself, and you run it on your own hardware or server."
  - q: "What does AdGuard Home do?"
    a: "It works as a DNS server for your network. It checks each domain request against filter lists and blocks known ads, trackers and harmful domains before they load."
  - q: "Do I need to install it on every device?"
    a: "No. You install it once on a device that stays on, then point your router or each device to it for DNS. Phones, computers, smart TVs and other devices then get the same protection."
  - q: "Where can AdGuard Home run?"
    a: "It can run on a router, a Raspberry Pi, a home server, a VPS, in Docker, or through Snap. It supports Linux, Windows and macOS."
  - q: "Can AdGuard Home block YouTube ads?"
    a: "Usually no. DNS filtering sees domain names only. YouTube ads often come from the same domains as the video, so blocking them would also break the video."
  - q: "Is AdGuard Home an AI tool?"
    a: "No. It is not generative AI and it has no prompt box. It is a network security tool that uses filter lists and rules to decide which domains to block."
  - q: "Can it block malware and phishing sites?"
    a: "Yes. Its browsing security feature can block known malware and phishing domains. It is one layer of protection and does not replace careful habits or updated software."
  - q: "Does AdGuard Home have parental controls?"
    a: "Yes. It offers parental control, safe search and per client settings, so different devices can follow different rules."
  - q: "Why do some sites break after setup?"
    a: "A filter list may block a domain that a site needs for login, payment or video. Check the query log, allow the needed domain, and use trusted lists only."
  - q: "How is AdGuard Home different from Pi-hole?"
    a: "Both block ads at DNS level for a whole network. AdGuard Home is known for its web interface, built in browsing security, parental controls and encrypted DNS options. Check both official sites before you choose."
vendor: AdGuard
officialUrl: https://adguard.com/en/adguard-home/overview.html
pricing:
  free: true
  currency: USD
platforms: [linux, windows, macos]
factsCheckedOn: 2026-12-12
alternatives: [pi-hole, crowdsec, fail2ban]
kind: tool
---

## Summary

AdGuard Home is a free open source DNS server that blocks ads and trackers for every device on your network. You install it once, point your router to it, and phones, computers, smart TVs and games consoles all get cleaner browsing. There is no client software to install on each device. It also offers statistics, a query log, parental controls and malware and phishing protection. It is not generative AI.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Network wide DNS server that blocks ads, trackers and harmful domains |
| Vendor | AdGuard |
| Price | Free and open source, with no paid tier for AdGuard Home itself |
| Platforms | Linux, Windows, macOS |
| Runs on | Router, Raspberry Pi, home server, VPS, Docker, Snap |
| Main controls | Web interface, filter lists, custom rules, statistics, query log |
| Extra protection | Browsing security, parental control, safe search, per client settings |
| Official site | https://adguard.com/en/adguard-home/overview.html |
| Facts checked on | 12 December 2026 |

## What is AdGuard Home?

Every time a device opens a website or an app, it first asks a DNS server to turn a domain name into an address. AdGuard Home sits in that path. When a phone or computer asks for a domain, AdGuard Home checks the request against its filter lists. If the domain is known for ads or tracking, the request is blocked. If the domain is normal, the request goes to an upstream DNS server and the page loads as usual.

A browser extension protects one browser on one device. AdGuard Home protects the whole network at once, including apps and devices where you cannot install an extension. You can still set different rules for single clients when you need to.

The web interface is where you manage everything. You can see statistics, read the query log, manage filter lists and write custom rules. The query log shows which device asked for which domain and whether it was blocked, so you can find problems instead of guessing.

Browsing security can block known malware and phishing domains. Parental control and safe search help families limit adult content. You can also choose custom upstream DNS servers, use encrypted DNS options and adjust DHCP settings.

Know its limits. DNS filtering only sees domain names, not the full page or video. It cannot block YouTube ads or sponsored posts from the same domain as the real content. Setup needs technical knowledge, and apps with their own encrypted DNS can bypass it.

## Features

1. **Network wide ad and tracker blocking.** One install covers every device, with no separate software on each phone, computer or TV.
2. **Web interface with statistics.** A dashboard shows blocked requests, top domains and top clients.
3. **Query log and custom rules.** The log shows each request. Allow a domain a site needs or block one you never want to reach.
4. **Filter lists you control.** Use trusted lists for ads, trackers and harmful domains. Add or remove lists to match your needs, and keep them updated.
5. **Browsing security and parental control.** Block known malware and phishing domains, turn on safe search, and apply stricter rules for children and shared devices.
6. **Flexible DNS settings.** Choose custom upstream DNS, encrypted DNS options, DHCP settings and per client rules.

## Use cases

1. **A cleaner home network.** A family blocks common ad and tracker domains once, so every phone, laptop and tablet sees fewer ads at home.
2. **Smart TV and console protection.** Devices that cannot run a browser extension still get DNS level filtering through the router.
3. **Safer browsing for children.** Parents turn on parental control and safe search for a child tablet while keeping normal rules for adult devices.
4. **Small office filtering.** A small team blocks known phishing and malware domains for office computers from one dashboard.
5. **Privacy checks.** The query log shows which apps contact tracking domains, so you can block the worst offenders.
6. **Fixing broken sites.** When a checkout fails, the query log shows which blocked domain caused it.
7. **Running on a Raspberry Pi.** A low power device that stays on all day becomes the DNS server for the whole house.
8. **Remote protection through a VPS.** An advanced user runs AdGuard Home on a VPS and connects devices to it when away from home.

## Best for

1. **Home users with many devices.** One setup covers phones, computers, TVs and consoles.
2. **Parents.** Parental control, safe search and per client rules give one place to set limits for children and shared screens.
3. **Privacy minded users.** Filter lists, custom rules and the query log show and control tracking across the network.
4. **Small offices and home labs.** A free server with a web interface fits a small network.

## How to use AdGuard Home

1. **Choose where it will run.** Pick a device that stays on, such as a Raspberry Pi, a home server, a router or a VPS. Docker and Snap are also options.
2. **Install it from the official source.** Follow the official guide for your platform and use a strong admin password.
3. **Open the web interface and finish setup.** Set the admin account, confirm the DNS settings and choose trusted filter lists to start with.
4. **Point your network to it.** Set your router to use AdGuard Home as the DNS server, or set DNS on single devices first if you want a small test.
5. **Check the dashboard and query log.** Confirm requests are being filtered. If a site breaks, allow only the domain it needs.

## How to get the best results

1. **Start with a few trusted lists.** Too many lists at once can break logins, payments and videos. Add one list at a time and watch the results.
2. **Test on one device first.** Point one computer to AdGuard Home for a day before you change the whole router.
3. **Use the query log, not guesswork.** When something stops working, look at the blocked domains for that device and time. Allow the exact domain needed.
4. **Set per client rules with care.** Give children stricter rules and keep work devices more open if needed.
5. **Keep it updated and backed up.** Update AdGuard Home and its lists, protect the admin login, and save your settings so a rebuild is easy.

## Prompts to try

AdGuard Home has no prompt box. These planning prompts are for a separate chatbot. Check every step against the official guide.

1. **Plan the install.** "I have a Raspberry Pi and a home router. Make a step by step plan to install AdGuard Home, test it on one laptop first, and then move the whole network to it." Good for a calm first setup.
2. **Choose filter lists.** "Explain what ad, tracker and malware filter lists do in AdGuard Home. Help me pick a small starter set that is unlikely to break banking and shopping sites." Good for avoiding overblocking.
3. **Debug a broken site.** "A shopping site checkout stopped working after I enabled DNS filtering. What should I check in the AdGuard Home query log, and how do I allow only the needed domain?" Good for a precise fix.
4. **Set family rules.** "Help me design per client rules in AdGuard Home for two adult laptops, one child tablet and a smart TV, with safe search only where it makes sense." Good for a fair family setup.

## Pros and cons

**Pros:** free and open source with no paid tier for AdGuard Home itself. One install protects the whole network, including devices that cannot run extensions. The web interface, statistics and query log make problems easy to see and fix. Browsing security, parental control, safe search and per client settings go beyond simple ad blocking. It runs on modest hardware such as a Raspberry Pi.

**Cons:** DNS only sees domain names, so it cannot block YouTube ads, sponsored posts or ads served from the same domain as the content. Setup needs technical knowledge, and a wrong blocklist can break sites. Apps that use their own encrypted DNS can bypass it. If the device running it goes offline, the network may lose DNS until it returns.

## Pricing

AdGuard Home is free. It is open source software that you run on your own router, Raspberry Pi, server or VPS, and there is no paid tier for AdGuard Home itself. Your only costs are the hardware you already own or choose to buy, plus any VPS fee if you host it away from home. Prices and terms for any separate AdGuard products are different, so check the official site before you pay for anything else. Facts checked 12 December 2026.

## Responsible use

Tell people on your network that DNS filtering is on. The query log shows which domains devices contact, so treat it as private data and limit admin access. Use a strong password and keep the software updated. Parental controls do not replace talking with children about safety, and filtering cannot make every site safe.

## AdGuard Home vs alternatives

**Pi-hole** is the closest alternative. It also blocks ads and trackers at DNS level for a whole network and is popular on a Raspberry Pi. AdGuard Home stands out for its web interface, built in browsing security, parental controls and encrypted DNS options. Pi-hole has a large community and a long track record. Price: Check official site.

**CrowdSec** solves a different problem. It detects attacks on servers and can block hostile addresses. It protects servers rather than cleaning ads from a home network. Price: Check official site.

**Fail2ban** also protects servers. It bans addresses that fail login too many times. It does not filter ads for phones and TVs. Price: Check official site.

### Compare at a glance

| Feature | AdGuard Home | Pi-hole | CrowdSec | Fail2ban |
|---|---|---|---|---|
| Main job | DNS ad and tracker blocking | DNS ad and tracker blocking | Attack detection for servers | Login attack banning |
| Price | Free, no paid tier | Check official site | Check official site | Check official site |
| Best for | Whole home network | Whole home network | Servers and services | Servers with logins |
| Parental control | Yes | Check official site | No | No |
| Query log | Yes | Yes | Log based detection | Log based banning |

Prices checked 12 December 2026. Check the official site before you pay, because prices and plans change.

## Watch: AdGuard Home in action

For setup guides and product details, use the official AdGuard Home page at https://adguard.com/en/adguard-home/overview.html and follow the install guide for your platform from there.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering price, how DNS blocking works, devices, YouTube ads, safety, parental controls and Pi-hole.

## Source

Facts checked 12 December 2026 against the official AdGuard pages. Re-check on the official site before you install or change your network: https://adguard.com/en/adguard-home/overview.html
