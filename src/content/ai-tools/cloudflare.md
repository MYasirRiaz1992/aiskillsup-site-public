---
id: AIT-1823
title: Cloudflare
slug: cloudflare
description: "Cloudflare adds CDN, DNS, DDoS protection and a firewall in front of your site. Free plan available, Pro starts at 20 dollars a month per domain."
category: ai-industry-tools
subcategory: Web Infrastructure Platforms
topics: [cdn, dns, ddos protection, waf]
entities: [cloudflare]
priority: P2
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Cloudflare free?"
    a: "Yes. Free is 0 dollars per domain with DNS, CDN, unmetered DDoS protection, Universal SSL and a free managed ruleset. Community support, no SLA."
  - q: "How much does Cloudflare cost?"
    a: "Pro is 20 dollars monthly billed annually or 25 dollars monthly per domain. Business is 200 or 250 dollars. Contract is a custom annual quote."
  - q: "Is pricing per domain or per account?"
    a: "Per domain. Ten domains on Pro means ten Pro plans."
  - q: "Is Cloudflare a web host?"
    a: "No. It sits in front of your site. You still need an origin host."
  - q: "What does Cloudflare protect against?"
    a: "DDoS floods, common web attacks and unwanted traffic. It does not fix weak code or passwords."
  - q: "What is the difference from Cloudflare Workers?"
    a: "This page covers DNS, CDN and security plans. Workers runs code and has its own page and usage pricing."
  - q: "What support do you get?"
    a: "Free community, Pro ticket, Business chat, Contract phone support."
  - q: "What is Zero Trust pricing?"
    a: "Readings show Zero Trust free for up to 50 users, priced separately from website plans."
  - q: "Can Cloudflare break my site?"
    a: "Yes, with wrong DNS, cache or firewall rules. Test changes and keep rollback copies."
  - q: "What should I check before buying?"
    a: "Domain count, support, SLA, add ons, developer usage, billing period and renewal price."
vendor: Cloudflare
officialUrl: https://www.cloudflare.com
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web]
factsCheckedOn: 2026-12-13
alternatives: [cloudflare-workers, vercel, netlify]
kind: tool
---

## Summary

Cloudflare sits between visitors and your website. It handles DNS, serves cached files near visitors, filters attacks and adds HTTPS. Free covers the basics per domain. Paid plans add rules, image optimization, support and, on Business, an uptime SLA. Pricing is per domain. It is not a host, so an origin server is still needed.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | CDN, DNS, DDoS protection, firewall and HTTPS in front of a website |
| Vendor | Cloudflare |
| Free plan | Yes. 0 dollars per domain with DNS, CDN, unmetered DDoS protection and Universal SSL |
| Paid plans from | Pro 20 dollars a month billed annually per domain |
| Pricing unit | Per domain for website plans |
| Platforms | Web |
| Official site | https://www.cloudflare.com |
| Facts checked on | 13 December 2026 |

## What is Cloudflare?

Cloudflare is a network layer in front of a website. A visitor request can pass through Cloudflare first. It can serve a cached copy, block an attack pattern, or pass the request to your origin server. Pages can load faster far from the origin, and attack traffic can be absorbed before it reaches you.

DNS points the domain to the right place. The CDN stores copies of files and some pages close to visitors. DDoS protection filters traffic floods. The web application firewall, or WAF, applies rules against common attacks. Universal SSL provides HTTPS through Cloudflare.

This page covers website plans. Workers for running code and Zero Trust for access control are separate products with separate pricing. Workers has its own page in this directory. Do not mix usage or seat charges into the website plan price.

Cloudflare does not replace your host, code, database or backups. Wrong DNS can misdirect visitors. A broad cache rule can show stale or private content. A strict firewall rule can block real customers. Care matters.

## Features

1. **DNS hosting.** Manages domain DNS records, the first step into its network.
2. **Content delivery network.** Serves cached files near visitors, cutting load time and origin traffic.
3. **DDoS protection.** Unmetered protection, even on Free in December 2026 readings, filters floods at the edge.
4. **Web application firewall.** Managed rules block common attacks. Free includes a free managed ruleset. Paid plans add more control.
5. **Universal SSL.** HTTPS through Cloudflare without buying a separate basic certificate.
6. **Image optimization on paid plans.** Pro and above can reduce image weight for faster pages. Check plan limits.

## Use cases

1. **Small business site.** Free DNS, HTTPS and basic attack filtering for a brochure site.
2. **Blog with global readers.** Cached pages serve distant readers faster than one origin.
3. **Shop under attack.** DDoS and firewall rules help a store stay online in a flood.
4. **WordPress site.** Caching and security in front of an existing host, with no move.
5. **API protection.** Firewall controls in front of public endpoints. Check plan rules first.
6. **Many domains.** One account for client DNS, with paid plans still charged per domain.
7. **Image heavy pages.** Pro image optimization trims page weight.
8. **Access control.** Zero Trust staff access, free up to 50 users in December 2026 readings.

## Best for

