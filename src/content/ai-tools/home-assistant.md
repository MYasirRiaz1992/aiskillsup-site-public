---
id: AIT-1054
title: Home Assistant
slug: home-assistant
description: "Home Assistant is free open source home automation software that runs locally on your own hardware, with voice control and over 1000 brand integrations."
category: ai-lifestyle-tools
subcategory: Smart Home
topics: [smart home, home automation, voice assistant]
entities: [home-assistant, open-home-foundation, assist]
priority: P2
status: published
datePublished: 2026-12-12
dateModified: 2026-12-12
author: muhammad-yasir-riaz
faq:
  - q: "Is Home Assistant free?"
    a: "Yes, free and open source under Apache 2.0. You supply hardware such as a Raspberry Pi or mini PC."
  - q: "What hardware do I need for Home Assistant?"
    a: "A small computer that stays on at home: a Raspberry Pi, a mini PC, a virtual machine or the official Home Assistant Green box."
  - q: "Does Home Assistant need the internet to work?"
    a: "No. It runs locally and talks to devices on your network where they allow it. Some integrations still use a vendor cloud."
  - q: "What is Assist in Home Assistant?"
    a: "Assist is the built in voice assistant. It controls your home by natural language, locally or with cloud speech."
  - q: "Can Home Assistant use an AI chatbot to control my home?"
    a: "Yes, optionally. Connect a cloud AI agent or a local model through Ollama. It only controls entities you expose."
  - q: "What is Home Assistant Link?"
    a: "The optional paid subscription, formerly Home Assistant Cloud. December 2026 readings put it at $6.50 a month or $65 a year."
  - q: "Do I need Home Assistant Link to use Home Assistant?"
    a: "No. It works fully at home with no subscription. Link only adds convenience such as easy remote access."
  - q: "How many brands does Home Assistant work with?"
    a: "Over 1000 brands on the official site, with more than 1500 integrations reported in December 2026."
  - q: "Is Home Assistant hard to set up?"
    a: "More work than a smart speaker. You install the software and add devices yourself, but setup screens guide most of it."
  - q: "Who makes Home Assistant?"
    a: "An open source project stewarded by the Open Home Foundation, a non profit, with a large community."
vendor: Open Home Foundation
officialUrl: https://www.home-assistant.io
pricing:
  free: true
  from: 6.5
  currency: USD
platforms: [web, ios, android, linux]
factsCheckedOn: 2026-12-12
alternatives: [structured, any-do, ticktick]
kind: tool
---

## Summary

Home Assistant is free open source home automation software. It runs on a small computer in your own home, not in a company cloud. It brings lights, sensors, locks, heating and other devices from many brands into one dashboard, with automations you build yourself. Its voice assistant, Assist, can run locally too. You supply the hardware and do the setup: more control and privacy, in exchange for more of your time.

## Key facts

| Fact | Detail |
| --- | --- |
| What it does | Local home automation hub software for devices from many brands |
| Vendor | Open Home Foundation |
| Licence | Free and open source, Apache 2.0 |
| Free plan | Yes, the full software is free, you supply the hardware |
| Paid option | Home Assistant Link, $6.50 a month or $65 a year in December 2026 readings |
| Integrations | Over 1000 brands on the official site, more than 1500 integrations reported |
| Voice | Assist, local or cloud speech, optional AI conversation agents |
| Platforms | Web dashboard, iOS and Android companion apps, runs on your own hardware |
| Official site | https://www.home-assistant.io |
| Facts checked on | 12 December 2026 |

## What is Home Assistant?

Home Assistant is a smart home hub that you run yourself. Instead of living inside one big brand's app, you install it on hardware you own: a Raspberry Pi, a mini PC, a virtual machine, or the official ready made Home Assistant Green box.

Once running, it scans your network for known devices and offers to set them up. The official site says it works with over 1000 brands, and December 2026 readings report more than 1500 integrations. That breadth is the main reason people choose it. Lights, sensors and a thermostat from three different brands can still run from one dashboard, with automations that cross brand lines.

