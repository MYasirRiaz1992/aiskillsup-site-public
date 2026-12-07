---
id: TLS-1041
title: World Clock
slug: world-clock
description: "See the current time in New York, London, Tokyo and Karachi on one page, updated every second, free in your browser with no sign up needed."
category: date-time-and-productivity-tools
topics: [world clock, time zones, cities, time, clock]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: world-clock
faq:
  - q: "Which cities does the clock show?"
    a: "It shows New York, London, Tokyo and Karachi. Each city uses its own time zone, so the times differ by the hours between the zones."
  - q: "How often does the clock update?"
    a: "It updates every second, so the seconds tick along with the real time in each city."
  - q: "What does Try an example show?"
    a: "It shows the times for one fixed moment, 2026-12-06 12:00:00 UTC. At that moment New York is 07:00:00, London is 12:00:00, Tokyo is 21:00:00 and Karachi is 17:00:00."
  - q: "Why is New York five hours behind London in December?"
    a: "In December New York is on standard time, which is 5 hours behind UTC, while London is on UTC. The gap changes in summer when daylight saving time applies."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the clock runs in your browser only."
---

When you work with people in other cities, you need to know what time it is for them right now. This world clock shows the current time in New York, London, Tokyo and Karachi on one page, and it updates every second, so you can plan a call or a message without working out the time zones by hand.

## Try next

- {{link:TLS-1040}}
- {{link:TLS-1031}}

## How to use

Open the page and the four city times appear at once and tick every second. Press Show current time to go back to the live time at any point. Press Try an example to see the times for the fixed moment 2026-12-06 12:00:00 UTC instead of now. Press Clear to start the live clock again. Press Copy result to copy the four times, or Download result to save them as a text file.

## The logic

Each city has a time zone name, New York uses America/New_York, London uses Europe/London, Tokyo uses Asia/Tokyo, and Karachi uses Asia/Karachi. The tool takes one moment in time and asks the browser to format that same moment in each zone, in 24 hour time with hours, minutes and seconds. The same moment falls at a different clock time in each zone because each zone is a different number of hours away from UTC.

## Worked example

Press Try an example to see the fixed moment 2026-12-06 12:00:00 UTC. The tool shows New York 07:00:00, London 12:00:00, Tokyo 21:00:00 and Karachi 17:00:00. You can check the gaps. New York is 5 hours behind UTC in December, because it is on standard time, so 12 minus 5 is 07. London is on UTC in December, so it is 12. Tokyo is 9 hours ahead of UTC, so 12 plus 9 is 21. Karachi is 5 hours ahead of UTC, so 12 plus 5 is 17. All four times are the same moment, shown in four zones.

## What the result means

Each time is the clock time in that city at the same moment. If the time in Tokyo is 21:00:00 and the time in New York is 07:00:00, it is evening in Tokyo and morning in New York at the same moment. Use the times to pick a moment that suits everyone, for example a time that is in the daytime in both cities, before you plan a call.