1. **Sites that need a free safety layer.** Free DNS, CDN, HTTPS and DDoS filtering for small sites.
2. **Global audiences.** Caching helps when readers are far from the origin.
3. **Owners who keep their current host.** Add it in front of most sites without rebuilding.
4. **Teams that want room to grow.** Paid tiers add rules, support and SLA cover as risk rises.

## How to use Cloudflare

1. **Add your domain.** Add the domain and check every scanned DNS record by hand.
2. **Change nameservers.** Point the domain to Cloudflare nameservers. Keep old settings for rollback.
3. **Check HTTPS and cache settings.** Match SSL mode to the origin. Cache static files first, never private pages.
4. **Turn on protection carefully.** Start with managed rules, watch false positives, tighten slowly.
5. **Test like a visitor.** Test pages, forms, checkout and login. Watch logs after launch.

## How to get the best results

1. **Count domains before you upgrade.** Plans are per domain. Ten Pro domains cost 200 dollars monthly billed annually, not 20.
2. **Protect the origin too.** Patch the server, use strong passwords and limit direct origin access.
3. **Change one rule at a time.** Small tested changes show what helped or hurt.
4. **Watch cache behaviour.** Purge after big changes. Never cache private account pages.
5. **Read the add on lines.** Add ons and developer products bill separately, often by usage. Review monthly.

## Prompts to try

These four prompts are ready to paste into an AI assistant. Replace the bracketed parts with your own details.

1. **Plan choice.** "Compare Cloudflare Free, Pro and Business for a site with [monthly visits] visits, [number] domains and a need for [support level]. List cost per domain and total cost."
2. **DNS checklist.** "Make a checklist for moving DNS for [domain] to Cloudflare, including records to copy, tests after the move and rollback steps."
3. **Cache rules.** "Suggest safe cache rules for a [site type] site. Mark which pages must never be cached and why."
4. **Bill review.** "Explain this Cloudflare bill line by line and flag per domain charges, add ons and usage charges: [paste bill text]."

## Pros and cons

**Pros:** the Free plan is generous, setup works with most hosts, caching can speed up global traffic, DDoS protection is unmetered on all plans in December 2026 readings, and paid tiers add support and SLA cover in clear steps.

**Cons:** paid pricing is per domain, so costs grow fast across many sites. Free support is community only with no SLA. Cloudflare is not a host, so origin costs remain. Wrong DNS, cache or firewall settings can break a working site. Add ons and developer usage can raise the bill beyond the plan price.

## Pricing

December 2026 official readings show four website levels. Free is 0 dollars per domain with DNS, CDN, unmetered DDoS protection, Universal SSL, a free managed ruleset, community support and no SLA.

Pro is 20 dollars monthly billed annually or 25 dollars monthly per domain, with image optimization, more rules and ticket support. Business is 200 dollars billed annually or 250 dollars monthly per domain, with a 100 percent uptime SLA, PCI DSS in the plan description and chat support. Contract is a custom annual quote with phone support.

The trap is the unit: per domain, not per account. Ten Pro domains billed annually cost about 200 dollars monthly. Ten Business domains cost about 2,000 dollars monthly. Count domains before upgrading.

Add ons are extra. Developer products such as Workers bill separately, often by usage. Zero Trust is separate and free up to 50 users in readings. Confirm each line officially before committing.

### Price at a glance

| Plan | Price |
| --- | --- |
| Free per domain | 0 |
| Pro per domain billed annually | 20 |
| Pro per domain billed monthly | 25 |
| Business per domain billed annually | 200 |
| Business per domain billed monthly | 250 |
| Contract | Custom annual quote |

Prices checked 13 December 2026. Check the official site before you pay, because prices change.

## Responsible use

Protect only sites you own or manage with permission. Keep DNS accurate, test rules on real customer journeys and never cache private pages. Limit account access, protect logins and keep origin backups. Watch blocked traffic so real users can get help.

## Cloudflare vs alternatives

**Cloudflare Workers** runs code at the edge and is priced separately, largely by usage. Use this page for DNS, CDN and protection. Use the Workers page to build apps. Many teams pay for both.

**Vercel** hosts and deploys web apps. Cloudflare usually sits in front of a host you already have. Check official site pricing.

**Netlify** also hosts sites and web apps. It answers where a site lives. Cloudflare filters traffic before the site. Check official site pricing.

### Compare at a glance

| Feature | Cloudflare | Cloudflare Workers | Vercel | Netlify |
| --- | --- | --- | --- | --- |
| Free plan | Yes | Check official site | Check official site | Check official site |
| Paid plans from | 20 dollars a month per domain billed annually | Check official site | Check official site | Check official site |
| Best for | CDN, DNS and site protection | Running code at the edge | Hosting web apps | Hosting sites and web apps |
| Main output | Faster and safer traffic path | Deployed edge code | Deployed web app | Deployed site |

Rival prices change often, so check the official site for each alternative before you decide.

## Watch: Cloudflare in action

No verified video is listed here. Start with the official site and product material at https://www.cloudflare.com and check pricing there before you buy.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers cover the free plan, pricing, main uses, limits and what to check before buying.

## Source

Facts and prices checked 13 December 2026 against the official site and December 2026 readings of official pricing and product pages. Check again before publishing or paying: https://www.cloudflare.com
