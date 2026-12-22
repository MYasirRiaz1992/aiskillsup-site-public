---
id: AIT-2475
title: Alpaca
slug: alpaca
description: "Alpaca is an API first brokerage for stocks, ETFs, options and crypto, with free paper trading and commission free US stock and ETF trades."
category: ai-finance-tools
subcategory: Trading APIs and Brokerage
topics: [trading-api, brokerage, paper-trading, market-data]
entities: [alpaca, alpaca-securities-llc]
priority: P2
status: published
datePublished: 2026-12-14
dateModified: 2026-12-14
author: muhammad-yasir-riaz
faq:
  - q: "Is Alpaca free to use?"
    a: "Paper trading is free, and the Basic market data plan is free. Alpaca lists $0 commissions on US listed stocks, ETFs and options for its retail plan, but regulatory fees and other account costs can still apply."
  - q: "Is Alpaca an AI tool?"
    a: "No. Alpaca is a brokerage and trading API at its core. It does not pick trades for you. Its MCP server and command line tools can connect outside AI agents to an account, so the AI comes from the tool you connect."
  - q: "What can I trade with Alpaca?"
    a: "Alpaca lists US stocks and ETFs, options and crypto for traders, with more asset classes through its Broker API for partners. What you can trade live depends on your account type, approval and country."
  - q: "How much is Algo Trader Plus?"
    a: "Algo Trader Plus costs $99 a month. It adds real time data from all US stock exchanges, the OPRA options feed, more streamed symbols and much higher market data call limits than the free Basic plan."
  - q: "What are the limits of the free Basic data plan?"
    a: "Basic gives real time stock data from the IEX exchange only, streaming for 30 symbols, and historical data with the latest 15 minutes held back. The historical data limit is 200 calls a minute."
  - q: "Can I use Alpaca outside the United States?"
    a: "Anyone globally can open a paper only account with an email address, according to Alpaca docs. Live accounts are offered to people and businesses from around the world, but eligibility depends on country and product, and crypto is limited to selected regions."
  - q: "Do I need to fund an account to test Alpaca?"
    a: "No. A paper only account needs an email address and no funding. The paper account starts with a default balance of $100,000 in simulated funds, and you can create paper accounts with other amounts."
  - q: "Is paper trading the same as live trading?"
    a: "No. Paper trading is a simulation. Fills, prices and costs can differ from live markets, and Alpaca says paper trading does not simulate dividends. A strategy that works on paper can still lose real money."
  - q: "Does Alpaca charge for crypto trades?"
    a: "Yes. Crypto is not commission free in the same way as US stocks and ETFs. Alpaca charges maker and taker fees that depend on trading volume, so check the current crypto fee page before you trade."
  - q: "Is money in Alpaca protected?"
    a: "Alpaca says it is FINRA registered with SIPC protection up to $500,000 per customer, with cash sub limits. SIPC cover is about missing assets if a broker fails. It does not protect you from market losses, and crypto sits outside that securities cover."
vendor: Alpaca
officialUrl: https://alpaca.markets/
pricing:
  free: true
  currency: USD
platforms: [web, api]
factsCheckedOn: 2026-12-14
alternatives: [interactive-brokers, quantconnect, robinhood]
kind: tool
---

## Summary

Alpaca is a brokerage built to be used from code. You open an account, get API keys, and place trades or read market data from your own program. It covers US stocks and ETFs, options and crypto for individual traders, and it offers a Broker API for companies that want to add investing to their own app.

Be clear about what it is. Alpaca is not an AI tool at its core. It does not analyse markets for you and it does not decide what to buy. It is the pipe between your code and the market. You can connect an outside AI agent to it through its MCP server, but the thinking still comes from your agent and your rules. Paper trading is free, so you can test an idea with simulated money before you risk a cent.

## Key facts

| Fact | Detail |
|---|---|
| What it does | API first brokerage for trading and market data |
| Vendor | Alpaca |
| Free plan | Yes. Free paper trading and free Basic market data |
| Commissions | $0 on US listed stocks, ETFs and options on the retail plan. Regulatory fees can apply |
| Paid data | Algo Trader Plus at $99 a month |
| Assets | US stocks and ETFs, options and crypto. More through Broker API |
| Platforms | Web dashboard and API |
| Official site | https://alpaca.markets/ |
| Facts checked on | 14 December 2026 |

## What is Alpaca?

Alpaca is a technology company that runs brokerage infrastructure. Most brokers added an API late, on top of older systems. Alpaca built its own clearing and custody systems so that trading could be controlled by software from the start. Its US securities business runs through Alpaca Securities LLC, a registered broker dealer and FINRA member, with SIPC protection up to $500,000 per customer and cash sub limits.

There are two main ways to use it. The Trading API is for your own account. You write code that checks your balance, reads prices and sends orders for stocks, ETFs, options and crypto. The Broker API is for businesses. A fintech app can open brokerage accounts for its own customers under its own brand, while Alpaca handles clearing, custody and settlement behind the scenes.

