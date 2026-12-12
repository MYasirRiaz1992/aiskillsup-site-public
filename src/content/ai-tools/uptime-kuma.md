---
id: AIT-1474
title: Uptime Kuma
slug: uptime-kuma
description: "Uptime Kuma is free open source software you host yourself to watch websites and services, send alerts and publish status pages."
category: ai-industry-tools
subcategory: Uptime Monitoring
topics: [uptime monitoring, status pages, alerts, self hosted, open source]
entities: [uptime kuma, louislam, docker]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Uptime Kuma free?"
    a: "Yes. It is free open source software under the MIT licence. You still pay for your host if that host costs money."
  - q: "Is Uptime Kuma an AI tool?"
    a: "No. It is self hosted monitoring software, not generative AI. It has no prompt box. It checks services and sends alerts."
  - q: "What can Uptime Kuma monitor?"
    a: "HTTP and HTTPS, TCP, keyword checks, JSON query checks, WebSocket, ping, DNS records, push checks, Steam game servers and Docker containers."
  - q: "How often does it check a service?"
    a: "The official feature list gives 20 second intervals. Choose intervals with care, because very frequent checks can create false alarms."
  - q: "How does it send alerts?"
    a: "Through more than 90 notification services. The official list names Telegram, Discord, Gotify, Slack, Pushover and email by SMTP."
  - q: "Does it have status pages?"
    a: "Yes. You can create multiple status pages and map a status page to a specific domain."
  - q: "Does it support 2FA?"
    a: "Yes. The official feature list includes 2FA support. Turn it on and protect the dashboard like any admin tool."
  - q: "How do I install Uptime Kuma?"
    a: "The official site gives a Docker command using the louislam/uptime-kuma:2 image and port 3001. Docker Compose is also in the official guide."
  - q: "Where should I run it?"
    a: "Outside the system it watches when you can. If it shares the failing server or network, the alert may never arrive."
  - q: "What is the current version line?"
    a: "Version 2 is the stable line in December 2026, with 2.5.13 found as the latest stable release on 1 December 2026. Version 3 was in beta."
vendor: Louis Lam
officialUrl: https://uptime.kuma.pet
pricing:
  free: true
  currency: USD
platforms: [web, linux, windows, docker]
factsCheckedOn: 2026-12-12
alternatives: [zabbix, netdata, grafana]
kind: tool
---

## Summary

Uptime Kuma is free open source monitoring software that you host yourself. It checks websites and services on a schedule, records each result and sends an alert when something goes down. It can also publish a status page for your users.

It is not generative AI and has no prompt box. You give it targets, rules for a healthy reply and alert routes. It repeats those checks. There is no paid tier from the project. Your cost is the host and your time.

## Key facts

| Fact | Detail |
|---|---|
| What it does | Watches websites and services, sends alerts and publishes status pages |
| Type | Self hosted monitoring software, not generative AI |
| Vendor | Louis Lam, project account louislam on GitHub |
| Licence | MIT licence, free open source software |
| Free plan | Yes, the full software is free, you provide the host |
| Paid plans | No paid tier from the project |
| Current version line | Version 2 stable in December 2026, latest stable found was 2.5.13 on 1 December 2026, version 3 in beta |
| Monitor types | HTTP and HTTPS, TCP, keyword, JSON query, WebSocket, ping, DNS record, push, Steam game server and Docker containers |
| Check interval | 20 second intervals in the official feature list |
| Notifications | More than 90 services, including Telegram, Discord, Gotify, Slack, Pushover and email by SMTP |
| Status pages | Multiple pages, each can map to a specific domain |
| Security | 2FA support for the dashboard login |
| Install | Docker command or Docker Compose, plus a non Docker route |
| Official site | https://uptime.kuma.pet |
| Facts checked on | 12 December 2026 |

## What is Uptime Kuma?

Uptime Kuma has a web dashboard. You install it on a host you control and add monitors. Each monitor has a target, a check type and an interval. The tool runs the check and shows the current state.

