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

## Pullback & Disparity

by **PRASHANT SHAH** -

###### Broadly, there are three types of patterns that we trade: Breakout, reversal and pullback.    There are many possibilities and price patterns to find pullback trading opportunities. Check below image. It is a current chart of BHARATFORG on daily 0.25% x 3 box-value.    ![](./images/PAD_0.png)

Point A is a strong breakout pattern. Point B is a correction. When stock is in uptrend and there is a bull market, we can look for buying the stock in correction. It can provide us better risk-reward opportunity.

But when stock is correcting, we don’t know the length of correction. We need some confirmation to buying

on this pullback. Price turning to column of ‘X’ could be a confirmation.

Another possibility is price correcting till moving average. See point C in below image of same chart.

![](./images/PAD_1.png)

In strong trend, stocks have tendency to revert to the moving average. In Noiseless charts, there are no consolidation bars. So, bounce back must happen in price. There is not time correction or consolidation bars. Hence, they provide better trading opportunities.

**How can we define condition for stocks trading near its moving average?**

Distance between price and moving average is known as Disparity index. Steve Nison explained this concept in his book Beyond Candlesticks.

![](./images/PAD_2.png)

We can use this indicator to find the patterns trading near moving average. Disparity index will be 0 when price is trading exactly at moving average.

Price trading exactly near moving average is theoretical. So, looking for stocks where Disparity index is trading at zero will not be very useful. We will need to define a range that we will tolerate.

Some percentage above moving average and below moving average price is a range we need to define.

![](./images/PAD_2.png)

For example, 0.50% above moving average and 0.50% below moving average is a range we will tolerate.

Let’s create a scanner in TradePoint for this.

- Go to Backtesting -> System builder -> Indicator
- Select any charting method. For example, P&F chart.
- You will find conditions Disparity index above value and Disparity index below value.

![](./images/PAD_4.png)

- First condition is, disparity index below value 0.50%
- Second condition is, disparity index above value -0.50%.
- Expression should be: 1 and 2.

![](./images/PAD_5.png)

You can use this scanner to find stocks trading near moving average. It is applicable on any charting method.

**Let’s think more..**

Can we look for same scanner followed by column of X? Yes, above conditions will be on column 1 in that case.

**More..**

**Can we use this scanner to find stocks trading near MAST clouds in Renko chart?**

MAST indicator clouds are combination of Moving average and Super trend.

##### **Bullish strategy:**

- Disparity index above -1% at 0
- Disparity index below 1% at 0
- Price trading above Super trend at 0
- Expression: 1 and 2 and 3

This strategy will help us finding stocks trading near of within MAST clouds in uptrend.

##### **Bearish strategy:**

- Disparity index above -1% at 0
- Disparity index below 1% at 0
- Price trading below Super trend at 0
- Expression: 1 and 2 and 3

Below are from charts that appear in scanner if I run that today.

![](./images/PAD_6.png)![](./images/PAD_7.png)![](./images/PAD_8.png)

The concept is applicable on any charting method. We can analyse chart and look for confirmation. While seeking confirmation, look for stocks in strong trend. Pullback opportunities should be looked in established trends. Ignore stocks trading in a range bound trend.

[Previous](../../line-indicators-s-on-chart/alligator-indicator/index.md)

[Next](../../line-indicators-s-on-chart/mast-indicator/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_lahh9k.jpg)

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
- [Pullback & Disparity](index.md)
- [Alligator indicator](../../line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../rdx-indicator/index.md)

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