Alpaca lists more than 11,000 US stocks and ETFs, with fractional investing from $1, plus single leg and multi leg options and more than 35 cryptocurrencies on its Broker API pages. Partners can also reach global stocks, fixed income and IPO access. What one account can trade live still depends on approval, account type and country.

Alpaca has also added tools for AI agents. Its MCP server and command line tool expose account, order and market data tools, and both default to paper trading. That is sensible. An AI agent with live keys and no limits can place real orders at machine speed, including wrong ones.

## Features

1. **Trading API.** Send orders, check positions and read account data through a REST API, with streaming updates over websockets. Official SDKs cover Python, Go, Node and .NET, and the same code works for paper and live accounts with different keys.
2. **Paper trading.** A free simulation account with a default balance of $100,000 in pretend funds. Anyone globally can open a paper only account with an email address. You test your code against live market prices without risking money.
3. **Market data API.** Historical and real time bars, quotes and trades for stocks, ETFs, options and crypto. The free Basic plan covers the IEX exchange in real time. Algo Trader Plus covers all US stock exchanges and the OPRA options feed.
4. **Broker API.** Companies can embed investing in their own product. Alpaca handles account opening, clearing, custody and settlement, so a small team can offer US stock trading without building a brokerage.
5. **Fractional shares and extended hours.** You can buy a slice of a share from $1 instead of a whole share. Alpaca also supports trading outside standard market hours, including overnight sessions for eligible US equities.
6. **AI agent tools.** An MCP server and a command line tool let an AI assistant read your account and, if you allow it, place orders. Paper trading is the default. Live trading needs live keys and an explicit switch.

## Use cases

1. **Testing a trading idea.** A developer runs a simple rule on paper for a month and sees whether the code works before real money is involved.
2. **Automating a regular investment.** A script buys a fixed dollar amount of an ETF each payday. Fractional shares make the amount exact.
3. **Building a personal dashboard.** A trader pulls positions and portfolio history into a private page that shows gains, losses and cash in one view.
4. **Learning how markets work.** A student places paper limit and market orders and watches how fills happen. The mistakes are free.
5. **Adding investing to an app.** A fintech startup uses the Broker API to offer US stocks while Alpaca carries the regulated brokerage work.
6. **Watching prices for alerts.** A program streams quotes for a watchlist and sends a message when a price passes a set level. The free plan streams 30 symbols.
7. **Checking an AI agent safely.** A builder connects an AI assistant with paper keys and sees exactly what it would do before any live access is granted.
8. **Rebalancing a portfolio.** A script compares ETF weights with target weights each quarter and places the small trades needed to line them up.

## Best for

1. **Developers who trade.** The API is the product, not an extra. Docs, SDKs and a paper sandbox make it quick to go from an idea to running code.
2. **Algorithmic traders on a budget.** Commission free US stock and ETF trades and free paper trading keep early costs low. The main paid cost is better market data.
3. **Fintech teams.** The Broker API gives a regulated brokerage backend without years of licensing and clearing work.
4. **Learners and testers.** A free paper account with no funding is a safe place to learn order types, APIs and basic strategy testing.

## How to use Alpaca

1. **Open a paper account first.** Sign up at the official site with an email address. You do not need to fund anything to use paper trading.
2. **Get your paper API keys.** Keys live in the web dashboard. Keep them private, store them outside your code, and never share them in a public repository.
3. **Install an SDK or call the API.** Use the Python, Go, Node or .NET SDK, or send plain HTTP requests. Start by reading your account and positions so you know the connection works.
4. **Place a small paper order.** Buy a few shares of a well known ETF in the paper account. Then read the order back and check the fill, the price and your new position.
5. **Review, then decide about live trading.** Run your strategy on paper through calm and rough market days. Only apply for a live account, fund it and swap in live keys when you understand the risks and your country is eligible.

## How to get the best results

1. **Stay on paper longer than feels needed.** A week of paper trading proves your code runs. It does not prove your strategy works. Test across earnings days, sharp falls and quiet weeks.
2. **Know which data feed you are reading.** Free Basic data is real time from IEX only, and historical data holds back the latest 15 minutes. Prices can look different from the full market. Do not judge a fast strategy on a partial feed.
3. **Add hard limits in code.** Set a maximum order size, a maximum number of orders a day and a stop rule for losses. A bug or a looping AI agent should hit your limits before it empties the account.
4. **Handle errors and partial fills.** Orders get rejected, markets close and connections drop. Log every request and response, and check the real position before sending the next order.
5. **Keep paper and live keys apart.** Use separate settings for each account and make live mode a deliberate switch. Most costly accidents come from testing with the wrong keys.

## Prompts to try

Alpaca has no chat box of its own. These prompts are for an AI coding assistant that helps you write code for the Alpaca API. Replace the bracketed parts with your own details, and keep every result on paper trading first.

