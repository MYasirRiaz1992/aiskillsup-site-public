---
id: TLS-1047
title: Hijri Gregorian Date Converter
slug: hijri-gregorian-date-converter
description: "Convert dates between the Gregorian calendar and the Hijri calendar with the tabular method, both ways, and see the date at once, free in your browser."
category: date-time-and-productivity-tools
topics: [hijri, gregorian, islamic calendar, date converter, ramadan]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hijri-gregorian-date-converter
faq:
  - q: "What is the tabular Hijri calendar?"
    a: "The tabular calendar is a fixed arithmetic form of the Hijri calendar, with months of 29 or 30 days in a set pattern. It gives a close match for most dates, but it is not based on the actual sighting of the moon."
  - q: "Why can the Hijri date differ by a day?"
    a: "The real start of a Hijri month, including Ramadan, depends on moon sighting, and the sighting can differ by place and by weather. So the tabular date and the announced date can differ by a day."
  - q: "How many days are in a Hijri year?"
    a: "A Hijri year has 354 days in a common year and 355 days in a leap year. That is why Hijri dates move about 11 days earlier in the Gregorian calendar each year."
  - q: "When does Ramadan start in 2026?"
    a: "By the tabular calendar, 1 Ramadan 1447 is 18 February 2026. The real start depends on moon sighting, so check the local announcement near the time."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the conversion runs in your browser only."
---

The Hijri calendar is the lunar calendar used for Islamic months and festivals, while the Gregorian calendar is the solar calendar used in most daily life. This converter changes a date from one calendar to the other, both ways, using the tabular Hijri calendar. This uses the tabular calendar, so the real start of a Hijri month, including Ramadan, depends on moon sighting and may differ by a day.

## Try next

- {{link:TLS-1040}}
- {{link:TLS-1031}}

## How to use

Pick a direction from the list first. To change a Gregorian date to a Hijri date, pick Gregorian date to Hijri date, type the Gregorian date, and press Convert date. To change a Hijri date to a Gregorian date, pick Hijri date to Gregorian date, type the Hijri year, month, and day, and press Convert date. Read the answer under the buttons. Press Try an example to change 1 Ramadan 1447 to its Gregorian date, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool works with Julian Day numbers, which count days from a fixed point in the past. A Hijri date turns into a Julian Day with the tabular rule: the day, plus the days of the full months before it, plus 354 days for each full year before it, plus the leap day pattern, plus the fixed base number. That Julian Day then turns into a Gregorian date with the standard Fliegel and Van Flandern method. For the other direction, the Gregorian date first turns into a Julian Day, then the tool works out the Hijri year, month, and day from that number with the matching tabular rules. The Hijri months are Muharram, Safar, Rabi al-awwal, Rabi al-thani, Jumada al-ula, Jumada al-akhirah, Rajab, Shaban, Ramadan, Shawwal, Dhul-Qadah, and Dhul-Hijjah.

## Worked example

Pick Hijri date to Gregorian date, enter Hijri year 1447, month 9, and day 1, then press Convert date. The tool shows 1 Ramadan 1447 is 18 February 2026 in the Gregorian calendar. You can check the answer the other way: pick Gregorian date to Hijri date, enter 2026-02-18, and the tool shows it is 1 Ramadan 1447 in the Hijri calendar. Another check is 1 Muharram 1447, which the tool shows as 27 June 2025 in the Gregorian calendar.

## What the result means

The answer is the same day written in the other calendar, so you can plan festivals, fasts, and events in either system. Because this is the tabular calendar, treat the result as a close guide and check the local moon sighting announcement for the exact start of a month, above all for Ramadan and the two Eids. The result is a plain date conversion based on the date you typed in.
