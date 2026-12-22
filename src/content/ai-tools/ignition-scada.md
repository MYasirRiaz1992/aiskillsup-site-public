---
id: AIT-2424
title: Ignition
slug: ignition-scada
description: "Ignition is a SCADA platform by Inductive Automation with unlimited tags and clients per server license. The platform lists at $1,200 before modules."
category: ai-industry-tools
subcategory: SCADA and Industrial Automation
topics: [scada, hmi, industrial automation, opc ua, historian, alarming]
entities: [ignition, inductive automation, ignition perspective, ignition vision]
priority: P1
status: published
datePublished: 2026-12-13
dateModified: 2026-12-13
author: muhammad-yasir-riaz
faq:
  - q: "Is Ignition free?"
    a: "Ignition Maker Edition is free for personal and educational use that is not commercial, with limits that include up to 10,000 tags. Standard Ignition for commercial work is paid by the server, and the full version can be tried in a resettable two hour trial."
  - q: "How does the Ignition trial work?"
    a: "Unlicensed modules run for two hours at a time. When the time ends, those modules stop, and you can reset the trial from the Gateway to run another two hours. Inductive Automation says you can reset the timer as many times as you want."
  - q: "How much does Ignition cost?"
    a: "The Ignition Platform lists at $1,200 for a single license on the official price list checked on 13 December 2026. Most systems also need modules or suites, such as Perspective at $11,225 or Vision at $8,330, plus support if you choose it."
  - q: "What does unlimited licensing mean in Ignition?"
    a: "For a standard server license, Inductive Automation says tags, clients, sessions, projects, designers and device connections are not capped by the license. The real limits are server size, network design, module choice and how well the project is built."
  - q: "Is one Ignition license enough for many servers?"
    a: "No. Ignition is sold by the server, so each server needs its own license. A redundant backup gateway also needs a license, usually with most or all of the same modules as the main gateway."
  - q: "What is the difference between Perspective and Vision?"
    a: "Perspective builds HTML5 applications for browsers, mobile devices and screens of many sizes. Vision builds industrial visualization clients for desktops, operator panels and control room displays. They are separate modules with separate list prices."
  - q: "What is Ignition Edge?"
    a: "Ignition Edge is a lighter edition for work at the edge of a network. It runs a limited set of modules, has no database connectivity, supports one project and one tag provider at a time, and allows at most two concurrent client views."
  - q: "Does Ignition replace a PLC or safety system?"
    a: "No. Ignition is supervisory software that connects to controllers and shows and records process data. It does not replace PLCs, hardwired protection, safety instrumented systems, risk assessment or trained operators."
  - q: "Which operating systems does Ignition support?"
    a: "Inductive Automation describes Ignition as cross platform software built on Java, with support across major operating systems that include Windows, macOS and Linux. Always check the current manual for the exact versions supported by your release."
  - q: "Do I need a support plan for Ignition?"
    a: "Standard and Edge licenses are perpetual, so the license itself is a one time cost. Support plans are billed each year as a share of retail price, and a major upgrade without support costs 65 percent of current retail price on the official price page."
vendor: Inductive Automation
officialUrl: https://inductiveautomation.com/ignition
pricing:
  free: true
  from: 1200
  currency: USD
platforms: [windows, linux, macos]
factsCheckedOn: 2026-12-13
alternatives: [n8n, activepieces, tableau-pulse]
kind: tool
---

## Summary

Ignition is a SCADA and industrial application platform from Inductive Automation. It connects PLCs, devices and SQL databases to screens, alarms, history and reports from one central server. For one standard server license, the vendor says tags, clients, sessions, projects, designers and device connections are unlimited. The Platform lists at $1,200, but most systems also buy visualization, historian or alarm modules. Maker Edition is free for personal and educational use that is not commercial, and the full version has a resettable two hour trial.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | SCADA, HMI, alarming, historian, reporting and industrial applications |
| Vendor | Inductive Automation |
| Licensing model | One license per server, with unlimited tags and clients on standard Ignition |
| Free option | Maker Edition for personal and educational use that is not commercial, up to 10,000 tags |
| Trial | Full version in a resettable two hour trial for unlicensed modules |
| Platform list price | $1,200 for a single license, checked 13 December 2026 |
| Visualization modules | Perspective $11,225 and Vision $8,330 at list price |
| Edge edition | Edge IIoT $945 and Edge Panel $1,950 at list price, with at most two client views |
| Platforms | Windows, Linux and macOS, with browser and mobile access through modules |
| Official site | https://inductiveautomation.com/ignition |
| Facts checked on | 13 December 2026 |

## What is Ignition?

Ignition is server software for industrial operations. SCADA means supervisory control and data acquisition. In plain terms, it watches a process, shows operators what is happening, records values over time, raises alarms and lets authorized users send commands through connected controllers. Ignition sits above PLCs and field devices. It is not the controller itself.

The Gateway is the server. It holds device connections, database connections, tags, security, projects and module settings. The Designer is where engineers build screens, tags, alarms, reports and scripts. Clients and sessions are what operators and managers open to use the finished application. Projects are stored centrally on the Gateway, and the Gateway is managed through web pages.

