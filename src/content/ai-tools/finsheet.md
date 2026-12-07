---
id: AIT-0448
title: Finsheet
slug: finsheet
description: "Finsheet pulls stock prices, fundamentals and 30 years of market data into Excel and Google Sheets. Free plan, paid plans from $20 a month."
category: ai-finance-tools
subcategory: Investing
topics: [stocks, spreadsheets, market-data]
entities: [finsheet]
kind: tool
vendor: Finsheet
officialUrl: https://finsheet.io
pricing:
  free: true
  from: 20
  currency: USD
platforms: [web]
alternatives: [stock-rover, investfly, tradingview]
factsCheckedOn: 2026-12-06
priority: P3
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
faq:
  - q: Is Finsheet free?
    a: "Yes. The Free plan costs $0 and covers US stocks only, with 3 years of historical price, end-of-day data, latest fundamentals and access to cryptos and forex. No credit card is required. Paid plans start at $20 a month."
  - q: What does Finsheet do?
    a: "Finsheet is a market data add-on for Excel and Google Sheets. It pulls live and historical prices, fundamentals, analyst estimates, ETF holdings and more into your spreadsheet with simple formulas, so you can build your own research models without copying data by hand."
  - q: Is Finsheet an AI tool?
    a: "Finsheet is primarily a market data platform for spreadsheets, not an AI chatbot. Its value is institutional-grade data delivered as formulas. It fits an AI era workflow, where data flows straight into your own models, but it does not give investing advice."
  - q: How do I get a stock price in Excel with Finsheet?
    a: "Install the Excel add-in, log in from the sidebar, then type a formula such as =FS_Latest(\"AAPL\") in a cell. The function returns the most current price for that symbol."
  - q: How much history does Finsheet have?
    a: "More than 30 years of financial statements and 30 years of historical intraday data at 1-minute resolution for the US market, plus 25 plus years of analyst estimates and EPS and sales surprises, depending on your plan."
  - q: How many companies does Finsheet cover?
    a: "More than 61,000 global companies, with precomputed financial ratios, plus comprehensive historical ETF holdings for global ETFs, updated daily."
  - q: Can Finsheet stream live prices?
    a: "Yes, with the FS_Streaming function, which streams real-time prices for US stocks, ETFs, mutual funds, cryptos and forex into Excel. Streaming is available on the Plus and Pro plans, and only in Excel."
  - q: Does Finsheet work in Google Sheets?
    a: "Yes. There is a Google Sheets add-on as well as the Excel add-in. The function names are the same in both, and each asset class needs at most 3 functions."
  - q: What is the 3-day free trial?
    a: "Finsheet offers a free trial for 3 days on paid plans. You can cancel any time. Students and educators can email Finsheet for discounts of 50 to 100 percent."
  - q: Is Finsheet good for beginners?
    a: "Yes, if you already know Excel or Google Sheets. The site says if you know how to use a spreadsheet, you already know how to use the add-on, because there is no coding and at most 3 functions per asset class."
---

## Summary

Finsheet is a market data add-on for Excel and Google Sheets. It pulls live prices, historical data, fundamentals, analyst estimates and ETF holdings into your spreadsheet with simple formulas, so you can build your own investment research models without copying numbers by hand. It covers more than 61,000 global companies with over 30 years of history. The Free plan costs $0, and paid plans start at $20 a month.

## Key facts

| | |
|---|---|
| What it does | Market data in Excel and Google Sheets through simple formulas |
| Vendor | Finsheet |
| Free plan | Yes, $0, US stocks, 3 years of history, end-of-day data |
| Paid plans from | $20 a month (Basic) |
| Data coverage | 61,000 plus global companies, 30 plus years of history |
| Historical data | 30 years of intraday data at 1-minute resolution, US market |
| Platforms | Web, Excel add-in, Google Sheets add-on |
| Official site | https://finsheet.io |
| Facts checked on | 6 December 2026 |

## What is Finsheet?

