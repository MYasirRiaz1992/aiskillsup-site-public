---
id: TLS-0499
title: Credit Card Payoff Calculator
slug: credit-card-payoff-calculator
description: Work out how long it takes to pay off a credit card balance from the balance, APR and monthly payment, plus the total paid and total interest.
category: finance-and-everyday-calculators
topics: [credit card, payoff, debt, finance, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: credit-card-payoff-calculator
faq:
  - q: "What is APR?"
    a: "APR is the annual percentage rate, the yearly cost of borrowing on a credit card shown as a percent. The monthly rate is the APR divided by 100 and then divided by 12."
  - q: "What happens if my monthly payment is too small?"
    a: "If the monthly payment is not more than the interest added in the first month, the balance never falls and the card never pays off. The tool tells you this plainly, and you need to raise the monthly payment."
  - q: "Why is the payoff time given in whole months?"
    a: "You pay once a month, so the card is paid off in a whole number of payments. The exact time may be 32.61 months, but in real life that means 32 full payments plus one smaller final payment, which is 33 payments in total."
  - q: "Does paying more each month help a lot?"
    a: "Yes. A larger monthly payment cuts the number of months and the total interest, because less interest builds up while the balance falls faster."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

When you pay off a credit card with a fixed monthly payment, part of each payment covers the interest added that month and the rest lowers the balance. As the balance falls, the interest falls too, so more of each payment goes to the balance. This calculator works out how many months it takes to pay the card off, how much you pay in total, and how much of that total is interest.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0407}}

## How to use

Type the card balance in the first box, the annual interest rate in the second box, and the monthly payment in the third box. Press Calculate payoff time and read the answer under the buttons. The answer reads It takes X months to pay off the card, total paid Y, total interest Z. The visual shows two bars, one for the card balance and one for the total interest, each scaled to the total paid. Press Try an example to work out a balance of 5,000 at 20 percent with a monthly payment of 200, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The monthly rate is the APR divided by 100 and then divided by 12. The exact number of months is the log of the payment divided by the payment minus the monthly rate times the balance, divided by the log of 1 plus the monthly rate. If the monthly payment is not more than the interest in the first month, the card never pays off and the tool says so. The tool also works out the real payments one month at a time: each month interest is added to the balance, the payment is taken off, and the last payment is smaller when only a small balance is left. The total paid is all the payments added up, and the total interest is the total paid minus the starting balance.

## Worked example

Enter a card balance of 5,000, an annual interest rate of 20, and a monthly payment of 200, then press Calculate payoff time. The exact time is 32.61 months, which rounds up to 33 monthly payments: 32 full payments of 200 plus a final payment of 122.10. The tool shows It takes 33 months to pay off the card, total paid 6,522.10, total interest 1,522.10. You can check the total by hand: 32 times 200 is 6,400, plus the final payment of 122.10 is 6,522.10, and 6,522.10 minus 5,000 is 1,522.10, which matches the total interest.

## What the result means

The number of months is how long the card takes to reach a zero balance at that fixed monthly payment. The total paid is everything you pay, and the total interest is the extra cost on top of the balance you started with. In this example the interest is 1,522.10 on a balance of 5,000, which shows how costly card interest is. Raising the monthly payment shortens the time and lowers the total interest, so it is worth paying more than the smallest amount you can manage.
