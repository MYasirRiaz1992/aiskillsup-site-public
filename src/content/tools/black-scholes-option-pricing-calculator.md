---
id: TLS-1306
title: "Black Scholes Option Pricing Calculator"
slug: black-scholes-option-pricing-calculator
description: "Price a European call or put option with the Black Scholes formula, from the share price, strike, time, rate and volatility, free in your browser."
category: finance-and-everyday-calculators
topics: [options, black-scholes, pricing, finance, calculator]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: black-scholes-option-pricing-calculator
faq:
  - q: "What is a call option and what is a put option?"
    a: "A call gives you the right to buy a share at the strike price before expiry, and a put gives you the right to sell a share at the strike price before expiry. You pay the option price for that right, and you are not forced to use it."
  - q: "What does volatility do to the option price?"
    a: "Higher volatility raises the price of both calls and puts. Bigger price swings make it more likely the option ends up worth a lot, and the buyer keeps the gain while the loss stays limited to the price paid."
  - q: "What is the risk free rate in this formula?"
    a: "It is the interest rate on a safe investment, such as a government bond, over the life of the option. It is used to work out what a future payment is worth today."
  - q: "Does this tool price American options?"
    a: "No. This tool prices European options, which can only be used on the expiry date. American options can be used any time before expiry, so they need a different method."
  - q: "Does this tool need the internet to work?"
    a: "No. Once the page has loaded, the calculation runs in your browser only."
---

An option is worth what someone would pay today for the right to buy or sell a share later at a fixed price. The Black Scholes formula is the standard way to work out that fair price for a European option, from five plain inputs: the share price now, the strike price, the time left, the risk free rate, and the volatility. This calculator gives you the call price and the put price at once, so you can compare the two sides of the same deal.

## Try next

- {{link:TLS-0511}}
- {{link:TLS-0512}}

## How to use

Type the share price in the first box, the strike price in the second, the time to expiry in years in the third, the risk free rate in percent in the fourth, and the volatility in percent in the fifth. Press Calculate option price and read the answer under the buttons. The bars below the answer compare the call price, the put price, and the share price. Press Try an example to price an option on a share at 100, with a strike of 100, one year to expiry, a 5 percent rate and 20 percent volatility, or press Clear to start again. Press Copy result to copy the answer, or Download result to save it as a text file.

## The logic

The formula uses two numbers, d1 and d2. d1 is the natural log of the share price divided by the strike, plus the rate plus half the volatility squared, times the time, all divided by the volatility times the square root of the time. d2 is d1 minus the volatility times the square root of the time. The call price is the share price times N(d1), minus the strike times e to the power minus rate times time, times N(d2), where N is the standard normal CDF. The put price is the strike times e to the power minus rate times time, times N(minus d2), minus the share price times N(minus d1). The tool works out N with the Abramowitz and Stegun 7.1.26 approximation, which is exact to about one part in ten million.

## Worked example

Enter a share price of 100, a strike of 100, a time of 1 year, a rate of 5, and a volatility of 20, then press Calculate option price. The tool shows a call price of 10.45 and a put price of 5.57. You can check the answer: d1 is 0.35 and d2 is 0.15, N(d1) is 0.6368 and N(d2) is 0.5596, so the call is 100 times 0.6368 minus 100 times 0.9512 times 0.5596, which is 63.68 minus 53.23, or 10.45, and the put is 100 times 0.9512 times 0.4404 minus 100 times 0.3632, which is 41.89 minus 36.32, or 5.57, which matches the tool.

## What the result means

The call price is what the right to buy is worth today, and the put price is what the right to sell is worth today. A call is worth more when the share price is above the strike, when more time is left, when the rate is higher, and when volatility is higher. A put is worth more when the share price is below the strike, when more time is left, and when volatility is higher, but a higher rate makes a put worth less, because the future strike payment is worth less today. The prices are a fair guide under the model, which assumes the share price moves smoothly, the rate and volatility stay fixed, and there are no dividends, so treat them as a guide, not a promise of what the market will charge.
