---
id: TLS-0509
title: "Pension Calculator"
slug: pension-calculator
description: "Work out the present value of a monthly pension over a set number of years at a given rate, and the total received, free in your browser."
category: finance-and-everyday-calculators
topics: [pension, retirement, present value, income, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: pension-calculator
faq:
  - q: "Why is the present value lower than the total received?"
    a: "Because money in the future is worth less than money today. A payment 20 years away has to be discounted at the interest rate, so it counts for much less in today's money."
  - q: "What rate should I use?"
    a: "Use a rate that matches what you could earn on a safe investment, or the rate your pension provider uses. A higher rate gives a lower present value, and a lower rate gives a higher one."
  - q: "Does the pension rise with inflation?"
    a: "This tool assumes a fixed monthly pension with no rises. A pension that rises each year would have a higher present value, because the later payments are larger."
  - q: "What if the pension is paid for life?"
    a: "Then there is no fixed number of years, and the tool cannot give an exact answer. Enter the years you expect to receive it, based on life expectancy, to get a rough value."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Work out what a monthly pension is worth in today's money. This calculator works in your browser only, with no sign up and no cost.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0494}}

## How to use

Type the monthly pension in the first box, the annual interest rate in percent in the second box, and the number of years the pension is paid in the third box. Press Calculate present value and read the answer under the buttons. The answer reads the present value and the total pension received. The bars below the answer compare the present value with the total received. Press Try an example to use a pension of 2,000 a month for 20 years at 5 percent a year, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The tool uses the present value of a series of monthly payments. With a monthly rate equal to the annual rate divided by 12, the present value equals the monthly pension times 1 minus the discount factor, divided by the monthly rate. The discount factor is 1 plus the monthly rate, to the power of minus the number of months. The payments are made at the end of each month. If the rate is zero, the present value is simply the monthly pension times the number of months.

## Worked example

Enter a monthly pension of 2,000, an annual interest rate of 5, and 20 years, then press Calculate present value. The tool shows Present value 303,050.63. Total pension received 480,000.00. You can check the total by hand: 2,000 times 240 months is 480,000, and the present value is lower because money received in the future is worth less than money today, which matches the tool.

## What the result means

The present value is what the whole stream of pension payments is worth today, in one lump sum. The total received is what you get added up over all the years, without any discounting. The present value is lower because a payment 20 years away is worth much less today than a payment next month. If the rate is higher, the present value falls, because future money is discounted more heavily. A longer payment period raises both numbers.
