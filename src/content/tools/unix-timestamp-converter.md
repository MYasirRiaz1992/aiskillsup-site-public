---
id: TLS-0148
title: Unix Timestamp Converter
slug: unix-timestamp-converter
description: Convert a Unix timestamp to a plain date and time, and convert a date back to a timestamp, free in your browser, with copy and download.
category: developer-and-web-utilities
priority: P1
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: unix-timestamp-converter
faq:
  - q: "What is a Unix timestamp?"
    a: "A Unix timestamp is the number of seconds that have passed since 1 January 1970 at midnight UTC. Computers use it because one plain number is easy to store, compare and sort."
  - q: "What date is timestamp 0?"
    a: "Timestamp 0 is 1 January 1970 at 00:00:00 UTC. That starting point is called the Unix epoch, and every timestamp counts seconds from there."
  - q: "Why does the date look different in my time zone?"
    a: "The tool shows the date in UTC, which is the same everywhere in the world. Your local time may be hours ahead or behind UTC, so the same timestamp can show a different clock time where you live."
  - q: "Can I convert a date in the past or the future?"
    a: "Yes. Dates before 1970 give a negative timestamp, and dates far in the future give a large one. The tool handles both as long as the date is valid."
  - q: "Does this tool send my dates anywhere?"
    a: "No. The conversion runs in your browser only, and your dates never leave your device."
---

Computers often store a date as one plain number instead of a day, month and year. That number is a Unix timestamp: the count of seconds since 1 January 1970 at midnight UTC. You will see timestamps in databases, log files, web addresses and program settings. This tool turns a timestamp into a date you can read, and turns a date back into a timestamp.

## Try next

- {{link:TLS-0103}}
- {{link:TLS-0104}}

## How to use

First, pick what you want to convert from the list at the top. Choose Timestamp to date if you have a number like 0 or 1700000000, or Date to timestamp if you have a date to turn into a number. Next, type the timestamp or pick the date and time. Then press Convert and read the answer under the buttons. The visual card shows the converted date in plain words, the timestamp, and a bar for the timestamp against the current time. If you want to start again, press Clear.

## The formula

A timestamp is the number of seconds since 1 January 1970 at 00:00:00 UTC. To turn a timestamp into a date, add that many seconds to 1 January 1970. To turn a date into a timestamp, count the seconds from 1 January 1970 up to that date. A timestamp of 0 is 1 January 1970 itself. A timestamp of 86400 is one day later, 2 January 1970, because one day has 86400 seconds.

## Worked example

Choose Timestamp to date and enter 0. The tool shows 0 is 1 January 1970, 00:00:00 UTC, and the bar sits at zero because 0 is nothing against the current time. Now try the timestamp 1700000000. The tool shows it is 14 November 2023, 22:13:20 UTC. The other way, pick 1 January 1970 at midnight and choose Date to timestamp, and the tool gives you 0 back.

## What the result means

The result tells you the exact date and time that a plain number stands for, or the plain number that a date stands for. If the timestamp is close to the current time, the bar is nearly full, and if it is far in the past, the bar is short. If the answer looks a few hours off, that is only the difference between UTC and your local time zone, and the timestamp itself is still right.
