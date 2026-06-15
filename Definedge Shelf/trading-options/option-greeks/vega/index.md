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

## Vega

by **PRASHANT SHAH** -

Vega measures the sensitivity of an option towards volatility.

We discussed implied volatility earlier.

Vega measures how much Option premium will change if volatility increases by 1%. It shows a theoretical value of Option for each 1% change in implied volatility.

Basically, Vega is a ratio of price change to volatility change. Price in rupees and volatility in percentages.

See the below figure.

![](./images/image-218.png)

If I buy a long call option at ₹10. If volatility increases by 1% the option premium increases by 1 point and the price becomes ₹11. If volatility reduces by 1% the option premium decreases by 1 point and the price becomes ₹9. Hence, the Vega in this case is 1 point.

We talked about how volatility affects Delta, Gamma and Theta. Hence, there is an impact of Vega on all other Greeks.

Greek letters are associated with Delta, Gamma or Theta. But there is no such thing as Vega. It is also not known why it was called Vega. Some people also call it Kappa.

Options are benefited when volatility increases. The premium prices are high when volatility is high. Hence, Vega is positive for both calls and puts. It will increase as volatility increases. Increasing volatility benefits options. There is no theoretical upper limit to Vega.

Volatility affects the time value or the extrinsic value of the options. It doesn’t affect the intrinsic value. Hence, options that have more extrinsic value would have higher Vega.

There are two stocks A and B, both trading at 200 with the same expiration date. See the below table.

![](./images/image-219.png)

Check the premiums of Call and Put of 200 strike price of both the stocks. The total premium of stock A is 29 and stock B is 18.50. Stock A premiums are high and they are more expensive. In other words, the Vega of stock A is high compared to stock B.

The relationship between changes in IV and changes in the option's value is measured by Vega.

See the below image.

![](./images/image-220.png)

In the above figure, the 28JUL2022 expiry 15800 ATM Call option has a Vega of 1648.24 or 16.4824. The Vega is positive since the option was purchased in the above case. It means that Option will increase by 16.48 points for every 1% increase in IV and decrease by the same amount for every 1% decrease in IV.

Let’s see the Vega in rupees. It will help you understand it better.

![](./images/image-221.png)

The Vega in rupees is 824.12. It means, at that instance, assuming other conditions remain constant, the option gains 824 rupees for 1% increase in IV & loses by the same amount for 1% decrease in IV.

The lot size for an option contract is 50. 824.12 divided by 50 would be 16.4824. That’s the Vega in decimal form. When we calculate it in percentage terms it becomes 1648.24.

So, if Vega is 20 it means Option premium will increase or decrease by 20 points for 1% change in IV.

I hope you are clear on how Vega is calculated and how to read it.

Vega is positive in the above case because the option was bought.

Vega would be positive for long options positions and negative for short options positions. If you have long positions in options, you have positive Vega. If you have short positions in options, you have negative Vega.

![](./images/image-222.png)

The increase in IV helps Options buyers because the Options premiums move up and increase the value of the option. And thus, an increase in IV adversely affects options sellers.

The decrease in IV helps option sellers because the option premium reduces, and they get benefitted. And thus, a decrease in IV adversely affects option buyers.

In other words, an increase in IV is a favorable event for option buyers whereas it is a non-favorable event for the option sellers. A decrease in IV is a favorable event for the option seller whereas it is a non-favorable event for the option buyer.

Tell me, which option would have the highest extrinsic value?

At the money.

Hence, ATM options have highest Vega. OTM and ITM options will have less time value and low Vega.

The Vega of an option is a direct function of the time value that the option possesses. Because ATM options have the highest time-value (or extrinsic value), they have higher Vega whereas OTM & ITM options have lower time-value, and therefore have lower Vega.

Below is a table of Option Chains showing that Vega of ATM options would be comparatively higher.

![](./images/image-223.png)

ATM options will have the highest Vega, and it will remain the same in high or low volatility periods. ITM & OTM Vega is low at low volatility & increases significantly at high volatility.

There is an interesting thing here. ATM options would have the highest Vega. OTM options would have less Vega in absolute terms but they would have higher Vega when we compare it in percentage terms. It is mostly extrinsic value that makes up their premium because that is the main component of their total option value.

