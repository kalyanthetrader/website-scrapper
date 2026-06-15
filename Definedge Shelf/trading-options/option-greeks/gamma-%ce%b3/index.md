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

## Gamma in Option Greeks (γ)

by **PRASHANT SHAH** -

We discussed Dora Nifty and her children's participation in a race. Let’s continue with that example.

![](./images/image-242.png)

They ran a second phase of the race.

The Dora Nifty moves from 100 to 200.

![](./images/image-243.png)

But other kids could not run at the same speed.

![](./images/image-244.png)

The second kid jumped from 50 to 120. He took an energy drink, and he ran faster. Earlier, he was 50%; now he is 60%.

The third kid went from 30 to 60. This guy is consistent. He remains at 30%.

We talked about how the Delta of an option changes based on the moneyness of the option. The change in Delta is known as Gamma.

Gamma is the second derivative. It is calculated based on Delta.

Gamma measures how much the delta will change if the underlying price changes by 1 point.

Let's say you bought an OTM call option of a stock. The delta was 30%, so it was expected that the option would move by 30% for every change in price. Price shot up significantly and it became an ATM call. Delta has now exceeded 50, so the option is increasing by more points than before. This change in delta was caused by a sudden strong jump in price. This change in delta based on a change in the underlying price is shown by Gamma Greek.

When the underlying price moves, a particular option strike becomes either in-the-money or out-of-the-money, changing the delta of the option. Gamma shows the rate of change in delta.

Unlike delta, Gamma will be positive for both Calls and Puts and there is no limit such as till 100 or -100 for Gamma. Theoretically, there is no upper limit for Gamma.

Let’s say Nifty is at 15000. The 15000 CE strike price will have a delta of 50 since it is an ATM option. If the Gamma of that strike is 0.05%, for every 1-point change in Nifty, the delta of 15000 strike price becomes 50.05 (50 + 0.05).

Calculate what will be the delta for a 100-point move in that case?

0.05% x 100 = 5 (Gamma x price change in the underlying)

50 + 5 = 55 (Previous delta + change in delta)

Therefore, the delta will be 55 for a 100-point move.

![](./images/image-245.png)

If you think about it, the change in delta affects the option strike price. In the above case, the 15000 CE option had a delta of 50 hence it will increase by 50% for a 1-point move in Nifty. After a 100-point move, it will increase by 55% for every 1-point move in Nifty because the new delta is 55.

Same way, if Nifty moves down by 100-points the delta of current options strike price will decrease.

Gamma shows us this change in delta hence it is an important Greek.

As the underlying moves up, the delta of call options changes faster. When the underlying moves downward, the change in the delta of call options is slower.

Since put options have a negative delta, when the underlying moves up, the delta of the put option decreases by the amount of Gamma of the option for every 1-point change in the underlying price. If the underlying price increases, and the put option goes out of the money, the delta will decrease. If the underlying price moves down, the delta of the put option increases. If it becomes at-the-money the delta of the put option will increase to 50.

The delta with ITM options close to 100 (Deep ITM) and delta with OTM options close to zero (Far OTM) change their value at a very slow rate with respect to underlying price changes. But ATM options have a higher sensitivity to even a small change in the underlying price because their delta changes fast. Hence, ITM and OTM options have a lower gamma while ATM options have a higher gamma.

Gamma is highest when the strike price of the option is at-the-money. The delta of ATM options will be near 50. With a change in price, it can easily become ITM or OTM. Even a small change in price can cause a significant change in the delta of ATM options.

![](./images/gamma-cahrt.png)

When the strike price is far OTM, the delta is low and changes in the underlying will not result in significant changes in delta. Usually, in ITM options, the delta is close to 1 or -1, requiring a dramatic change in price to change the delta significantly. Therefore, ATM options have the highest Gamma.

Check Gamma for ITM, ATM and OTM options in the below option chain table.

![](./images/image-247.png)

**Time and Volatility**

Gamma is a derivative of delta. Delta is not constant. It changes at a different rate in response to the underlying price change. Gamma is also not constant. Moneyness, time to expiration, and volatility of the option all affect the gamma of the options

As expiry approaches, the Gamma of OTM and ITM options loses value and the Gamma of ATM options is the highest.

Simply put, when expiry approaches, there is a high likelihood of ITM and OTM options expiring as ITM and OTM. Thus, they have a low gamma. There is more uncertainty about ATM options. As a result, ATM options have higher Gamma. Thus, as the expiration of the options nears, the gamma of ITM and OTM options decreases while the gamma of ATM options increases.

