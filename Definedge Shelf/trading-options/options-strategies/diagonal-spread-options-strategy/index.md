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

## Diagonal Spread Options Strategy

by **PRASHANT SHAH** -

When we choose different strike prices in a calendar spread instead of ATM, it becomes a diagonal spread.

In a standard diagonal spread, the front-month OTM or far OTM option strike is sold instead of ATM and the back-month ITM or ATM option strike is bought.

Diagonal spreads are called ‘Diagonal’ because they are a combination of Vertical spreads and Horizontal spreads (Calendar spread).

Vertical spread + Horizontal (Calendar) spread = Diagonal spread

In case of vertical spread, we buy ATM strike price option and sell OTM strike price option of front-month. Calendar spreads are created by selling ATM strike price options of the front month and buying the same strike price options of the back month.

Let’s assume July is a front-month and August is a back-month. Nifty is trading near 15750.

See the below image.

![Spread Strategy Image](./images/image-26.png)

In a vertical spread, we will buy 15750 (ATM) and sell 16000 (OTM) of the front month (July). We’ll buy 15750 (ATM) of back-month (August) and sell 15750 (ATM) of front-month (July) for a calendar spread.

For the diagonal spread, we’ll sell front-month (July) OTM (16000) and buy back-month (August) ATM (15750).

**Diagonal spread = Sell front-month OTM Call option and buy back-month ATM Call option**

Below is an example.

Let’s see the payoff graph for the above example only. Nifty is trading near 15840. July is a front-month and August is a back-month.

We sell July month 16400 CE (front-month OTM) trading at 108.90 and buy August month 15850 CE (back-month ATM) trading at 494.45.

It is a debit spread strategy.

Total premium paid: 385.55 (494.45 – 108.90)

Total premium amount paid: 19277.50 (385.55 x 50).

Hence, the maximum loss would be 19277.50.

As in the case of a calendar spread, the maximum profit and breakeven levels are difficult to define. They are dynamic and are dependent on volatility. Same is the case with diagonal spreads.

Below is a payoff graph of the above strategy.

![Diagonal Spread Image](./images/image-27.png)

Even weekly options can be used instead of monthly.

Margin requirements are low and the risk is defined. That makes it an income strategy.

In fact, it is in a way a variation of the covered call strategy hence it is also known as the poor man’s covered call strategy.

Have a look at the below profile of a Covered call strategy.

![](./images/covered-call-1-1024x319.png)

Nifty is trading near 15800 in July. Back-month (August) Future is bought and Front-month (July) 16200 CE is sold. Have a look at the margin requirement and the profile. Profit is limited and risk is undefined.

Here is an image of a diagonal spread instead of a covered call during the same period.

![Diagonal Spread VS Covered Call](./images/image-29.png)

Sold front-month (July) OTM 16200 strike price call option and bought back-month (August) deep ITM 15000 strike price call option.

The margin requirement is reduced, so the return on investment is comparatively better. Both risk and profit are defined.

**Di** **agonal** **Put** **spread**

Diagonal Put spread is the same as Diagonal Call spread. In a diagonal put spread, we trade Put instead of Call.

**Diagonal Put spread: Sell front-month OTM Put option and buy back-month ITM Put option.**

Below is an example.

Nifty is trading near 15860 in the month of July. Our trades are short a front-month (July) 15500 OTM PE trading at 204.60 and buying a back-month (August) 16200 ITM put trading at 654.

It is a debit strategy.

Total premium paid: 449.40 (654 – 204.60)

Total premium amount paid: 22470 (449.40 x 50).

It’s a debit strategy, which means that the maximum loss is 22470, the total premium paid.

Below is a payoff graph for the strategy.

![Diagonal Put Spread Image](./images/image-30.png)

The margin requirement is less in the case of diagonal spreads. Diagonal spreads also get benefitted when volatility increases.

