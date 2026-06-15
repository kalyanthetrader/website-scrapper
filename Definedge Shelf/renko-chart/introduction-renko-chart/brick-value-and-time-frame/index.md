[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Renko Chart

- [Index(0)](../../../category/renko-chart/index-renko-chart/index.md)
- [Introduction & Contruction(3)](../../../category/renko-chart/introduction-renko-chart/index.md)
- [Conventional analysis(1)](../../../category/renko-chart/conventional-analysis-renko-chart/index.md)
- [Breakout Patterns(6)](../../../category/renko-chart/breakout-pattern-renko-chart/index.md)
- [Reversal and Pullback(10)](../../../category/renko-chart/reversal-and-pullback/index.md)
- [Extensions(2)](../../../category/renko-chart/extensions-renko-chart/index.md)
- [Pattern Invalidation(1)](../../../category/renko-chart/pattern-invalidation/index.md)
- [Indicators(11)](../../../category/renko-chart/indicators-renko-chart/index.md)
- [Strategies & Setups(7)](../../../category/renko-chart/strategies-setups/index.md)
- [Brick-value & Trading(7)](../../../category/renko-chart/brick-value-selection/index.md)
- [Trading aspects(9)](../../../category/renko-chart/trading-aspects-renko-chart/index.md)
- [Bibliography(1)](../../../category/renko-chart/bibliography-renko-chart/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Brick-value and Time-frame

by **PRASHANT SHAH** -

**Brick Value**

As mentioned earlier, Renko charts are categorised as noiseless and what makes them so is the appropriate selection of the brick value. In the earlier example, the brick value used was 5 points, which is the difference between each brick.

The brick value selected defines the price action which the user considers is significant enough to be captured in the chart. In the previous image, for example, a brick will be plotted only when the price has moved by at least 5 points, or multiples thereof.

So if price moves from 100 to 105, a bullish brick is formed. A brick will not be formed if the price is even one tick below 105. Accordingly, if the price is at 104, the Renko chart will not plot anything. Thus, the defined brick value also determines the frequency of bricks and the noise that we want to eliminate.

The above charts could also have been drawn by using different brick values but the principle remains the same. Later, we will discuss how best to decide what the appropriate brick value should be. Before that, notice in the example of previous image that because it is a 5 brick value chart, the next bearish brick will be plotted only if the price falls to at least 100, and a bullish brick will be plotted only if the price goes up to at least 115.

It is important to grasp that the next bullish brick will be plotted if the price closes either at or above, 115. It is not necessary that the price must break out, or close, above 115. Similarly, for a bearish brick to be plotted at 105, the price has to close either at or below, 105.

So, the rules for forming the bullish or bearish bricks are clear and objective. Objectivity and noiselessness are the two most important advantages of Renko charts, besides their visual appeal.

**Exercise**

Let's do an exercise and construct a Renko chart to test our comfort with the basics.

Below is a price table to plot a Renko chart with a brick value of 10. I recommend readers to try and make a Renko chart using the price data shown below.

PriceTable for Plotting a 10-Brick Renko Chart

|     |     |     |     |
| --- | --- | --- | --- |
| _S. No._ | _Price_ | _S. No._ | _Price_ |
| 1 | 99.15 | 15 | 152.05 |
| 2 | 110.20 | 16 | 159.70 |
| 3 | 117.05 | 17 | 147.10 |
| 4 | 110.50 | 18 | 160.70 |
| 5 | 121.85 | 19 | 169.85 |
| 6 | 107.00 | 20 | 160.90 |
| 7 | 124.00 | 21 | 175.25 |
| 8 | 99.90 | 22 | 182.30 |
| 9 | 120.80 | 23 | 188.65 |
| 10 | 124.55 | 24 | 193.75 |
| 11 | 115.20 | 25 | 180.05 |
| 12 | 130.90 | 26 | 164.85 |
| 13 | 141.75 | 27 | 157.15 |
| 14 | 131.65 |  |  |

The method I adopt to plot a Renko chart is that I define the scale as per the brick value chosen to keep it a round number for better readability. If we choose the brick value as 10, the scale used will be 100, 110, 120, and so on.

Let's begin with the first price. We cannot plot the first price simply because we don't know whether we need to start with a bullish brick or a bearish brick. Because it is a 10 brick value chart, if the price goes up by 10 points we'll begin with a bullish brick and if it declines by 10 points, we'll start with a bearish brick. A Renko chart cannot be plotted with just one price; we’ll have to wait for another.

As the second price is 110.20, which is higher than the first price,  we begin with a bullish brick and draw it as shown below.

![](./images/image-305.png)

The first brick, a bullish one. The number '2' written above the brick is a price series number for reference, indicating that this brick is formed after the second price.

Price Table

|     |     |     |
| --- | --- | --- |
| _S. No._ | _Price_ | _Plotting_ |
| 1 | 99.15 | No plotting |
| 2 | 110.20 | Bullish brick |

The next brick will be plotted if the price either goes to 120, or above, or falls to 90 or below, the low price of the previous brick. Any price that occurs in between these two is insignificant and is considered as noise for this chosen brick value.

The third and fourth prices, 117.05 and 110.50 respectively (See below Table), fall between these two reference levels and thus don’t warrant plotting. The fifth price has gone above 120, hence a bullish brick needs to be plotted. The sixth and the seventh prices are ignored as they do not warrant plotting either bullish or bearish bricks. The eighth price falls below the requirement of the bearish brick price level and hence a bearish brick is plotted.

Price Table _(contd._)

|     |     |     |
| --- | --- | --- |
| _S. No._ | _Price_ | _Plotting_ |
| 1 | 99.15 | No plotting |
| 2 | 110.20 | Bullish brick |
| 3 | 117.05 | No plotting |
| 4 | 110.50 | No plotting |
| 5 | 121.85 | Bullish brick |
| 6 | 107.00 | No plotting |
| 7 | 124.00 | No plotting |
| 8 | 99.90 | Bearish Brick |

The fifth price leads to a bullish brick, then the eighth one triggers a bearish brick.

![](./images/image-307.png)

The ninth price triggers a reversal from a bearish to a bullish brick as the price moves back above 120 - see below table. The next bullish brick level is 130, and the subsequent bearish brick level is 100. The eleventh and twelfth prices remain between the bands, so no bricks. The thirteenth price warrants plotting a bullish brick as the price moved above 140. The fourteenth price doesn't allow plotting.

Price Table _(contd.)_

|     |     |     |
| --- | --- | --- |
| _S. No._ | _Price_ | _Plotting_ |
| 1 | 99.15 | No plotting |
| 2 | 110.20 | Bullish brick |
| 3 | 117.05 | No plotting |
| 4 | 110.50 | No plotting |
| 5 | 121.85 | Bullish brick |
| 6 | 107.00 | No plotting |
| 7 | 124.00 | No plotting |
| 8 | 99.90 | Bearish Brick |
| 9 | 120.80 | Bullish brick |
| 10 | 124.55 | No plotting |
| 11 | 115.20 | No plotting |
| 12 | 130.90 | Bullish brick |
| 13 | 141.75 | Bullish brick |
| 14 | 131.65 | No plotting |

Above Table summarises the status of the plotting thus far, and the below chart is the resultant Renko chart.

![](./images/image-306.png)

If you have followed the logic behind the plotting so far, the rest of the sequence should be easy to comprehend.

Price Table _(contd.)_

|     |     |     |     |     |     |
| --- | --- | --- | --- | --- | --- |
| _S. No._ | _Price_ | _Plotting_ | _S. No._ | _Price_ | _Plotting_ |
| 1 | 99.15 | No plotting | 15 | 152.05 | Bullish brick |
| 2 | 110.20 | Bullish brick | 16 | 159.70 | No plotting |
| 3 | 117.05 | No plotting | 17 | 147.10 | No plotting |
| 4 | 110.50 | No plotting | 18 | 160.70 | Bullish brick |
| 5 | 121.85 | Bullish brick | 19 | 169.85 | No plotting |
| 6 | 107.00 | No plotting | 20 | 160.90 | No plotting |
| 7 | 124.00 | No plotting | 21 | 175.25 | Bullish brick |
| 8 | 99.90 | Bearish Brick | 22 | 182.30 | Bullish brick |
| 9 | 120.80 | Bullish brick | 23 | 188.65 | No plotting |
| 10 | 124.55 | No plotting | 24 | 193.75 | Bullish brick |
| 11 | 115.20 | No plotting | 25 | 180.05 | No plotting |
| 12 | 130.90 | Bullish brick | 26 | 164.85 | Bearish Brick |
| 13 | 141.75 | Bullish brick | 27 | 157.15 | Bearish Brick |
| 14 | 131.65 | No plotting |  |  |  |

The remaining price action is illustrated in the below chart.

![](./images/image-308.png)

The chart shown above is actually based on real time daily closing prices of Hindalco between 2013 and 2014.

Below is the chart showing the same.

![](./images/image-309.png)

Thus far we have plotted Renko charts using closing prices. As observed earlier, Renko charts can’t be plotted with only one price.

A.W. Cohen made a remarkable advance in the field of Point & Figure charts when he devised the high-low method of plotting such charts in his brilliant work in the late 1950s. The same method can be used for plotting Renko charts as well. Instead of the closing price, the high and low prices of a particular period can be utilised for plotting a Renko chart. To plot Renko charts with this method, either the high price or the low price of a period needs to be considered. The rules are as follows:

- If the price forms a new high and qualifies for the next bullish brick, the low price is to be ignored and a bullish brick is to be plotted connecting the high prices.
- If after forming a bullish brick, the price doesn't form a new high price that qualifies for a bullish brick, then check if the low price of that period fulfills the criteria for the formation of a bearish brick. If yes, plot a bearish brick. If no, move on.
- If the price forms a new low price and qualifies for a bearish brick, first consider the low price of the next period to check whether another bearish brick can be formed. If yes, plot a bearish brick. If not, check the high price of the period to ascertain whether the reversal criteria is fulfilled. If so, plot a bullish brick. If not, move on.

Hence, with this method we first consider the high price if the last brick was bullish — and the low price first if the last brick was bearish.

Below Table and Chart provide brick-wise explanation of the construction of a high-low Renko chart.

**Price Table**

|     |     |     |
| --- | --- | --- |
| _S. No._ | _Price_ | _Plotting_ |
| 1 | 98.75 | No plotting |
| 2 | 112.55 | Bullish brick |
| 3 | 89.40 | Bearish Brick |
| 4 | 110.40 | Bullish brick |
| 5 | 122.40 | Bullish brick |
| 6 | 99.80 | Bearish Brick |
| 7 | 121.20 | Bullish brick |
| 8 | 131.70 | Bullish brick |
| 9 | 142.95 | Bullish brick |
| 10 | 152.95 | Bullish brick |

![](./images/image-310.png)

High-Low Renko Charts are More Dynamic and More Aggressive

Those who are familiar with the point & figure (P&F) charts will realise that Renko charts are similar to P&F charts in more ways than one. The key difference between Renko and P&F charts is that we don't have to define the reversal method or value in a Renko chart. We only need to define a brick value to plot the Renko chart. It is possible to introduce reversals also to the Renko charts, but let’s not complicate it just now.

**Log Brick Value**

In the earlier examples, we discussed the plotting of Renko charts using absolute brick values, such as 5 or 10. Actually, Renko charts can be plotted with any number. But often a chart moves in a wide range which makes defining the brick value difficult. Take, for instance, a stock like Aban Offshore that was trading at Rs. 5,000 in January 2008 and subsequently crashed to Rs. 300 in March 2009, and then traded below Rs. 200 in January 2016. A brick value of 50, when the stock was trading at Rs. 5,000, would have represented 1% of the prevailing price. But if the chart were plotted with the same brick value when the price had dropped to Rs. 200, the brick value of 50 would represent 25% of the prevailing price.

This example illustrates the problem associated with using absolute brick values for Renko charts, especially when studying a long term chart. There are many examples of stocks moving in a wide price range where it would be illogical to use a single brick value to capture price action across wide charts.

Technology came as a saviour in dealing with this issue. With the advent of computers, it’s become easier to use log scale, or log brick values, to plot Renko charts. So, if we use a 1% log scale, a bullish brick will be plotted when the price moves higher by 1%, irrespective of its absolute value. Similarly, the next bullish brick will get plotted when the price again moves higher by 1%. On the other hand, a bearish brick will be plotted if the price drops below the low of the previous brick. For a reversal from a bearish to a bullish brick, the price must move past the high of the previous brick.

To summarise, the manner of construction remains the same, but a log brick value is used instead of the absolute brick value. This makes the chart consistent in terms of brick value, and price patterns too become more relevant.

Remember, the X-axis in a Renko chart does not capture time. Therefore, a series of bullish or bearish bricks can represent the price action of many days. In all the charts in this book, the period of chart is therefore mentioned  in the chart.

Below is the Renko chart of Hindalco with 1% brick value.

![](./images/image-311.png)

Below is the chart of Bhel plotted with 5 brick size Renko.

![](./images/image-312.png)

The BHEL stock was trading around Rs. 300 in February 2015 and then fell below Rs. 100 in March 2016. This 5-brick value chart looks good but is difficult to trade in the later stages because of the brick value issue. In simple words, a brick value of 5 when the stock was trading at Rs. 300 is 1.66% of price, but when it is trading at Rs. 100, it represents 5% of the price.

Below is the Renko chart of Bhel plotted with 5% brick size for the same period.

![](./images/image-313.png)

Above is the Renko chart of BHEL plotted with a brick value of 5. It aptly highlights why log bricks are of great advantage while studying longer term charts.

Below is a Renko chart of BHEL plotted with a daily 5% brick value for the same period as in the case of above chart.

![](./images/image-314.png)

The brick value changes as per the price level due to the log scale, which is logical for analysing longer term trends. Notice that in the chart in Figure 1.16, the earlier bricks are larger because the price level was high and they later turn smaller as the price fell to lower levels.

Log scale allows the user to plot consistent charts and, more importantly, it makes the chart tradeable in practice. Figure 1.17 is the BHEL chart plotted with 1.5% brick value for the same period. Compare it with the Figure 1.15 and notice the difference in the latter part of the chart when the stock started falling.

A huge advantage of log brick charts is that they lend themselves to screening for opportunities across a universe, or group, of stocks. A brick value of 5 point for a stock trading at Rs. 1,000 and for another one trading at Rs. 100 is different and hence scanning is rendered meaningless with absolute brick values. But 1% across the charts remains 1% of the prevailing price, irrespective of the absolute price level a stock is trading at.

We can therefore run a scanner for a given strategy or pattern across a group of stocks or instruments using a log brick value. The usage of log brick value also facilitates the testing of a trding system.

Notice also that the chart plotted with brick value of 5 has more bricks than a chart with a brick value of 20. The number of bricks plotted in a chart depends on the chosen brick value.

By now it must be clear that changing the brick value alters the amount of information captured in the chart. This possibility of changing brick values on the same time frame (data frequency) is a key feature of these charts. To look at the larger degree price setups, higher brick value can be used. To look at the short term price structure, lower brick values are useful.

**ATR Brick Value**

Apart from fixed or absolute brick values and log scale brick values, it is also not uncommon to see the 14-day average true range (ATR) being used as brick value in Renko charts. Thus, the 14-day ATR is first calculated and the Renko chart is then plotted using that value. For example, if the 14-day ATR of Nifty is 50, then the ATR based Renko chart of Nifty will be plotted with a 50-point absolute brick value. Since ATR is a volatility based indicator, an ATR based brick value chart is based on the current volatility of the instrument. However, it is better to plot percentage ATR when this method is followed. Thus, in the above example, if the Nifty is currently trading at, say, 5,000, then a 1% log brick value chart (ATR value of 50 divided by current price of 5,000) can be used for plotting instead of using the 50-point absolute brick value, so that past Renko patterns become relevant for the analysis.

All the methods and analyses discussed in the book are applicable to charts plotted using ATR based brick values as well.  The logic is that ATR factors in an instrument’s inherent volatility and plots the chart accordingly. The problem with this kind of method is that the brick value would keep changing as the value of ATR changes. So if you enter a trade based on an earlier ATR-based Renko chart, how do you deal with the changing ATR value? A change in the ATR will lead to a change in the brick value and the chart structure. Which is why log brick values are preferred over dynamic methods of determining brick values.

Keeping track of the price setups on higher brick values and lower brick values is not possible with ATR brick value charts. The ATR method could be useful when only a chart pattern is analysed on the Renko chart while the trade is executed using some other method. I would rate this as serious under-utilisation of Renko charts since Renko is a complete charting system in itself, which can be used for every type of trading.

From a trading perspective, there is a very important advantage in using log brick values. It is possible to design patterns that fit one’s risk appetite. For example, if someone is comfortable with a 5% risk, a Renko formation can be traded with the stop loss of not more than 5 bricks on the 1% brick value chart. Scanners designed this way will produce outcomes where there is a price pattern which fits into the risk parameters.

**Other Methods of Plotting Renko Charts**

Renko charts are plotted using only a single price and we have discussed the methods of plotting charts both with closing price and high-low prices. A Renko chart can also be plotted with a typical price (high + low + close). It can also be plotted from the weighted average price, or such other calculations. While the latter is ideal from an analytical perspective but it is difficult to trade with it. A Renko chart of open instead of close can also be experimented with. There can be other methods as well, but all of them come with their own pros and cons, so one should understand a method well before using it. It is not that one method will generate higher profitability than the others; it is the understanding of their nature and how you trade them that will lead to success. The key is consistency.

Personally, I prefer log brick value charts plotted with closing prices on all time frames.Repainting

There is a common complaint of a repainting issue with Renko charts. There can be only two reasons for a brick to get repainted. First, when you are using ATR as brick value. In that case, the chart will change whenever the ATR changes. Second, bricks may disappear within the time period. For instance, if you are using a 15-minute time frame for a Renko chart, some bricks might disappear after being printed within that 15-minute period simply because the time frame is yet to be completed. This is similar to bar or candlestick charts except that only the last candle changes in that format so it can be easily understood. With Renko charts, a few bricks can appear and disappear, leading to possible confusion.Time Frame

In a traditional candlestick or bar chart, we can plot higher time frame charts by using monthly, weekly or yearly prices. We can do that in Renko charts as well by simply adjusting the brick value, instead of switching between weekly, monthly or yearly prices. A weekly chart is locked at the end of the week, but a purpose higher brick value daily chart gets locked every day but fulfills the same.

Thus, instead of plotting charts using weekly or monthly price data, I recommend plotting higher brick value charts using the daily price data in order to analyse the bigger time frame picture, as follows:

- For short term analysis, one can use a 0.25% to 1% brick value based on daily price data.
- Use a 1% to 3% brick value daily chart to get a medium term picture; and
- Use a 3% to 5% daily brick value chart to get a much larger time frame picture.

Below is a Renko chart of TVS Motors plotted with 0.50% brick value.

![](./images/image-315.png)

Below is the corresponding chart plotted using a 1% brick value. You would notice that in this chart, brick values are more compressed and the noise is reduced.

![](./images/image-316.png)

Below is the corresponding chart of TVS Motor plotted with 5% brick value to get the larger picture.

![](./images/image-317.png)

You can see in above chart that the size of the brick is increasing with price. This is the advantage of log charts and hence trend lines and other analysis becomes more logical on these charts.

For intraday time intervals, I recommend using one-minute price data for plotting the charts. One can use 0.25% brick value for stocks, and I recommend using 10- and 25-point absolute brick values for Nifty and Bank Nifty charts on the one-minute time frame. With experience, one can adjust these brick values as per one’s trading style and preferences.

An aggressive trader looking for more trades, can opt for a lower brick value. A momentum trader, on the other hand, can increase the brick value in order to ride the trend. This is explained in detail in subsequent chapters.

Irrespective of what your style may be, following Renko charts will certainly help you filter out unnecessary trades and deal better with emotional issues and overtrading.

[Previous](../construction/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_nhrjd3.jpg)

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

![SWAPAN KUMAR ROY](./images/img_etgmki.jpg)

Member

SWAPAN KUMAR ROY

3 years ago

Bearish Brick for Sl. No.6 for Rs.107 need to be formed.

1

Reply

![SWAPAN KUMAR ROY](./images/8586492e277d2daa2f289fe7b96afd192993fbd0e98f9d7de40c29f0c9135682)

Member

SWAPAN KUMAR ROY

3 years ago

Sorry, reversal brick required to be formed from 120 by minimum 20(10+10) points ,i.e 100 0r below.

1

Reply

![PRASHANT SHAH](./images/img_lp0u4t.jpg)

Author

PRASHANT SHAH

2 years ago

Reply to
[SWAPAN KUMAR ROY](index.md)

Hope the construction part is clear to you.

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