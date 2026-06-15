[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Point & Figure Chart

- [Index(0)](../../../category/point-figure-chart/index-point-figure-chart/index.md)
- [Introduction(4)](../../../category/point-figure-chart/introduction-point-figure-chart/index.md)
- [Basic Pattern(5)](../../../category/point-figure-chart/basic-pattern-point-figure-chart/index.md)
- [Major Patterns(12)](../../../category/point-figure-chart/major-patterns-point-figure-chart/index.md)
- [Trendlines & Counts(4)](../../../category/point-figure-chart/trendlines-counts-point-figure-chart/index.md)
- [Advanced Patterns(21)](../../../category/point-figure-chart/advanced-patterns-point-figure-chart/index.md)
- [Indicators(10)](../../../category/point-figure-chart/indicators-on-pf/index.md)
- [Strategies & Setups(7)](../../../category/point-figure-chart/strategies/index.md)
- [Other Reversal values(3)](../../../category/point-figure-chart/other-reversal-values/index.md)
- [Support - Resistance(5)](../../../category/point-figure-chart/support-resistance/index.md)
- [More on chart settings(5)](../../../category/point-figure-chart/more-on-box-value-parameters/index.md)
- [Matrix & Systems(3)](../../../category/point-figure-chart/matrix-systems/index.md)
- [Backtesting(6)](../../../category/point-figure-chart/backtesting/index.md)
- [Dynamic P&F(4)](../../../category/point-figure-chart/dynamic-pf/index.md)
- [Trading aspects(8)](../../../category/point-figure-chart/trading-aspects-point-figure-chart/index.md)
- [Bibliography(1)](../../../category/point-figure-chart/bibliography-point-figure-chart/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Moving Average

by **PRASHANT SHAH** -

Kenneth Tower introduced moving averages based on Point & Figure charts that proved to be a remarkable work in the field of technical analysis. Moving average is the most basic indicator that we use in all types of charts. It can be applied on Point & Figure charts too. A 10-day Moving average on bar or candlestick chart calculates average price of the last 10 prices, usually the closing price. It can be calculated on open, high or low prices also but with one given price point. Same way Moving average of last 10 Point & Figure columns can also be plotted by using one price from every column.

There are two methods to pick single price from the column:

###### **1)  Mid-price method**

This is a traditional method and widely used. Average price or mid-price of every column is a proxy price considered for calculating the moving average. Below is the formula:

Mid-price of every column: (High price of the column + Low price of the column) / 2

**Image 4.1.1: Moving average calculation**

![](./images/image-870.png)

Image above shows 1 column simple moving average plotted by connecting the mid-price of every column. Mid-price of the first column is 130 as per formula shown above. Mid-price of second column is also 130. Flat line is drawn showing the moving average on these columns. Mid-price of the third column is 150 and fourth column is 160. All these prices are connected to draw the one column moving average line. It is worth noting that fourth column is of 'O' that shows a downward price move but moving average went up because the mid-price of the column was higher than its previous column.

Moving average for any parameter can be calculated in the same manner. First plotting price of a 10 column moving average will be calculated based on the average price of last 10 columns’ mid-price. New column will come with new mid-price. Moving average will be calculated in the usual manner only by taking new price in account and dropping the first price of the series.

Note that with mid-price moving average method, for price to go above 1 period moving average requires mid-price of that column to be above mid-price of its previous column. Hence, with this method, mid-price of a column should be above moving average to call it a breakout. High of the column of 'X' above moving average is not a breakout but the mid-price of that column should be above the moving average to qualify as a valid breakout. Same way, mid-price of the column of 'O' should be below moving average line to call it a valid negative breakout below the moving average line.

Below is the Nifty bank 0.50% x 3 P&F chart showing the 5 column moving average plotted with mid- price method.

**Figure 4.1.1: Nifty bank daily 0.50% x 3 cl Point & Figure chart**

![](./images/image-871.png)

###### **2)  Closing price method**

Another method is to consider closing price of the column as a proxy price of that column. Don't let the name confuse you, the closing price of column of 'X' is high price of that column and need not be the actual closing price on any given day. Similarly, closing price of column of 'O' is low price of that column. This is relatively simple method to understand.

**Image 4.1.2: Moving average calculation**

![](./images/image-872.png)

Image above shows the moving average plotted by connecting the closing prices of every column, that is high price of column of 'X' and low price of column of 'O'. Rest of the things remain same, moving average of any parameter can be calculated in the same manner using this method.

With closing price method, it is not necessary that the mid-price of that column should be above moving average to qualify as a valid breakout. A column of 'X' going above the average line is a valid breakout and column of 'O' going below the moving average is valid downside breakout.

Below is the Nifty bank 0.50% x 3 P&F chart showing the 5 column moving average plotted with closing price method.

**Figure 4.1.2: Nifty bank daily 0.50% x 3 cl Point & Figure chart**

![](./images/image-873.png)

Both these moving averages can be plotted using Simple Moving Average (SMA), Exponential Moving Average (EMA), Weighted Moving Average (WMA), Adaptive Moving Average (AMA) or any other method of calculating the moving average.

Calculation of moving average remains same on P&F charts but they are different in nature. A column represents a trend and don't occur at fixed time interval. A column may consist of many days or months or quarters and will produce just one price for calculation of moving average. So a 10 column average on P&F chart is average price of last 10 swings.

P&F chart connected with 1 SMA using closing price method was shown in the chapter x. The obvious question by now is which method should be used. Both are good if the plotting is understood. Look at the figure below showing below 10 column Moving average plotted using both the methods. Blue line is the moving average plotted with average price method and Red line is one plotted with closing price method.

**Figure 4.1.3: Nifty bank daily 0.25% x 3 cl Point & Figure chart**

![](./images/image-874.png)

There is not much of a difference between them when the parameter used is not small. However, a moving average with closing price method would be preferred because it doesn't require the mid- price of column to be above the moving average to indicate a valid breakout. This makes it simple to comprehend and use the crossovers effectively.

All methods of reading moving averages are applicable to Point & Figure charts too. A 45-degree trend line is a far superior method for trend identification and no other indicator is required if one understands the 45-degree trend line. But moving average can act as an effective substitute for 45- degree lines for the purposes of trend identification. Moving average can also be useful while designing the systems and back-testing the occurrences. In this way, all usages of a 45-degree trend lines that we discussed in prior chapters are applicable to moving averages. Hence, trend can be trailed using moving average line, patterns can be filtered using moving averages and pull-backs to average line can be traded with relevant patterns.

With moving average, Uptrend can be defined as price trading above the moving average and Downtrend as price positioned below moving average. So if we replace 45-degree lines with moving average, basic system with trend filtration rules are as follows:

- Trade long when Double Top Buy pattern is triggered above the moving average line.
- Exit long trades when Double Bottom Sell signal is formed.
- Trade short when Double Bottom Sell signal is triggered below the moving average line.
- Cover short trades when a Double Top Buy signal is formed.

Moving average and price crossover is a traditional technique which is simple and successful that has stood the test of time. The major problem with this technique on time-based charts is the whipsaws during the sideways move. That problem is effectively dealt with, in P&F charts. The P&F charts by default filters out most of the noise, resulting in fewer columns during the sideways period. The moving average will therefore remain flat during such phase. Trades are placed based on patterns instead of crossover that will generate far lesser trades and hence fewer whipsaws. The whipsaws will be far lesser and the trending phase will not be missed out due the breakout technique inherent in the P&F methodology.

Figure shown below is 1% x 3 P&F chart of Aban plotted with daily closing prices. Plotted on it is a 20-column average with closing price method. Fresh Buy signals above average line and Fresh Sell signals below average line are shown in the chart.

**Figure 4.1.4: Aban daily 1% x 3 cl Point & Figure chart**

![](./images/image-875.png)

The moving average is in sync with the price swings during this phase. Below is the 15 years chart from June 2001 to Jan 2016 of Aban with same parameters to visualize the effectiveness of the moving average.

**Figure 4.1.5: Aban daily 1% x 3 cl Point & Figure chart**

![](./images/image-876.png)

You will notice in the chart above that simple crossover of averages along with pattern confirmation could be an effective trading technique.

Various systems can be designed using moving average and P&F patterns. One can also explore the use of exponential or weighted averages in P&F charts. Normally a 10- or a 20-column average suits all timeframes and box-values. It can also be easily back-tested and optimized for every instrument before using it. Exit can be applied based on penetration of average line as well.

Moving average in trending markets act as an excellent tool to identify pullback trade setups. Bullish Poles and Bear traps and its variations that touch the moving average line indicate rejection of price at the moving average line and prove the strength of the average line. It indicates that correction is complete and that the price is set to resume the earlier trend. Image below shows the bullish and bearish pullback setup with the help of moving average line.

**Image 4.1.3: Moving average pullback**

![](./images/image-877.png)

Below is 0.50% x 3 P&F chart of SKS micro-plotted using daily closing prices.

**Figure 4.1.6: SKS micro daily 0.50% x 3 cl Point & Figure chart**

![](./images/image-878.png)

All arrows in chart indicate bullish patterns that occurred near the moving average line. Pattern A is negation of the High Pole pattern. Pattern B is an affordable Double Top Buy taking support at the moving average line. Pattern C is bullish Broadening formation. Pattern D is 100% Pole and also a Bear Trap. Pattern E is Bullish Double Broadening formation. Pattern F is 100% Pole near the average line.

People tend to focus on the support level in a Downtrend and resistance in an Uptrend but it should be the other way around. The best advantage of identifying support level in Uptrend is that it provides an opportunity to go along and participate in the trend with a better risk–reward proposition. Appearance of bullish pattern makes it a powerful trading set up. Same way knowing resistance in a Downtrend confirmed by bearish setup is the opportunity to trade short. Pattern confirmation is the key, because it offers a with clear entry and exit norms.

**Figure 4.1.7: Hindalco daily 1% x 3 cl Point & Figure chart**

![](./images/image-879.png)

All patterns shown in the chart above are bearish patterns touching the average line. Pattern A is Bearish 100% pole. Pattern B is Bull Trap, which is also a Follow-through to pole at point A. Pattern C is Bullish pattern reversed and bearish Double pattern. Pattern D is Double Bottom Sell which is a Follow-through to Bull Trap. Pattern E is High Pole. Pattern F is Bearish 100% Pole.

When and which pattern must be traded can be effectively determined using trend identification filter like moving average. For setup based trading, pullback and flirting patterns are the best opportunities to trade with the moving average indicator. Remember, pullback setup is effective in established trends hence ensure that the slope of the moving average line is rising for trading bullish setups and falling while using bearish setups. Trading performance will be improved considerably if trades are filtered by the slope of the moving average line.

Many studies are conducted for choosing the parameter for moving average on usual charts. Different parameters suit to different instruments. Thankfully there are limited choices with P&F. Broadly 5, 10, 15, 20 or 30 column averages can be used. Back-testing and optimization techniques can help in identifying the right parameter for an instrument. One can also use Fib numbers as moving average length. Start with 10 or 20. One of them will typically suffice. I am a fan of simple and round numbers but odd or middle numbers can be used as an alternative. It also depends on the behavior of the instrument, some works well with 20 and some with 15. Most importantly, parameter should be used based on the setup you want to trade. If you are trading a system for price average crossover then begin with applying 20 because it may suit more. If you are looking for pullback setup then 10 would be better number to begin with.

Double and triple moving average crossover reading can be applied on Point & Figure charts for trend filtration. But besides that, there is one more interesting observation when triple moving average is applied on a P&F chart. Below is a 0.25% x 3 P&F chart of Star shown along with 10,15,20 column simple moving average.

**Figure 4.1.8: Star daily 0.25% x 3 cl Point & Figure chart**

![](./images/image-880.png)

Circled area is an area of convergence. Three averages coming close to each other is a convergence that shows the consolidation phase. On P&F chart, convergence indicates a period of consolidation post which a breakout and a trending move is expected. The basic signal after convergence will indicate the direction of the breakout

Triple moving average configuration of short-term moving average positioned above the medium and the medium above the long term, works well on P&F charts too. I recommend 10, 15 and 20 moving averages for the same, only on a lower box-value charts such as 0.25% (Refer slot 1 charts from the chapter on box-value). Trade patterns during such cases and ignore when averages are in converging mode. It helps in trading clear charts and avoiding stocks which are in consolidation/confusing zone.

Adaptive moving average (AMA) is a type of moving average developed by Perry Kaufman that takes care of the market noise. It uses the smoothing constant (SC) and Efficiency Ratio (ER) to calculate the moving average, which results in the average line that goes flat when the trend is not strong. Rising and Falling lines indicate a trending phase. Setups can be developed based on the slope of the line. Parameter should be lower when plotted using the closing method but they nicely complement the P&F setups basically because of its nature of going flat during uncertain times. Below is 0.50% x 3 P&F chart of Nifty bank along with 20-column AMA applied on them. Arrow marks show the pullback setups.

**Figure 4.1.9: Nifty bank daily 0.50% x 3 cl Point & Figure chart**

![](./images/image-881.png)

Idea of averages on P&F charts was a great invention indeed that has opened opportunities to explore these charts in many ways. Apply them and have a feel. You may find many other ways to utilize them. It can also be used along with Bollinger bands which is our next discussion.

###### **Summary**

- Concept of moving average on P&F is fascinating.
- Trend is bullish when price is above average line and bearish when it is below average line.
- Patterns can be filtered with the moving average line.
- Trade pullback setups to moving averages.
- Trend can be ridden using 10 or 20 column moving average line.
- Different systems can be designed with P&F patterns and single moving average, or double– triple moving average crossovers.
- Triple moving average convergence and P&F pattern breakout indicate significant price consolidation breakout.

[Previous](../volume-on-pf/index.md)

[Next](../bollinger-bands-2/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_gr61ok.jpg)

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

- [Affordability Patterns](../../basic-pattern-point-figure-chart/affordability-patterns/index.md)
- [Trading Column Reversal](../../advanced-patterns-point-figure-chart/trading-column-reversal/index.md)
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