Even volatility affects Gamma. When volatility reduces, ATM Gamma increases and ITM, OTM Gamma falls. It’s more of a normal situation. If Volatility is very high, Gamma of ATM reduces & ITM, OTM Gamma increases. Due to the volatility of the prices, there is a strong movement in ITM and OTM options.

Under normal conditions, ATM strikes have the highest gamma, and OTM and ITM options have the lowest gamma. But when volatility increases, it results in a decrease in the gamma of ATM strikes and an increase in the gamma of OTM & ITM strikes.

In other words, ATM Gamma is highest and it increases with passing time or reduction in volatility.

**Gamma value**

Gamma value is always positive and theoretically there is no upper limit.

All options have positive Gamma. If you have bought the options, you are positive on Gamma. If you shorted options, you are negative on Gamma. So, all long positions have positive Gamma and all short positions have negative Gamma.

![](./images/image-248.png)

Besides Delta, you can check Gamma of your position in Opstra in strategy builder chart.

![](./images/image-249.png)

Gamma is also additive in nature, so you can calculate the total position for yourself.

As discussed, ATM Gamma has the highest value. If we buy a straddle, total delta will be close to zero because delta of ATM CE will be near 0.50 and delta of ATM PE will be near -0.50.

Therefore, a long-straddle will have a delta close to zero and the highest Gamma.

To continue with the example of a straddle that we discussed while discussing delta.

Below is a long straddle setup.

![](./images/image-250.png)

Total delta is 1.64 (near zero) and total Gamma is 0.24. Below is a breakup:

![](./images/image-251.png)

Gamma of each leg is 0.12.

High Gamma means that delta will rapidly increase if the underlying price goes up and rapidly decrease if the underlying price goes down.

The buyer of a straddle will have high Gamma. Straddle sellers will have a high negative Gamma.

Remember, if your position is Gamma positive, your profits will increase and your losses will be comparatively low if there is a big movement in the underlying. When you are negative on Gamma, large moves in the opposite direction of the underlying are not favorable.

Short positions have negative Gamma. Short positions with a high Gamma are comparatively more risky. Gamma is high for ATM options. Hence, shorting ATM options is comparatively risky. If you are shorting and going negative on Gamma, OTM options should be preferred.

Gamma helps the option buyer as it increases the option value faster if the underlying moves in his favor and loses its value slower when the underlying moves against the trader.

Options Greeks for total positions are extremely helpful when you create large or complex options strategies. It helps you to treat them effectively.

The underlying has no Gamma value, and the delta is always 100. There is no change, hence no Gamma. Therefore, if you want to hedge your Gamma, you need to use options instruments only. Delta or Gamma hedging needs constant monitoring and rebalancing.

**Gamma Risk**

The Gamma risk is highest in the expiry week because of time. Delta will rapidly lose its value.

When the expiry is far, ITM, ATM and OTM options would have low Gamma values. ITM will have the lowest amount of the three. Gamma values start depreciating once the expiry date approaches. Typically, after the mid-expiry period. As we start approaching expiry, the Gamma value of ATM shoots up and ITM, OTM Gamma values start a race towards 0.

Gamma is high during the last week of expiry. Near expiry, ATM behaves almost like the underlying. The Gamma is high.

Gamma is a problem for option sellers. The value of the option moves to zero at a slower rate because of negative gamma. It would be a difficult situation for the option seller if the underlying suddenly moved against him. In other words, avoid selling options when Gamma is high. Gamma is high during the last week before expiry and in ATM options. Hence it is better to avoid shorting options in those conditions.

Shorting options can prove profitable towards expiry because options are losing time value. But ATM options have high Gamma values, so shorting them could prove risky around expiry. In any option strategy, the highest Gamma risk is in the last week of expiry. Avoid selling options when Gamma is high.

Because of the higher gamma of ATM options closer to expiry, an ATM option seller can quickly make losses due to faster changes in the delta and value of the option if the underlying moves against the trade. This is known as ‘The Gamma effect’ or ‘The Gamma risk’.

Therefore, options sellers should roll over their positions before the last week of the current expiry period to avoid the gamma effect and reduce the risk of a larger unfavourable underlying movement.

Option buyers can take advantage of Gamma. If you have a strategy that captures strong momentum and price action in the underlying when Gamma is favourable, you can take advantage of high gamma. We will discuss more about this in later chapters. For now, the clarity of Gamma is more important.

[Previous](../delta-%e2%88%86/index.md)

[Next](../theta-%ce%b8/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_y8dlzn.jpg)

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