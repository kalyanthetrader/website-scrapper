[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Everything about Trading Options

- [Index(0)](../../../category/trading-options/index-trading-options/index.md)
- [Introduction(3)](../../../category/trading-options/introduction-trading-options/index.md)
- [Options Strategies(11)](../../../category/trading-options/options-strategies/index.md)
- [Different Indicators of Volatility(2)](../../../category/trading-options/volatility/index.md)
- [Options Greeks(5)](../../../category/trading-options/option-greeks/index.md)
- [Revisiting the Strategies(4)](../../../category/trading-options/revisiting-the-strategies/index.md)
- [Open Interest & Option Chain(2)](../../../category/trading-options/oi-pcr/index.md)
- [Options with Technical analysis(1)](../../../category/trading-options/options-with-technical-analysis/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Butterfly Options Strategy

by **PRASHANT SHAH** -

**Butterfly**

![Butterfly Option Strategy](./images/image-43.png)

We discussed both bull and bear spread strategies. We do them when we have a strong or moderate bullish or bearish view of the market price. If we don’t have the view and we want to consider multiple scenarios, and design the strategy, we can combine the spreads.

Strategies based on a view of the market trend (bullish or bearish) are known as directional strategies. Non-directional strategies are those based on no or neutral market views. Butterfly option strategy is a non-directional strategy.

If your expectations are that the market will remain more or less near current levels, you can trade non-directional strategies.

In a normal market situation, when we expect the market to remain in a stable range, the butterfly strategy is useful. As part of this strategy, a concept of Body and Wings was created to handle the market range.

**Long** **Butterfly**

Long Butterfly strategy is designed using all three types of call options.

- ITM Call
- ATM Call
- OTM Call

If we buy one ITM Call (Higher premium) and Sell one ATM call (Lower premium), it would be like a Bull Call spread because the ITM call premium will be higher than the ATM call premium. ITM option premium will be high so it will be a net debit strategy. The payoff diagram will look like below.

![Bull Call Payoff Diagram](./images/image-44.png)

If we buy one OTM call (lower premium) and Sell one ATM call (higher premium), it would be like a Bull Put spread. ATM option premium will be high so it will be a net credit strategy. The payoff diagram will look like the one below.

![Bull Put Pay-Off Diagram](./images/image-45.png)

Profit and risk are limited in both cases.

By combining these two and trading together, we get a long butterfly strategy.

Long butterfly strategy:

- Buy 1 ITM Call
- Sell 2 ATM Calls
- Buy 1 OTM Call

ITM and OTM calls bought are wings. 2 ATM calls sold are body of the strategy.

For this strategy, all strike prices need to be of the same instrument and expiration date.

The payoff graph will look like below.

![Payoff Graph](./images/image-46.png)![Body and Wing Image](./images/image-47.png)

Let’s discuss it with an example.

Nifty is trading near 15500.

We buy one 15200 (ITM) strike price call at 373.50

We sell two 15500 (ATM) strike price calls at 174.65

We buy on 15800 (OTM) strike price call at 55.50

Total premium paid is 429 points (373.50 + 55.50). Total premium received is 349.30 (174.65 x 2). Net premium amount paid is 79.70 (429 – 349.30).

Total premium amount paid is 21450 (429 x 50)

Total premium amount received is 17465 (349.30 x 50)

Net premium amount paid is 3985 (21450 – 17465).

Total premium paid will be a maximum loss in this strategy.

Below is a payoff chart for the above strategy.

![Payoff Chart](./images/image-48.png)

The graph shows that the strategy will be profitable if it remains within a particular range, otherwise there will be a limited loss.

Let’s understand the calculation of breakeven levels and maximum profit.

See the below table that shows the P&L of each option price in the above strategy at various expiry levels.

![P&L Table](./images/image-49.png)

Below is an explanation of each column in the above table:

A = Expiry level imagined

B = Premium of 15200 Call option based on the expiry level

C = Profit and Loss of 15200 for the strategy based on expiry. We bought one lot of 15200 call options for 373.50.

D = Premium of 15500 Call option based on the expiry level

E = P&L of the 15500 for the strategy based on the expiry. We have sold two lots of 15500 Call options at 174.65

F = Premium of 15800 Call option based on the expiry level

G = P&L of the 15800 for the strategy based on the expiry. We bought one lot of 15800 call options at 55.50.

H = Total P&L in terms of points on expiry day

I = Total P&L in terms of amount on the expiry day

The table shows that the maximum loss in the strategy is the total premium paid of Rs. 3985/-.

A maximum gain of 11015 is possible if the expiry price is at the money strike price of 15500. That means above strategy will prove most beneficial if price expires near current levels itself. Hence, if you expect the market to remain in a range, this strategy is useful.

At 15500 ATM strike price, where maximum gain occurs, the P&L is 220 points.

Below is a formula to arrive at it.

Check the spread size in one direction. Here, it was 600 points (15800 - 15200) and 300 points (600 / 2) in one direction.

Spread size in a direction – total premium paid

300 – 79.80 = 220.30

Maximum profit would be 11015 (220 x 50).

Notice in the table above that the strategy remains in profit between 15400 – 15700 strike prices.

The calculation for the breakeven levels is as follows:

Add 220 points to ATM strike price to arrive at upper side breakeven and deduct from it to arrive at lower side breakeven.

15500 + 220 = 15720.

15500 – 220 = 15280.

If the market moves beyond your expectations, the wings of the strategy will limit your losses. When you anticipate range-bound markets, this strategy is very popular and useful. If the spread and premium range is high, the return on investment would be high.

This strategy is 1:2:1 because we buy 1 call of ITM and OTM option each and sell 2 calls of ATM option. People do a lot of variations of this strategy which is fine as long as you understand the payoff and breakeven points.

A risk-reward ratio of more than 1:2.5 is favourable for the strategy. This means that if the maximum loss is 1 point, the maximum profit should be more than 2.5 points.

If you have understood this strategy properly, you will find it easy to understand other types of it.

**Long Put Butterfly**

Long Put butterfly is the same butterfly strategy. The only difference is that Puts are traded instead of Calls.

The following is how we trade the Long Put Butterfly strategy.

- Buy 1 ITM Put
- Sell 2 ATM Puts
- Buy 1 OTM Put

This strategy is applicable when your market view is neutral.

In the butterfly strategy, you should have the same distance between strike prices so that your wings are fixed. Whenever the distance is not equal, this strategy is called the broken wings strategy. There will, however, be many variations on any strategy. When dealing with variations, keep the payoff in mind.

In a nutshell, Butterfly is a multi-leg strategy applicable when your market view is neutral.

Explore other important [Option Strategies](../../../category/trading-options/options-strategies/index.md) like - [Calendar Spread Options](../calendar-spread-options-strategy/index.md), [Call and Put Options Strategies](../call-and-put/index.md), [Diagonal Spread Options Strategy](../diagonal-spread/index.md), and more.

[Previous](../synthetic-options-strategy/index.md)

[Next](../iron-fly-and-iron-condor-options-strategies/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_rh2uj1.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

0 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

[Facebook](../../../index.md) [LinkedIn](../../../index.md) [WhatsApp](../../../index.md) [Twitter](../../../index.md)

Insert

Insert/edit link

Close

Enter the destination URL

URL

Link Text

Open link in a new tab

Or link to existing content

Search

_No search term specified. Showing recent items._ _Search or use up and down arrow keys to select an item._

Cancel

Copyright 2025 by Definedge. All Rights Reserved.

![Latest Updates](./images/recents.png)

Recently added/updated topics

Latest Updates

- [Affordability Patterns](../../../point-figure-chart/basic-pattern-point-figure-chart/affordability-patterns/index.md)
- [Trading Column Reversal](../../../point-figure-chart/advanced-patterns-point-figure-chart/trading-column-reversal/index.md)
- [Pullback & Disparity](../../../indicators-simplified/momentum-oscillators-indicators/pullback-disparity/index.md)
- [Alligator indicator](../../../indicators-simplified/line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../../../indicators-simplified/momentum-oscillators-indicators/rdx-indicator/index.md)

Copy link

✓

Thanks for sharing!

Find any service

[AddToAny](https://www.addtoany.com/ "Share Buttons")

[More…](index.md)

A2A

Notifications

reCAPTCHA

Recaptcha requires verification.

protected by **reCAPTCHA**