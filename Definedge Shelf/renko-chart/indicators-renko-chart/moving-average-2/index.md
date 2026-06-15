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

## Moving Average

by **PRASHANT SHAH** -

Moving average is the most basic indicator that we use in all types of charts. It can be applied on Renko charts, too. A 20-day moving average on a bar or candlestick chart calculates the average of the latest prices, usually the closing price. Similarly, a moving average of the last 20 Renko chart bricks can also be plotted by using one price from every brick. I recommend using the closing price of the brick for calculation purposes. Remember, the closing price of a bullish brick is the high price of that brick and need not be the actual closing price on any given day. Correspondingly, the closing price of a bearish brick is the low price of that brick.

Below image shows moving average plotted by connecting the closing price of each brick; that is the high prices of bullish brick and the low prices of bearish bricks. All these prices are connected to draw the one-brick moving average line. The moving average of any length can be calculated in this manner. Thus, the plotting price of a 20-brick moving average will be calculated based on the closing prices of the previous 20 bricks. Each new brick will come with a new closing price. The moving average will be calculated in the usual manner by taking only the latest 20 prices into account and successively dropping the first price of the series.

![](./images/image-466.png)

Have a look at below chart. A 20-brick simple moving average line on _a_ 0.50% brick value daily Renko chart of Nifty

![](./images/image-467.png)

A bullish brick going above the average line is a bullish breakout, while a bearish brick going below the moving average line is a bearish breakout.

Moving averages on Renko charts can be plotted using simple moving average (SMA), exponential moving average (EMA), weighted moving average (WMA), adaptive moving average (AMA), or any other method of calculating moving averages.

As discussed in first chapter, Unlike in other forms of charting, bricks in Renko charts are plotted diagonally. Also, there could be multiple bricks even for a single day when there is a significant price move. Hence, the parameter for the indicators that we normally use need to be increased. I recommend applying 40-brick exponential moving average on Renko charts for all instruments and all time frames. Also, I prefer exponential moving average in Renko charts because it gives more weight to the more recent bricks.

All methods of reading moving averages are applicable to Renko chart, too. Moving averages are also useful while designing and back testing trading systems. Hence, a trend can be trailed using a moving average line, patterns can be filtered using moving averages, and pullbacks to average line can be traded with relevant patterns.

An up trend can be objectively defined as a phase when the price is trading above the moving average line and a down trend as a phase when the price is positioned below the moving average line.

Moving Average Trading System on Renko Charts

Here is a basic trading system of using moving averages on Renko charts:

- Trade long when a bullish pattern is formed above the moving average line.
- Exit long trades when a bearish pattern is formed whether above the MA line or below it. MA filtration is required for entry pattern.
- Trade short when a bearish pattern is formed below the moving average line.
- Cover short trades when a bullish pattern is formed, whether above or below the moving average line..

Have a look at below charts.

Extensions along with 40-brick exponential moving average line on a 1% brick value daily Renko chart of Hindalco

![](./images/image-468.png)

All extensions in above chart are plotted from bullish one-backs or two-backs above the moving average line — and from bearish one-backs or two-backs below the moving average line. Notice the invalidation of the zigzag pattern at Point A which happens to be above the moving average line. The Renko support formation at Point B above the moving average line provides trend confirmation. Pattern C is a multi-brick breakout occurring above the moving average line. These are patterns we have discussed in the earlier chapters, but when you spot them using the moving average line as a trend filter, you get trend confirmation which adds valuable information. Point D is the culmination of a series of bearish bricks, but the price bounced back up from the moving average line. If you notice carefully, this is a bullish 123 pullback formation. The price entered into the breakout Pattern C and bounced back. Pattern E is a bearish two-back but the price flirted around the moving average and was rejected. A pullback pattern near or above the moving average line is a very effective way of trading and offers affordable initial risk. Pattern E is followed by a series of bearish continuation one-back patterns.

**Filtering Patterns with Moving Averages**

Moving averages on Renko charts are, thus, valuable in pullback formations. Pullback patterns can be filtered by the moving average line. Here is how. The bullish pullback setups that we discussed in pattern section can be utilised when these occur above the moving average line, and the bearish pullback setups can be used when these price below the moving average line. Have a look at below chart.

Pullback patterns with a 40-brick exponential moving average line on the 0.50% brick value daily Renko chart of Tata Elxsi.

![](./images/image-469.png)

Pattern A is a Renko support level. The brick reversal going above the moving average line adds to the importance of this support formation. The positive brick reversal at A is followed by multi-brick breakout above the moving average line, confirming the strength of the up trend and the recent support pattern. Pattern B is a bullish retracement pattern which retraced between 25% and 66% of the earlier strong series of bullish bricks. There was a bullish brick reversal above the moving average line, suggesting that the trend was bullish. This adds a lot of context and meaning to the reversal.

Pattern C is a bullish retracement as well but turned out to be a bearish one-back formation. The price was, however, positioned above the moving average line and a bullish weak breakout at Point D at the moving average line was a bullish development. Pattern E is a bullish 123 pullback pattern testing the average line. This is additional confirmation of the pattern and offers a low risk entry opportunity. This was followed by bullish two-back and one-back continuation patterns above the moving average line.

Confirmation by the moving average adds to the strength of a pattern. Bullish reversal formations above the moving average line and bearish reversal formations below the moving average line are pullback patterns which are very productive from a trading perspective and are highly recommended.

