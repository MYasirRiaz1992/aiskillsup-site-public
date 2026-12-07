---
id: TLS-0497
title: Personal Loan Calculator
slug: personal-loan-calculator
description: Work out the monthly payment, total paid and total interest for a personal loan from the loan amount, annual rate and loan term in years.
category: finance-and-everyday-calculators
topics: [personal loan, loan, finance, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: personal-loan-calculator
faq:
  - q: "What is a personal loan?"
    a: "A personal loan is money you borrow for a personal need, such as home repairs, a wedding or paying off other debts, and pay back in equal monthly payments with interest over a set number of years."
  - q: "Does a longer loan term mean a smaller monthly payment?"
    a: "Yes. Spreading the same loan over more years lowers the monthly payment, but you pay interest for more months, so the total interest is higher. A shorter term means a larger monthly payment and less total interest."
  - q: "What does the annual interest rate do to the payment?"
    a: "A higher annual interest rate raises the monthly payment and the total interest. Even a small change in the rate can change the total cost by a large amount over a long loan."
  - q: "What is the difference between total paid and total interest?"
    a: "Total paid is everything you pay over the whole loan, including the amount you borrowed. Total interest is only the extra cost of borrowing, which is the total paid minus the loan amount."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A personal loan gives you a lump sum of money that you pay back in equal monthly payments over a set number of years. Each payment covers part of the loan and part of the interest. This calculator works out the monthly payment, the total amount you pay over the whole loan, and how much of that total is interest.

## Try next

- {{link:TLS-0491}}
- {{link:TLS-0505}}

## How to use

Type the loan amount in the first box, the annual interest rate in the second box, and the loan term in years in the third box. Press Calculate monthly payment and read the answer under the buttons. The answer reads Monthly payment X, total paid Y, total interest Z. The visual shows two bars, one for the loan amount and one for the total interest, each scaled to the total paid. Press Try an example to work out a loan of 5,000 over 3 years at 10 percent, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate is the annual rate divided by 100 and then divided by 12, and the number of months is the years times 12. The monthly payment is the loan amount times the monthly rate, divided by 1 minus 1 plus the monthly rate to the power of minus the number of months. When the rate is zero, the monthly payment is simply the loan amount divided by the number of months. The total paid is the monthly payment times the number of months, and the total interest is the total paid minus the loan amount.

## Worked example

Enter a loan amount of 5,000, an annual interest rate of 10, and a loan term of 3 years, then press Calculate monthly payment. The tool shows Monthly payment 161.34, total paid 5,808.09, total interest 808.09. You can check the total by hand: 161.34 times 36 months is about 5,808.09, and 5,808.09 minus 5,000 is 808.09, which matches the total interest.

## What the result means

The monthly payment is the fixed amount you pay every month until the loan is paid off. The total paid is everything you pay over the whole loan, and the total interest is the extra cost of borrowing on top of the loan amount. If the monthly payment is higher than you can afford, a lower rate or a longer term brings it down, but a longer term raises the total interest, so compare both numbers before you choose.
