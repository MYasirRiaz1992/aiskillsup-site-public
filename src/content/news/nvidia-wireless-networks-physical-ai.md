---
id: NWS-0023
title: "NVIDIA Turns Wireless Networks Into Physical AI"
slug: nvidia-wireless-networks-physical-ai
description: "NVIDIA announced Aerial Sense, open software that turns 5G and future 6G signals into sensing for physical AI, with no dedicated radar hardware."
category: ai-hardware-and-chips-news
subcategory: ""
topics: [aerial-sense, physical-ai, 5g, 6g, ai-ran, wireless-sensing]
entities: [nvidia]
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
sourceName: NVIDIA
sourceUrl: https://blogs.nvidia.com/blog/wireless-networks-physical-ai/
newsCategory: AI Hardware and Chips News
faq:
  - q: "What is NVIDIA Aerial Sense?"
    a: "Open software that turns 5G and future 6G signals into sensing data."
  - q: "Does it need dedicated radar hardware?"
    a: "No. It uses the wireless signals the network already carries."
  - q: "Where is it being used today?"
    a: "In pilots for parking, fan robots, factory robots and government field sites."
---


## Summary

NVIDIA has announced Aerial Sense, an open source portfolio that turns ordinary 5G and future 6G signals into a sensing system for physical AI. The software extracts location and movement data from wireless signals without dedicated radar hardware, and NVIDIA says it can detect moving targets up to 1.4 times more accurately than non-accelerated methods that combine sensing and communications.

## Key facts

| Item | Detail |
|---|---|
| What | NVIDIA Aerial Sense, open wireless sensing software |
| When | Announced 2 December 2026 |
| Networks | 5G today, 6G in future |
| Accuracy claim | Up to 1.4x better detection than non-accelerated methods |
| Key technique | Neural MTI for tracking moving targets |
| Pilots | Government sites, sports venue, car factory, 6G testbed |
## What happened

Wireless networks are built to connect devices, but the same radio signals can also reveal what is happening in the physical world. Aerial Sense turns that idea into a platform, with software, developer tools, datasets and sample applications for sensing services on 5G now and 6G later. The idea is integrated sensing and communications: a network that carries data also senses. NVIDIA says its AI techniques, including Neural MTI, deliver up to 1.4 times better detection accuracy than non-accelerated methods.

The open question is whether a network can sense while still carrying normal traffic, and AI-RAN is the answer being tested: an AI powered radio access network running 5G, sensing and accelerated processing on one platform. Booz Allen is piloting shared AI-RAN at 10 government field sites. DeepSig is building open dApps for the OCUDU Initiative, Unikie is building jamming detection on Nokia and NVIDIA powered AI-RAN, and WNC is contributing radio hardware.

Physical AI is already running on this infrastructure. At AEG Dignity Health Sports Park, a pilot uses it to manage parking: T-Mobile provides the service, Nokia integrates 5G anyRAN software, and a Vaidio vision app runs on the NVIDIA Aerial RAN Computer, using vehicle counts and heatmaps to direct fans. Serve Robotics runs fan facing robots on the same platform, with Cosmos and Nemotron models at the edge, nearly twice as fast as in the cloud. Highway 9 Networks is piloting private 5G and edge AI at a large US car factory, where Cosmos models help mobile robots plan routes. Northeastern University and NVIDIA are planning Colosseum 2.0, a 6G testbed that could simulate a national wireless network in a digital twin.
## What it means

The big shift is that sensing stops being a separate system. A city, a factory or a stadium with wireless coverage may not need radar or extra sensors to know where things are and how they move. The network itself becomes the sensor, and AI at the edge turns raw radio signals into usable information.

That matters for physical AI because robots need to understand their surroundings in real time. Running models at the network edge cuts the delay of sending everything to the cloud.

> **Note:** The 1.4x accuracy figure and the near 2x conversation speed are NVIDIA claims from its own testing, not independent results.
## Frequently asked questions

### What is NVIDIA Aerial Sense?

Open software that turns 5G and future 6G signals into sensing data.

### Does it need dedicated radar hardware?

No. It uses the wireless signals the network already carries.

### Where is it being used today?

In pilots for parking, fan robots, factory robots and government field sites.

## Source

NVIDIA, "NVIDIA Advances Wireless Networks as Platforms for Physical AI", 2 December 2026, on [NVIDIA Blog](https://blogs.nvidia.com/blog/wireless-networks-physical-ai/).
