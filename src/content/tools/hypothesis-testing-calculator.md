---
id: TLS-1328
title: Hypothesis Testing Calculator
slug: hypothesis-testing-calculator
description: "Run a one-sample z-test for a mean or a proportion. Enter your values to get the z value, the two-sided p-value and the decision at the 5 percent level."
category: all-mathematics-tools
topics: [hypothesis testing, z-test, p-value, statistics, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: hypothesis-testing-calculator
faq:
  - q: "What is a null hypothesis?"
    a: "The null hypothesis is the starting claim that nothing has changed, for example that the true mean equals 100. The test asks whether the sample gives enough evidence against that claim."
  - q: "What is a z value?"
    a: "The z value measures how many standard errors the sample result sits from the value claimed by the null hypothesis. A large z, positive or negative, means the sample is far from the claim."
  - q: "What is a p-value?"
    a: "The two-sided p-value is the chance of getting a result at least this far from the claim if the null hypothesis were true. A small p-value means the sample is surprising under the null hypothesis."
  - q: "Why must the population standard deviation be known for a z-test?"
    a: "A z-test uses the known population standard deviation to work out the standard error. If you only have the sample standard deviation, the right tool is a t-test, not a z-test."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A hypothesis test asks a plain question: does my sample give enough evidence to doubt a claim about the whole population? The claim is the null hypothesis, and the test turns the sample into a z value and a p-value. If the p-value is small, the sample would be surprising if the claim were true, so the claim is rejected. This calculator runs a one-sample z-test for a mean or for a proportion, and reports the decision at the 5 percent level.

## Try next

- {{link:TLS-0421}}
- {{link:TLS-0438}}

## How to use

Pick the test type. For a mean test, enter the sample mean, the population mean, the population standard deviation and the sample size. For a proportion test, enter the sample proportion, the population proportion and the sample size. Then press Calculate test. The answer gives the z value, the two-sided p-value and whether to reject the null hypothesis at the 5 percent level. Press Try an example to test a sample mean of 105 against a population mean of 100, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

For a mean test, the z value is the sample mean minus the population mean, divided by the standard error, which is the population standard deviation divided by the square root of the sample size. The population standard deviation must be known for a z-test. For a proportion test, the z value is the sample proportion minus the population proportion, divided by the square root of the population proportion times one minus the population proportion, divided by the sample size. The two-sided p-value is twice the tail area of the standard normal curve beyond the absolute z value, worked out with an error function approximation. If the p-value is below 0.05, the null hypothesis is rejected at the 5 percent level.

## Worked example

Pick the mean test, enter a sample mean of 105, a population mean of 100, a population standard deviation of 15 and a sample size of 25, then press Calculate test. The standard error is 15 divided by the square root of 25, which is 15 divided by 5, or 3. The z value is (105 minus 100) divided by 3, which is 1.6667. The two-sided p-value is about 0.0956. Since 0.0956 is more than 0.05, the null hypothesis is not rejected at the 5 percent level.

## What the result means

A p-value below 0.05 means the sample would be unusual if the null hypothesis were true, so the claim is rejected. A p-value of 0.05 or more means the sample is not unusual enough to reject the claim, but that does not prove the claim is true, it only means the evidence is not strong enough. The z value shows the direction and size of the difference: a positive z means the sample sits above the claimed value, and a negative z means it sits below it. The decision always uses the 5 percent level in this tool.