ATM strikes would have similar Vega values at both high and low volatility. In contrast, Vega values for ITM & OTM options are low at low volatility and increase significantly at higher volatility. Hence ITM and OTM options are more sensitive towards Vega. As volatility declines, the Vega of far OTM and deep ITM strike prices falls, while ATM remains more or less the same.

High extrinsic value is a combination of High Theta and High Vega.

Like other Greeks, Vega is also not constant. It changes based on the moneyness, time to expiration and volatility of the option.

When volatility is low, Deep ITM options behave exactly like futures. Deep OTM option premiums will be close to zero.

As with gamma and theta, Vega would be zero for underlying stocks or indexes.

Vega reduces as expiry draws near. The days to expiry have a direct relationship to Vega. As expiry approaches, Vega gets smaller for all options. This is because there is high extrinsic value left in ATM options, while there is little or negligible extrinsic value left in ITM & OTM options.

Long dated options have higher Vega compared to short dated. Near month options have comparatively less Vega compared to next or far month options. Long-term options have more Vega because volatility has more time and more chances of favouring options traders.

When IV increases, the price of long-dated options increases than short dated. When short dated option prices decrease more than long dated option prices when IV drops.

When the Vega of your Options position is positive, you are long on volatility. You benefit when volatility spikes. With a high Vega, you know you will benefit from rising volatility.

When the Vega of your Options position is negative, you are short on volatility. You get benefitted when volatility reduces. If you are short on volatility (negative vega), you lose when IV or volatility goes up.

Below is an example of a long straddle.

Nifty is trading near 15750. The following are the Greeks for a long straddle strategy with a strike price of 15750.

![](./images/image-224.png)

The Total or Positional Vega is positive because we have bought Call and Put. We are long in both legs hence our Vega is positive.

Below are the Greeks when we short strangle in the same situation.

![](./images/image-225.png)

Since we have shorted both options, the position has a negative Vega. The position will be affected if volatility increases.

The position will lose Rs. 1154.22/- for every 1% increase in Vega.

![](./images/image-226.png)

The decrease in volatility will reduce the Vega but it will remain negative for the above position since we have shorted the option.

In multi-leg and complex option strategies, the Vega will help us to know how Volatility will affect the overall position. If we are net long in options, Vega will be positive and if we are net short in options, Vega will be negative. Positive Vega will benefit us when volatility increases, while negative Vega will benefit us when volatility decreases.

So, all options have positive Vega. They gain value when volatility increases. Whether we are long or short on volatility is determined by Vega in our strategies which depends on whether we have bought options or shorted them.

Delta and theta we can actively manage, but we need to keep in mind Vega while initiating a strategy. VIX or volatility has a mean-reverting nature, so it is difficult to time it. The combination of options having positive and negative Vega is one of the ways to deal with VIX.

VIX levels above 18 - 20 are considered high levels, as we discussed. During high VIX or IV periods and low VIX or IV periods, volatility should be treated differently. Because VIX is mean reverting, watch for going positive in Vega during low IV or VIX periods.

Buying call or/and put, Calendar spreads, Double diagonal spreads, Iron condor and iron butterfly are examples of the positive volatility (Positive Vol) or Vega positive strategies. They should be initiated when volatility is low.

Short straddle or strangles are decent Vega negative strategies.

Every option trader needs to take a call on volatility. Combination of positive and negative Vega in positions is a way to deal with volatility.

Options premiums are very sensitive to volatility. The behaviour of premiums would be different during high and low volatility periods. Even OTM Options premiums will have some value when there is a volatility. In the absence of volatility, they will be close to zero. ITM options behave more like futures in the absence of volatility.

Time is your enemy, so when you expect price to move in your favour quickly, then you should buy OTM options. In difficult words, you can compromise on theta when you think Vega will be in your favour. A strategy of this type can be initiated during the first half of expiry. It is prudent to avoid it as soon as expiration approaches.

[Previous](../theta-%ce%b8/index.md)

[Next](../greeks-summary/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_64wt45.jpg)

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