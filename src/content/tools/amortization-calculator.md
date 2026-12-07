---
id: TLS-1407
title: Amortization Calculator
slug: amortization-calculator
description: "Work out the monthly payment, total paid and total interest for a loan, and see how the balance falls year by year, free in your browser."
category: finance-and-everyday-calculators
topics: [loan, amortization, mortgage, interest, payment]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: amortization-calculator
faq:
  - q: "What does amortization mean?"
    a: "Amortization means paying off a loan in equal monthly payments over a set number of years. Each payment covers the interest for that month and pays off a small part of the loan itself."
  - q: "Why is the balance still high after the first year?"
    a: "Early payments are mostly interest, so only a small part of each payment cuts the loan itself. Later on, more of each payment goes to the loan, so the balance falls faster."
  - q: "What happens if the interest rate is zero?"
    a: "Then there is no interest at all. The monthly payment is simply the loan amount divided by the number of months, and the total paid equals the loan amount."
  - q: "Does a longer term mean a smaller payment?"
    a: "Yes, spreading the loan over more years cuts the monthly payment, but you pay interest for longer, so the total interest is higher."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A loan is paid off in equal monthly payments, and each payment is split between interest and the loan itself. This calculator works out the monthly payment for a loan, the total you pay over the whole term, the total interest, and the balance left after the first year, from the loan amount, the annual interest rate, and the term in years.

## Try next

- {{link:TLS-0492}}
- {{link:TLS-0012}}

## How to use

Type the loan amount in the first box, the annual interest rate in percent in the second box, and the term in years in the third box. Press Calculate monthly payment and read the answer under the buttons. The answer reads the monthly payment, the number of months, the total paid, the total interest, and the balance after the first year. The bars below the answer compare the loan amount, the total interest, and the total paid. Press Try an example to work out a 100,000 loan at 5 percent over 30 years, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate r is the annual rate divided by 100 and then divided by 12, and the number of months n is the years times 12. The monthly payment is the loan amount times r times 1 plus r to the power n, divided by 1 plus r to the power n minus 1. When the rate is zero, the payment is simply the loan amount divided by n. The total paid is the monthly payment times n, and the total interest is the total paid minus the loan amount. The balance after the first year comes from working month by month: each month the balance grows by the monthly interest and then falls by the payment.

## Worked example

Enter a loan amount of 100,000, an annual interest rate of 5, and a term of 30 years, then press Calculate monthly payment. The tool shows a monthly payment of about 536.82. You can check the answer: the monthly rate is 0.0041667, the number of months is 360, and the payment formula gives 100,000 times 0.0041667 times 1.0041667 to the power 360, divided by 1.0041667 to the power 360 minus 1, which is about 536.82. The total paid is 536.82 times 360, which is about 193,255.78, so the total interest is about 93,255.78.

## What the result means

The monthly payment tells you what you must pay each month to clear the loan on time. The total interest tells you the true extra cost of the loan on top of the amount you borrowed. A longer term cuts the monthly payment but raises the total interest, while a shorter term raises the monthly payment but cuts the total interest. The balance after the first year shows how slowly the loan falls at first, because most of the early payments cover interest. The result is a plain guide based on the numbers you typed, and it assumes the rate and the payment stay the same every month.
