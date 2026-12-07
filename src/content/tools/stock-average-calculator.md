---
id: TLS-0524
title: "Stock Average Calculator"
slug: stock-average-calculator
description: "Work out the average buy price of a stock bought in two lots at different prices, with total cost and shares, free in your browser."
category: finance-and-everyday-calculators
topics: [stock, average, price, shares, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: stock-average-calculator
faq:
  - q: "Why is the average not just the two prices added and halved?"
    a: "Because the lots may be different sizes. A lot of 300 shares at 50 counts for more than a lot of 100 shares at 70. The tool weights each price by its shares, which gives the true average."
  - q: "What is averaging down?"
    a: "It means buying more shares at a lower price than you paid before, which pulls the average price down. It lowers the price the stock must reach for you to profit, but it also puts more money at risk."
  - q: "Does the tool include broker fees?"
    a: "No. Fees are different for every broker, so the tool leaves them out. Add your fees to the total cost if you want the true average."
  - q: "Can I use fractions of shares?"
    a: "Yes. The tool accepts any number of shares, including fractions like 0.5, which some brokers allow."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

Work out the average price when you buy a stock in two lots. This calculator works in your browser only, with no sign up and no cost.

## Try next

- {{link:TLS-0505}}
- {{link:TLS-0407}}

## How to use

Type the shares and the price per share for the first lot in the first two boxes, then the shares and the price per share for the second lot in the next two boxes. Press Calculate average price and read the answer under the buttons. The answer reads the average price, the total cost, and the total shares. The bars below the answer compare the cost of each lot. Press Try an example to buy 100 shares at 50 and 100 shares at 70, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The average price is the total cost divided by the total shares. The total cost is the first lot shares times the first lot price, plus the second lot shares times the second lot price. The total shares are the two lots added together. The average is weighted by the number of shares, so a larger lot pulls the average more towards its own price.

## Worked example

Enter 100 shares at 50 and 100 shares at 70, then press Calculate average price. The tool shows Average price 60.00. Total cost 12,000.00 for 200 shares. You can check the answer by hand: the first lot costs 100 times 50, which is 5,000, and the second lot costs 100 times 70, which is 7,000, so the total cost is 12,000 for 200 shares, and 12,000 divided by 200 is 60, which matches the tool.

## What the result means

The average price is the single price that represents what you paid overall. It tells you the price the stock must rise above for you to profit. If you buy more shares at a lower price, the average falls, which is called averaging down. If you buy more at a higher price, the average rises. A simple average of the two prices would give the wrong answer when the lots are different sizes, because the larger lot counts for more.