A simple monitor asks whether a website replies. A stronger monitor asks whether the reply is right. A keyword check looks for a word that should appear. A JSON query check looks inside an API reply. A server can send an error page and still look alive to a basic check.

Other types cover lower levels. TCP tests a port. Ping tests a host. DNS record checks watch name records. Docker checks watch container state. A push check works the other way round. Your job reports in, and the monitor notices when the report stops.

The official site is https://uptime.kuma.pet and the code is at https://github.com/louislam/uptime-kuma. The guide warns that a similar looking site is not official. Install only from official sources, because the tool holds alert settings and notification secrets.

In December 2026 the stable line is version 2, using the louislam/uptime-kuma:2 image. The latest stable release found was 2.5.13 on 1 December 2026. Version 3 was in beta, so it suits testing, not outage alerts.

## Features

1. **Many monitor types.** HTTP and HTTPS, TCP, keyword, JSON query, WebSocket, ping, DNS record, push, Steam game server and Docker containers. One tool can watch a website, an API, a port and a scheduled job.
2. **Fast checks.** The official list gives 20 second intervals. Fast checks find outages sooner, but they add load and can turn a brief network fault into a false alarm.
3. **Many alert routes.** More than 90 notification services, including Telegram, Discord, Gotify, Slack, Pushover and email by SMTP. Send alerts to the place your team already watches.
4. **Status pages.** Create multiple status pages and map each one to a specific domain. Users can check service health without opening a support ticket.
5. **Certificate info and ping view.** The official list includes certificate info and a ping chart. One helps you spot expiry risk. The other helps you see slow or unstable replies.
6. **2FA and other options.** The list includes 2FA support, proxy support and many languages. Turn on 2FA before the dashboard is reachable by other people.

## Use cases

1. **Watch a business website.** A small company checks its home page and contact page. If the site stops replying, the owner gets an alert before a customer reports it.
2. **Watch an API.** A developer adds a JSON query monitor for a health endpoint. The check fails if the data reply stops matching what is expected.
3. **Watch a key shop page.** A store owner checks for a keyword that should always appear. A blank or error page then raises an alert.
4. **Watch home lab services.** A home lab user monitors local web tools and Docker containers from one dashboard.
5. **Watch scheduled jobs.** A team uses a push monitor for a nightly backup. If the script stops reporting in, the team learns the backup may not have run.
6. **Watch DNS records.** An admin monitors records after a domain move. A wrong record can break a website or email.
7. **Publish a status page.** A small software team maps a status page to its own domain for users to check during an incident.
8. **Watch client sites.** A freelancer runs one instance for several client websites, with separate status pages where needed.

## Best for

1. **Small teams with a server.** Monitors, alerts and status pages without a per monitor bill.
2. **Website owners who want fast alerts.** Short interval options and many alert routes suit owners who need quick warning.
3. **Home lab users.** Docker install and container checks fit a home lab well.
4. **People who want control of their data.** Your monitor list, history and alert settings stay on your host.

## How to use Uptime Kuma

1. **Choose a host outside the watched system.** Use a separate small server when you can. If the monitor shares the website server, one failure can silence both.
2. **Install with Docker.** Use the official command with the louislam/uptime-kuma:2 image, port 3001 and a data volume, or the Docker Compose steps. Use a local volume, because network file systems such as NFS are not supported.
3. **Secure the admin account.** Set a strong password and turn on 2FA. Limit who can reach the dashboard. Use HTTPS if it is reachable from the internet.
4. **Add monitors and alerts.** Start with your most important website or API. Pick the right check type, set a sensible interval and connect a notification service. Send a test alert.
5. **Add a status page and test failure.** Create a status page if users need one. Test with a safe target you can pause. Confirm the alert arrives and recovery is reported.

## How to get the best results

