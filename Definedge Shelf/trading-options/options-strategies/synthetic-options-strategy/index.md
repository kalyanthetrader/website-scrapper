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

## Synthetic Options Strategy

by **PRASHANT SHAH** -

### **Synthetic Long**

By now, you should be familiar with how payoff graphs behave. Think about it - how does the payoff chart for buying a future contract look?

Risk is unlimited and profit is unlimited.

Below is a payoff graph of future contact for a long position.

![Synthetic Option Strategy](./images/image-50.png)

Options are dynamic instruments.

Wouldn't it be interesting if we could achieve the same kind of option graph by purchasing options?

The upside of buying a call option is unlimited. If we want unlimited downside, we need to sell Put options. Trade the ATM strike price.

This strategy is known as Synthetic long.

Buy ATM Call Option and Sell ATM Put Option is a Synthetic long option strategy.

Let’s discuss with an example.

Nifty is trading around 15410.

Let’s buy 15400 [Call Option trading](../call-and-put/index.md) at 195.55 and Sell 15400 Put Option trading at 190.

Net premium received is 5.55 (195.55 – 190).

Below is how a payoff graph would look.

![Future Contract Image](./images/image-51.png)

It is exactly like buying a future contract.

Strike price + Net premium received is the breakeven for this strategy.

15400 + 5.55 = 15405.55 would be breakeven for the above strategy.

Profits and risks are both unlimited in this strategy.

These strategies are created by combining Call, Put, and Futures or Stocks.

From a payoff perspective, you can achieve the same payoff as buying the future without actually purchasing it.

Below is a payoff for the Long Future.

![Payoff of Short Future ](./images/image-54.png)

We can achieve the same payoff by buying a Call and writing a Put. See the below image.

![Call and Writing Put Pay Off](./images/image-53.png)

Below is a payoff of Short Future

![Long Future Image](./images/image-52.png)

We can achieve the same payoff by buying a Put and writing a Call. See the below image.

![Put and Writing Call Payoff](./images/image-55.png)

This has the advantage of reducing your investment. However, some options may not be liquid enough. Check that before executing the strategy.

### **Synthetic call**

I think it would be interesting if we kept the profit potential unlimited, but limited the downside risk.

Options were basically designed as an instrument to hedge. If we want unlimited upside, we can buy stocks in the cash segment or in a future contract. To limit the downside, we can buy a Put Option of the instrument

This strategy is known as the synthetic call strategy.

###### **Synthetic Call: Buy Future and Buy Put Option**

Below is an example.

We buy Nifty future trading at 15403 and buy Nifty 15400 Put Option at 191.15.

Below is how the pay-off graph looks.

![Synthetic Call](./images/image-56.png)

Profit potential is unlimited since we have a long position in future contracts. Due to the Put option, the risk is limited.

In this case, breakeven is calculated the same way as if you were buying Put options.

Purchase price of the underlying + Premium paid

15403.40 + 191.15 = 15594.55.

Profit is unlimited above the breakeven point.

The maximum risk is limited to the put option premium paid (191.15) + the premium required to buy futures. In the above example, the premium paid is 3.40 (15403.40 – 15400).

Hence the maximum loss in the above strategy would be 194.55 (191.15 + 3.40)

Maximum loss in the above strategy would be 9728 (194.55 x 50).

The margin required in this strategy is comparatively small, which helps us limit the overnight risk associated with long future positions. This strategy is applicable when your market view is bullish.

Wonder why the name is synthetic call? This strategy does not even trade call options.

Observe the payoff graph of Synthetic call.

Synthetic call payoff is similar to buying a call, thus the name.

### **Synthetic** **Put**

Opposite of Synthetic Call is Synthetic Put. It can be applied when your market view is bearish.

Short the futures contract, your profit will be unlimited if the price moves down. Limit the risk of the price moving up by buying a call option.

###### **S** **ynthetic Put: Short Future and Buy Call Option**

Below is an example.

Short Nifty future at 15403.40. Buy 15400 Call Option at 191.95.

Below is a payoff graph.

![Synthetic Put](./images/image-57.png)