That central design differs from older SCADA tools built around separate client installs and tag count licenses. You license the server, choose modules, then deploy clients and sessions from that server. Perspective projects run as HTML5 applications in a browser or on mobile devices. Vision projects run as clients for desktops, operator panels and control room displays.

Ignition is modular, so you buy only the modules you need. A small project may need the platform and one visualization module. A larger plant may add historian, alarm notification, reporting, MQTT modules, enterprise administration and redundancy. That flexibility is useful, but the $1,200 platform price is rarely the full software bill.

## Features

1. **Unlimited tags and clients on one server license.** Inductive Automation says a standard server license gives unlimited clients, sessions, tags, projects and designers. The server and network still set real limits, and good design still matters.
2. **PLC, OPC and database connectivity.** Ignition connects to PLCs and devices through OPC and built in drivers, and to SQL databases through JDBC drivers. The manual names Allen Bradley, Siemens and Modbus among driver examples. Check your exact controller and firmware first.
3. **Perspective and Vision visualization.** Perspective builds HTML5 applications for browsers and mobile devices. Vision builds clients for desktops, HMIs and control room displays. Both are paid modules, so most sites pick one main path.
4. **Alarming and notification.** The alarming engine supports alarm conditions, acknowledgement, shelving and journals. Paid alarm tools can send email, text and voice notifications. Alarm design still needs plant rules and response procedures.
5. **Historian and reporting.** Historian tools store time series data for trends and analysis. Reporting tools create database driven reports that can be scheduled and sent. Industrial Historian lists at $3,500 and Reporting at $3,900.
6. **Security and central administration.** Permissions can be set down to tag and component level in Vision and Perspective. The Gateway covers security, backups, connections, modules and licensing in one place.

## Use cases

1. **Plant wide SCADA screens.** A factory connects several lines to one Gateway. Operators see status and faults in the control room, while supervisors open the same project from office computers.
2. **Water and wastewater monitoring.** A utility watches pumps, tanks, flows and alarms across remote stations, with history for fault and compliance review.
3. **Remote site data collection.** Edge gateways at small sites collect device data and send it to a central Ignition server.
4. **Production dashboards.** Managers see output, downtime and quality figures in a browser, combining PLC data with SQL records.
5. **Alarm response.** Maintenance staff receive email or phone alerts for critical faults, based on clear priorities and a roster that matches real shifts.
6. **Historian and trend review.** Engineers compare temperatures, pressures or speeds before and after a process change using stored history.
7. **Reporting for shifts and compliance.** A site generates shift, batch or environmental reports on a schedule, with date ranges users can change.
8. **Learning and home projects.** A student uses Maker Edition for a personal project, or an engineer uses the resettable trial on a test machine. Neither route should run a commercial plant.

## Best for

1. **Plants that expect growth.** If tag counts, screens and users will grow, the unlimited license model removes a common reason to delay adding data or viewers.
2. **Teams that want web deployment.** Perspective suits sites that want browser and mobile access without installing a thick client on every device.
3. **Integrators building repeatable systems.** Central projects, templates, tags and scripting help an integrator reuse work across lines and sites, if standards are kept with care.
4. **Sites replacing aging SCADA.** Ignition is often considered when old client licenses, tag limits or obsolete servers make expansion painful. Migration still needs testing, training and a cutover plan.

## How to use Ignition

1. **Start with the trial on a test machine.** Install Ignition away from production control. Use the two hour trial to learn the Gateway and Designer, and reset it from the Gateway when unlicensed modules stop.
2. **Connect one safe data source first.** Add a simulator, a test PLC or a read only database. Build a small set of clearly named tags and check that bad quality is shown clearly.
3. **Build one screen and one trend.** Make a simple Perspective or Vision screen for one machine, plus a trend for key values. Keep it plain and honest about stale data.
4. **Add alarms with plant rules.** Define which conditions need action, who responds and how fast. Test acknowledgement and notification with a small group first.
5. **Plan the production architecture.** Decide server size, redundancy, backups, network zones, user roles and module licenses before rollout. Get a written quote for modules, support, tax and integrator work.

## How to get the best results

1. **Design tags before screens.** Consistent names, units, ranges and alarm limits make screens, history and reports easier to build and trust.
2. **Treat unlimited as a license term, not a design target.** Every tag, client and query adds load. Scan classes and history rates still need engineering judgment.
3. **Separate control from viewing.** Give view only access by default. Limit write access to trained roles and log important actions.
4. **Test failure, not only success.** In a test setup, break a network link, stop a database and restart the Gateway. Operators should see clear quality states.
5. **Keep backups and records.** Back up the Gateway, export projects and record module versions. A server that cannot be restored is a production risk.

## Prompts to try

Ignition is not an AI chatbot. These planning prompts are for an AI assistant you already use. Check answers against the official manual and plant standards.