1. **Monitor the user path.** A server can be up while the page is wrong. Use keyword or JSON query checks so the check proves the right content came back.
2. **Place the monitor with care.** Run it outside the system it watches, ideally on a different host and network. One instance sees the world from one place only.
3. **Tune intervals.** Very short intervals can create false alarms from brief network faults. Use fast checks only where minutes truly matter.
4. **Use two alert routes for critical services.** Email can sit unread and a chat alert can be muted. Make sure a real person owns the response.
5. **Update and back up.** Stay on the stable version 2 line, read release notes before major changes and back up the data volume. Test that you can restore it.

## Prompts to try

Uptime Kuma has no prompt box, so these are planning prompts for a separate chatbot. Apply the plan in Uptime Kuma yourself.

1. **Plan my monitors.** "I run [type of website or service] at [address]. List the monitors I should add in Uptime Kuma, the check type for each one and a sensible interval. Explain each choice in simple words."
2. **Write an alert plan.** "My team uses [chat tool] and email. Write an alert plan for [service name] that says who gets the first alert, who gets the second alert and what each person should check first."
3. **Draft a status page note.** "Write a short status page message for [service name] being down. Say what users may see, what we are doing and when we will update again. Keep it calm and plain."
4. **Review my setup.** "Here is my Uptime Kuma setup: [paste monitor list and intervals]. Point out weak spots, false alarm risks and any single point of failure. Suggest fixes in order of importance."

## Pros and cons

**Pros:** Free and open source with no paid tier from the project. Many monitor types in one dashboard. More than 90 notification services. Multiple status pages with domain mapping. 2FA support. Short Docker install in the official guide.

**Cons:** You must host, secure, update and back up it yourself. A single instance is a single point of failure and sees checks from one place only. On the same host or network as the watched service, alerts may never arrive. Fast intervals can create false alarms. It reports a failed check but does not fix the cause.

## Pricing

Uptime Kuma is free open source software under the MIT licence. The project does not sell a paid tier and no official hosted plan was found in the sources checked. That is why pricing is listed as free with no starting price.

Free software still has running costs: a server, a domain or a notification service fee, plus time for updates, backups and security. A team with no server may find a hosted service simpler.

## Responsible use

Treat the dashboard as an admin tool. Use a strong password, turn on 2FA, limit network access and keep the software updated. Protect notification secrets.

Only monitor systems you own or have permission to monitor. Frequent checks add load, so set intervals with respect for the target.

Be honest on status pages. One instance can miss a regional problem or raise a false alarm from its own network. For critical services, confirm an outage with a second signal before making big claims.

## Uptime Kuma vs alternatives

**Zabbix** is a larger infrastructure monitoring platform, with more to learn and run. Uptime Kuma is simpler for uptime checks, alerts and status pages.

**Netdata** focuses on real time host metrics such as CPU, memory and disk. Uptime Kuma focuses on whether a target is up and who should be told.

**Grafana** is best known for dashboards of data from other systems. Uptime Kuma is quicker when the need is checks, alerts and a public status page.

### Compare at a glance

| Feature | Uptime Kuma | Zabbix | Netdata | Grafana |
|---|---|---|---|---|
| Main job | Uptime checks, alerts and status pages | Broad infrastructure monitoring | Real time host and service metrics | Dashboards and data views |
| Hosting | Self hosted | Check official site | Check official site | Check official site |
| Free option | Yes, full software free under MIT licence | Check official site | Check official site | Check official site |
| Paid plans from | No paid tier from the project | Check official site | Check official site | Check official site |
| Status pages | Yes, multiple pages with domain mapping | Check official site | Check official site | Check official site |
| Best for | Small teams that want simple uptime alerts | Larger infrastructure estates | Detailed live metrics | Custom dashboards |

Check each official site before you choose.

## Watch: Uptime Kuma in action

No verified video is listed here. See the official site at https://uptime.kuma.pet and repository at https://github.com/louislam/uptime-kuma for screenshots and install steps.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering price, AI status, monitors, alerts, status pages, 2FA, install and version.

## Source

Facts checked on 12 December 2026 against the official Uptime Kuma site and the official GitHub repository. Official site: https://uptime.kuma.pet. Official repository: https://github.com/louislam/uptime-kuma.
