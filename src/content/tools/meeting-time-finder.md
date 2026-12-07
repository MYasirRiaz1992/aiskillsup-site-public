---
id: TLS-1467
title: Meeting Time Finder
slug: meeting-time-finder
description: "Find a meeting time that works across time zones. Enter working hours for two places and see the overlap in UTC, with fixed standard offsets."
category: date-time-and-productivity-tools
topics: [meeting time, time zones, utc, overlap, scheduling]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: meeting-time-finder
faq:
  - q: "What is UTC?"
    a: "UTC is the world time standard that time zones are measured from. A place at UTC plus 5 is five hours ahead of UTC, and a place at UTC plus 0 is on UTC."
  - q: "How do I use the tool?"
    a: "Type each place name, its offset from UTC in hours, and its work start and end hours. Press Find overlap to see the hours both places share."
  - q: "What is the overlap?"
    a: "The overlap is the part of the day when both places are inside working hours at the same time. That is the best time for a meeting."
  - q: "What if there is no overlap?"
    a: "The tool says there is no overlap. Try earlier or later hours, or ask one side to start work earlier or finish later for that day."
  - q: "Does the tool use live time zone data?"
    a: "No. The tool uses fixed standard offsets that you type in, and it does not use live time zone data, so check daylight saving time for your date."
---

Setting a meeting across time zones is hard, because 9 in the morning in one place can be the middle of the night in another. This free meeting time finder takes the working hours of two places, turns both into UTC, and shows the hours they share. That shared time is the best time for a meeting that suits both sides.

## Try next

- {{link:TLS-0467}}
- {{link:TLS-1390}}

## How to use

Type the first place name, its offset from UTC in hours, and its work start and end hours. Do the same for the second place. For Karachi the offset is 5, and for London in winter the offset is 0. Press Find overlap and the tool shows each place in UTC and the shared hours. Press Try an example to check Karachi and London. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

Each place has an offset from UTC in hours. To turn a local hour into UTC, take the offset away from the local hour. Working hours 9:00 to 17:00 in PKT, which is UTC plus 5, become 04:00 to 12:00 UTC. Working hours 9:00 to 17:00 in London, which is UTC plus 0 in winter, stay 09:00 to 17:00 UTC. The overlap is the time both windows share, from the later of the two start times to the earlier of the two end times. The tool uses fixed standard offsets that you type in, and it does not use live time zone data, so check daylight saving time for your date.

## Worked example

Use the example: Karachi, offset 5, working hours 9 to 17, and London, offset 0, working hours 9 to 17. Karachi in UTC is 04:00 to 12:00, because 9 minus 5 is 4 and 17 minus 5 is 12. London in UTC is 09:00 to 17:00. The later start time is 09:00 and the earlier end time is 12:00, so the overlap is 09:00 to 12:00 UTC. That is 14:00 to 17:00 in Karachi and 09:00 to 12:00 in London.

## What the result means

The result shows each place in UTC and the overlap in UTC. Book the meeting inside the overlap, so both sides are in working hours. If there is no overlap, the result says so, and you need to shift the hours or pick a different day. Always check daylight saving time for your date, because offsets can change with the season.
