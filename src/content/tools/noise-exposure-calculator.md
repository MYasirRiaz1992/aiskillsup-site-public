---
id: TLS-0922
title: Noise Exposure Calculator
slug: noise-exposure-calculator
description: "Work out noise dose and time weighted average from noise level and exposure time, using the OSHA rule, to check hearing safety at work."
category: calculator-tools
topics: [noise exposure, hearing safety, safety, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-07
dateModified: 2026-12-07
author: muhammad-yasir-riaz
toolType: browser
toolFolder: noise-exposure-calculator
faq:
  - q: "What is noise dose?"
    a: "It is the share of the allowed daily noise a worker has taken. A dose of 100 percent means the worker has reached the daily limit."
  - q: "What is the OSHA limit?"
    a: "OSHA allows 90 dB for 8 hours. Every 5 dB more halves the allowed time, so 95 dB is allowed for only 4 hours."
  - q: "What is time weighted average?"
    a: "It is the average noise level over the whole shift, as if the worker heard one steady level all day. It lets you compare different shifts."
  - q: "When do workers need ear protection?"
    a: "When the noise is 85 dB or more over a shift, workers should wear ear plugs or ear muffs, and the employer should check the noise."
  - q: "Does the tool measure noise?"
    a: "No. You need a sound level meter or a dosimeter to measure the noise. The tool only works out the dose from the numbers you type."
---

Work out noise exposure. Type the noise level in dB and the exposure time in hours, and the tool shows the noise dose and the time weighted average.

## Try next

- {{link:TLS-0904}}
- {{link:TLS-0916}}

## How to use

Type the noise level in dB and the exposure time in hours. Press Work out noise exposure. The tool shows the level, the hours, the allowed time, the dose and the time weighted average. Press Try an example to work out the example for 85 dB for 8 hours. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the OSHA rule. At 85 dB the allowed time is 16 hours, so 8 hours give a dose of 50 percent and a time weighted average of 85 dB.

## Worked example

Take 85 dB for 8 hours. The allowed time at 85 dB is 8 divided by 2 to the power of minus 1, which is 16 hours. Divide 8 by 16 and multiply by 100 to get a dose of 50 percent.

## What the result means

The result tells you whether the noise is safe for a full shift. A dose over 100 percent means the worker is over the limit and needs hearing protection or less time in the noise.
