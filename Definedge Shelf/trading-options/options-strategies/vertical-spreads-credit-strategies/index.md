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

## Vertical Spreads – Credit Strategies

by **PRASHANT SHAH** -

### **Bear Call spread - Credit**

When you have a semi-bullish (not very bullish) or semi-bearish (not very bearish) market, debit call spreads are effective. The strategies are net debit, which means in the event of time decay, you lose the option value (premium).

The opposite of a bull call spread is a bear call spread.

Instead of buying ITM call options, we sell them. Instead of selling OTM options, we buy them.

###### **Bear Call Spread: Sell ITM Call and Buy OTM Call**

Let’s discuss it with an example.

Let’s say Nifty is trading around 15270.

We sell ITM Call option of 15000 strike price trading at 464.40. We buy OTM Call option of 15500 strike price trading at 178.50

Spread size = 500 (15500 – 15000)

Net premium received = 285.90 (464.40 – 178.50)

Net premium amount received = 14295.

This is a credit spread. Maximum profit would be the premium that we received.

Study the table below to understand the P&L in various scenarios during expiry.

![](./images/image-1.png)

Maximum profit would be the total premium received Rs. 14295/-.

Maximum loss is the difference between the spread size and the premium received.

Spread size – premium received = Max loss

500 – 285.90 = 214.10

Therefore, the maximum loss in the above strategy is 10705 (214.10 x 50).

Based on the above table, it can be seen that the strategy begins to lose above 15200.

The formula for the break-even calculation is: Lower strike price + Net premium received.

15285 (15000 + 285) would be the breakeven price. Strategy will start losing above that.

Below is the payoff graph.

![Reverse Bull Call Spread](./images/image-61.png)

The shape of the payoff graph is the reverse of a bull call spread.

Unlike debit spread, we receive premium in credit bull call spread. Ensure that the maximum profit to loss ratio is more than 1.5x while trading the strategy. 2x is even better.

A small variation can change the nature and payoff of the strategy. This strategy may also yield unlimited profits with a variation if you anticipate significant upside in the underlying asset.

We initiated the above strategy and received the premium. We have protected the downside by selling the ITM call in the above strategy. But profit is capped at a higher level since the call premium we bought was comparatively low. We want a maximum profit potential strategy because of the view that Nifty can move much higher.

Just a small change in strategy can make that possible.

Instead of buying one OTM call option, let’s buy two OTM call options in the above strategy.

What will happen now:

Premium received = 464.40

Premium paid = 357 (178.50 x 2)

Net premium received = 107.4 (464.40 – 357)

Net premium amount received = 5370 (107.40 x 50).

The formula for maximum loss is the same (spread size – net premium received).

500 – 107.40 = 392.60

Therefore, the maximum loss would be 19630 (50 x 392.60).

See the below table.

![](./images/image-2.png)

Maximum loss is 19630 if Nifty expires at 15500.

Is the maximum profit only up to the total premium received here?

No.

See the full table below.

![](./images/image-4.png)

As soon as Nifty moves above 15892, profits will begin to rise, and the potential is unlimited. Because the OTM Call premium that we bought will start outperforming the ITM Call premium that we have sold. Because we bought two lots of OTM Call and sold one lot of ITM Call.

Why 15892?

The strategy will begin making profits when the premium we bought overtakes the premium we sold. There is a maximum loss of 392 points, after which the strategy will begin to generate profits. This maximum profit added to the higher strike price (OTM) is the higher side breakeven.

15500 + 392 = 15892.

Same way, on the lower side it will make maximum profit of 5370 (Net premium amount received) below 15108.

15500 – 392 = 15108.

So, there are two breakeven points for this strategy.

See the payoff graph for this strategy below:

![Two Breakeven Point](./images/image-64.png)

The investment in this strategy is also relatively low.

Software performs all these calculations but you must attempt them yourself at least once. It will help you to use the software in a better way and execute these strategies successfully.

Observe the payoff graph. The right-side rising graph indicates that profit potential is unlimited. There is a dip below which shows the period of maximum loss. The horizontal line shows the maximum profit range. It’s a wise strategy when your view is very bullish and you want to limit your downside.

It gives unlimited profit if market moves up, limited profit if market moves down and limited loss if market stays in a range.

This strategy is known as the Bull Call Ratio spread.

Sometimes the options jargon can be confusing and make things sound unnecessarily complicated when they are not. Names are fine, but you must understand the payoff graph logic and apply strategies. In later chapters, we will also discuss using Greeks for these strategies.

This strategy is effective when near ITM and OTM strike prices are used. But before executing, you should check the graph and breakeven levels -- if they support your bullish view, this would be an effective strategy to implement.

You can buy more OTM calls but the maximum loss and breakeven points will increase in that case. Generally, it should be in the ratio of 2:1. For 1 ITM Option sold, 2 OTM options should be bought, for 2 ITM Options sold, 4 OTM Options should be purchased, and so on.

