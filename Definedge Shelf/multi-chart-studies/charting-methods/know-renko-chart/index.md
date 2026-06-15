[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Multi Chart Price Action Trading

- [Index(0)](../../../category/multi-chart-studies/index-multi-chart-studies/index.md)
- [Introduction(1)](../../../category/multi-chart-studies/introduction-multi-chart-studies/index.md)
- [Technical Analysis(2)](../../../category/multi-chart-studies/technical-analysis-multi-chart-studies/index.md)
- [Candlestick & P&F(0)](../../../category/multi-chart-studies/candlestick-pf/index.md)
- [Pullbacks(0)](../../../category/multi-chart-studies/pullbacks/index.md)
- [P&F and Renko(0)](../../../category/multi-chart-studies/pf-and-renko/index.md)
- [Charting Methods(6)](../../../category/multi-chart-studies/charting-methods/index.md)
- [Multi-chart trading(2)](../../../category/multi-chart-studies/multi-chart-trading/index.md)
- [Matrix & Scanner(2)](../../../category/multi-chart-studies/matrix-scanner/index.md)
- [Setups on Multi charting methods(7)](../../../category/multi-chart-studies/setups-on-multi-charting-methods/index.md)
- [Bibliography(1)](../../../category/multi-chart-studies/bibliography-multi-chart-studies/index.md)

## Renko chart

by **PRASHANT SHAH** -

Renko is another charting method that belongs to the “noiseless” category, i.e. a chart which is free of relatively minor price moves.

Renko charts have their origins in Japan where they were used during the 19th century. They were introduced to the rest of the world by Steven Nison who discussed this methodology in his book, _Beyond Candlesticks_.

I have explained this charting method in greater detail and covered it right from the basics to the advanced use of Renko charts in my book _Profitable trading with Renko charts._

In Japanese, Renko means brick; that is why Renko charts are also known as brick charts. A Renko chart is categorised as noiseless because it eliminates insignificant price action. Also, the Renko chart is a one-dimensional chart because its plotting only takes price into account.

Like P&F charts, simplicity and objectivity are the major advantages of Renko charts. Renko is a complete charting system that is objective in nature and applicable on all types of financial instruments and over all time frames.

Renko charts also removes the noise from the line chart and present the clear picture but the presentation is different from P&F.

Renko charts are constructed, or plotted, by connecting two prices.

See below image.

![](./images/image-207.png)

Above is the image of a simple line chart that is drawn by connecting successive closing prices. The closing prices at 100 and 105 are connected by a line.

Instead of connecting the closing prices with a line, a Renko chart connects the two prices by drawing a box as shown below.

![](./images/image-208.png)

A Renko chart is drawn by connecting closing prices of a minimum stipulated price difference as a box, called a brick.

The box drawn by connecting both the prices is called a brick; hence the chart name Renko. So, every brick would represent two prices, a high price and a low price. In the above example, the brick’s low price is 100 and its high price is 105.

The brick shown below is bullish because the price is rising. Typically, bullish bricks are drawn hollow while bearish bricks are filled with colour.

Continuing the example, if the price goes up to, say, 110, another brick would be drawn diagonal to the existing brick, starting from the existing brick’s top right corner.

![](./images/image-209.png)

The second brick plotted is also a bullish brick as the new price has closed above the previous brick’s price level. The low price of the new brick is 105 and the high price is 110. Note that 105 is also the high price of the previous brick, and we drew the current brick starting from that price.

![](./images/image-210.png)

Another bullish brick will get drawn in the same manner if the price advances further.

The low price of the latest brick (Brick 3 in above image) is 110 and its high price is 115. Further bricks will be formed in the same way if the price keeps moving higher. If the price starts moving down, however, and falls below the low price of the previous brick, we need to draw a bearish brick.

In the example in the above image, the current high price is 115 and the low price is 110. For a reversal, the price has to move down to 105, or below that, which is the low price of the previous brick.

![](./images/image-211.png)

Above image shows the bearish brick that would be formed were the price to fall to 105.

A new bearish brick is drawn diagonal to the bottom right corner of the previous brick. In the example above, if the price falls even further and goes below 100, then another bearish brick will get drawn, starting from the bottom right corner of the current bearish brick. On the other hand, if the price moves back up above 115, a bullish brick will get plotted from the top right corner of current brick.

Based on the above discussion on brick construction, you will readily appreciate that the level where a continuation, or a reversal, brick will get plotted is known in advance. For instance, in the case of the Renko chart in the image shown above, you know the price levels where bullish or bearish bricks will get printed. This is an important aspect from a trading perspective.

The brick value selected defines the price action which the user considers is significant enough to be captured in the chart. In the previous image, for example, a brick will be plotted only when the price has moved by at least 5 points, or multiples thereof.

So, if price moves from 100 to 105, a bullish brick is formed. A brick will not be formed if the price is even one tick below 105. Accordingly, if the price is at 104, the Renko chart will not plot anything. Thus, the defined brick value also determines the frequency of bricks and the noise that we want to eliminate.

It is important to grasp that the next bullish brick will be plotted if the price closes either at or above, 115. It is not necessary that the price must break out, or close, above 115. Similarly, for a bearish brick to be plotted at 105, the price has to close either at or below, 105.

So, the rules for forming the bullish or bearish bricks are clear and objective. Objectivity and noiselessness are the two most important advantages of Renko charts, besides their visual appeal.

5-point brick value discussed in above example is a brick value for 5 absolute points. We discussed absolute, ATR and log box-values for P&F. Same concept is applicable for Renko charts as well.

Most software use ATR brick values and absolute brick value. I have designed Long Renko charts as well which is available in Definedge products such as TradePoint and Zone. I consider it as a interesting invention in this field because it makes Renko charts practically trade-able and extremely useful.

**Log Brick Value**

In the earlier examples, we discussed the plotting of Renko charts using absolute brick values, such as 5 or 10. Actually, Renko charts can be plotted with any number. But often a chart moves in a wide range which makes defining the brick value difficult. Take, for instance, a stock like Yes bank that was trading at Rs. 400 in August 2018 and subsequently crashed to Rs.10 in March 2020. A brick value of 4, when the stock was trading at Rs. 400, would have represented 1% of the prevailing price. But if the chart were plotted with the same brick value when the price had dropped to Rs. 10, the brick value of 4 would represent 40% of the prevailing price.

This example illustrates the problem associated with using absolute brick values for Renko charts, especially when studying a long-term chart. There are many examples of stocks moving in a wide price range where it would be illogical to use a single brick value to capture price action across wide charts.

So, if we use a 1% log scale, a bullish brick will be plotted when the price moves higher by 1%, irrespective of its absolute value. Similarly, the next bullish brick will get plotted when the price again moves higher by 1%. On the other hand, a bearish brick will be plotted if the price drops below the low of the previous brick. For a reversal from a bearish to a bullish brick, the price must move past the high of the previous brick.

To summarise, the manner of construction remains the same, but a log brick value is used instead of the absolute brick value. This makes the chart consistent in terms of brick value, and price patterns too become more relevant.

Remember, the X-axis in a Renko chart does not capture time. Therefore, a series of bullish or bearish bricks can represent the price action of many days.

Below is the Renko chart of Hindalco with 1% brick value.

![](./images/image-212.png)

Instead of plotting charts using weekly or monthly price data, I recommend plotting higher brick value charts using the daily price data in order to analyse the bigger time frame picture, as follows:

- For short term analysis, one can use a 0.25% to 1% brick value based on daily price data.
- Use a 1% to 3% brick value daily chart to get a medium term picture; and
- Use a 3% to 5% daily brick value chart to get a much larger time frame picture.

For intraday time intervals, I recommend using one-minute price data for plotting the charts. One can use 0.25% brick value for stocks. and I recommend using 0.10% and 0.25% brick values for Nifty and Bank Nifty charts on the one-minute time frame. With experience, one can adjust these brick values as per one’s trading style and preferences.

**Daily timeframe on End-of-the-day chart and One-minute timeframe on intraday chart are lowest possible time intervals. The biggest advantage of P&F and Renko charts is that you can trade lowest possible time intervals. It removes ambiguity and reduces impact cost to a great extent.**

One minute time frame becomes very dynamic on P&F and Renko charts. You can even trade positional systems very effectively on these charts.

The major difference between Point & Figure chart and the Renko chart is that P&F charts are plotted vertically however Renko charts are plotted diagonally. P&F charts need box-value and reversal value to plot however Renko chart only need brick-value to plot.

See below image of a swing move plotted in Renko chart.

![](./images/image-213.png)

See below image.

![](./images/image-214.png)

The formation in line chart is same that we discussed earlier for P&F chart. The pattern in Renko chart is different from the one in P&F but it also removes noise of the line chart.

**The formation of bricks is a unique feature of Renko charts which no other chart category possesses.** The different combinations of bricks can help us in analysing both trends and setups. I have explored and analysed numerous possible combinations and come up with a comprehensive list of unique Renko patterns in my Renko book.

Below are the basics bullish swing breakout patterns defined on Renko charts.

**Swing Breakout Patterns**

A series of bullish or bearish bricks represents a swing move, minus unnecessary noise.

Below chart explains swing breakout formations.

![](./images/image-215.png)

A bullish swing breakout from an immediate previous swing high (left) and a bearish swing breakout from an immediate previous swing low (right)

A swing high gets formed when a bearish brick appears after a series of bullish bricks. If the next series of bullish bricks goes above the immediate previous swing high, it then triggers a bullish swing breakout. To complete a bullish swing breakout, the price needs to print one brick above the prior swing high.

Correspondingly, if the next series of bearish bricks goes below the low of an immediate previous swing low, and prints one brick below it, the bearish swing breakout is then triggered at that brick.

Bullish and bearish swing breakouts in the daily 0.25% brick value Renko chart of Nifty are shown below.

![](./images/image-216-1024x555.png)

All patterns marked A are bullish swing breakout and all patterns marked B are bearish swing breakouts in the above chart.

- A bullish swing breakout pattern fails if the price falls one brick below the swing low.
- A bearish swing breakout pattern will get invalidated if the price goes one brick above the swing high of the pattern - see below image.

![](./images/image-217.png)

The failure levels highlighted in above image can be used as stop loss when initiating trades.

This approach has the advantage of objectively identifying the initial risk in the trade. If the risk in a particular trade is unaffordable, you can skip that trade and wait for the next suitable opportunity. Or, you can adjust the position size while initiating the trade and add to the position later if the initial stop loss is too wide. This affordability aspect is can be easily defined and becomes an integral part of patterns only in case of P&F and Renko charts.

The swing breakout is a simple and effective method of trading. It can also be combined with traditional tools of analysis.

Before reading further, observe below image and guess at what level bullish swing breakout will get occurred.

![](./images/image-218.png)

From the chart shown above, it can be observed that a bullish swing breakout will occur if the price goes to, or above, 1,100.

![](./images/image-219.png)

Bullish swing breakout gets formed above 1,100 after a series of bullish bricks triggered a bullish swing breakout pattern when the latest brick got formed at the price level of 1,100.

As you might have noticed, it is possible to know in advance the price level where the swing breakout formation will get triggered. Equally, swing points are easy to define and scan.

Remember this basic rule: a Renko chart is bullish if the last pattern is a bullish swing breakout and it is bearish if the last pattern is a bearish swing breakout.

Below are some properties of Renko chart.

- Renko chart moves only when price moves.
- The price plotting is diagonal in nature
- Price is divided into fixed-size boxes called bricks
- A brick in Renko chart represents trend. It is drawn by connecting two prices
- A single brick can have multiple sessions involved since the brick will not get formed if the plotting criteria is not met
- Single session can have multiple bricks
- Continuation and reversal prices are known to a trader at all points in time.
- Renko charts can be plotted using any price – daily, weekly, monthly, yearly or any other intraday time interval. The patterns and their interpretation is the same, irrespective of time frame chosen. I prefer daily over other charts and one minute over other time interval charts.
- Objectivity is the biggest advantage of Renko charts. They produce less frequent and more productive trades; risks can be clearly measured and setups can be tested.
- Brick-value needs to be defined while plotting the Renko chart
- Volume is plotted below each brick but it shows the total volume of the session in which that brick got printed. Hence, if multiple bricks have got printed for a single session, all those bricks will show same volume
- Suitable for markets or instruments that only has closing price or single price data. For example, Mutual fund, relative strength, straddle/strangle option charts etc.

There are many other objective price patterns and extensions which can be used on Renko charts effectively. The indicators on Renko charts are plotted on the bricks hence their behaviour is totally different.

Let me explain an interesting thing related to this.

[Previous](../know-pf-chart/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_97jhc3.jpg)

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

![Pushpa Ranjan](./images/img_bttl5s.jpg)

Member

Pushpa Ranjan

3 years ago

thank you sir.i want to meet you sir one time please.

1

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