---
id: TLS-0498
title: Student Loan Calculator
slug: student-loan-calculator
description: Work out the monthly payment, total paid and total interest for a student loan from the loan amount, annual rate and loan term in years.
category: finance-and-everyday-calculators
topics: [student loan, loan, finance, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: student-loan-calculator
faq:
  - q: "What is a student loan?"
    a: "A student loan is money borrowed to pay for study, such as tuition fees and living costs, which is paid back in equal monthly payments with interest over a set number of years after the study period."
  - q: "Does a longer loan term mean a smaller monthly payment?"
    a: "Yes. Spreading the same loan over more years lowers the monthly payment, but you pay interest for more months, so the total interest is higher. A shorter term means a larger monthly payment and less total interest."
  - q: "What does the annual interest rate do to the payment?"
    a: "A higher annual interest rate raises the monthly payment and the total interest. Even a small change in the rate can change the total cost by a large amount over a long loan."
  - q: "What is the difference between total paid and total interest?"
    a: "Total paid is everything you pay over the whole loan, including the amount you borrowed. Total interest is only the extra cost of borrowing, which is the total paid minus the loan amount."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A student loan helps pay for study costs, and it is paid back in equal monthly payments over a set number of years. Each payment covers part of the loan and part of the interest. This calculator works out the monthly payment, the total amount you pay over the whole loan, and how much of that total is interest.

## Try next

- {{link:TLS-0491}}
- {{link:TLS-0505}}

## How to use

Type the loan amount in the first box, the annual interest rate in the second box, and the loan term in years in the third box. Press Calculate monthly payment and read the answer under the buttons. The answer reads Monthly payment X, total paid Y, total interest Z. The visual shows two bars, one for the loan amount and one for the total interest, each scaled to the total paid. Press Try an example to work out a loan of 30,000 over 10 years at 5 percent, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate is the annual rate divided by 100 and then divided by 12, and the number of months is the years times 12. The monthly payment is the loan amount times the monthly rate, divided by 1 minus 1 plus the monthly rate to the power of minus the number of months. When the rate is zero, the monthly payment is simply the loan amount divided by the number of months. The total paid is the monthly payment times the number of months, and the total interest is the total paid minus the loan amount.

## Worked example

Enter a loan amount of 30,000, an annual interest rate of 5, and a loan term of 10 years, then press Calculate monthly payment. The tool shows Monthly payment 318.20, total paid 38,183.59, total interest 8,183.59. You can check the total by hand: 318.20 times 120 months is about 38,183.59, and 38,183.59 minus 30,000 is 8,183.59, which matches the total interest.

## What the result means

The monthly payment is the fixed amount you pay every month until the loan is paid off. The total paid is everything you pay over the whole loan, and the total interest is the extra cost of borrowing on top of the loan amount. Over ten years the interest adds up to a large amount, so a lower rate or a shorter term can save a great deal, even if the monthly payment is a little higher.
