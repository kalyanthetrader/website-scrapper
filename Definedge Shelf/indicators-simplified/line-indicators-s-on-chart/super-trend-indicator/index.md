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

## Super Trend Indicator

by **PRASHANT SHAH** -

In every bar or candle, we have four key prices: **Open, High, Low, and Close**.

To define a trend, we can use any of these prices. For example, an uptrend can be defined as today's Close being higher than yesterday's Close.

Additionally, we can calculate the **Range Price** of each bar using the following formula:

Range Price=(High + Low) / 2​

This is also referred to as the **Average Price** or **Mid-Price**.

**2: ATR**

**ATR (Average True Range)** is an indicator developed by **J. Welles Wilder**. His work has been widely used by many in developing various technical studies. The trading fraternity remains grateful for his incredible contributions.

The **ATR** calculates the **True Range** of each bar, which helps measure the **volatility** of an instrument over the past several periods.

![CMO](./images/0B_ST_ATR.png)

For example, if 10-day ATR of Reliance is 40 points, the average range of Reliance price over last 10 candles is 40 points.

Trend even if bullish, volatility can interrupt and make it difficult for us to follow it. To be able to read trend clearly, we need to discount the volatility.

Let us plot a line equal to ATR value over last 10-period. Let’s call it **Trend indicator.**

Indicator will be placed at ATR value.

The Trend indicator = Price minus ATR.

The price in the above formula is the Median price. So, we will calculate Trend indicator using the Median price. See below image.

![ATR](./images/4_1ATR.png)

If ATR is 40, and the median price is 1545 then Trend indicator value would be 1545-40 = 1505.

Let us now study the third Component - Multiplier

**3: Multiplier**

1- ATR is not sufficient as volatility can expand and the indicator line can turn volatile. To handle this, we can multiply ATR value by a constant.

Let us multiply it by 3 and place a line at 3x of ATR value.

So, if 1-ATR is 40 points, 3-ATR is 3 x 40 = 120 points.

So, the Trend indicator value will be Range-price minus 3 x ATR value or 1545 – 120 = 1425.

![ATR](./images/5_3ATR.png)

You have to define two variables in the calculation - the **Trend** & **Multiplier**. Recommended values are 10 and 3. We take a look at the ATR of last 10 bars and multiply it by 3.

Bullish Trend indicator Value = Range price – (3 x ATR)

Example: 1545 - (3 x 40) = 1425

Bearish Trend indicator Value = Range price + (3  x ATR)

Example: 1545 + (3 x 40) = 1665

Price is bullish as long as it is trading above bullish value and bearish as long as it is trading below bearish value.  So, this line can act as a trend filter. It can also be used a trailing stop-loss mechanism.

But there is a catch here!! What if the trend is up and the volatility increases too? In such a scenario, the stop-loss can get lower. How do we deal with that?

If we allow this to happen, the trend indicator line will be very volatile and have little value from practical trading perspective as the stop loss can theoretically move below previous level.

![ATR](./images/6_ATR-stop.png)

The Solution to this problem is to make this line go flat when volatility rises. See below image.

![ATR](./images/7_ATR-stop.png)

This adjusted line or indicator is known as the **Super trend indicator**.

If the **price** is trading **above** the **Super Trend** line and the **current close** remains above it, the trend is **bullish**.

If the **Range Price** is bullish, the **Super Trend** line will be **rising**.

If **recent volatility** is **high**, the **Super Trend** line will remain **flat**. Conversely, if the price is trading **below** the **Super Trend** line, the trend is **bearish**.

![ATR](./images/8_ATR-stop.png)

What are we trying to achieve here? Super Trend is a volatility-based trend indicator. Remember, super trend line increases when range price is bullish, and volatility does not expand. Similarly, super trend line falls when the range is bearish and the volatility has not expanded. In other instances, it remains flat.

A rising line Super Trend line is bullish and a falling line is bearish. Flat line indicates either unfavourable close (sideways market) or a volatile phase.

Trend is bullish as long as price is trading above super trend indicator, and bearish as long as it is trading below the indicator.

![ATR](./images/9_ST_Closing-prices-connected-Copy.png)

The indicator can be useful for identifying trend, or trailing stop-loss etc. It considers volatility and goes flat are its important features.

10 and 3 are recommended parameters by the creator of the indicator. What will happen if I chose multiplier 2 instead of 3? What would it mean? If you can answer that, you have understood the indicator.

Super trend is also applicable on Point & Figure and Renko charts.

**Super trend on P&F charts**

Below image explains how ATR is calculated on P&F charts. It measures length of the column.

![STONPF](./images/1_STOPF.png)

Super trend is indicator is placed 3 ATR from Mid-price of the column.

![STONPF](./images/2_STOPF.png)

A column represents swing move. Recommended parameters are 10, 3 on P&F as well. You can also experiment with 10, 2.

**Super Trend on Renko**

It is interesting to know ATR calculation on Renko charts.

Remember, a closing price of a bullish brick is its high price and a closing price of a bearish brick is its low price.

Below is a calculation of ATR on Renko bricks when price is in uptrend

![STONR](./images/1_STOR.png)

But below is a method of calculation when brick is reversed.

![STONR](./images/2_STOR.png)

Vice versa for bearish continuation and reversal bricks.

In simple words, ATR is equal to box-size during continuation trend and double of brick-size during reversal.

How is it placed from range-price? See below image.

![STONR](./images/3_STOR.png)

Every time we get new brick, we get new super trend parameter. If trend is strong, super trend line will be rising, otherwise it will go flat.

In all types of charts, Super trend is most aggressive on Renko charts because of its diagonal nature of bricks. Because of diagonal placement of bricks in Renko charts, we need to increase the parameter of Super trend indicator on Renko charts, recommended parameters are 40, 10.

Using Moving average and Super trend, we have designed a MAST indicator that works well on the Renko charts. [Here](../mast-indicator/index.md) you will find the explanation to it.

[Previous](../../momentum-oscillators-indicators/rate-of-change-roc/index.md)

[Next](../ichimoku-indicator/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_yyc05j.jpg)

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