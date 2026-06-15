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

## Iron Fly and Iron Condor Options Strategies

by **PRASHANT SHAH** -

**Iron Fly**

In the same way as butterfly options, iron fly options and iron condor options are multi-leg options.

In the butterfly, we discussed a strategy involving three strike price options. In the iron fly and iron condor, there are four strike price options.

Iron fly is also a non-directional strategy that should be executed if your market view is neutral.

![Iron Fly Strategy](./images/image-37.png)

The iron fly is a multi-leg strategy with below action.

- Buy one OTM put
- Sell one ATM put
- Sell one ATM call
- Buy one OTM Call

All positions have the same underlying and expiry date.

The OTM put option will protect the position against significant downside moves in the underlying. Same way, the OTM call option will protect the position against significant upside in the underlying.

Therefore, Iron Fly is a strategy to protect short straddle positions against significant downside or upside.

Let’s discuss with an example.

Nifty is trading near 15850.

We sell ATM straddle by selling one 15850 ATM Call option trading at 320.05 along with one 15850 ATM Put option trading at 343.

For protection, we buy one 16200 OTM call option trading at 165 and buy one 15500 OTM put option trading at 204.60.

It is a net credit strategy because we sold ATM options with higher premiums than OTM options.

Total premium received: (320.05 + 343) – (165 + 204.60) = 293.45

Total premium amount received = 14672.5 (293.45 x 50).

It is a net credit strategy, hence the maximum profit received is the premium received of 14672.

Below is a payoff graph.

![Payoff Graph](./images/image-38.png)

See below table that shows the P&L of above strategy at various expiry levels.

![](./images/image-5-1024x563.png)

Column A shows the imagined expiry level. The P&L on expiry of each option leg is shown for your observation. Column K is the final P&L amount on expiry day for the given expiry level.

Observe that the maximum profit is 14673 as per our calculation. This will occur if expiry happens to be at the straddle level of 15850 at which we have written the options.

Maximum loss is 56.55 points or Rs. 2828 /-. It is the total premium occurred minus the premium received. To know the total P&L at expiry, we should calculate the width of the spread on one side. Width of one side would be half of the overall width of the spread i.e. difference between lower strike price and higher strike price in the spread. Lower strike price is 15500 and higher strike price is 16200 in the strategy.

The width of one side would be (16200 – 15500) / 2 = 350.

The formula for maximum loss is width – premium received.

350 – 293.45 = 56.55.

The maximum loss occurs above 15900 and below 15600 in the above table.

Calculation for breakeven is as follows:

- Short put strike minus net credit received on the downside
- Short call strike plus the net credit received on the upside

So, Iron Fly is basically an extension of the short straddle strategy. When we believe the market will remain in a range, we trade short straddles. There is a risk of sudden expansion and a market that expands beyond expectations. Purchasing OTM strangles in order to protect straddles from that risk of unexpected expansion creates an Iron Fly strategy. Thus, Iron Fly is a short straddle strategy hedged by a long strangle strategy. It is a combination of a Bull Put spread and a Bear Call spread with the same short strike. It's a neutral strategy in which both profit and risk are defined.

A strategy in which the wings of an Iron fly are not the same size is called a broken wings Iron fly strategy. Any variation in a strategy makes it another strategy. The key is to focus on the concept.

The payoff tent of the Iron fly strategy is sharp. There is a way to increase the width of the tent. Let’s discuss that.

**Iron Condor**

We can also do a variation on the Iron Fly strategy by selling OTM options strangle instead of straddle. It will increase the width of the tent. It becomes the Iron Condor strategy.

![Iron Condor Strategy](./images/image-40.png)

Iron Condor is a multi-leg strategy involving below action.

- Buy one OTM put
- Sell one OTM call
- Sell one OTM put
- Buy one OTM Call

Selling one OTM call and one OTM put is a short strangle strategy. It is executed when the market is expected to move in a range. If the market moves beyond your expectations, the risk is unlimited. To control that, OTM strangles are bought. The strategy should be executed when your market view is that the price will remain in a range. It is an extension of the short strangle strategy.

The strategy we discussed for Iron Fly can be converted to Iron Condor.

We sell one 16000 OTM Call option trading at 248 and sell one 15700 OTM Put option trading at 275.

For protection, we buy one 16200 OTM call option trading at 165 and buy one 15500 OTM put option trading at 204.60.

It is a net credit strategy but we have reduced the amount received.

Total premium received: (248 + 275) – (165 + 204.60) = 153.40

Total premium amount received = 7670 (153.40 x 50).

Hence, the maximum profit received is the premium received of 7670.

![Increased Width Tent Image](./images/image-41.png)

Since we compromised on the net credit received, we have increased the width of the tent.

As a result, it has become a near-money short strangle hedged with an OTM long strangle.

Hence, Iron Fly is a short straddle hedged with a OTM long strangle. Iron Condor is a near-money short strangle hedged with OTM long strangle.

Both strategies are risk-defined with limited profit potential up to the amount collected as net credit by selling put and call spreads.

Iron Condor and Iron Fly strategies will benefit when the market remains stable or sideways, or if volatility decreases.

They are income strategies. It can be a high- to medium-probability strategy (60%-80% POP) depending on the strikes chosen. In Iron Condor, however, a higher POP also carries a greater risk of losing more than you make. Normally a straddle has a POP of around 50%, but here because we are buying OTM protection the POP can be between 40% – 50%.

Thus, Iron fly and Iron condor address the limitations of short straddle and short strangle in terms of payoff chart.

See the below image.

![Iron Fly & Condor limitations](./images/image-42.png)

Short straddle payoff tent is sharp, the protection added to deal with that becomes iron fly strategy. Short strangle payoff tent has a wide width, the protection added to deal with that becomes Iron condor.

Iron Fly and Iron Condor strategies can also be initiated with weekly expiry options.

If you are trading monthly options, 30-40 days prior to expiry would be an ideal time to initiate this strategy.

If you are trading weekly options, 10 days prior to the expiry of the front-weekly option would be a decent entry period. For the next expiration, you may also do it near the closing time of Thursday of the current expiration.

You can keep the target of 50% of the initial maximum profit for exit. Same way, you can follow 50% of the initial maximum loss as a stop-loss. With the above rules, P&L is around 10% - 20% of the capital employed in these strategies. If that level is reached, exit the strategy. If none of the above hits, exit the strategy on Friday or Monday before the expiry date.

[Previous](../butterfly-options-strategy/index.md)

[Next](../calendar-spread-options-strategy/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_g3wbvh.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

1 Comment

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![ABDULLA SUHAIR](./images/img_0bs9rm.jpg)

Member

ABDULLA SUHAIR

1 year ago

so sir in the i.e of iron condor is the cmp @15850 right?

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