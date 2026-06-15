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

## Volatility Skew

by **PRASHANT SHAH** -

There is an interesting concept called Volatility smile.

**Volatility Smile**

We have discussed the fact that all option strike prices will have different IVs. The IV of an index or stock is derived from the underlying IVs of the put and call options of various strike prices of the underlying stock or index.

High IV shows that options are expensive and low IV shows they are comparatively cheap.

When we plot the chart of various IV of Options, the curve looks like a smile. It is known as a volatility smile.

![](./images/image-124.png)

The chart shows that ITM and OTM strike prices are relatively expensive compared to ATM strike price options. The IVs of ITM Calls, OTM Puts, OTM Calls and ITM Puts are relatively higher than the ATM Call and Puts.

A Volatility Smile chart assumes that equidistant strike prices of Calls and Puts will have the same IVs and when we plot them on the chart we will have this smiley curve.

The demand for calls and puts at equidistant strike prices is assumed to be the same.

But practically, things can differ.

**Volatility Skew**

When there is an imbalance in the IVs of OTM puts and OTM Calls, it is known as volatility skew.

The demand for put option compared to call option can differ.

Let’s consider only OTM Calls and OTM Puts for better understanding. Also. ITM Options would have liquidity issues.

![](./images/image-125.png)

If the IVs of equidistant OTM Calls are higher than equidistant OTM Put options, then volatility is skewed towards the upside. This indicates that there is a higher demand for the calls.

When the IVs or demand for equidistant calls or puts differ, it results in a volatility skew. The chart will not look like a smile. It will be skewed on one side.

There are two types of volatility skew: Reverse skew and Forward skew.

When OTM Puts are more expensive than the equidistant OTM Calls, it is known as Reverse Volatility skew.

When OTM Calls are more expensive than the equidistant OTM Puts, it is known as a Forward Volatility skew.

![](./images/image-126.png)

Therefore, when demand for calls is higher than the puts, the IVs for calls are higher than the puts - it is a forward skew. When demand for Puts is higher than the calls, the IVs of puts are higher than the calls - it is a reverse skew.

Forward skew is bullish and Reverse skew is bearish.

There are some reasons why this happens:

Options traders, investors, and market participants are typically long on the underlying stocks by default. To hedge their portfolios and protect them from risk, they buy put options. Hence the demand for put options would be higher than the call option in such cases. Similarly, many investors use the covered call strategy to earn premiums in range-bound market scenarios. They sell OTM calls in such cases which results in increasing supply for Call options.

Another reason is that markets are bearish for some reasons and there is more demand for puts. These factors can make the put more expensive than calls. Similarly, when markets are very bullish and in strong trends, the demand for calls can be higher than the puts.

So, when a stock is extremely bullish due to an event, news or any other reason, there will be more demand for calls than puts which makes calls more expensive than puts. There will be a forward volatility skew.

Opstra has a table to display the volatility skew of all instruments.

![](./images/image-127.png)

It measures the 25 delta equidistant calls and puts of the instruments to calculate the volatility skew. We will discuss the concept of Delta in the next chapter.

When the volatility skew reading is positive, that means there is a reverse skew. The put options are more expensive than the call options. When there is a negative reading, it means there is a forward skew. The call options are more expensive than the put options.

For example, the Vol skew table shows below scrips.

![](./images/image-128.png)

Axis bank is positive number that shows reverse skew and Idea is a negative number that shows forward skew.

Below is a option chain of Axis bank.

![](./images/image-129.png)

See the IVs marked. The OTM Put IVs are more expensive than the OTM Call option IVs. It’s a reverse skew.

Below is a Option chain table of Idea.

![](./images/image-130.png)

OTM Call Option IVs are more expensive than OTM Put Option IVs. It’s a forward skew.

This way, you can sort the Volatility skew column and identify stocks where there is a reverse skew or a forward skew. Volatility skew indicates the direction in which market participants expect opportunities to develop. Forward skew is bullish, and reverse skew is bearish.

Due to the hedging factor we discussed above, you will always see a positive reading on the Nifty index. Thus, there will usually be a reverse skew in the Nifty.

There are certain options strategies that are more favorable to execute when there is a volatility skew.

For example, Call Ratio spreads are more favorable when there is a forward skew because call options are more expensive than put options. The debit call spreads will be cheaper than the put spreads in such a case.

Similarly, Put Ratio spreads are more favorable when there is a reverse skew because put options are more expensive. The debit put spreads will be cheaper than the call spreads in such a case.

Ratio spreads and Jade Lizards are favorable strategies in stocks when there is a volatility skew.

[Previous](../volatility-iv-hv-definedge-securities-shelf/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_frknch.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

3 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![PRAVIN KHETAN](./images/img_9gduhn.jpg)

Member

PRAVIN KHETAN

2 years ago

Perfectly, explained. Very helpful

1

Reply

![PRASHANT SHAH](./images/img_k1z933.jpg)

Author

PRASHANT SHAH

2 years ago

Reply to
[PRAVIN KHETAN](index.md)

Thank you. I am happy to know you found it informative.

Regards,

Prashant

0

Reply

![ATUL SHARMA](./images/img_qw6c3l.jpg)

Member

ATUL SHARMA

2 years ago

Can we assume that when there is a reverse skew in any stock then put writers are active and we can go for long calls according to price action?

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