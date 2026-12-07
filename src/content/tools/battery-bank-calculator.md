---
id: TLS-0798
title: Battery Bank Calculator
slug: battery-bank-calculator
description: "Work out the battery bank size you need in amp hours from your daily energy use, system voltage and depth of discharge for your home."
category: calculator-tools
topics: [battery bank, battery, amp hours, energy, solar, off grid]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: battery-bank-calculator
faq:
  - q: "What is a battery bank?"
    a: "A battery bank is a set of batteries wired together to store energy for a home or an off grid system. The size is measured in amp hours, which tells you how much charge the bank can hold."
  - q: "How is the battery size worked out?"
    a: "Divide the daily energy use in watt hours by the system voltage times the depth of discharge. In symbols, Ah equals daily Wh divided by voltage times depth of discharge."
  - q: "What do 1000 watt hours, 12 volts and 0.5 give?"
    a: "A daily use of 1000 watt hours with a 12 volt system and a depth of discharge of 0.5 gives a battery capacity of about 166.67 amp hours."
  - q: "What does depth of discharge mean?"
    a: "Depth of discharge is the share of the stored energy you plan to use before you recharge. A value of 0.5 means you use half the stored energy, which helps the battery last longer."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after the calculation and the tool saves the daily energy use, the system voltage, the depth of discharge and the battery capacity as a plain text file."
---

Work out the battery bank size you need in amp hours from your daily energy use, system voltage and depth of discharge. Type your daily energy use in watt hours, the system voltage in volts and the depth of discharge as a decimal, and the tool shows the capacity you need.

## Try next

- {{link:TLS-0775}}
- {{link:TLS-0792}}

## How to use

Type the daily energy use in watt hours, the system voltage in volts and the depth of discharge as a decimal. A depth of discharge of 0.5 means you plan to use half the stored energy. Press Work out battery bank size. The tool shows the battery capacity in amp hours. Press Try an example to work out the example for 1000 watt hours a day, a 12 volt system and a depth of discharge of 0.5. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

The tool uses the rule Ah equals daily Wh divided by voltage times depth of discharge, where Ah is the battery capacity in amp hours, Wh is the daily energy use in watt hours, voltage is the system voltage in volts and depth of discharge is the share of the stored energy you plan to use. A lower depth of discharge gives a bigger battery, because you keep more energy in reserve to protect the battery life.

## Worked example

Take a daily energy use of 1000 watt hours, a system voltage of 12 volts and a depth of discharge of 0.5. Multiply 12 by 0.5 to get 6, and divide 1000 by 6 to get 166.67. So the battery capacity you need is about 166.67 amp hours.

## What the result means

The result tells you the size of the battery bank that can hold a day of energy at the depth of discharge you chose. If you want more days of backup, multiply the result by the number of days. Pick a battery size a little above the result so the bank has room for cloudy days and for the battery to age.
