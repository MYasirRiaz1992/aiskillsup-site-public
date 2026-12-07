---
id: TLS-1402
title: APY Calculator
slug: apy-calculator
description: "Work out the percentage yield from a nominal interest rate and how often it compounds, and see what 1,000 grows to in one year, free in your browser."
category: finance-and-everyday-calculators
topics: [apy, interest, savings, compounding, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: apy-calculator
faq:
  - q: "What is APY?"
    a: "APY stands for annual percentage yield. It is the true yearly return on savings once compounding is counted, so it is the number to compare when you shop for a savings account."
  - q: "How is APY different from the nominal rate?"
    a: "The nominal rate is the stated rate before compounding. The APY counts the interest that the interest itself earns, so the APY is a little higher whenever interest compounds more than once a year."
  - q: "Does more frequent compounding raise the APY?"
    a: "Yes, but only a little. Monthly compounding gives a slightly higher APY than yearly compounding at the same nominal rate, and daily compounding gives a little more again."
  - q: "What if interest compounds only once a year?"
    a: "Then the APY is exactly the same as the nominal rate, because there is no extra interest on interest during the year."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A savings account quotes a nominal interest rate, but the money you really earn in a year depends on how often the interest compounds. When interest is added every month, that interest starts earning interest too, so the true yearly return is a little higher than the stated rate. The APY, or annual percentage yield, is that true yearly return, and it is the fair number to use when you compare two accounts.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0492}}

## How to use

Type the nominal annual interest rate in percent in the first box, then pick how often the interest compounds from the list. If you want, type a starting amount in the third box to see what it grows to in one year. Press Calculate APY and read the answer under the buttons. The bars below the answer compare the starting amount, the interest earned in one year, and the amount after one year. Press Try an example to work out the APY of a 5 percent rate compounded monthly on 1,000, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

If r is the nominal rate in percent and n is the number of times interest compounds in a year, the APY is 100 times one plus r divided by 100 and divided by n, raised to the power n, minus one. In plain words, each compounding period adds a small piece of interest, and the next period earns interest on that piece too. A starting amount grows to the amount times one plus the APY divided by 100 after one year. The APY is shown rounded to two decimal places.

## Worked example

Enter a nominal rate of 5, pick Every month as the compounding choice, and type 1000 as the starting amount, then press Calculate APY. The tool shows an APY of about 5.12 percent, and 1,000 grows to 1,051.16 after one year. You can check the answer: one plus 0.05 divided by 12 is 1.0041667, raised to the power 12 is 1.0511619, so the APY is 5.1162 percent, which rounds to 5.12 percent, and 1,000 times 1.0511619 is 1,051.16, which matches the tool.

## What the result means

The APY tells you the true yearly return on your savings, so a higher APY means more money after one year at the same starting amount. When two accounts show the same nominal rate, the one that compounds more often has the higher APY. The growth figure shows the same idea in money: 1,000 at an APY of 5.12 percent earns 51.16 in one year. The result assumes the rate stays the same all year and no money is added or taken out.