**Bull Put spread - Credit**

The opposite of a bear call spread is a bull put spread. Instead of Calls, we do the same thing with Puts.

###### **Bull Put Spread: Sell ITM Put and Buy OTM Put**

See the below example.

Nifty is trading near 15290.

We sell ITM 15500 PE strike price option trading at 385.75. We buy 15000 PE strike price option trading at 170.

Spread size = 500 (15500 – 15000)

Net premium received = 215.75 (385.75 – 170)

Net premium amount received = 10787.50 (215.70 x 50)

Maximum profit is capped at the net premium amount received.

The spread size minus the premium received is the maximum loss that will occur.

500 – 215.75 = 284.25 is the maximum points that we will lose in the strategy. Therefore, the maximum loss amount would be 14212 (284.25 x 50).

Breakeven price would be: Lower strike price + Net premium received.

15000 + 285 = 15285.

See below the pay-off graph:

![Bull Put Spread Credit](./images/image-65.png)

If you notice, the pay-off graph of Credit put spread is the same as Debit call spread.

In this strategy the maximum loss is more than the maximum gain, therefore it is not advisable.

If your view is very bearish, we can use the same trick here and change the strategy from max profit limitation to max unlimited profit potential.

Let’s buy two OTM PE options instead of one in the above strategy.

Premium received = 385.75

Premium paid = 340 (170 x 2)

Net premium received = 45.75 (385.75 – 340)

Net premium amount received = 2287.50 (45.75 x 50)

Maximum loss = Spread size – Net premium amount received

454.25 = 500 – 45.75

Therefore, the maximum loss in this strategy is 22712.50 (454.25 x 50).

There are two breakeven points for this strategy.

After the maximum loss of 454 points, the strategy will start making money. This maximum profit deducted from the lower strike price (OTM) is the lower side breakeven.

15000 – 454 = 14546.

Beyond this, the strategy will start generating more profit.

In the same way, there will be a maximum profit of 2287.50 (Net premium received) above 15454.

15000 + 454 = 15454.

See the pay-off graph for this strategy below:

![Bear Put Ratio Spread Strategy](./images/image-66.png)

The strategy is favourable if your view is bearish.

The left-hand upward line indicates unlimited profit if the price falls. Right side horizontal line depicts maximum profit. The dip area below the zero line shows the maximum loss possible.

This strategy is known as the Bear Put Ratio Spread.

The strategy provides unlimited profits if the market is down, limited profits if the market is up, and limited losses if the market is range bound.

**Vertical Spread payoff charts**

We discussed spreads in this chapter.

The payoff diagram for vertical spreads shows limited profit and limited loss.

![Ratio Spread Payoff Diagram](./images/image-67.png)

Spreads have horizontal lines on the chart.

- Debit call spread is a bullish strategy also known as Debit bull call spread
- Debit Put spread is a bearish strategy also known as Debit bear put spread
- Credit Call spread is a bearish strategy also known as Credit bear call spread
- Credit Put spread is a bullish strategy also known as Credit bull put spread

Basically, when we purchase the debit spread, the strategy is to buy the strike price with a higher premium and sell the strike price having a lower premium. We trade the credit spread by selling the strike price with a higher premium and buying the strike price with a lower premium. This strike price might change based on the view of the trader.

Below is a summary.

![Strategy Summary Table](./images/image-68.png)

When your outlook is bullish, you can trade bull call spreads or bull put spreads. Bull call spread is a debit strategy whereas bull put spread is a credit strategy. Bull put spread has a limited profit but a higher hit ratio. The reward for a bull call spread is higher, but the hit rate is lower.

When spreads are narrow, credit spread strategies can be rewarding.

Ratio spreads are different. Let's discuss them.

[Previous](../vertical-spreads-debit-strategies/index.md)

[Next](../ratio-spreads-strip-strap-options-strategies/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_6bbzgm.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

2 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![ASHISH ANIL SHAH](./images/img_t3pyoe.jpg)

Member

ASHISH ANIL SHAH

2 years ago

SIR MORE NARROW WILL BE THE SPREAD LESS WILL BE THE LOSS BUT SPREAD WILL DEPEND UPON THE STRIKE PRICE WE SELECT AND STRIKE PRICE WILL BE SELECTED ON BASE OF PREMIUM. IF IN SELECTING THE PREMIUM SPREAD GETS BIGGER SHOULD WE AVOID OR SHOULD GO WITH TRADE?

0

Reply

![PRASHANT SHAH](./images/img_432x6w.jpg)

Author

PRASHANT SHAH

2 years ago

Reply to
[ASHISH ANIL SHAH](index.md)

It also depends on the trend and volatility. Check your breakeven points and payoff when the spread is wide before taking the trade.

Regards,

Prashant

0

Reply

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