---
id: AIT-1423
title: Caddy
slug: caddy
description: "Caddy is a free open source web server and reverse proxy that obtains and renews HTTPS certificates automatically for every site."
category: ai-industry-tools
subcategory: Web Servers and Reverse Proxies
topics: [web-server, reverse-proxy, https]
entities: [caddy]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Caddy free?"
    a: "Yes. It is open source under Apache 2.0 with no paid edition of the server."
  - q: "How does automatic HTTPS work?"
    a: "Caddy uses ACME to obtain and renew certificates for your domains, then redirects HTTP to HTTPS."
  - q: "What is on demand TLS?"
    a: "Certificates are created during the handshake for customer owned domains, built for SaaS platforms."
  - q: "Can Caddy reverse proxy my app?"
    a: "Yes, with load balancing, health checks and retries for HTTP, WebSockets, gRPC and FastCGI."
  - q: "Does Caddy serve static sites?"
    a: "Yes, with compression, range requests and an optional file browser."
  - q: "Can Caddy do HTTPS on localhost?"
    a: "Yes, using a local certificate authority installed into local trust stores."
  - q: "How do I add plugins?"
    a: "Compile them into the binary with xcaddy. There are no runtime plugins."
  - q: "Is Caddy an AI tool?"
    a: "No. It is a web server with no prompt box."
  - q: "What config format does Caddy use?"
    a: "The readable Caddyfile for most people, with native JSON and a REST API underneath."
  - q: "What ports must be open?"
    a: "Ports 80 and 443, so certificate validation and HTTPS traffic can reach the server."
vendor: Caddy project
officialUrl: https://caddyserver.com
pricing:
  free: true
  currency: USD