The second reason is local control. Your smart home data stays in your home. Home Assistant talks to devices on your local network where the device allows it, and only falls back to a vendor cloud when there is no other option. Automations keep working if your internet drops, and no company can switch your hub off by closing a service.

The third reason is Assist, the built in voice assistant. Speech can be processed locally, or through cloud speech services if you prefer. You can also connect an AI conversation agent, from a cloud AI provider or a local model through Ollama. It can only control the devices you expose to it, which limits what an AI model can touch in your home.

Home Assistant is stewarded by the Open Home Foundation, a non profit, under the Apache 2.0 licence. A large community writes many integrations. Support is mostly documentation and community help, not a call centre.

## Features

1. **Local control.** Automations and device control run on hardware in your home. Your data stays local, and your home keeps working when the internet goes down.
2. **Huge integration library.** Support for over 1000 brands, with more than 1500 integrations reported in December 2026. New devices on your network are found automatically and offered for setup.
3. **Powerful automations.** Build rules with triggers, conditions and actions, such as lights at sunset or an alert for an open garage door.
4. **Custom dashboards.** Drag and drop cards show rooms, devices, cameras, weather and energy, with different views for phone, tablet and TV.
5. **Assist voice assistant.** Control your home by voice with local or cloud speech. Add an optional AI conversation agent, cloud based or local through Ollama, limited to the entities you expose.
6. **Energy management and companion apps.** Track electricity and solar production, and use the iOS and Android apps for control, notifications and presence.

## Use cases

1. **One app for a mixed home.** Bulbs, plugs and sensors from five brands, controlled from a single dashboard instead of five vendor apps.
2. **Lights that follow the sun.** Porch lights turn on at sunset, off at sunrise, and dim late at night.
3. **Security alerts.** A door left open for ten minutes sends a phone notification. A leak sensor under the sink raises an alarm at once.
4. **Heating that knows you are away.** Phone presence turns heating down when everyone leaves and warms the home before the first person returns.
5. **Local voice control.** Assist runs on your hardware, so commands to turn off lights or lock doors stay inside the house.
6. **Energy saving with solar.** The energy dashboard shows production and use, and an automation runs the washing machine on spare solar power.
7. **A calmer bedtime routine.** One command locks the doors, turns off downstairs lights, sets the alarm and lowers the thermostat.
8. **Care for an older relative.** Motion and door sensors send a gentle alert if there is no morning movement in the kitchen.

## Best for

1. **Privacy minded households.** Smart home data kept at home, local voice control, no required cloud account.
2. **Homes with many brands.** Devices from several makers, run from one place instead of separate apps.
3. **Tinkerers and technical users.** People who enjoy automations and dashboards beyond consumer hub limits.
4. **Long term planners.** A hub no vendor can shut down, because it is open source on your hardware.

## How to use Home Assistant

1. **Choose your hardware.** A Raspberry Pi, mini PC, virtual machine or the official Green box, kept powered on and connected to your network.
2. **Install the software.** Follow the official guide for your hardware. The recommended route installs the full operating system, with updates and backups in the interface.
3. **Add your devices.** Create your local account, then accept devices found on your network or add integrations by hand.
4. **Build dashboards and automations.** Arrange room cards, then add first rules such as lights at sunset. Start small and test each one.
5. **Add voice and remote access.** Set up Assist, expose only the devices it may control, and add Link if you want access from outside your home.

## How to get the best results

1. **Start with a few devices.** Add lights and one or two sensors first, and learn entities, areas and automations before connecting the whole house.
2. **Name things clearly.** Plain names and room areas make dashboards, automations and voice commands work far better.
3. **Prefer local integrations.** Choose new devices Home Assistant can control locally, so your home works during internet outages.
4. **Back up before updates.** Updates arrive often and can occasionally break a setup. A backup lets you roll back in minutes.
5. **Expose devices with care.** Give voice and AI assistants only the entities they need. Keep locks and alarms out unless you fully trust the setup.