Breakeven price is = Sell price of underlying – premium paid

Breakeven price for the above strategy would be 15211 (15403.4 – 191.95).

The maximum risk is limited to the premium paid for a call option (191.95) minus the premium paid for selling a future. In this example, the premium paid is 3.40 (15403.40 – 15400).

Hence the max losing points in the above strategy would be 188.55 (191.95 – 3.40)

Max loss in the above strategy would be 9428 (188.55 x 50).

Profit is unlimited if the price falls below this level. The margin required is relatively less hence returns on investment are good.

This strategy can be applied when your market view is bearish.

Observe the payoff graph of Synthetic put. It is similar to buying a put, hence the name synthetic put.

### **Covered** **Call**

If you are holding stocks of an instrument and wish to protect your positions, you can write calls instead of buying the put option.

Covered call is a common strategy used by many investors. By using the strategy, investors can reduce the cost of holding shares over time.

In the covered call strategy, out-of-the-money calls are sold against the shares held.

### **Covered Call: Buy the underlying in the future or cash and write an OTM Call Option**

This is done by investors to continue accumulating premiums received by selling the options and reduce their investment costs.

To execute a covered call strategy, select stocks you are very bullish on and want to hold them for a long period of time. It must be in the derivatives segment and have enough liquidity.

Large cap and low beta stocks such as HDFC, TCS, ITC etc are examples. High beta midcap stocks should be avoided.

Buy shares equivalent to the number of stocks in the lot size of the F&O contract. Alternatively, you can also buy a future contract for the stock.

The task is to extract at least 1% premium every month. The strategy is useful when it is performed on a portfolio of stocks instead of a single stock.

Generally, selling a 30 Delta call option before 30 - 40 days of expiration is an ideal strike for a covered call strategy. It yields about 1.5% to 2% premium as a percentage of the spot price. We will soon discuss Delta and Greeks in more detail.

Below is an example of ITC.

We buy ITC Future at 288.80 and sell 297.50 Call Option (30 Delta) at 2.85.

Below is a payoff graph.

![Covered Call ](./images/image-58.png)

Lot size of ITC is 3200. We have received a premium of 9120 (2.85 x 3200).

When compared to buying shares in the cash segment, the total investment is lower.

In case a call option becomes ITM at any point in time, exit the entire position, i.e. stocks and options, with a profit. You can roll out the call option by moving it to the next expiry at the same or higher strike price.

The downside of this strategy is that the upside investment is capped if the stock is very bullish. If the stock goes above the call strike price we sold, then we have to exit the strategy. Our long future or stock will not benefit if the stock continues to move up since we will be losing because of the call written.

A covered call strategy can be very effective if you have knowledge of the stock's range, some chart studies for support and resistance or a breakout of the stock.

Additionally, you can calculate the beta of the total portfolio and write a Nifty call. Another possibility is to perform covered call strategies regularly on Nifty and Bank Nifty by buying their futures and writing OTM calls against your portfolio of shares.

Look at the payoff graph of a covered call strategy; it is the same as selling a put.

To summarise,

- Synthetic call option strategies involve buying the underlying and buying put options for protection. Execute it when the view is bullish, but you wish to limit the downside against an unfavourable move to the downside.
- The strategy of shorting a future contract and buying a call option for protection is known as synthetic put options. Execute it when the view is bearish but you want to protect yourself against a sudden upside move.
- Buying the underlying and writing OTM call options is a Covered call strategy. It is a sort of income strategy for your portfolio.

**Below are the similarities between the two payoff graphs:**

- Buy Call + Short Put = Long Future
- Short Call + Buy Put = Short Future
- Long Future + Long Put (Synthetic Call) = Long Call
- Short Future + Long Call (Synthetic Put) = Long Put
- Long Future + Short Call (Covered Call) = Short Put
- Short Future + Short Put = Short Call

Understand and practice the above combinations. It will give you a thorough understanding of options strategies.

[Previous](../ratio-spreads-strip-strap-options-strategies/index.md)

[Next](../butterfly-options-strategy/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_s5b0q0.jpg)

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