platforms: [linux, macos, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [traefik, kubernetes, cilium]
kind: tool
---

## Summary

Caddy is a free open source web server and reverse proxy written in Go. Its famous feature is automatic HTTPS. Point a domain at Caddy and it obtains and renews TLS certificates for your sites by itself, redirects HTTP to HTTPS, and serves modern protocols without a separate certificate tool. Configuration is a short readable file, and the whole server is one binary with no dependencies.

## Key facts

| Fact | Detail |
|---|---|
| What it does | open source web server and reverse proxy with automatic HTTPS |
| Vendor | Caddy project |
| Free plan | Yes, free open source Apache 2.0, no paid edition |
| Paid plans | No paid tier for the server |
| Platforms | linux, macos, windows, docker |
| Official site | https://caddyserver.com |
| Facts checked on | 12 December 2026 |

## What is Caddy?

Most web server pain is certificate pain. Certificates expire, renewal scripts break, and a site goes down over a date in a file. Caddy removes that class of failure. By default it automatically obtains and renews certificates for all your sites, including customer owned domains through on demand TLS, and it can even serve localhost and internal addresses over HTTPS with its own local authority.

Caddy is not a chatbot and has no AI prompt box. It is infrastructure software with secure defaults. The official site notes its TLS defaults pass PCI, HIPAA and NIST requirements without extra tuning, and its high availability features are free rather than locked behind an enterprise edition. For many small and mid size deployments, that combination replaces a web server, a proxy and a certificate script at once.

The honest limit matters too. No single tool covers a whole security or operations programme, and Caddy is one layer among several. Teams get the best results when they name the exact job it owns, measure whether it does that job, and keep the surrounding basics in place: patching, backups, least privilege access and people who review what the tool reports. That plain framing is how this page treats every claim, with prices and limits stated as checked on the official site.

Adoption is often a relief story. A team replaces a hand maintained server config and a certificate renewal script with a short Caddyfile, then deletes a cron job that used to page someone twice a year. The risk is complacency. Because setup feels easy, teams sometimes skip logging, backups of certificate storage and update routines. Treat Caddy like production infrastructure from day one, with the config in version control, changes reviewed, and reloads tested. Easy defaults plus ordinary discipline is the combination that keeps sites up. It also keeps handover simple, because the next engineer can read the whole configuration in minutes and understand every site, every proxy rule and every redirect without archaeology through years of layered server files and forgotten scripts.

## Features

1. **Automatic HTTPS.** Certificates are obtained and renewed automatically for every site, with HTTP redirected to HTTPS.
2. **On demand TLS.** Certificates for customer owned domains are provisioned during the handshake, built for white label SaaS.
3. **Reverse proxy.** Load balancing, health checks, retries and dynamic backends for HTTP, WebSockets, gRPC and FastCGI.
4. **Static file server.** Compression including Zstandard, range requests, ETags and an optional file browser.
5. **Readable Caddyfile.** A few lines define a site, its root and its proxy rules. JSON config and a REST API sit underneath.
6. **Internal PKI.** Run your own certificate authority for internal services, powered by Smallstep libraries.

## Use cases

1. **Small business sites.** A static site goes live on HTTPS with a three line config and no certificate chores.
2. **Reverse proxy for apps.** One public domain fronts several local services, each on its own path or subdomain.
3. **White label SaaS.** Customer domains get certificates on demand as tenants connect them.
4. **Homelab services.** Internal tools get trusted HTTPS names instead of browser warnings.
5. **PHP sites.** FastCGI proxying serves WordPress and similar apps, or FrankenPHP embeds PHP in Caddy itself.
6. **API gateway edge.** Health checks and retries smooth deploys of backend services.
7. **Clustered sites.** Multiple Caddy instances share storage and coordinate certificate management.
8. **Local development.** Localhost over HTTPS matches production behaviour for cookies and service workers.

## Best for

1. **Solo developers and small teams.** The shortest path from domain name to working HTTPS site.
2. **SaaS builders.** On demand TLS solves customer domain certificates at scale.
3. **Homelab users.** Internal HTTPS without manual certificate files.
4. **Anyone burned by expiry.** Automatic renewal removes a whole failure class.

## How to use Caddy

1. **Install Caddy.** Use the official packages, Docker image or a single binary download.
2. **Point DNS at your server.** Your domain must resolve to the machine so certificate checks pass.
3. **Write a Caddyfile.** Name the site, set the file root or reverse proxy target, and save.
4. **Start the service.** Caddy obtains certificates, redirects HTTP and begins serving.
5. **Check and reload.** Verify the site in a browser, then use reload for config changes without downtime.

## How to get the best results

1. **Keep ports 80 and 443 open.** Certificate validation needs them reachable. Blocked ports are the top setup failure.
2. **Back up certificate storage.** Losing stored certificates can hit rate limits when reissuing many at once.
3. **Protect the admin API.** The config API is powerful. Keep it on localhost unless you have a strong reason.
4. **Use reload, not restart.** Reload applies changes gracefully and keeps connections alive.
5. **Add plugins by rebuilding.** Extra modules compile into the binary with xcaddy. Plan builds instead of expecting runtime plugins.

## Prompts to try

Caddy has no built in prompt box, so these prompts are for your usual chatbot while planning, learning or reviewing your setup. Replace bracketed parts with your own details, and never paste secrets, keys or private customer data into a chatbot.

1. **Write my Caddyfile.** "Write a Caddyfile that serves a static site at example.com and proxies /api to localhost 9000."
2. **Explain automatic HTTPS.** "Explain how ACME certificate automation works, in plain words, for a small business owner."
3. **Debug my setup.** "My site shows a certificate error behind a reverse proxy. List checks in order: [describe setup]."
4. **Compare servers.** "Compare Caddy and a traditional web server plus Certbot for a five site server, with trade offs."

## Pros and cons

**Pros:** Automatic HTTPS by default, tiny readable config, single binary, secure TLS defaults, free high availability features, strong reverse proxy.

**Cons:** Smaller ecosystem than nginx or Apache, so fewer examples for exotic setups. Plugins require rebuilding the binary. Memory use can be higher than nginx. Teams with deep nginx knowledge may not need to switch.

## Pricing

Caddy is free open source software under the Apache License 2.0. There is no paid edition of the server and no enterprise paywall for high availability features, as the official site states. Sponsorship and support options exist around the project, but no starting price applies to using the server itself, so this page states none. Your costs are the server, domain and bandwidth you already pay for.

## Responsible use

Automatic HTTPS is not automatic safety. Keep Caddy updated, because web servers face constant attack. Do not expose the admin API to the internet. Review reverse proxy rules so internal services are not published by accident, and protect the storage that holds certificate keys. Test renewals by watching logs after the first certificate cycle.

## Caddy vs alternatives

**Traefik** Traefik shines in container and Kubernetes environments with automatic service discovery. Caddy shines for simple sites, customer domains and readable config on plain servers.

**Kubernetes ingress** Ingress controllers manage traffic inside clusters. Caddy often sits in front of smaller deployments or outside Kubernetes entirely.

**Cilium** Cilium is Kubernetes networking and security at the kernel level. Caddy is the web facing server and proxy layer. They solve different problems.

### Compare at a glance

| Feature | Caddy | Traefik | Kubernetes ingress | Cilium |
|---|---|---|---|---|
| Free option | Yes | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier for the server | Check official site | Check official site | Check official site |
| Best for | Solo developers and small teams | See text above | See text above | See text above |
| Official site | https://caddyserver.com | Check official site | Check official site | Check official site |

Prices checked 12 December 2026 where stated. Check the official site before you pay, because prices change.

## Watch: Caddy in action

The official Caddy site at https://caddyserver.com includes a hosted demo of automatic HTTPS and full documentation. Read the automatic HTTPS guide there before your first production deploy.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers covering the free option, pricing, main features, limits and who it suits.

## Source

Facts checked 12 December 2026 against the official Caddy site, https://caddyserver.com, which describes automatic certificate renewal, on demand TLS and free high availability features. No paid edition exists, so no starting price is stated.
