---
id: PRM-0103
title: Help me budget monthly income and expenses
slug: help-me-budget-monthly-income-and-expenses
description: "Sort your monthly money into needs, wants and savings, see the totals at a glance, and find out if your plan fits your income."
category: everyday-life
topics: [everyday-life, budgeting, money]
entities: [chatgpt, claude, gemini]
priority: P2
status: published
datePublished: 2026-12-05
dateModified: 2026-12-05
author: muhammad-yasir-riaz
promptText: "Help me budget my monthly income and expenses. My monthly income is [income]. My expenses are: [expenses]. Sort the expenses into needs, wants and savings, show the total for each group, and tell me if the plan fits the income. If it does not fit, suggest one cut. Use round numbers and keep the groups clear. Reply with the budget only, no extra explanation."
worksWith: [chatgpt, claude, gemini]
variables: [income, expenses]
faq:
  - q: "What do I put in place of [expenses]?"
    a: "List your costs with amounts, for example 'rent 40000, food 25000, transport 10000'. Include every regular cost so the totals are right."
  - q: "Can I use this prompt with a free AI chat tool?"
    a: "Yes. It works with the free plans of ChatGPT, Claude and Gemini. Paste the prompt with your income and expenses and send it."
  - q: "What if my expenses are more than my income?"
    a: "The AI will say the plan does not fit and suggest one cut. Start with wants, like fun spending, before you touch needs like rent or food."
---

## Summary

This prompt sorts your monthly money into needs, wants and savings. You give your income and your expenses. The AI shows the total for each group, tells you if the plan fits your income, and suggests one cut if it does not. It suits anyone who wants to see where their money goes each month.

## The prompt

```
Help me budget my monthly income and expenses.
My monthly income is [income].
My expenses are: [expenses].
Sort the expenses into needs, wants and savings,
show the total for each group, and tell me
if the plan fits the income.
If it does not fit, suggest one cut.
Use round numbers and keep the groups clear.
Reply with the budget only, no extra explanation.
```

## When to use

- You want to see where your money goes each month.
- Your spending is higher than your income.
- You want to start saving a fixed amount.
- You need one simple cut, not a full money course.

## How to adapt

Replace [income] with your monthly income, for example "120000 rupees". Replace [expenses] with your costs as a list, for example "rent 40000, food 25000, transport 10000, phone 3000, fun 15000".

## Example in

```
Help me budget my monthly income and expenses.
My monthly income is 120000 rupees.
My expenses are: rent 40000, food 25000, transport 10000,
phone 3000, fun 15000.
Sort the expenses into needs, wants and savings,
show the total for each group, and tell me
if the plan fits the income.
If it does not fit, suggest one cut.
Use round numbers and keep the groups clear.
Reply with the budget only, no extra explanation.
```

## Example out

Needs: rent 40000, food 25000, transport 10000, phone 3000. Total needs: 78000 rupees. Wants: fun 15000. Total wants: 15000 rupees. Savings: 120000 minus 93000 is 27000 rupees. The plan fits your income, and you can save 27000 rupees a month. Keep the fun budget at 15000 and the savings will stay the same each month. If costs rise, cut fun first, because needs cannot wait.

## Why it works

Three groups make the money easy to see. Totals show where the money really goes. The fit check gives a clear yes or no. One cut is easier to act on than a long list of cuts.

## Variations

**A savings first version.** Ask the model to set aside the savings first, then split the rest between needs and wants. This works when saving is the main goal.

**A weekly version.** Ask for the same budget split by week instead of by month. This works when you are paid weekly or want tighter control.

## When it fails

The totals can be wrong when an expense is missing from the list. Add every regular cost, even small ones like phone credit. If the AI puts a cost in the wrong group, tell it the group for that cost, for example rent is a need, and ask it to sort again.

## Works with

Works with ChatGPT, Claude and Gemini.
