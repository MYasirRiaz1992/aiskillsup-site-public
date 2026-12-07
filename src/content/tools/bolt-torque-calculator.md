---
id: TLS-0873
title: Bolt Torque Calculator
slug: bolt-torque-calculator
description: "Work out bolt torque from the torque coefficient, clamping force and bolt diameter, in newton metres, for safe bolted joints."
category: calculator-tools
topics: [bolt torque, engineering, fasteners, calculator]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: bolt-torque-calculator
faq:
  - q: "What is the torque coefficient K?"
    a: "It is a number that covers friction in the threads and under the bolt head. It is often about 0.2 for a lightly oiled bolt and about 0.3 for a dry one."
  - q: "Why does lubrication change the torque?"
    a: "Oil lowers friction, so more of the turning force goes into stretching the bolt. A dry bolt needs more torque for the same clamping force."
  - q: "What units does the tool use?"
    a: "Newtons for force and metres for diameter. The answer is in newton metres."
  - q: "Can I use millimetres for the diameter?"
    a: "No. The tool needs metres. Divide millimetres by 1000 first. A 10 millimetre bolt is 0.01 metres."
  - q: "Is this a substitute for a torque table?"
    a: "No. Use the torque value from the maker of the bolt or the machine when you have it. This tool gives an estimate for planning."
---

Work out bolt torque. Type the torque coefficient, the clamping force and the bolt diameter, and the tool shows the torque in newton metres.

## Try next

- {{link:TLS-0844}}
- {{link:TLS-0862}}

## How to use

Type the torque coefficient (often 0.2 for a lightly oiled bolt), the clamping force in newtons and the bolt diameter in metres. Press Work out bolt torque. The tool shows the inputs and the torque. Press Try an example to work out the example for K of 0.2, a force of 10000 newtons and a diameter of 0.01 metres. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool multiplies the torque coefficient by the clamping force and the bolt diameter. A coefficient of 0.2, a force of 10000 newtons and a diameter of 0.01 metres give a torque of 20 newton metres.

## Worked example

Take a coefficient of 0.2, a force of 10000 newtons and a diameter of 0.01 metres. Multiply 0.2 by 10000 to get 2000, then multiply by 0.01 to get a torque of 20 newton metres.

## What the result means

The result tells you how much turning force to apply to the bolt to reach the wanted clamping force. Too little torque leaves the joint loose, and too much can stretch or snap the bolt.
