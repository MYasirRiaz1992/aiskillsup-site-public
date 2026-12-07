---
id: TLS-0528
title: Annuity Calculator
slug: annuity-calculator
description: "Work out the present value and future value of a monthly annuity from the payment, the years and the annual rate, free in your browser."
category: finance-and-everyday-calculators
topics: [annuity, present value, future value, retirement, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: annuity-calculator
faq:
  - q: "What is the present value of an annuity?"
    a: "The present value is what a stream of future monthly payments is worth today, after allowing for interest. A payment far in the future is worth less today than the same payment now."
  - q: "What is the future value of an annuity?"
    a: "The future value is what the monthly payments grow to by the end of the years, with interest added each month. It is always more than the total paid when the rate is above zero."
  - q: "What happens when the interest rate is zero?"
    a: "Then no interest is added, so the present value and the future value are both the same as the total paid, which is the monthly payment times the number of months."
  - q: "Does a longer time raise the present value?"
    a: "Yes, more monthly payments mean a higher present value, but each extra payment far in the future adds less, because its value today is cut down by more years of interest."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

An annuity is a set of equal payments made every month for a number of years. The present value tells you what those future payments are worth today, and the future value tells you what they grow to by the end. This calculator works out both values, and the total paid, from the monthly payment, the number of years, and the annual interest rate.

## Try next

- {{link:TLS-0515}}
- {{link:TLS-0505}}

## How to use

Type the monthly payment in the first box, the number of years in the second box, and the annual interest rate in percent in the third box. Press Calculate annuity value and read the answer under the buttons. The answer reads the present value, the future value, and the total paid over all the months. The bars below the answer compare the present value, the total paid, and the future value. Press Try an example to work out a monthly payment of 1,000 for 20 years at 5 percent a year, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate r is the annual rate divided by 100 and then divided by 12, and the number of months n is the years times 12. The present value is the payment times 1 minus 1 plus r to the power of minus n, all divided by r. The future value is the payment times 1 plus r to the power of n minus 1, all divided by r. The total paid is the monthly payment times the number of months. When the rate is zero, both the present value and the future value are the same as the total paid, because no interest is added.

## Worked example

Enter a monthly payment of 1,000, a number of years of 20, and an annual interest rate of 5, then press Calculate annuity value. The tool shows a present value of 151,525.31, a future value of 411,033.67, and a total paid of 240,000.00 over 240 months. You can check the answer. The monthly rate is 0.0041667, and 20 years is 240 months, so the total paid is 1,000 times 240, which is 240,000. The future value minus the total paid is 171,033.67, which is the interest earned over the 20 years, and the present value is less than the total paid, because future payments are worth less today.

## What the result means

The present value tells you what the whole stream of payments is worth in todays money, which is useful when you compare an annuity with a lump sum. The future value tells you what the payments grow to, which is useful when you save the same amount every month. The total paid is the plain sum of your payments with no interest, so the gap between the total paid and the future value is the interest you earn, and the gap between the present value and the total paid shows how much the wait for future payments cuts their value today. The result is a plain guide based on the numbers you typed, and it assumes the payment and the rate stay the same every month.