Finsheet puts market data where many investors already work: the spreadsheet. Instead of opening a terminal or copying prices from a website into Excel, you type a formula in a cell and the data appears. A formula such as =FS_Latest("AAPL") returns the latest price for Apple. Another formula pulls a full income statement, another pulls 30 years of dividends, and another streams a live price that updates as the market moves.

The data behind the formulas is the selling point. Finsheet describes it as institutional-grade, the same kind of data used by hedge funds, investment banks and other financial institutions. Coverage runs to more than 61,000 global companies, with 30 plus years of financial statements, 25 plus years of analyst estimates and earnings surprises, and precomputed financial ratios. Historical intraday data for the US market goes back 30 years at 1-minute resolution, updated in real time, with 15-minute delayed data for the London Stock Exchange and end-of-day data for international markets.

Finsheet is primarily a market data platform, not an AI chatbot, and it does not give investing advice. Its place in an AI era workflow is simple: clean data, delivered as formulas, ready for your own models, screeners and valuation work. If you know how to use Excel or Google Sheets, the site says you already know how to use the add-on, because each asset class needs at most 3 functions and there is no coding.

> **Tip:** Build your first model in a scratch workbook with two or three tickers. Confirm every formula returns the field you expect before you copy the model into a workbook you rely on.

## Features

1. **Simple spreadsheet functions.** Each asset class, stock, forex or crypto, needs at most 3 functions to get the data you need. Function names are exactly the same in Excel and Google Sheets.
2. **Live price streaming.** The FS_Streaming function streams real-time prices for US stocks, ETFs, mutual funds, cryptos and forex straight into Excel. Streaming is available on Plus and Pro plans.
3. **30 plus years of financials.** The FS_EquityFullFinancials function returns standardised balance sheets, income statements and cash flow statements for global companies going back more than 30 years.
4. **Any metric on demand.** The FS_EquityMetrics function returns exactly the metric you want, from fundamentals and analyst estimates to key financial ratios, instead of a full statement.
5. **Historical candles and dividends.** The FS_EquityCandles function pulls historical candlestick data, daily data adjusted for splits, and FS_Dividends covers dividend data going back 30 years.
6. **ETF holdings and earnings calendar.** Get comprehensive historical ETF holdings for global ETFs, updated daily, plus historical and upcoming earnings releases with FS_EarningsCalendar.

## Use cases

1. **Building a valuation model.** An analyst pulls 10 years of financial statements for a company into Excel with one formula, then builds a discounted cash flow model on top of the live data.
2. **Tracking a portfolio in a spreadsheet.** An investor builds a holdings tracker where every price updates with =FS_Latest, so the portfolio value is always current without manual entry.
3. **Screening for value stocks.** A researcher pulls price to earnings, price to book and dividend yield for 50 companies into a sheet, then sorts and filters to find the cheapest names.
4. **Checking earnings history.** An investor uses the earnings calendar function to see past earnings dates and surprises before deciding whether to hold through an announcement.
5. **Comparing ETFs.** A planner pulls ETF holdings for two similar funds into a sheet to see how much they actually overlap before recommending one.
6. **Studying a stock's history.** A student pulls 30 years of dividend data and 1-minute intraday candles for a stock to see how it behaved in past crashes and rallies.
7. **Following forex and crypto.** A trader pulls live and historical rates from more than 10 forex brokers and more than 15 crypto brokers into the same workbook as their stocks.
8. **Teaching finance with real data.** A teacher gives students a spreadsheet that pulls live prices, so a lesson on valuation uses today's numbers instead of a textbook example.

## Best for

1. **Spreadsheet investors.** If you already live in Excel or Google Sheets, Finsheet meets you there. No new app to learn, no data to copy by hand.
2. **Analysts building models.** Valuation, screening and portfolio tracking models all start from the same formulas, and the data refreshes inside the model.
3. **Students and educators.** The free plan covers US stocks, and students and educators can email Finsheet for discounts of 50 to 100 percent on paid plans.
4. **DIY researchers.** Anyone who wants institutional-grade data without an institutional terminal, and is happy to build their own views instead of reading someone else's.

