---
id: TLS-0556
title: General Ledger Template
slug: general-ledger-template
description: "Build a general ledger from your journal entries in your browser. Group entries by account, see debit and credit totals, and check the books balance."
category: finance-and-everyday-calculators
topics: [general ledger, journal entries, debits, credits, accounting]
entities: []
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: general-ledger-template
faq:
  - q: "What is a general ledger?"
    a: "A general ledger is a record of all accounts, grouped so each account shows its total debits, total credits and balance. It is built from journal entries."
  - q: "What is the difference between a journal and a ledger?"
    a: "A journal lists entries in the order they happened. A ledger groups the same entries by account, so you can see each account on its own."
  - q: "Why must debits equal credits?"
    a: "Every journal entry records a debit and an equal credit, which is the basic rule of double entry bookkeeping. If the totals differ, an entry is missing or wrong."
  - q: "What does an account balance mean?"
    a: "An account balance is its debit total minus its credit total. A positive balance means a debit balance, and a negative balance means a credit balance."
  - q: "Can I download the ledger?"
    a: "Yes. Press Download result after you build the ledger and the tool saves it as a plain text file you can keep or print."
---

A general ledger gathers all your journal entries by account so you can see what each account holds. This free general ledger template builds one in your browser. List your entries with a debit or credit side, and the tool groups them by account, totals each side, and checks that debits equal credits.

## Try next

- {{link:TLS-0555}}
- {{link:TLS-0552}}

## How to use

Type your entries in the box, one per line in the form name=amount side, for example cash=20000 debit on one line and capital=20000 credit on the next line. The side must be the word debit or credit. Press Build ledger and the tool shows each account with its debit total, its credit total and its balance, plus the grand totals and a bar chart. Press Try an example to check the tool with a small ledger. Press Clear to start again, Copy result to copy the ledger, or Download result to save it as a text file.

## The logic

The tool reads each line, splits it at the equals sign, and keeps the account name, the amount and the side. It adds each amount to the debit total or the credit total of its account. Then it adds up all the debits and all the credits across every account. If the two grand totals are equal, the ledger balances. If they are not equal, the tool shows the difference and says which side is higher.

## Worked example

Use the example: cash=20000 debit and capital=20000 credit. The cash account has a debit total of 20000 and the capital account has a credit total of 20000. Total debits are 20000 and total credits are 20000, so the ledger balances. Add a second entry, equipment=5000 debit, and debits become 25000 against credits of 20000, so the tool says the ledger does not balance and the difference is 5000.

## What the result means

A balanced ledger means every entry has a matching debit and credit, and you can build your trial balance and financial reports from it. The balance of each account tells you what that account holds: a debit balance for assets like cash, a credit balance for equity like capital. If the ledger does not balance, find the entry with the missing or wrong side before you use the numbers anywhere else.
