---
id: TLS-1542
title: Coffee Brew Timer
slug: coffee-brew-timer
description: "Time your coffee brew with a simple start, pause and reset timer that counts up or down, so every cup gets the same brew time and taste."
category: food-and-cooking-tools
topics: [coffee timer, brew timer, coffee brewing, pour over timer, coffee time]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: coffee-brew-timer
faq:
  - q: "How do I time a coffee brew?"
    a: "Type the brew time in minutes and extra seconds, pick count down or count up, and press Start. The timer ticks once a second and tells you when the brew time is done."
  - q: "What is the difference between count down and count up?"
    a: "Count down starts at your brew time and ticks to zero, while count up starts at zero and ticks up to your brew time. Both stop at the same brew time."
  - q: "Can I pause the timer?"
    a: "Yes. Press Pause to stop the ticking, and press Start again to carry on from the same spot. Press Reset to go back to the start of the brew time."
  - q: "How many seconds are in 4 minutes?"
    a: "4 minutes equals 240 seconds, because 4 times 60 is 240. The tool shows both the clock time, such as 04:00, and the total seconds."
  - q: "What does the chart show?"
    a: "The chart shows two bars: elapsed seconds and total seconds, so you can see how far through the brew you are at a glance."
---

Good coffee needs the same brew time every time, and guessing the time gives a different cup each morning. This free coffee brew timer counts your brew in seconds, with start, pause and reset, so every cup gets the same time and taste. Set the time, press Start, and brew with confidence.

## Try next

- {{link:TLS-1037}}
- {{link:TLS-0473}}

## How to use

Type the brew time in minutes in the first box, for example 4, and extra seconds in the second box, for example 0. Pick Count down or Count up in the third box. Press Start to begin the timer. The result shows the time left or the time passed, the total brew time, and the elapsed seconds. Press Pause to stop the ticking and Start again to carry on. Press Reset to go back to the start. Press Try an example to check the tool with a 4 minute count down timer. Press Clear to start again, Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool turns minutes into seconds by multiplying by 60, then adds the extra seconds. The formula is: total seconds equals minutes times 60 plus seconds. It ticks once a second with a timer that adds 1 to the elapsed seconds each tick. In count down mode it shows total seconds minus elapsed seconds, and in count up mode it shows the elapsed seconds. When the elapsed seconds reach the total, the timer stops and says the brew time is done. The chart under the result shows two bars: elapsed seconds and total seconds.

## Worked example

Use the example: 4 minutes and 0 extra seconds. The total is 4 times 60 plus 0, which is 240 seconds. The clock shows 04:00 at the start. In count down mode it ticks 03:59, 03:58, and so on down to 00:00. In count up mode it ticks 00:01, 00:02, and so on up to 04:00. After 60 seconds the elapsed time is 60 seconds and the time left in count down mode is 180 seconds.

## What the result means

The clock time is the time to watch while you brew, and the total seconds tell you the full brew length in one number. If the timer says the brew time is done, stop pouring and take the coffee off the heat, because extra time can make the coffee taste bitter. If you pause often, the elapsed seconds still show the true brew time, so use that number to keep each cup the same.
