---
id: TLS-1038
title: Stopwatch
slug: stopwatch
description: "Run a simple stopwatch in your browser with start, stop, reset and lap times, free to use and ready in seconds for workouts, tasks and races."
category: date-time-and-productivity-tools
topics: [stopwatch, timer, time, laps, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: stopwatch
faq:
  - q: "How do I start and stop the stopwatch?"
    a: "Press Start to run it and Stop to pause it. Press Start again to carry on from where you stopped, or press Reset to go back to zero."
  - q: "How do I save a lap time?"
    a: "Press Lap while the stopwatch is running. Each lap is added to the list under the display with its lap number and time."
  - q: "Does Reset clear the lap times?"
    a: "Yes. Reset stops the stopwatch, sets the time back to zero, and clears the whole lap list."
  - q: "Can I use the keyboard?"
    a: "Yes. Press Enter to start or stop the stopwatch, and press Escape to reset it."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the stopwatch runs in your browser only."
---

A stopwatch is useful for timing a run, a workout, a task, or any event you want to measure. This stopwatch starts, stops, and resets, shows the time in hours, minutes, seconds, and tenths of a second, and saves lap times in a list you can copy or download.

## Try next

- {{link:TLS-1040}}
- {{link:TLS-1030}}

## How to use

Press Start to run the stopwatch, and watch the display update. Press Stop to pause it, and press Start again to carry on from the same time. Press Lap while it is running to save the current time to the lap list. Press Reset to stop the stopwatch, clear the time to zero, and clear the lap list. Press Enter on the keyboard to start or stop, and press Escape to reset. Press Try an example to start a demo run. Press Copy result to copy the current time and the lap list, or Download result to save them as a text file.

## The logic

The stopwatch stores the moment it started and works out the time passed by taking that start moment away from the current time. When you stop it, it keeps the time passed so far, and when you start it again it adds the new time to the saved time. The display updates every 100 milliseconds, which is one tenth of a second. The time is shown as hours, minutes, seconds, and tenths, so 61,500 milliseconds shows as 00:01:01.5, which is 1 minute, 1 second, and 5 tenths. Each lap stores the time passed at the moment you pressed Lap, and Reset clears the saved time and the whole lap list.

## Worked example

The stopwatch shows the time as hours, minutes, seconds, and tenths. Zero milliseconds shows as 00:00:00.0. 61,500 milliseconds shows as 00:01:01.5, because 61,500 milliseconds is 61 seconds and 5 tenths, which is 1 minute, 1 second, and 5 tenths. 3,661,000 milliseconds shows as 01:01:01.0, because 3,661 seconds is 1 hour, 1 minute, and 1 second, with no tenths left over. Press Try an example to start a demo run, press Lap to save a lap, and press Reset to clear it back to 00:00:00.0.

## What the result means

The display is the time passed since you pressed Start, in hours, minutes, seconds, and tenths of a second. The tenths let you time short events more closely than whole seconds. Each lap in the list is the total time passed when you pressed Lap, so later laps are larger than earlier ones. If you need the time of one lap on its own, take the earlier lap time away from the later one.