1. **First paper order.** "Write Python code using the Alpaca SDK that connects to my paper account, prints my cash and positions, then places a market order for [number] shares of [ticker]. Read the keys from environment variables and explain each step." Good for a safe first test.
2. **Explain an order type.** "Explain the difference between a market order, a limit order and a stop order for a beginner. Give one example of when each order type can go wrong." Good before you automate anything.
3. **Add safety limits.** "Review this trading script and add a maximum order value of [amount], a daily order limit of [number], and a check that stops trading if the account value falls by [percent] in one day: [paste code]." Good for catching runaway code.
4. **Backtest plan.** "Help me design a simple backtest for a rule that buys [ticker] when its 20 day average crosses above its 50 day average. List the data I need, the costs I should include, and the ways the result could mislead me." Good for honest testing.

## Pros and cons

**Pros:** a clean API with official SDKs in four languages, free paper trading with no funding needed, $0 commissions on US listed stocks, ETFs and options on the retail plan, fractional shares from $1, and a Broker API that lets companies offer investing without building a brokerage. The MCP server and command line tool make it easy to test AI agents on paper first.

**Cons:** it is not an AI product, so it gives no advice and no signals. The free data feed is IEX only, and full real time data costs $99 a month, which is steep for a hobby trader. Live eligibility depends on country and product, and crypto is limited to selected regions. The web dashboard is built for developers, not for people who want charts and research in one place. Automated trading can lose money fast when code, data or an AI agent goes wrong.

## Pricing

Prices checked 14 December 2026 on official Alpaca pages. Trading itself carries no subscription. The paid item most individual traders meet is market data.

| Item | Price | What you get |
|---|---|---|
| Paper trading | $0 | Simulated account, default $100,000 balance, no funding needed |
| Basic market data | $0 | Real time IEX stock data, 30 streamed symbols, historical data with latest 15 minutes held back, 200 historical calls a minute |
| Algo Trader Plus | $99 a month | Real time data from all US stock exchanges, OPRA options feed, unlimited streamed stock symbols, 10,000 historical calls a minute |
| US stocks, ETFs and options | $0 commission | Retail plan. Regulatory fees can still apply |
| Crypto | Maker and taker fees | Fees depend on trading volume. Check the official crypto fee page |
| Broker API data tiers | From $500 a month for higher tiers | For partner platforms, with a standard tier included. Custom pricing above the listed tiers |

Alpaca also lists an Elite smart router for advanced traders with a $30,000 minimum net deposit and per share pricing. Most beginners should ignore it. Read the current fee schedule before funding a live account, because wire fees, margin interest and regulatory fees sit outside the headline $0 commission.

## Responsible use

Trading involves real risk of loss, and automation raises the speed of mistakes. Never connect an AI agent to live keys until you have watched it on paper and set hard limits. Treat API keys like bank passwords. Anyone with your live keys can trade your account.

Check eligibility before you plan around a live account. Paper accounts are open globally, but live accounts depend on country and product, and crypto is limited to selected regions. Tax rules differ by country, so take local advice. SIPC protection covers missing assets if the broker fails, not market losses, and crypto is not covered in the same way. Margin and short selling can lose more than you deposit. Options can expire worthless. This page is information, not financial advice.

## Alpaca vs alternatives

**Interactive Brokers** reaches far more countries and asset classes, and serious traders value its execution and research. Its API and setup are more complex. Alpaca is simpler and cheaper to start with for US stocks through code.

**QuantConnect** is a research and backtesting platform first, with data, a backtest engine and live trading through connected brokers. Choose it when testing strategies is the hard part. Choose Alpaca when holding the account and placing trades is the hard part.

**Robinhood** is a consumer app first, for people who want to tap and buy on a phone with no code. Alpaca suits people who want their own software in control.

### Compare at a glance

| Feature | Alpaca | Interactive Brokers | QuantConnect | Robinhood |
|---|---|---|---|---|
| Main strength | Trading API and paper trading | Global markets and asset range | Backtesting and research | Simple mobile investing |
| Free paper trading | Yes | Check official site | Check official site | Check official site |
| Paid plans from | $99 a month for full data | Check official site | Check official site | Check official site |
| Best for | Developers and algo traders | Experienced global traders | Strategy researchers | Phone first investors |
| AI at the core | No. Connect your own agent | Check official site | Check official site | Check official site |

Rival prices change often, so check each official site before you pay.

## Watch: Alpaca in action

No verified video is listed here, because video details could not be confirmed for this page. Start with the official site and docs instead: [Alpaca official site](https://alpaca.markets/). The docs explain paper trading, market data plans and the Trading API in plain steps.

## Frequently asked questions

Rendered from the frontmatter by the template. Ten questions covering the free plan, AI, assets, data limits, eligibility, paper trading, crypto fees and protection.

## Source

Facts and prices checked 14 December 2026 against official Alpaca pages and docs, including the Alpaca home page, the Elite pricing page, the market data plan docs, the paper trading docs and the AI agent tools docs. Re-check before you fund an account: https://alpaca.markets/