## How to use Finsheet

1. **Create a free account.** Sign up on finsheet.io. The Free plan needs no credit card and covers US stocks.
2. **Install the add-on.** In Excel, search for the add-in ID WA200003886 and install it, then click Show sidebar from the menu bar. In Google Sheets, install the add-on from Extensions, then open it from the Extensions menu. The add-on works best with Excel 365.
3. **Log in from the sidebar.** Enter your Finsheet email and password in the add-on sidebar, then restart Excel if asked. You are now ready to use the functions.
4. **Try your first formula.** In a cell, type =FS_Latest("AAPL") to get the latest Apple price. Try =FS_EquityMetrics("AAPL", "pe") style lookups for the metrics you need, using the metric lookup list in the documentation.
5. **Build your model.** Pull the data you need into a scratch workbook, check the numbers against a second source, then move the working formulas into your real model.

## How to get the best results

1. **Avoid NOW and TODAY in your formulas.** The documentation warns against these two functions, because they force constant recalculation and slow the sheet down.
2. **Start with FS_Latest, then go deeper.** Get the current price working first, then add fundamentals, then history. Each layer is one formula, so build in small steps.
3. **Know your plan limits.** The Free plan allows 500 function calls a day and covers US stocks only. If your sheet returns errors, check whether you hit a plan limit before assuming the formula is wrong.
4. **Use the metric lookup.** Finsheet publishes a full list of supported metrics. Look the exact metric name up instead of guessing, because a wrong name returns nothing.
5. **Check the data against a second source.** Data is usually right, but a model is only as good as its inputs. Spot check a price, a revenue figure and a dividend against another source before you act on the model.

## Prompts to try

These four prompts are research questions to answer with Finsheet formulas in your spreadsheet. Replace the bracketed parts with your own details.

1. **Price and value snapshot.** "Pull the latest price, market cap, trailing price to earnings and dividend yield for [symbol], and show each one in its own cell with a label." Good for a one page snapshot of a stock you are watching.
2. **Ten year financial history.** "Pull 10 years of revenue, operating income and free cash flow for [symbol] into a table, one year per row, and chart revenue over time." Good for seeing whether growth is real or a one year spike.
3. **ETF overlap check.** "Pull the top 10 holdings of [ETF 1] and [ETF 2] into two columns and highlight the names that appear in both." Good for finding out whether two funds you own are really different.
4. **Dividend track record.** "Pull 10 years of dividend payments for [symbol] into a table and calculate the growth rate from the first year to the last." Good for checking whether a dividend is actually growing.

## Pros and cons

**Pros:** the data is deep and the interface is just formulas, so there is almost no learning curve for spreadsheet users. The free plan is genuinely free with no card, and the same function names work in Excel and Google Sheets. Thirty years of history and 61,000 plus companies is serious coverage for the price.

**Cons:** it is a data tool, not a research platform, so there are no built-in screeners, charts or portfolio analytics. Live streaming is limited to Excel on Plus and Pro plans. The Free plan covers US stocks only with 3 years of history, and the 500 calls a day limit can bind on a big model. There is no mobile app.

## Pricing

Finsheet has a free plan and three paid tiers, in US dollars, for personal use. Prices checked 6 December 2026 on the official homepage. Prices do not include 10 percent taxes. Enterprise pricing is by contact, and students and educators can email for discounts of 50 to 100 percent.

- **Free, $0 a month.** US stocks only, 3 years of historical price, end-of-day data, latest fundamentals only, access to cryptos and forex, 500 function calls a day. No credit card required.
- **Basic, $20 a month.** All stocks in 1 region, 10 years of historical price, intra-day data, 10 years of fundamentals, access to ETFs in 1 region.
- **Plus, $45 a month.** Most popular. Everything in Basic, plus global equity and ETFs, 20 years of historical data, stream real-time price, ETF holdings.
- **Pro, $90 a month.** Everything in Plus, plus 30 plus years of historical data, mutual funds data, bonds and futures data, alternative data.

