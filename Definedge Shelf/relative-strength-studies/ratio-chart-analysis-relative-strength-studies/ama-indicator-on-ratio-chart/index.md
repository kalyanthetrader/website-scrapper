[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Relative Strength Studies

- [Index(0)](../../../category/relative-strength-studies/index-relative-strength-studies/index.md)
- [Introduction(2)](../../../category/relative-strength-studies/introduction-relative-strength-studies/index.md)
- [Ratio chart(1)](../../../category/relative-strength-studies/ratio-chart-relative-strength-studies/index.md)
- [Relative Strength Patterns(1)](../../../category/relative-strength-studies/rs-pattern-relative-strength-studies/index.md)
- [Ratio chart analysis(7)](../../../category/relative-strength-studies/ratio-chart-analysis-relative-strength-studies/index.md)
- [Relative Strength Indicators(6)](../../../category/relative-strength-studies/relative-strength-indicators/index.md)
- [Noiseless Relative Strength(6)](../../../category/relative-strength-studies/noiseless-relative-strength-relative-strength-studies/index.md)
- [Pair Trading(1)](../../../category/relative-strength-studies/pair-trading-relative-strength-studies/index.md)
- [Matrix and Reports(5)](../../../category/relative-strength-studies/matrix-and-reports/index.md)
- [Ranking & Trading(1)](../../../category/relative-strength-studies/ranking-trading-relative-strength-studies/index.md)
- [Asset, Sector & Stock Selection(6)](../../../category/relative-strength-studies/asset-sector-stock-selection-relative-strength-studies/index.md)
- [Trading and Investment(1)](../../../category/relative-strength-studies/trading-and-investment/index.md)
- [Bibliography(1)](../../../category/relative-strength-studies/bibliography-relative-strength-studies/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## AMA Indicator on Ratio chart

by **PRASHANT SHAH** -

**Adaptive Moving Average (AMA)**

Adaptive Moving Average (AMA) is an indicator developed by Perry J. Kaufman. He explained this indicator in his book _Trading System and Methods_. It is also known as Kaufman’s Adaptive Moving Average (KAMA).

Let me explain the concept of the indicator before we discuss the interpretation.

There are two important triggers on the price chart: Trend and Volatility.

Take a look at the following scenarios:

If the price moved up or down by 10 points = trend.

If the price moved by 10 points = volatility

So, a price move that shows us a trend also captures the range. If we calculate it as the rate of change or returns over a period, it represents the trend. When we make it an absolute number to calculate the range, it becomes a measure of volatility. When the price is trending, and the range is high it reflects a strong trend and momentum. When the price is not moving in a direction, but the range is high, the volatility or the noise component is high.

See the image given below. It captures the daily fluctuation of a stock over the last 10 sessions.

Image 5.3: Hypothetical prices of 10 candles.

![](./images/image-625.png)

In image 5.3, the total daily movement of the stock is 100 points.

100 = (10+5+10+5+20+10+10+10+10+10)

So, in the last 10 sessions, the total daily movement is 100 points. That captures the volatility.  Let us call it Noise.

While the total price movement was 100 points, the actual price change was 20-points from 100 to 120. The rate of change over 10 sessions is 20 points. So, the trend during the period was 20 points.

While the total moves up and down were 100 points what was the outcome? The price moved up by just 20 points. The study of these two aspects is known as the Efficiency Ratio.

Efficiency Ratio (ER) = Trend / Noise

ER in the above example is 0.20. It took a range of 100 points to gain 20 points.

For ER, the trend is also calculated in absolute terms. Meaning, if the price moves up by 20 points during the period or down by 20 points, the trend for the calculation of ER would be 20. This way, the Efficiency Ratio becomes a good volatility indicator.

If price is rising and ER is rising = strong uptrend

If price is falling and ER is rising = strong downtrend

When ER is rising, it means there is more of a trend in daily fluctuation. If ER is falling, noise is more.

Adaptive Moving Average (AMA) is a combination of the moving average and the Efficiency Ratio. Hence, it is a moving average that considers the volatility element as well. AMA moves when the trend is strong, and it does not move much when the trend is weak.

AMA rises at a rapid pace when the ER is rising (Trend > Noise) and slows down when ER is falling (Noise > Trend). So, AMA moves relatively slow during the sideways period but moves swiftly or relatively faster when the price is trending. So, it is a moving average that adapts to the volatility.

Figure 5.10: Daily candlestick chart of Nifty with 20-period AMA and 20-period Efficiency Ratio Indicator.

![](./images/image-626.png)

Kaufman used Fast (FSC = 2) and Slow Smoothing Constant (SSC = 30) to make the average line adapt to ER. It gives less weightage to change in price if ER is falling and more weight if ER is increasing.

Image 5.4 explains the concept of the AMA indicator.

Image 5.4: Chart explaining Adaptive Moving Average calculation.

![](./images/image-627.png)

From image 5.4, it should be apparent that a rising AMA line and falling AMA line are excellent signals to focus on.

- Price above AMA = Bullish
- Price below AMA = Bearish
- AMA trending = Trend is strong
- AMA is relatively flat = Noise is more

All other logic or interpretation of moving averages apply to AMA too.

Figure 5.11: Daily candlestick chart of Nifty with 20-period AMA.

![](./images/image-628.png)

The distinct feature of AMA is that it reduces the number of trades in a volatile environment because it remains relatively flat. This is an important aspect of this indicator. It might be a slightly lagging indicator but effective all the same.

We can apply AMA in the ratio charts too.

Below is the 40-period AMA applied on the ratio chart of the Nifty Pharma index to Nifty 50.

Figure 5.11: Daily Ratio chart of Nifty Pharma to Nifty 50 with 40-period AMA indicator.

![](./images/image-629.png)

At Pattern A and C, the AMA line and ratio line were falling. It indicates strong underperformance. Pattern B and D is when the AMA line was relatively flat. It is a phase where the Pharma and Nifty performance was almost at par. Pattern E is where AMA and ratio line both were rising. When AMA and the ratio line are rising, it indicates strong outperformance of the numerator. When the ratio line is falling but remaining above the AMA line, we can treat it like an eagle pattern. Pattern F is a buying opportunity in the numerator. Moving average at this juncture was telling us that overall performance is bullish and that the falling ratio line can be a temporary pullback.

Given below is a daily ratio chart of Dabur to Nifty with a 40-period Adaptive Moving Average.

Figure 5.12: Daily ratio chart of DABUR to Nifty 50 with 40-period AMA indicator.

![](./images/image-630.png)

Observe how the moving average went flat during periods A, C and E when the trend was not strong, and there was more range-bound price action. This moving average becomes more aggressive and moves when the trend is strong like in periods B and F in the above chart.

Any interpretation applicable to moving average is also applicable to the adaptive moving average.

- A ratio above the average indicates outperformance.
- A ratio below average indicates underperformance.
- This average can be used in multiple timeframes too.
- Multiple moving averages can also be plotted in a single ratio chart for confirmation.

Trading systems can be created using the ratio line behaviour and the moving average. The rising ratio line above the moving average is bullish. A falling ratio line above the moving average might be a temporary correction. The falling ratio line below the moving average is bearish. A rising ratio line below the moving average could be a temporary bounce.

[Previous](../moving-average-on-ratio-chart/index.md)

[Next](../amma-indicator-on-ratio-chart/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_sda9nr.jpg)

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