---
id: TLS-0648
title: A/B Test Significance Calculator
slug: a-b-test-significance-calculator
description: "Check if the gap between two versions in an A/B test is real or just chance. This simple two-proportion z-test shows both rates and the z-score."
category: seo-and-content-tools
topics: [a/b testing, significance, z-test, conversion rate, statistics]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: a-b-test-significance-calculator
faq:
  - q: "What is an A/B test?"
    a: "An A/B test shows version A to one group of visitors and version B to another group, then compares how each group acted. It helps you see which version works better instead of guessing."
  - q: "What does significant mean here?"
    a: "Significant means the gap between the two versions is big enough that it is not likely to be luck. This tool calls a result significant when the z-score is at least 1.96 in size, which matches 95 percent confidence."
  - q: "What is the z-score?"
    a: "The z-score is a number that says how far apart the two rates are, counted in units of the spread you would expect from chance alone. A bigger z-score means a bigger gap compared with chance."
  - q: "What if the result is not significant?"
    a: "A result that is not significant means the gap could be luck, so do not change the page on that proof alone. Run the test longer to collect more visitors, or try a bigger change between the versions."
  - q: "Can I save the result?"
    a: "Yes. Press Download result after you check the test and the tool saves both rates, the z-score, the p-value and the result as a plain text file."
---

Check if the difference between two versions in an A/B test is real or just chance. This is a simple two-proportion z-test. Type the conversions and visitors for version A and version B, and the tool shows both rates, the z-score and whether the result is significant at 95 percent confidence.

## Try next

- {{link:TLS-0639}}
- {{link:TLS-0057}}

## How to use

Type the conversions and visitors for version A, then the conversions and visitors for version B, and press Calculate. The tool shows the rate for each version, the z-score, the p-value and whether the result is significant at 95 percent confidence, with a bar chart of the two rates. Press Try an example to check the tool with version A at 100 conversions from 1000 visitors and version B at 120 from 1000. Press Clear to start again, Copy result to copy the result, or Download result to save it as a text file.

## The logic

This is a simple two-proportion z-test. The tool first works out the rate for each version, then pools the two groups into one shared rate. It uses that pooled rate to work out the spread you would expect from chance alone, then divides the gap between the two rates by that spread to get the z-score. If the size of the z-score is at least 1.96, the result is significant at 95 percent confidence. The p-value comes from the normal curve and says how likely a gap this big is by chance alone. Conversions cannot be more than visitors, and visitors must be above zero.

## Worked example

Use the example: version A has 100 conversions from 1000 visitors, which is 10 percent, and version B has 120 from 1000, which is 12 percent. The pooled rate is 220 from 2000, which is 11 percent. The z-score is about 1.43, which is below 1.96, so the result is not significant at 95 percent confidence. The 2 point gap could be luck, so more visitors are needed before you call version B the winner.

## What the result means

The result tells you if you can trust the gap between the versions. A significant result means the gap is strong enough to act on, so the better version is a sound pick. A result that is not significant means the gap may be chance, so keep the test running or keep the current version until you have more proof. A small gap needs many visitors to prove, while a big gap can prove itself with far fewer.