A 3-day free trial is available on paid plans. Annual billing saves up to 35 percent.

### Monthly price at a glance

<svg width="100%" height="160" viewBox="0 0 480 160" role="img" aria-label="Bar chart of Finsheet monthly prices: Free 0 dollars, Basic 20 dollars, Plus 45 dollars, Pro 90 dollars">
<title>Finsheet monthly prices</title>
<text x="0" y="22" font-size="14" fill="#0f1e3d">Free</text>
<rect x="70" y="10" width="4" height="18" fill="#2563eb" />
<text x="80" y="22" font-size="14" fill="#0f1e3d">$0</text>
<text x="0" y="62" font-size="14" fill="#0f1e3d">Basic</text>
<rect x="70" y="50" width="60" height="18" fill="#2563eb" />
<text x="136" y="62" font-size="14" fill="#0f1e3d">$20</text>
<text x="0" y="102" font-size="14" fill="#0f1e3d">Plus</text>
<rect x="70" y="90" width="135" height="18" fill="#2563eb" />
<text x="211" y="102" font-size="14" fill="#0f1e3d">$45</text>
<text x="0" y="142" font-size="14" fill="#0f1e3d">Pro</text>
<rect x="70" y="130" width="270" height="18" fill="#7c3aed" />
<text x="346" y="142" font-size="14" fill="#0f1e3d">$90</text>
<text x="0" y="158" font-size="12" fill="#64748b">Monthly price in US dollars, checked 6 December 2026. Annual billing saves up to 35 percent.</text>
</svg>

## Responsible use

> **Note:** Finsheet is a data tool, not financial advice. It gives you numbers, not recommendations. Investing carries risk, and you can lose money. Past performance does not predict future results.

Do not build a model on a single source and act on it without checking the inputs. Verify prices and financials against a second source, especially before a large decision. Remember that historical data shows what happened, not what will happen. Keep your Finsheet login safe, and do not share a workbook that contains your account credentials or personal financial details.

## Finsheet vs alternatives

**Stock Rover** is the better research platform, with built-in screeners, comparisons and portfolio analytics for investors who want answers inside one app. Finsheet wins when you want the raw data inside your own spreadsheet instead.

**Investfly** is the better choice when you want data to drive automated trading rules and bots. Finsheet wins when you want to analyse and model, not automate orders.

**TradingView** is the better choice for charts, technical analysis and AI screening. Finsheet wins when your work lives in Excel or Google Sheets and you need fundamentals and history as formulas.

### Compare at a glance

| | Finsheet | Stock Rover | Investfly | TradingView |
|---|---|---|---|---|
| Free plan | Yes | Yes | Yes | Yes |
| Paid plans from | $20 a month | $29 a month, annual | $49 a month, annual | $12.95 a month, annual |
| Best for | Spreadsheet market data | Fundamental screening | Automating trading rules | Charting and AI screening |
| Works in Excel and Sheets | Yes | No | No | No |
| Historical data | 30 plus years | 20 plus years | Backtesting only | 20 years financials |
| Built-in screener | No | Yes | Yes | Yes |

Prices checked 6 December 2026. Check the official site before you pay, because prices change.

## Watch: Finsheet in action

No YouTube video for Finsheet passed our verification. The official documentation is the best place to see the tool in use, with installation steps and every function explained:

- **Finsheet Documentation** (finsheet.io). Installation for Excel and Google Sheets, the full function list, and worked examples for prices, financials, dividends and earnings. [Read on Finsheet](https://finsheet.io/docs)

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions and answers, covering the free plan, what Finsheet does, whether it is an AI tool, the first Excel formula, history depth, company coverage, live streaming, Google Sheets, the trial and beginners.

## Source

Facts and prices checked 6 December 2026 against the official Finsheet homepage and documentation. Re-check on the official site before publishing: https://finsheet.io
