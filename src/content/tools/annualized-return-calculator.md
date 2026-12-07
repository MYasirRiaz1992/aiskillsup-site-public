---
id: TLS-1404
title: Annualized Return Calculator
slug: annualized-return-calculator
description: "Turn a total investment return over any number of years into a yearly rate, and see what 1,000 would grow to at that rate, free in your browser."
category: finance-and-everyday-calculators
topics: [return, investment, annualized, growth, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: annualized-return-calculator
faq:
  - q: "What is an annualized return?"
    a: "It is the steady yearly rate that would turn the starting amount into the ending amount over the whole period. It spreads the total return evenly across the years, with compounding counted."
  - q: "Why not just divide the total return by the years?"
    a: "Simple division misses compounding. A total return of 21 percent over 2 years is 10 percent a year, not 10.5 percent, because 10 percent in year one and 10 percent in year two compound to 21 percent."
  - q: "Can the total return be negative?"
    a: "Yes. A loss gives a negative annualized return, down to negative 100 percent, which means the whole amount is gone. A total return below negative 100 percent is not possible."
  - q: "Can I use part years, like 1.5 years?"
    a: "Yes. Type 1.5 in the years box and the tool works out the yearly rate for that period."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A total return over several years is hard to compare with a return over a different number of years. A gain of 21 percent over 2 years is not the same yearly pace as a gain of 21 percent over 5 years. The annualized return fixes this: it turns any total return into the steady yearly rate that would give the same result, so you can compare investments of any length side by side.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0406}}

## How to use

Type the total return in percent in the first box, then type the number of years in the second box. If you want, type a starting amount in the third box to see what it grows to at that yearly rate. Press Calculate yearly return and read the answer under the buttons. The bars below the answer compare the starting amount, the gain, and the amount after the years. Press Try an example to work out the yearly rate of a 21 percent total return over 2 years on 1,000, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

If R is the total return in percent and n is the number of years, the annualized return is 100 times one plus R divided by 100, raised to the power one divided by n, minus one. In plain words, the tool finds the yearly rate that, compounded for n years, gives the same total growth. A starting amount grows to the amount times one plus the yearly rate divided by 100, raised to the power n. The yearly rate is shown rounded to two decimal places.

## Worked example

Enter a total return of 21 and 2 years, then press Calculate yearly return. The tool shows an annualized return of 10 percent per year. You can check the answer: one plus 21 divided by 100 is 1.21, and the square root of 1.21 is 1.10, so the yearly rate is 10 percent. As a second check, 1,000 at 10 percent a year grows to 1,100 after one year and to 1,210 after two years, which is a total gain of 210, or 21 percent, and that matches the tool.

## What the result means

The yearly rate tells you the true pace of the investment, so you can compare it with a bank rate, another investment, or a yearly goal. A total return that looks big may be a slow yearly pace if it took many years, and a modest total return may be a fast pace if it took only a short time. The growth figure shows the same pace in money: 1,000 at 10 percent a year becomes 1,210 in 2 years. The result assumes the return is spread evenly with compounding, and it does not count fees, tax, or money added during the period.
