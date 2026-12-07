---
id: TLS-0496
title: Car Loan Calculator
slug: car-loan-calculator
description: Work out the monthly payment, loan amount, total paid and total interest for a car loan from the price, down payment, rate and term.
category: finance-and-everyday-calculators
topics: [car loan, loan, finance, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: car-loan-calculator
faq:
  - q: "What is a down payment?"
    a: "A down payment is the money you pay for the car at the start, before the loan begins. The loan amount is the car price minus the down payment, so a larger down payment means a smaller loan and a smaller monthly payment."
  - q: "Does a longer loan term mean a smaller monthly payment?"
    a: "Yes. Spreading the same loan over more years lowers the monthly payment, but you pay interest for more months, so the total interest is higher. A shorter term means a larger monthly payment and less total interest."
  - q: "What does the annual interest rate do to the payment?"
    a: "A higher annual interest rate raises the monthly payment and the total interest. Even a small change in the rate can change the total cost by a large amount over a long loan."
  - q: "What is the loan amount?"
    a: "The loan amount is the car price minus the down payment. It is the amount you borrow and pay back with interest over the loan term."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A car loan lets you pay for a car over time instead of paying the full price at once. You pay part of the price as a down payment, borrow the rest, and pay it back in equal monthly payments with interest. This calculator works out the loan amount, the monthly payment, the total amount you pay over the whole loan, and how much of that total is interest.

## Try next

- {{link:TLS-0491}}
- {{link:TLS-0494}}

## How to use

Type the car price in the first box, the down payment in the second box, the annual interest rate in the third box, and the loan term in years in the fourth box. Press Calculate monthly payment and read the answer under the buttons. The answer reads Monthly payment X, loan amount Y, total paid Z, total interest W. The visual shows two bars, one for the loan amount and one for the total interest, each scaled to the total paid. Press Try an example to work out a car priced at 20,000 with a down payment of 2,000 over 5 years at 6 percent, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The loan amount is the car price minus the down payment. The monthly rate is the annual rate divided by 100 and then divided by 12, and the number of months is the years times 12. The monthly payment is the loan amount times the monthly rate, divided by 1 minus 1 plus the monthly rate to the power of minus the number of months. When the rate is zero, the monthly payment is simply the loan amount divided by the number of months. The total paid is the monthly payment times the number of months, and the total interest is the total paid minus the loan amount.

## Worked example

Enter a car price of 20,000, a down payment of 2,000, an annual interest rate of 6, and a loan term of 5 years, then press Calculate monthly payment. The loan amount is 20,000 minus 2,000, which is 18,000. The tool shows Monthly payment 347.99, loan amount 18,000.00, total paid 20,879.43, total interest 2,879.43. You can check the total by hand: 347.99 times 60 months is about 20,879.43, and 20,879.43 minus 18,000 is 2,879.43, which matches the total interest.

## What the result means

The monthly payment is the fixed amount you pay every month until the loan is paid off. The loan amount is what you borrow after the down payment. The total paid is everything you pay over the whole loan, and the total interest is the extra cost of borrowing on top of the loan amount. If the monthly payment is higher than you can afford, a larger down payment, a lower rate or a longer term brings it down, but a longer term raises the total interest.