## Prompts to try

For an AI conversation agent connected to Home Assistant, or any AI assistant helping you plan. Replace the bracketed parts.

1. **Plan a starter setup.** "I have [list devices and brands] and a [Raspberry Pi or mini PC]. Suggest a simple starter setup and three automations to build first."
2. **Design an automation.** "Explain in plain words how to build this rule: when [trigger], only if [condition], do [action]."
3. **Voice control.** "Turn off the [room] lights and set the thermostat to [temperature] degrees."
4. **Review energy use.** "My solar panels peak around [time of day]. Which appliances, [list appliances], should I schedule then?"

## Pros and cons

**Pros:** free and open source, local control and data, over 1000 brands, automations across brand lines, local Assist, and no vendor can shut your hub down.

**Cons:** you supply and maintain the hardware. Setup takes time and technical confidence. Updates can break a setup, so backups matter. Community integrations vary in quality, and remote access is fiddly without Link.

## Pricing

Home Assistant itself costs nothing. The software is free and open source under Apache 2.0, with no feature limits and no required subscription. Your real costs are the hardware you run it on and the devices you connect. December 2026 readings also report optional official hardware, including a Voice Preview Edition voice satellite at $69.

The one paid service is Home Assistant Link, run by Nabu Casa, which funds much of the development. It was formerly Home Assistant Cloud and was renamed Link in December 2026. December 2026 readings put it at $6.50 a month or $65 a year, before tax in US dollars, with a free trial reported. Link adds remote access without opening router ports, Alexa and Google Home bridging, cloud speech for Assist, and offsite backups. Everything it does can be set up by hand, so it buys convenience and supports the project rather than unlocking the software. Check the official site for your local price.

## Responsible use

A hub controls locks, alarms, heating and cameras, so treat it like a security system. Use a strong unique password, turn on two factor authentication, and keep the software updated. Use Link or a well configured private connection for remote access, never an exposed dashboard. Tell everyone in the household what cameras and microphones record. Test automations for heating, locks and appliances while you are home before trusting them while away.

## Home Assistant vs alternatives

The alternatives on this page solve a different problem. **Structured** is a visual day planner. **Any.do** is a task list and calendar app. **TickTick** combines tasks, habits and a calendar. All three help you plan your time. None controls your home.

Home Assistant manages physical devices instead: lights, locks, sensors, heating and energy. A planner reminds you to lock up at night. Home Assistant can lock the door, turn off the lights and confirm the alarm. Many households use both. Choose Home Assistant to automate your home with local control, and a planner to organise tasks and time.

## Compare at a glance

| Feature | Home Assistant | Structured | Any.do | TickTick |
| --- | --- | --- | --- | --- |
| Main job | Smart home automation | Visual day planning | Tasks and calendar | Tasks, habits and calendar |
| Free option | Yes, full software free | Check official site | Check official site | Check official site |
| Paid plans from | $6.50 a month for optional Link | Check official site | Check official site | Check official site |
| Runs where | Your own hardware at home | Phone and computer apps | Phone, web and computer apps | Phone, web and computer apps |
| Controls home devices | Yes, over 1000 brands | No | No | No |
| Voice assistant | Assist, local or cloud | No | Check official site | Check official site |
| Best for | Local smart home control | Planning the day visually | Simple task lists | Tasks plus habit tracking |

Prices for the alternatives change often, so check the official site for each app before you pay.

## Watch

No verified video is listed on this page yet. Start with the official site, which explains the features, integrations and installation options in plain language: [Home Assistant official site](https://www.home-assistant.io)

## Frequently asked questions

Rendered from the frontmatter by the template, covering price, hardware, local control, Assist, AI agents, Link and setup.

## Source

Facts checked on 12 December 2026 against the official Home Assistant site, with December 2026 readings for the Link rename and price and the integration count. Official site: [https://www.home-assistant.io](https://www.home-assistant.io)
