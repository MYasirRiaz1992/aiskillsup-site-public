---
id: TLS-0493
title: Loan Amortization Schedule
slug: loan-amortization-schedule
description: Work out the monthly payment on a loan and see the full schedule of interest and principal for every payment, free in your browser.
category: finance-and-everyday-calculators
topics: [loan, amortization, schedule, interest, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: loan-amortization-schedule
faq:
  - q: "What is an amortization schedule?"
    a: "It is a list of every payment on a loan. Each row shows the payment number, how much of that payment is interest, how much is principal, and the balance that is left after the payment."
  - q: "Why is the first payment mostly interest?"
    a: "Interest is charged on the full balance, which is at its largest at the start. As the balance falls, the interest part of each payment falls too, and the principal part grows."
  - q: "Does the monthly payment change during the loan?"
    a: "No. With a fixed rate and a fixed term, the monthly payment stays the same from the first payment to the last. Only the split between interest and principal changes."
  - q: "What does the last payment look like?"
    a: "The last payment clears the small balance that is left. It is usually a little smaller than the other payments, and after it the balance is zero."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Every loan payment is split into two parts: the interest charged that month, and the principal, which is the part that lowers the amount you owe. At the start the interest part is large and the principal part is small, and slowly the balance falls and the split turns round. This tool works out the monthly payment on a loan and shows the schedule, so you can see exactly where each payment goes.

## Try next

- {{link:TLS-0491}}
- {{link:TLS-0494}}

## How to use

Type the loan amount in the first box, the annual interest rate in percent in the second box, and the loan term in years in the third box. Press Calculate schedule and read the answer under the buttons. The answer reads the monthly payment, the total paid, and the total interest. Below that, a table shows the first 12 payments and the last payment, each with its interest part, its principal part, and the balance left after it. Press Try an example for a loan of 100,000 at 5 percent a year over 30 years, or press Clear to start again. Press Copy result to copy the answer, or Download result to save the full schedule as a text file.

## The logic

The monthly rate r is the annual rate divided by 100 and then divided by 12, and n is the loan term in months, which is the years times 12. The monthly payment is the amount times r divided by 1 minus 1 plus r to the power of minus n. Each month the interest is the balance times r, the principal is the payment minus the interest, and the new balance is the old balance minus the principal. The tool repeats this for every month until the balance reaches zero. The total paid is all the payments added together, and the total interest is the total paid minus the starting loan amount.

## Worked example

Enter a loan amount of 100,000, an annual interest rate of 5, and a loan term of 30 years, then press Calculate schedule. The tool shows a monthly payment of 536.82. The first payment is 416.67 interest and 120.15 principal, and the second payment is 416.17 interest and 120.66 principal. You can check the first payment by hand: the monthly rate is 0.05 divided by 12, which is 0.0041667, and 100,000 times 0.0041667 is 416.67 interest, so 536.82 minus 416.67 is 120.15 principal, which matches the tool. After the first payment the balance is 99,879.85, and 99,879.85 times 0.0041667 is 416.17 interest in the second payment, which also matches.

## What the result means

The monthly payment is the fixed amount you pay every month for the whole term. The total interest is the true extra cost of the loan, and the schedule shows why it is so large: the early payments are mostly interest, so the balance falls slowly at first. If you want to pay less interest in total, a shorter term raises the monthly payment but cuts the total interest a great deal, and you can test that by changing the years in the tool. The result is a plain guide based on the numbers you typed, and it assumes the rate stays the same for the whole term.
