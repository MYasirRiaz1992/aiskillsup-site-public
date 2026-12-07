---
id: TLS-1406
title: Analog Clock
slug: analog-clock
description: "See the current time on a working analog clock face that ticks every second, with hour, minute and second hands you can read at a glance."
category: date-time-and-productivity-tools
topics: [clock, time, analog, hours, minutes]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: analog-clock
faq:
  - q: "Does the clock show my local time?"
    a: "Yes. When you leave the time box empty, the clock reads the time from your own device and ticks every second, so it matches the time where you are."
  - q: "Can I show a time I choose instead of the current time?"
    a: "Yes. Type a time in the box, for example 15:00, and press Show the clock. The hands stop on that time so you can read it and check the hand angles."
  - q: "How is the hour hand angle worked out?"
    a: "Each hour is 30 degrees, because 360 degrees divided by 12 hours is 30. The hour hand also moves a little as the minutes pass, so at 3:30 it sits halfway between 3 and 4."
  - q: "Why does the second hand move in steps?"
    a: "The second hand moves once a second, by 6 degrees each time, because 360 degrees divided by 60 seconds is 6. It ticks instead of sweeping round smoothly."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the clock runs in your browser only."
---

An analog clock shows the time with hands on a round face, and this tool gives you a working one in your browser. The short hand points at the hour, the long hand points at the minutes, and the thin hand ticks round once a minute for the seconds. Leave the time box empty to watch your own current time tick, or type a time to see where the hands sit for that time.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0027}}

## How to use

Leave the time box empty and press Show the clock to watch the current time tick every second, or type a time in 24 hour clock form, for example 15:00, and press Show the clock to freeze the hands on that time. Read the answer under the buttons to see the time and the angle of each hand in degrees. Press Try an example to show 3:00:00, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

A full turn is 360 degrees. The hour hand moves 30 degrees per hour, because 360 divided by 12 is 30, and it also moves with the minutes, so its angle is the hours past 12 plus the minutes divided by 60, all times 30. The minute hand moves 6 degrees per minute, because 360 divided by 60 is 6, and it also moves with the seconds, so its angle is the minutes plus the seconds divided by 60, all times 6. The second hand moves 6 degrees per second, so its angle is the seconds times 6. The clock face is built with divs and CSS, and each hand is a div turned with a rotate transform. The live clock uses setInterval to redraw the hands once every second.

## Worked example

Press Try an example, which shows 3:00:00. The hour hand sits at 90 degrees, because 3 times 30 is 90, and it points straight at the 3. The minute hand sits at 0 degrees, because 0 minutes times 6 is 0, and it points straight up at the 12. The second hand also sits at 0 degrees, because 0 seconds times 6 is 0. The tool shows the text: The time is 15:00:00. Hour hand 90 degrees, minute hand 0 degrees, second hand 0 degrees.

## What the result means

The hand angles tell you how to read any analog clock. The hour hand near a number tells you the hour, the minute hand tells you the minutes past the hour, and the second hand tells you the seconds. At 3:00:00 the hour hand points right, at 6:00 it points down, and at 9:00 it points left, while the minute hand always points up on the hour. If you typed your own time, the frozen hands let you check a time you are learning to read.