1. **Size a first system.** "I run a [type of plant] with [number] PLCs, [number] tags and [number] operator screens. List the Ignition modules I should price first, the questions to ask Inductive Automation and the costs people often forget."
2. **Plan a trial.** "Make a two week Ignition trial plan for one production line. Include tag naming, one screen, one trend, three alarms, backup tests and a pass or fail checklist."
3. **Review alarm design.** "Here is a list of proposed SCADA alarms with priorities and response times. Flag alarms that are duplicates, too frequent or missing an operator action, and suggest a cleaner set."
4. **Prepare a migration checklist.** "We are moving from an old SCADA system to Ignition. Write a checklist for network zones, user roles, redundancy, historian data, training, cutover and rollback."

## Pros and cons

**Pros:** unlimited tags, clients, sessions and designers under one standard server license, public list prices, a resettable two hour trial, a free Maker Edition for personal and educational use, central web based administration, Perspective for browser and mobile screens, and modules that can be added later as needs grow.

**Cons:** the $1,200 platform price excludes visualization modules, so a useful system usually costs far more. Each server needs its own license, and redundancy adds another. Edge allows at most two client views and has no database connectivity. Support and major upgrades cost extra. Skilled design, network security and training are still required.

## Pricing

Standard Ignition and Ignition Edge licenses are perpetual. You buy them once and keep permanent access to that licensed version. Ignition Cloud Edition is billed by usage through a cloud provider. Prices below are single license list prices in US dollars from the official price list checked on 13 December 2026. The vendor says each price is an estimate and not a final cost. Tax, duties, bulk discounts and integrator services are not included.

**Ignition Platform, $1,200.** The foundation for a standard system, with unlimited tags and clients claimed for the server license. On its own it is not a complete operator interface for most plants.

**Perspective Module, $11,225.** HTML5 applications for browsers, mobile devices and many screen sizes. Platform plus Perspective lists at $12,425 before historian, alarms, reporting or support.

**Vision Module, $8,330.** Visualization clients for desktops, HMIs and control room displays. Platform plus Vision lists at $9,530 before other modules or support.

**Suites and Edge.** Application Building lists at $13,500, Industrial Historian at $3,500 and Alarm Management at $3,200. Platform plus those three suites lists at $21,400 for one server. Edge IIoT lists at $945 and Edge Panel at $1,950, with at most two concurrent client views. Maker Edition is free only for personal and educational use that is not commercial.

**Support and upgrades.** BasicCare is 16 percent of retail price each year, TotalCare is 20 percent and PriorityCare is 24 percent. Without support, a major upgrade costs 65 percent of current retail price. Confirm the final quote and module list before you budget.

## Responsible use

SCADA software can affect real machines, product and people. Treat Ignition as operational technology, not a normal office app. Keep control networks segmented from office and internet traffic. Use strong accounts and least privilege access, and remove access promptly when people leave. Patch on a planned cycle with backups and rollback steps.

Be clear about safety limits. Ignition can display alarms and send commands through connected systems, but it does not replace PLCs, hardwired interlocks, safety instrumented systems, lockout procedures or trained operators. Safety functions need risk assessment, independent protection where required and proof testing under site rules and the law.

Do not run a commercial plant on Maker Edition or repeated trial resets. Maker Edition is for personal and educational use that is not commercial, and the trial is for evaluation and development. Production use needs the right license, backups and people who can respond when the system fails at night.

## Ignition vs alternatives

No direct SCADA rival with a full page was available in this directory check, so the tools below are adjacent options, not replacements. A workflow tool or dashboard can help around a plant, but it does not provide a SCADA Gateway, PLC drivers, operator clients and alarm management in one industrial platform.

**n8n** is a workflow automation tool for moving data between business apps and services. It is not a SCADA system and should not run operator screens or process alarms.

**Activepieces** also automates workflows between apps. It may help with office tasks around a plant, but it does not replace PLC connectivity, historian design or control room clients.

**Tableau Pulse** focuses on business metrics and insights for managers. It is not built to supervise a process, manage SCADA alarms or send commands through controllers.

### Compare at a glance

| Feature | Ignition | n8n | Activepieces | Tableau Pulse |
| --- | --- | --- | --- | --- |
| Main strength | SCADA, HMI, alarms and historian | Workflow automation | Workflow automation | Business metrics |
| PLC and OPC focus | Yes, core to the platform | No | No | No |
| Operator clients | Perspective and Vision modules | Check official site | Check official site | Check official site |
| Free option | Maker Edition for personal use, plus resettable trial | Check official site | Check official site | Check official site |
| Paid price basis | Per server, platform lists at $1,200 before modules | Check official site | Check official site | Check official site |
| Best for | Industrial supervision | App workflows | App workflows | Manager reporting |

Prices and features change. Check each official site before you pay, because rival prices and plan names were not fixed in this table on purpose.

## Watch: Ignition in action

No video is embedded here, because no video length and content were verified for this page. For official product details, trial downloads and help, start from the Ignition page: https://inductiveautomation.com/ignition

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering Maker Edition, the trial, prices, licensing, modules, Edge, safety and support.

## Source

Facts and prices checked on 13 December 2026 against official Inductive Automation product, pricing and manual pages. Official URL: https://inductiveautomation.com/ignition and price list: https://inductiveautomation.com/pricing/list
