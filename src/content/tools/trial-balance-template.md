---
id: TLS-0555
title: Trial Balance Template
slug: trial-balance-template
description: "Build a simple trial balance in your browser. List your debit and credit accounts to check that total debits equal total credits."
category: finance-and-everyday-calculators
topics: [trial balance, debits, credits, double entry, accounting]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: trial-balance-template
faq:
  - q: "What is a trial balance?"
    a: "A trial balance is a list of all accounts with their debit or credit totals. It checks that total debits equal total credits, which is the basic rule of double entry bookkeeping."
  - q: "What is a debit?"
    a: "A debit is an entry on the left side of an account. Assets and expenses usually have debit balances, such as cash and equipment."
  - q: "What is a credit?"
    a: "A credit is an entry on the right side of an account. Liabilities, equity and income usually have credit balances, such as capital and loans."
  - q: "What do I do if the trial balance does not balance?"
    a: "The tool shows the exact difference. Check each amount for a typing mistake, look for an entry on the wrong side, and make sure no account was left out."
  - q: "Can I download the trial balance?"
    a: "Yes. Press Download result after you build the trial balance and the tool saves it as a plain text file you can keep or print."
---

Before you build your financial reports, you need to know your books add up. This free trial balance template checks that for you in your browser. List your debit accounts and your credit accounts, and the tool adds up both sides and tells you plainly whether they match.

## Try next

- {{link:TLS-0027}}
- {{link:TLS-1528}}

## How to use

Type your debit accounts in the first box, one per line in the form name=amount, for example cash=20000 on one line and equipment=10000 on the next line. Type your credit accounts in the second box the same way, for example capital=30000. Press Build trial balance and the tool shows both lists with their totals and says whether the trial balance balances, with a bar chart of the two totals. Press Try an example to check the tool with debits of 30000 and credits of 30000. Press Clear to start again, Copy result to copy the trial balance, or Download result to save it as a text file.

## The logic

The tool reads each line, splits it at the equals sign, and keeps the account name and the amount. It adds up all the debit amounts into a debit total and all the credit amounts into a credit total. If the two totals are equal, the trial balance balances. If they are not equal, the tool shows the difference and says which side is higher, so you know where to look for the mistake. The chart under the result shows two bars, one for total debits and one for total credits, so you can compare the sides at a glance.

## Worked example

Use the example: debits are cash 20000 and equipment 10000, and credits are capital 30000. Total debits are 20000 plus 10000, which is 30000. Total credits are 30000. The two sides are equal, so the trial balance balances. A simple case works too: debits of 50000 and credits of 50000 balance. If you add a debit of 5000 by mistake, debits become 35000 against credits of 30000, and the tool says the trial balance does not balance and the difference is 5000.

## What the result means

A balanced trial balance means your debits and credits agree, and you can go on to build your profit and loss statement and balance sheet. It does not prove every entry is right, because an amount on the wrong account can still balance, but it catches missing entries and typing mistakes. If the totals differ, fix the difference before you use the numbers anywhere else, because every report built from them will be wrong too.