Like with patterns, the moving average acts as an effective trend identification or trend filter mechanism which completes the trading setup in the case of extensions as well. We can focus on bullish extensions when the price is above the moving average and on bearish extensions when the price is below the moving average line.

Earlier in the book we discussed the 123 swing extensions. We can use the moving average as a trend filtration tool for extensions and focus on those extensions that are in sync with the moving average. Thus:

- When the price is above the moving average level, we should consider bullish extensions.
- When the price is below the moving average line, we should focus on bearish extensions.
- Extensions plotted against the moving average line are counter-trend extensions.

Below is a chart of Just Dial showing extensions from swing breakouts, filtered with the help of a moving average line.

Swing breakouts filtered with 40-brick exponential moving average on the 1% daily brick value Renko chart of Just Dial

![](./images/image-470.png)

Below is a chart of KPIT showing extensions from swing breakouts filtered with the help of a moving average line.

Swing breakouts filtered with a 40-brick exponential moving average on the 1% brick value daily Renko chart of KPIT.

![](./images/image-471.png)

The price is in a clear up trend and can be traded effectively using bullish patterns occurring above the moving average line. Bullish extensions are plotted from bullish swing breakouts; notice that Pattern A and Pattern B are bullish retracement formations. They occurred above the moving average line suggesting that the price had completed the retracement. This was confirmed by a brick reversal in the direction of the established trend. Pattern C is a bullish 123 pullback above the moving average line. Pattern D is a bullish weak breakout near the moving average line, followed by a bullish strike-back follow through which is also a bullish two-back.

Moving averages can also be used as a stop loss for riding the trend.

**Trading Moving Average and Price Crossovers**

Moving average and price crossover is a trading technique which is both simple and successful, and one that has stood the test of time. The major problem with this technique on time based charts is the whipsaws that get generated during sideways markets. That problem is effectively dealt with in Renko charts. By default, Renko charts filter out most of the noise, resulting in fewer bricks being formed during a sideways period. The moving average will therefore remain flat during such phases. Trades placed based on patterns instead of bricks and average line crossovers will generate far fewer trades and hence fewer whipsaws. Trend of moving average line goes flat during brick consolidation period. We have discussed trades based on Renko patterns instead of simple brick and average line crossover; this will generate fewer whipsaws and help in controlling the number of trades. Renko chart will produce a series of bricks during trending phase, ensuring that a trend is not inadvertently missed by following this method.

When and which pattern must be traded can be effectively determined using a trend identification filter such as moving averages. You will notice in the chart in above KPIT chart that a simple crossover of averages, along with pattern confirmation, could be an effective trading technique here.

In trending markets, moving averages act as an excellent tool to identify pullback trade setups. Weak breakouts, retracements and its variations that touch the moving average line indicate a rejection of the price at the moving average line and confirm the strength of the average line. They also indicate that the correction is complete and that the price is now set to resume its earlier trend.

**Trading with Multiple Moving Averages**

We can also plot two or three moving averages on Renko charts the same way as it is done on other charts. Usually, crossovers of moving averages are traded when two or more moving averages are used and this logic is applicable in Renko charts too.

With two moving averages, the trend is bullish when the short-term moving average line crosses above the longer term moving average line; while it is bearish when the short term moving average line falls below the longer term moving average line.

I recommend using 20- and 40-brick exponential moving averages as the short term and the longer term average, respectively. The number of whipsaws that usually occur with the multiple moving average crossover technique during a sideways period gets significantly reduced on a Renko charts due to its inherent construction methodology, and by using a combination of patterns.

Below is a 1% brick value Renko chart of Voltas plotted with 40-brick EMA and 20-brick EMA lines.

40-brick and 20-brick exponential moving averages lines on a 1% brick value daily Renko chart of Voltas.

![](./images/image-472.png)

Point A is where the 20-brick EMA line crosses above the longer-term 40-brick EMA line, which is a bullish crossover. At Point B, the 20-brick EMA line falls below the longer-term 40-brick EMA line. This is a bearish crossover. Point C is again a bullish crossover.

The crossover method can also be applied on higher brick value charts, particularly for mid cap or small cap stocks for riding the trend. Lower brick values for investment purpose in small cap or midcap stocks might result in over-churning.

Below is a 3% brick value Renko chart of Tata Coffee plotted with 40-brick EMA and 20-brick EMA lines.

40-brick and 20-brick exponential moving averages on the 1% brick value daily Renko chart of Tata Coffee.

![](./images/image-473.png)

This is a 10-year chart. The bullish crossover that occurred at Point A remained intact till point B. While the period X was a sideways phase but there weren’t frequent crossovers of moving average lines that typically generate whipsaws. In fact, there was no whipsaw in the above case. Point C shows another bullish crossover. Notice that during Period Y, when the price was volatile, the moving averages did not produce whipsaws.

Below is a chart of Thomas Cook with two moving average lines.

40- and 20-brick exponential moving averages on a 3% brick value daily Renko chart of Thomas Cook.

![](./images/image-474.png)

There is a bullish crossover at the arrow mark, and no bearish crossovers thereafter. But, more importantly, frequent crossovers are absent in the circled area where the price was volatile and stuck in a range. The reduction in whipsaws is an important trait of the Renko method, which increases the productivity of the trades.

The combination of moving averages and chart patterns is an effective trading approach on Renko charts. The parameters given here are not rigid. I am not a great fan of optimising parameters. Just experience and evolve, you may find something better than what I did.

[Previous](../volume-on-renko/index.md)

[Next](../rsi-2/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_bzzqni.jpg)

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