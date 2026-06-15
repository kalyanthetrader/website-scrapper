[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Indicators Simplified

- [Index(0)](../../../category/indicators-simplified/index-indicators-simplified/index.md)
- [Introduction(0)](../../../category/indicators-simplified/introduction-indicators-simplified/index.md)
- [Line indicators on chart(7)](../../../category/indicators-simplified/line-indicators-s-on-chart/index.md)
- [Momentum and Oscillators(16)](../../../category/indicators-simplified/momentum-oscillators-indicators/index.md)
- [Channel Indicators(3)](../../../category/indicators-simplified/channel-indicators-simplified/index.md)
- [Turtle and Darvas(2)](../../../category/indicators-simplified/turtle-method-darvas-box-simplified/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Parabolic SAR Indicator

by **PRASHANT SHAH** -

PSAR indicator was developed by J. Welles Wilder.

The calculation of this indicator is a bit complex, but the concept is extremely useful. I will try to simplify it and explain the logic. I will briefly explain the concept, calculation and reading.

Let us think about creating an indicator that shows the trend, Using the indicator, we can identify and ride the trend using the trailing stop-loss method.

For trailing the stop-loss in uptrend, indicator needs to be placed below the candle. Similarly, it should be placed above the candle for trailing in a downtrend. We will plot it using ‘dots’ above or below the candle. So, the indicator and stop-loss will be rising in uptrend and falling in downtrend.

![RD](./images/PSAR_Images_1_PARSAR.png)

Let us define the trend as:

If low of the candle is higher than the stop-loss level in bull market = Trend remains bullish.

If high of the candle is lower than the stop-loss level in bear market = Trend is bearish

Imagine you are driving a car on highway; you would like to accelerate if the road is clear. You will slow down if the road is bumpy.

![BB](./images/PSAR_Images_2_PARSAR.png)

Same concept is applied here. The indicator rises steadily if the trend is steady. If the trend is strong the indicator should accelerate, it should move faster and stop should get trailed aggressively.

![BB](./images/PSAR_Images_3_PARSAR.png)

What is strong trend?

In a bullish trend if price makes a new high it is a strong bullish trend.

In a bearish trend, if price makes a new low it is a strong bearish trend.

Period for new high: since the indicator turned bullish

Period for new low: since the indicator turned bearish

Below image explains the concept

![BB](./images/PSAR_Images_4_PARSAR.png)

Hope concept is clear.

There are three components in the calculation of PSAR:

- EP
- AF
- PSAR

Calculation of trend and strong trend is discussed above.

**EP**

Extreme Price (EP) is calculated on every candle.

‘High’ price in bullish market and ‘Low’ price in bearish market is called as Extreme Price (EP).

If Bullish trend:

If new high is made -> EP = New High price

Else

EP = Prev High

If Bearish trend

If new low is made -> EP = New Low price

Else

EP = Prev Low

Period of new high or low is explained earlier.

**AF**

Wilder created a method of calculating Acceleration Factor (AF) for the indicator:

\> Accelerate it by 0.02 if trend is steady.

\> Add 0.02 to previous speed if trend is strong.

\> Maximum acceleration will be 0.20.

A = Different between extreme price and PSAR indicator price

![BB](./images/PSAR_Images_5_PARSAR.png)

**PSAR**

![BB](./images/PSAR_Images_6_PARSAR.png)

Multiply Acceleration factor by A and add it to the previous stop-loss, you get new PSAR indicator reading.

PSAR = A x AF + Previous PSAR reading

Have a look at below image. Pink stars show PSAR indicator.

![BB](./images/PSAR_Images_7_PARSAR.png)

Phase A is when indicator moving at a steady speed. Phase B is when trend is strong (New high in bull market, new low in bear market) hence, PSAR is accelerating with a greater speed (0.02 being added in every candle) during B.

So, the basic reading of the indicator is:

Trend is bullish when price is above the PSAR, it is bearish when price is below PSAR. You can use it as a trend filtration method.

**Important thing about PSAR indictor:**

• Unlike many other indicators, you do not have to define the look-back period, define the acceleration factor

• It does not use method of averaging

• It uses high, low prices to determine the trend and stop-loss level

• Indicator accelerates if trend is strong

Indicator accelerates during strong trends. Hence, rising PSAR and Falling PSAR are also important observations. It can be used alone or combined with other indicators and price patterns to design the system. The indicator is also used as a Stop and Reverse (SAR) trading system.

![BB](./images/PSAR_Images_8_PARSAR.png)

We discussed about AMA and Super trend indicator which uses similar concept. They go flat when trend is not strong. PSAR increases steadily if trend is not strong and moves fast when it is strong.

When trend changes, the length of the stop-loss depends on the previous high or low. Avoid the signal if initial stop-loss is not affordable. Wait for the pullback pattern that provides better risk-reward trade.

![BB](./images/PSAR_Images_9_PARSAR.png)

I wouldn’t say PSAR is a good support-resistance level because it’s a mathematical calculation. But it offers pullback trade opportunity with better risk-reward when price comes near the indicator during strong trends.

![BB](./images/PSAR_Images_10_PARSAR.png)

Indicator is useful and applicable on different timeframes. 0.02 and 0.20 are recommended settings to being with. I like to explore it on Noiseless charts, objective price patterns are advantage there. Change max acceleration factor to 0.10 if you want to use it in Renko. I will talk more about it.

Is it a ‘leading’ or ‘best’ indicator? It is different and useful. ‘Leading’ comes at a cost, ‘Lagging’ can be more profitable. Major issue with learning in the field of trading is that everything is associated with trading it immediately. Focusing on concept would bring long-term success.

[Previous](../../channel-indicators-simplified/keltner-channel/index.md)

[Next](../../momentum-oscillators-indicators/elder-impulse-system/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_ni1jwn.jpg)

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
- [Pullback & Disparity](../../momentum-oscillators-indicators/pullback-disparity/index.md)
- [Alligator indicator](../alligator-indicator/index.md)
- [RDX Indicator](../../momentum-oscillators-indicators/rdx-indicator/index.md)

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