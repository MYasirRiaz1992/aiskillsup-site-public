---
id: TLS-0492
title: Loan Payoff Calculator
slug: loan-payoff-calculator
description: Work out how long it takes to pay off a loan and how much interest it costs, from the balance, rate and monthly payment, free in your browser.
category: finance-and-everyday-calculators
topics: [loan, payoff, interest, debt, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: loan-payoff-calculator
faq:
  - q: "What if my monthly payment is too small to cover the interest?"
    a: "Then the loan never pays off. Each month the interest added is more than the payment, so the balance keeps growing. The tool tells you this plainly and you need a larger monthly payment."
  - q: "Why does the payoff time come out as whole months?"
    a: "You pay once a month, so the loan ends on a payment day. The tool works out the exact time, then rounds up to whole months, and the last payment is smaller than the rest."
  - q: "Does paying more each month save interest?"
    a: "Yes. A larger monthly payment clears the balance faster, so interest has less time to build up, and the total interest falls."
  - q: "What is the monthly interest rate?"
    a: "The monthly rate is the annual rate divided by 100 and then divided by 12. A 6 percent annual rate is a 0.5 percent monthly rate."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

A loan with a fixed monthly payment takes a certain number of months to clear, and the total interest depends on how fast you pay it down. A small payment means many months and a lot of interest, while a larger payment means fewer months and less interest. This calculator works out the months to pay off, the total paid, and the total interest, from the loan balance, the annual interest rate, and the monthly payment.

## Try next

- {{link:TLS-0491}}
- {{link:TLS-0505}}

## How to use

Type the loan balance in the first box, the annual interest rate in percent in the second box, and the monthly payment in the third box. Press Calculate payoff time and read the answer under the buttons. The answer reads how many months it takes, the total paid, and the total interest. The bars below the answer compare the loan balance, the total interest, and the total paid. Press Try an example to pay off 10,000 at 6 percent a year with a monthly payment of 200, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate r is the annual rate divided by 100 and then divided by 12. The exact number of months n is the logarithm of the payment divided by the payment minus r times the balance, divided by the logarithm of 1 plus r. If the monthly payment is not more than the first month interest, which is r times the balance, the loan never pays off, because each month adds more interest than the payment removes. Otherwise the tool works month by month: each month it adds the interest to the balance and takes off the payment, until the balance reaches zero. The last payment is smaller than the rest, because only part of a full payment is left to clear. The total paid is all the payments added together, and the total interest is the total paid minus the starting balance.

## Worked example

Enter a loan balance of 10,000, an annual interest rate of 6, and a monthly payment of 200, then press Calculate payoff time. The tool shows it takes 58 months to pay off the loan, with total paid 11,536.14 and total interest 1,536.14. You can check the answer: the monthly rate is 0.005, the first month interest is 50, and the exact time is 57.68 months, which rounds up to 58 monthly payments. The first 57 payments are 200 each, and the final payment is 136.14, so 57 times 200 plus 136.14 is 11,536.14, and 11,536.14 minus 10,000 is 1,536.14 in interest, which matches the tool.

## What the result means

The months to pay off tells you how long the loan lasts, and the total interest tells you the true extra cost of borrowing. If the tool says the loan never pays off, your payment is too small and you must pay more each month before the balance starts to fall. If the total interest looks high, try a larger monthly payment in the tool and watch the months and the interest fall together. The result is a plain guide based on the numbers you typed, and it assumes the rate and the payment stay the same every month.