The diagonal spread is a somewhat advanced strategy. A number of variations of diagonal spreads exist depending on the strikes chosen to place the trade. The only requirement in case of Diagonal spreads is that there is a long position in back-month expiry and a short position in front-month expiry.

When you are bullish, trade diagonal call spreads and when you are bearish, trade diagonal put spreads.

When you are more bullish, call diagonal spreads should be preferred over call calendar spreads. When you are more bearish, put diagonal spreads should be preferred over put calendar spreads.

When the underlying moves in the direction of the spread, diagonal spreads benefit. They also get benefitted when volatility increases. They suffer when the underlying moves in the opposite direction or volatility decreases.

Like calendar spreads, if you are trading monthly options, 30-40 days prior to front-month option expiry would be an ideal time to initiate the diagonal spread strategy.

If you are trading weekly options, 10 days prior to the expiry of the front-weekly option would be a decent entry period.

It is possible to set a target of 50% of the initial maximum profit for booking profit and 50% of the initial maximum loss for setting a stop-loss. If one of these levels is hit, exit the strategy. If none of the above hits, exit the strategy on Friday or Monday before expiry.

When your view is bullish, you can trade the following types of Diagonal spreads:

- Short front-month lower strike price call (ITM) and long back-month higher strike price call (OTM)
- Long front-month lower strike price put (OTM) and short back-month higher strike price put (ITM)

**Double Diagonal Spreads**

How about combining the Diagonal call spread and Diagonal put spread discussed above?

It is known as a Double Diagonal spread. When markets are rangebound and volatility is expected to increase, this strategy makes sense.

Below is an example.

Nifty is trading near 15840 in the month of July.

Let’s create a diagonal call and diagonal put spread.

Diagonal Call spread: Sold front-month (July) OTM 16400 Call Option trading at 108.90. Bought back-month (August) ATM 15850 Call Option trading at 494.45.

Diagonal Put spread: Sold front-month (July) OTM 15500 Put Option trading at 204.60. Bought back-month (August) ITM 16200 Put Option trading at 654.

Below is the payoff.

![Double Diagonal Spread Image](./images/image-31.png)

A double diagonal spread may be bought for a debit or sold for a credit based on the strike selections for the put and call diagonal spreads.

There is a hall in the tent of the payoff graph in the case of double diagonal spreads. It is known as Death Valley.

![Death Valley Image](./images/image-32.png)

Even weekly options can be used for executing double diagonal spreads.

It can be described as an advanced option strategy. There are several variations of diagonal spreads depending on the strike chosen to place the trade.

It should be executed when the markets are range bound. The strategy will be successful if the market stays within the range of short strikes. If volatility increases, you will benefit from the strategy. The strategy will suffer if the underlying moves in one direction or volatility reduces.

The rules for entry, target, and stop-loss are the same as for diagonal spreads.

**Notes:**

We have discussed major options strategies. The investor applies them based on his or her view of the market. Although you may predict the market will remain in a range, it is still a view that requires some basis. Whether volatility will increase or decrease, if there is a strong trend in the market or if there is some exhaustion - all of this needs logic. Let’s discuss some tools and techniques to form a view of market trends, strength, and volatility.

There are many strategies and tons of variations. Understand the impact on payoff chart analysis and Greeks.

Payoff charts are shown assuming prices at expiry. Often, people do not wait until the expiration date. They exit when their strategy is profitable and market conditions are changing.

I used Nifty as an example to discuss strategies. The same concepts apply to other derivative instruments as well.

Mentioning again as a caution, returns on margin deployed are at a strategy level. It has nothing to do with returns on a portfolio level. You need to keep room for cash and MTM. You can’t deploy all your capital in one strategy. Hence, returns shown or displayed on span margin are wrong and misleading.

Even in futures, the position size should be determined based on the contract value, not the span margin or the lot size. P&L is calculated based on the contract value.

[Previous](../calendar-spread-options-strategy/index.md)

[Next](../../options-with-technical-analysis/test-post-trading-options/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_hfwd5r.jpg)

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