[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Master Momentum Investing & Trading Strategies

- [Index(0)](../../../category/master-momentum-investing-trading-strategies/index-master-momentum-investing-trading-strategies/index.md)
- [Introduction(3)](../../../category/master-momentum-investing-trading-strategies/introduction-master-momentum-investing-trading-strategies/index.md)
- [Understanding Momentum(2)](../../../category/master-momentum-investing-trading-strategies/understanding-momentum/index.md)
- [Part I: Investing Strategies(9)](../../../category/master-momentum-investing-trading-strategies/part-i-investing-strategies/index.md)
- [Part II: Trading Strategies(14)](../../../category/master-momentum-investing-trading-strategies/part-ii-trading-strategies/index.md)

## Chapter 6: Momentum Indicators

by **PRASHANT SHAH** -

_“Chase the vision not the money, money will end up following you.”_ – Tony Hsieh

* * *

Our momentum strategy engine enabled us to select the conditions and design a momentum strategy plan.

People also use various technical trading strategies. How about including those strategies in the strategy engine? Will it improve the performance or just end up complicating it? These thoughts led me to explore the possibility of including technical strategies in the engine.

Normally, the strategies that people practice are a combination of the patterns and indicators on various charting methods.

We discussed the above 200-period moving average in the previous section. The moving average is effective in identifying trends. There are other indicators similar to the moving average that can be used as a trend filter.

There are a few other technical indicators known as momentum indicators. They are designed to identify momentum and are popular among traders. Momentum indicators can help design strategies for investment and trading. The analysis of the momentum indicator is also helpful in analysing market strength, trends, and momentum.

Traders and investors use momentum technical indicators to measure the speed and strength of a stock’s price movement. These indicators help to identify whether a stock is gaining or losing momentum. The formula for these indicators is already widely available on the internet.

There are two objectives of discussing these indicators in this chapter.

First, even traders who use it do not spend enough time understanding them. This results in a lack of conviction and an inability to make effective use of these indicators. I will focus on explaining these concepts in a simplified manner to help you understand how to use them effectively from both trading and investing perspectives. This discussion will also help in discussing momentum-trading strategies in the second part of the book.

Second, we explore the possibility of using these indicators in the momentum investing strategy engine. Our objective is to determine whether their inclusion can improve the performance.

I have included some of the most commonly used technical momentum indicators. There are many other indicators, and the concepts we discuss are applicable to all of them. This section will help you to understand the possibilities and gain tones of ideas for designing the investment setup.

In this chapter, I have taken MIP-12 as a base strategy for backtesting purposes.

Let us begin with the most popular momentum indicator.

**Relative Strength Index (RSI)**

Devised by J. Welles Wilder, RSI (Relative Strength Index) is one the most popular indicators in technical analysis.

However, even if you ask many people who are using it, they may not quite understand the indicator in detail. The formula for the indicator is available on the Internet, but it does not make people understand what it is and why it is called a momentum indicator.

Let us try to understand the underlying formula and logic behind this indicator.

The RSI indicator is calculated based on the closing price. We can define bullish and bearish prices on a closing basis (line chart) as follows.

![RSI](./images/Image-6_1-Bullish-and-bearish-price-on-the-line-chart.jpg)

Image 6.1: Bullish and bearish price on the line chart.

The bar chart shows a bullish bar if the current price is higher than the previous price. It is a bearish bar if the current price is lower than the previous price.

Price moves help us understand how much bullish and bearish. Let us now discuss this using an example.

See image 6.2.

![RSI](./images/Image-6_2-Bullish-and-bearish-price-length-on-the-line-chart.png)

Image 6.2: Bullish and bearish price length on the line chart.

The price increased by 10 points and decreased by 15 points. This is more of a bearish price behaviour because the losses are more than the gains.

See Figure 6.3. It is a chart connecting the 10 closing prices and the gains and losses for each session.

![RSI](./images/Image-6_3-Gain-and-loss-calculation-on-the-line-chart.png)

Image 6.3: Gain and loss calculation on the line chart.

In the above chart, the price went up in five sessions and down in five sessions.

Bullish readings (Gain) are: 10, 25, 7, 20 & 8

Bearish readings (Loss) are: 8, 7, 5, 30 & 20

Let us calculate the simple average price of gains and losses:

Bullish average:

14 = ((10+25+7+20+8)/5)

Bearish average:

14 = ((8+7+5+30+20)/5)

This means that over the last 10 days, the average gains were 14 points, and the average losses were 14 points.

The average of losing bars plus the average of winning bars is 28 (14 + 14).

The RSI calculates the strength of the bullish bars in relation to the total price move. Average gain is 14.

So, RSI will be ((14/28) x 100) = 50%

Therefore, when the RSI is 50, the average gain is equal to the average loss.

If the total number of points is 30 and the average gain is 18, then the RSI would be 60.

If the total number of points is 30 and the average gain is 9, then the RSI would be 30.

Thus, the RSI indicator oscillates between 0 and 100.

The 14-day look back period was recommended by Wilder, and you will find it as a default setting in most software. Wilder averaging method is used to calculate the average in RSI indicator.

Because of the averaging method, 75 – 25 can be considered within the normal range. A very strong trend without significant correction is required for the indicator to move below 10 or above 90.

Wilder’s method of averaging is slow compared to other averaging methods, such as SMA, EMA, and WMA. It gives comparatively less weight to recent data.

Remember that when you plot a14-period RSI, it shows the strength of the average gains over the last 14 bars. If there is a strong bullish or bearish close during the 14 days, it can dominate the RSI readings.

If RSI is at 70, the average gains are 70% of the total gains and losses. If the RSI is at 20, then the average gains are 20% of the total gains and losses over the selected period.

RSI oscillates between 0 and 100, but it is a momentum indicator because it calculates the strength of the average gains (bulls) over the total gain or loss marked. A higher RSI reading or increasing RSI indicates that the momentum is bullish. An RSI reading greater than 50 indicates that the average gains are higher than the average loss.

![](./images/Image-6_4-ABB-Daily-Candlestick-chart-with-14-period-RSI-indicator.jpg)

Image 6.4: ABB Daily Candlestick chart with 14-period RSI indicator.

Observe the chart shown in image 6.4. The arrow at point A indicates when the RSI is above 70. Arrow at B shows RSI below 25. Observe the pattern in the 14-candle box drawn in the chart. It is only to observe the gain-loss pattern in the box to make you imagine the pattern at a particular RSI reading.

The 14-candle box, because the RSI period was 14. If we change the RSI period, this box changes accordingly.

The 14-period RSI is a useful tool for momentum trading. This indicator can also be used as a filter in the momentum-investing engine. However, short-term parameters are not useful in such cases. Short-term parameters can result in a higher churn and drawdown in an investing portfolio.

The RSI look-back period can be increased and used in the strategy engine. We can use a 252-period RSI, along with a moving average, as a trend filtration tool.

The 252-period is chosen because our price performance filter in the strategy is 252-days. This can be modified based on the selected performance period. A 252-period RSI above 50 indicates that the average gain over the last 252 periods is higher than the average loss. We select stocks in the momentum portfolio that have bullish momentum over the 252-period. However, by applying the RSI indicator condition, we also check the quality of the stock trend. Quality because the average gains were greater than the average loss during the period. This helps us define the trend, as well as the quality of the move and momentum.

Take a look at image 6.5.

![](./images/Image-6_5-CHAMBLFERT-Daily-Candlestick-chart-with-252-period-RSI-indicator.jpg)

Image 6.5: CHAMBLFERT Daily Candlestick chart with 252-period RSI indicator.

Image 6.5 is a candlestick chart plotted with a 252-period RSI indicator. The price action highlighted by the rectangle in the chart covers 252 candles. Observe the arrow in the lower pane where RSI crosses the 50 mark and then observe the 252-candle pattern. The 252-candle pattern average gain increased compared to the average loss at a point when the RSI crossed 50 in the chart.

This long-term indicator reading can be helpful from an investment perspective. When the RSI of a long-term indicator is above 50, it indicates that the quality of the trend is strong.

We can therefore include this filter that the 252-period RSI should be greater than 50. All other rules remain same.

Here are the strategy details and the backtesting statistics.

Strategy details:

- Strategy Name: MIP-22
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 252-RSI greater than 50
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.1: Month- and Year-wise Total P&L Data for Strategy MIP-22, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_1-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.13%
- Max Drawdown: 28.62%
- Average Monthly Churn: 3.62
- Positive Trades: 50.15%
- Average Annual Total Return: 42.50%
- Median Annual Total Return: 39.89%
- Positive Years: 70.83%
- Positive Months: 63.86%
- Average Monthly Return: 2.66%
- Sortino Ratio: 2.52
- Sharpe Ratio: 0.57
- Sharpe Ratio (From 2014): 0.81
- Sharpe Ratio (From 2020): 1.43
- Average Positive Year Return: 65.46%
- Average Negative Year Return: -5.49%
- CAGRM: 2.17

The statistics indicate improvement in returns while the drawdown remained in control too. Other metrics also confirm the effectiveness of the strategy. This can be an effective addition to the momentum-investing engine. Using a 200-period moving average along with a strategy helps reduce the drawdown.

I have tried the same strategy with the return and Sharpe return as a ranking method. Volar seems to be a better option; hence, presenting the data with volar as a ranking method.

Let me give another perspective.

We rank stocks based on performance, Sharpe returns, or volar in our strategy plans.

We can use a 252-period RSI to rank stocks. This is not an illogical idea. A higher RSI reading indicates higher average gain and momentum. This indicates a better quality of the trend. The stock will remain in the portfolio as long as the RSI reading is higher.

Here are the backtesting data of the RSI, taken as a ranking method in our momentum investing strategy engine. This is the MIP-12 strategy, with RSI as a ranking method.

Strategy Details:

- Strategy Name: MIP-23
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: RSI
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.2: Month- and Year-wise Total P&L Data for Strategy MIP-23, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_2-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.78%
- Max Drawdown: 27.83%
- Average Monthly Churn: 3.67
- Success ratio: 49.00%
- Average Annual Total Return: 40.91%
- Median Annual Total Return: 35.63%
- Positive Years: 79.17%
- Positive Months: 66.32%
- Average Monthly Return: 2.64%
- Sortino Ratio: 2.13
- Sharpe Ratio: 0.65
- Sharpe Ratio (From 2014): 0.82
- Sharpe Ratio (From 2020): 1.42
- Average Positive Year Return: 57.57%
- Average Negative Year Return: -18.37%
- CAGRM: 2.21

Returns are effective, and drawdown is controlled. Hence, using RSI is an effective strategy for a momentum-investing engine. However, this is merely a food for people interested in exploring new ideas. My intent is not to create confusion, but I also did not want to miss the opportunity to share this idea.

RSI as a ranking method is an effective option, but I encourage you test it with the other combinations and then use it in the strategy plan.

It is important to note a point here. I took a 252-period RSI because we are using the 252 period in our momentum investing template. If any other look back period is used, then change the RSI parameters accordingly. For example, if you are considering a 90-day performance, then calculate the 90-period RSI.

If the idea of using the RSI strategy in the plan is useful, why stop here? We can explore other popular momentum indicators as well.

Let us now discuss a few other momentum indicators. I will present backtesting data for these indicators, and we will discuss the summary at the end of the chapter.

**Moving Average Convergence Divergence (MACD)**

MACD is a popular indicator created by Gerald Appel. MACD stands for Moving Average Convergence Divergence.

When we plot two moving averages in a chart, the trend is considered bullish when the short-term moving average (lower parameter) is above the long-term moving average (higher parameter), and bearish when the short-term average is below the long-term average.

Can you decipher why this was the case? Ask yourself what causes the short-term average to be above the long-term average?

The short-term average will be above the long-term average when there are bullish prices in the short term. Therefore, if the short-term trend is strong, the distance between both averages will increase.

![MACD](./images/Image-6_6-RELIANCE-Daily-Candlestick-chart.jpg)

Image 6.6: RELIANCE Daily Candlestick chart with 12-period and 26-period moving averages.

Therefore, the distance between averages can be an important indicator for gauging the strength of the short-term trend. MACD line calculates the difference between the two averages.

Short term average – Long term average = MACD

Therefore,

When the Short-term moving average is above the long-term moving average, the MACD line is above zero. When the Short-term moving average is below the long-term moving average, the MACD line is below zero.

In simple words, MACD line above zero is bullish, and MACD line below zero is bearish.

The moving averages keep crisscrossing around each other during a sideways trend. The MACD line would typically hover around the zero line during the sideways market or when there is no trend.

When the short-term moving average rises at a faster pace than the long-term average, it indicates the presence of a strong bullish momentum. In such cases, the distance between the averages widens. It will also result in a rising MACD line.

In essence, a rising MACD lines indicate that the distance between moving averages increases and falling MACD lines indicate that the gap is narrowing.

When the MACD line rises above the zero line, the trend is bullish, and the distance between averages increases, indicating a strong bullish momentum. When the MACD line falls below the zero line, the trend is bearish, and the distance between averages increases, indicating a strong bearish momentum.

Image 6.7 illustrates this concept.

![MACD](./images/Image-6_7-RELIANCE-Daily-Candlestick-chart.jpg)

Image 6.7: RELIANCE Daily Candlestick chart with 12-day & 26-day moving averages and 12,26 MACD line.

This also means that when the MACD line above the zero line starts falling, the trend is bullish, but the distance between the averages is reducing. When the MACD line below the zero line but if starts rising, the trend then is bearish but the distance between the two moving averages is reducing.

When the distance between the two averages widens, the trend is obviously strong. But it can also mean an impending exhaustion. There is a possibility that price might correct or consolidate, resulting in a bridging of the gap between the price and the average.

Thus, the MACD line turning down could indicate exhaustion in the short term. The moving average of MACD line is plotted on the chart for smoothing it and capturing this indication. It is known as the signal line.

We now have two lines: the MACD line and the signal line.

MACD line falling below the signal line indicates that even though the short-term average is above the long-term average, the difference between them is narrowing, and vice versa. See image 6.8 for more details on this concept.

![MACD](./images/Image-6_8-RELIANCE-Daily-Candlestick-chart.jpg)

Image 6.8: RELIANCE Daily Candlestick chart with 12,26,9 period MACD Indicator.

An MACD line above the signal line is considered bullish, while an MACD line below the signal line is considered bearish.

The difference between the MACD line and the signal line is typically plotted as a MACD Histogram on the chart. It was developed by Thomas Aspray. See image 6.9.

![MACD](./images/Image-6_9-RELIANCE-Daily-Candlestick-chart.jpg)

Image 6.9: RELIANCE Daily Candlestick chart with 12,26,9 period MACD-Histogram Indicator.

When the MACD line is above the signal line, the MACD histogram bar is bullish. When the MACD line is below the signal line, the histogram bar is bearish.

When the Histogram bar is rising, it indicates that the difference between the MACD line and the signal line is rising. When the histogram bar is bearish, the difference between the MACD line and the signal line is reducing.

See Image 6.10.

![](./images/Image-6_10-MACD-indicator-explanation.jpg)

Image 6.10: MACD indicator explanation.

In Image 6.10, when everything is in the green box, the trend is bullish and strong. When everything is in the red box, the trend is very bearish.

The MACD indicator is useful for interpreting moving average crossovers and assessing the strength of a short-term trend. Keep in mind that the terms 'short-term' and 'long-term' are subjective and may vary based on the user's preferences. For instance, if I use a 100-day and 200-day moving average, the 100-day average is considered the short-term average, while the 200-day average represents the long-term one.

The typical and popular settings for the MACD indicator are 12-period for short term MA, 26-period for long term MA and 9-period for the signal line. These settings can be used for short-term momentum trading.

Short-term parameters would not however be relevant for momentum investment strategy.

So, instead of the default setting of 12 & 26 period moving averages, we can use the 100 and 200 period moving averages. The 100 and 200 period moving averages are suggested because they are long-term moving averages and would gel with our momentum trading time horizon. The MACD line will show the distance between long-term averages. When the distance increase, the overall momentum is strong and vice versa.

We already have 200-EMA as a trend filter in our momentum strategy engine. In addition, we can have a rule that the 100,200 MACD indicator is above zero to determine the stock momentum.

Below are the strategy details:

- Strategy Name: MIP-24
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 100, 200-MACD above zero line
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.3: Month- and Year-wise Total P&L Data for Strategy MIP-24, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_3-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 33.59%
- Max Drawdown: 25.09%
- Average Monthly Churn: 3.58
- Success ratio: 51.82%
- Average Annual Total Return: 42.81%
- Median Annual Total Return: 38.02%
- Positive Years: 70.83%
- Positive Month: 64.56%
- Average Monthly Return: 2.68%
- Sortino Ratio: 2.61
- Sharpe Ratio: 0.58
- Sharpe Ratio (From 2014): 0.81
- Sharpe Ratio (From 2020): 1.43
- Average Positive Year Return: 65.79%
- Average Negative Year Return: -5.74%
- CAGRM: 2.20

The statistics are promising, showing improved returns and reduced drawdowns.

Now that you have a clear understanding of the MACD formula, you can use the moving average crossover method as an alternative to the MACD crossing above the zero line to define a bullish signal. Furthermore, you can explore additional MACD rules to integrate into your momentum investing portfolio

The overall analysis of incorporating a momentum indicator into the momentum investing plan suggests that these experiments hold significant potential.

We will discuss this further.

Let us continue to discuss the other momentum indicators. Let’s switch to the Stochastic indicator.

**Stochastic Indicator**

George Lane developed Stochastic indicator during late 1950s. It is a very popular indicator among traders. Let’s understand it.

See image 6.11.

![CMO](./images/Image-6_11-Five-candles-merged-into-one.jpg)

Image 6.11: Five candles merged into one.

If, we merge the last five candles and create one. The highest high of the last five sessions will be the high of this merged candle. The lowest Low will be a low price in the last five sessions, and the recent closing price is the closing price of this merged candle.

Let’s calculate range of the merged candle.

Range = High – Low

For example, the high of this merged candle is 120, and the low is 80. So, the range is 40.

The range of this candle shows the price range for the last five sessions.

![CMO](./images/Image-6_12-High-and-low-prices-of-the-merged-candle.png)

Image 6.12: High and low prices of the merged candle.

If we calculate the distance between the close and low prices of this merged candle, what will it show?

It captures how far the closing price is from the lowest price of the last five sessions.

Let us call it CL. In the above example, the closing price is 100 and low is 80, so the CL is 20.

If the value of CL is a large number, it is a bullish sign, indicating that the price is closing way higher from the low. Similarly, if CL is a small number, it is bearish.

However, how do we determine whether it is high or low just from the absolute number? We can get to know that if we divide this by range – Let’s call it K.

![CMO](./images/Image-6_13-CL-Positioning.jpg)

Image 6.13: CL Positioning.

In the earlier Example, CL was 20, and the range was 40. Therefore, K was 50%. (20 / 40 x 100).

K indicates how strong or weak the CL is.

If CL is 30 and the range is 40, then K is 75%. This is bullish because the current price is close to the high price of the last five sessions. It is going up.

If CL is 10 and the range is 40, then K is 25%. This is bearish, because the current price is near the low of the last five sessions.

In this way, we can calculate the CL and Range at every candle.

If the Stochastic parameters are 5, 3, and 3, the CL and Range is calculated over the last 5 bars. The average of CL and Range is calculated over the last 3 bars.

There are two lines in the stochastics indicator, %K and %D.

%K = (Average of CL) / (Average of Range)

%D = 3-bar average of %K.

The stochastic indicator oscillates between 0 and 100.

See below image. It is 5,3,3 Stochastics indicator is plotted below the Nifty Candlestick chart.

![Stochastics](./images/Image-6_14-Nifty-50-daily-candlestick-chart-with-533-Stochastic-indicator.jpg)

Image 6.14: Nifty 50 daily candlestick chart with 5,3,3 Stochastic indicator.

When the stochastic indicator is in the upper range, it indicates that the recent price is in the upper range of the last five candles. If the stochastic indicator is below the lower range, it means that recent prices are in the lower range of the last 5 candles.

Therefore, stochastics shows the momentum of price.

If the indicator is in the upper range, it indicates that the price is near its high and in strong bullish momentum in a given period. If the price is in the lower range of the indicator, it indicates that the price is near the lows and indicates strong bearish momentum in a given period.

Stochastics above 50% indicate that the current price is above the mid-range price. Therefore, rising stochastics above 50% indicate bullish momentum, whereas falling stochastics below 50% indicate bearish momentum.

Among the most popular parameters are 5,3,3 and 14,9,9.

The simple reading of the Stochastics indicator is as follows.

A stochastic indicator reading above 50% and a %K reading above %D indicate a bullish trend.

A stochastic indicator reading below 50% and a %K reading below %D indicate a bearish trend.

Remember that unlike RSI and many other indicators, Stochastics considers High and Low in the calculation. This distinction is important to remember. The characteristics of the indicators should be learned to leverage them better. This will help us in the long run while designing systems or understanding the indicator behaviour in relation to price action.

This indicator can be used in momentum trading. Stochastic indicator above 80% is treated as overbought and below 20% indicates oversold price.

For the momentum investing strategy plan, let’s use higher period stochastics.

Imagine 200 candles instead of 5 candles in image 6.11 and 6.12. The stochastic indicator can be calculated over a large period such as 200-days to identify stocks gaining momentum over the longer term. This will be a useful indicator for our momentum investing plan.

See image 6.15.

![](./images/Image-6_15-NTPC-daily-candlestick-chart-with-200-period-Stochastic-indicator.jpg)

Image 6.15: NTPC daily candlestick chart with 200-period Stochastic indicator.

In Image 6.15, a 200-day box is drawn on the chart because the 200-period stochastic indicator is calculated on the chart. Observe the price action within the box. When the larger period stochastic indicator moves above 50, it shows that the price has moved above the mid-range of the entire pattern and gaining the momentum.

Let us add this as a filter in our momentum investing strategy engine. The 200-period stochastics should be above 50 for stocks to qualify in the momentum-investing portfolio template. This shows that the stock has bullish momentum.

Here is the backtesing data.

Strategy details:

- Strategy Name: MIP-25
- Market Trend Filter: Nifty 500 20 EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 200-Stochastics greater than 50
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.4: Month- and Year-wise Total P&L Data for Strategy MIP-25, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_4-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.15%
- Max Drawdown: 28.95%
- Average Monthly Churn: 3.51
- Success ratio: 51.80%
- Average Annual Total Return: 42.60%
- Median Annual Total Return: 40.01%
- Positive Year: 70.83%
- Positive Month: 65.26%
- Average Monthly Return: 2.65%
- Sortino Ratio: 2.48
- Sharpe Ratio: 0.57
- Sharpe Ratio (From 2014): 0.80
- Sharpe Ratio (From 2020): 1.51
- Average Positive Year Return: 65.59%
- Average Negative Year Return: -4.09%
- CAGRM: 2.17

Returns are impressive and the drawdown is under control too. The average returns are also effective. It is not a bad idea to experiment with different strategies in a momentum engine.

Let us now study the ADX indicator.

**Average Directional Index (ADX)**

J. Welles Wilder developed ADX indicator. Similar to the RSI, it is a very popular indicator for strength and momentum analysis.

You will see three lines that form part of the ADX indicator appearing in the lower panel in the chart below. Let us understand them.

![](./images/Image-6_16-Nifty-50-daily-candlestick-chart.jpg)

Image 6.16: Nifty 50 daily candlestick chart with 14-period ADX indicator.

Before we understand the ADX and its components, it is important to sort out a few concepts.

Let us start with the Range. The range of any candle is the difference between the High and Low prices.

![ADX](./images/Image-6_17-Candle-range.jpg)

Image 6.17: Candle range.

J. Welles Wilder introduced a concept called True Range.

Formula of True Range: Maximum of (Current High – Current Low, Current Low – Prev Close, Current High – Prev Close)

![](./images/Image-6_18-True-range-calculation.jpg)

Image 6.18: True range calculation.

The average price of the true range over the last several candles is known as the Average True Range. The 14-day period suggested by Wilder is a popular and widely used parameter for ATR.

He developed a unique method of averaging for his indicators, known as Wilder’s moving average. This method differs from the commonly used SMA (Simple Moving Average), EMA (Exponential Moving Average), and WMA (Weighted Moving Average).

Formula for Wilder’s averaging method if you are plotting a 14-period average:

((Previous average x 13) + Current average) / 14

The 14-day ATR is the average true range of the last 14 days. This measures the volatility of an instrument. This is the first component of the ADX calculation. Wilder method of averaging is used for calculating the ATR and other averages in the indicator.

The next step is to calculate the difference between the high of the current candle and the previous candle. Let’s call it A.

Difference between low of current candle with previous candle is B.

If there is a new high in the current candle, it is bullish; if there is a new low, it is bearish.

![ADX](./images/Image-6_19-New-high-and-new-low.jpg)

Image 6.19: New high and new low.

Thus, there are four possibilities for defining the direction of every candle. See image 6.20.

![](./images/Image-6_20-Four-possibilities-for-defining-direction.png)

Image 6.20: Four possibilities for defining direction.

In this manner, we can define the direction of every bar or candle. We only consider bullish and bearish direction bars.

The average of all bullish direction movements and bearish direction movements over the last 14-day is calculated. From this, we get to know about the average bullish and bearish direction range.

If we divide the Bullish direction by ATR (volatility), we get Bullish Directional Movement Indicator (+DMI). Similarly, the Bearish Directional divided by ATR is the Bearish Directional Movement indicator.

Directional movement indicator = Direction / Volatility.

![](./images/Image-6_21-Direction-divided-by-volatility.png)

Image 6.21: Direction divided by volatility.

The green line in the image 6.21 is the Bullish DMI+ line, and the red line is the DMI − line, as explained above.

![ADX](./images/Image-6_22-DRREDDY-daily-candlestick-chart-with-14-period-ADX-indicator.jpg)

Image 6.22: DRREDDY daily candlestick chart with 14-period ADX indicator.

When the bullish DMI+ line is above the bearish DMI − line, it suggests that more bars are in a positive direction; hence, the trend is bullish. When the bearish line is above the bullish line, the trend is bearish.

The Rising Bullish DMI+ line shows that the bullish trend is getting stronger than the volatility. The rising bearish DMI- line indicates that the bearish trend and momentum are strong.

The DMI+ and DMI- lines reveal if the trend is bullish or bearish. If the DMI+ line is above the DMI, then the trend is bullish and vice-versa.

The third line of the indicator is the ADX line. This line captures the strength of the trend.

Let me explain this using an example.

If I have 5 green balls and 10 red balls in a basket. Who has majority?

![](./images/Image-6_23-Green-and-Red-balls.jpg)

Image 6.23: Green and Red balls.

It is obviously the red balls. What’s their strength?

They have 5 balls more than green camp. The total number of balls in the basket are 15. Therefore, their strength is 33% ((5 / 15) x 100).

This is how the directional index (DX) is calculated. The average of DX is ADX line. It captures the strength of the trend that is in control whether it is an uptrend or downtrend.

Therefore, the basic interpretation of the ADX indicator is as follows:

If the DMI+ line is above the DMI- line and the ADX is rising, the trend is bullish, and there is a strong momentum.

If the DMI+ line is below the DMI- line and the ADX is rising, the trend is bearish, and there is a strong momentum.

![ADX](./images/Image-6_24-DRREDDY-daily-candlestick-chart-with-ADX-indicator-showing-ADX-lines.png)

Image 6.24: DRREDDY daily candlestick chart with ADX indicator showing ADX lines.

An ADX value above 20 indicates the presence of a strong trend. An ADX value below 20 indicates a weak or non-trending market.

For the momentum investing plan, we can use the trend of the DMI lines over a larger timeframe.

Let us try the 200-period ADX DMI crossover rule as a strategy in the momentum-investing plan. The DMI lines remain bullish as long as the trend is stronger than volatility in a long-term pattern.

![](./images/Image-6_25-CRISIL-daily-candlestick-chart-with-200-period-ADX-indicator.jpg)

Image 6.25 CRISIL daily candlestick chart with 200-period ADX indicator.

The 200-period ADX indicator turned bullish when the DMI+ line crossed above the DMI- line in image 6.25. The DMI line setup remained bullish during the entire duration of the uptrend.

An additional rule in momentum investing plan is that the 200-period DMI+ line should be above DMI- line. All the other rules are the same.

Below are the strategy details:

- Strategy Name: MIP-26
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 200-ADX Bullish DMI setup
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.5: Month- and Year-wise Total P&L Data for Strategy MIP-26, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_5-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.90%
- Max Drawdown: 41.11%
- Average Monthly Churn: 3.64
- Success ratio: 51.06%
- Average Annual Total Return: 43.51%
- Median Annual Total Return: 37.72%
- Positive Year: 70.83%
- Positive Month: 65.61%
- Average Monthly Return: 2.70%
- Sortino Ratio: 2.60
- Sharpe Ratio: 0.58
- Sharpe Ratio (From 2014): 0.81
- Sharpe Ratio (From 2020): 1.50
- Average Positive Year Return: 66.82%
- Average Negative Year Return: -5.54%
- CAGRM: 2.22

The returns are very impressive. However, the drawdown is comparatively high.

We will come back to this discussion.

Let’s now discuss CCI indicator.

**Commodity Channel Index (CCI)**

Invented by Donald Lambert, CCI stands for Commodity Channel Index.

There are three parts to the CCI Indicator: Typical price, mean deviation and a constant. Let’s understand each of them.

While analysing the price trend, we can consider the closing price, the high price, or the low price. If we consider the average of the high, low, and closing prices, it is known as the typical price in CCI calculations.

Typical price = (High + Low + Close) / 3

![CCI](./images/Image-6_26-Typical-price.jpg)

Image 6.26: Typical price.

If the closing price is exactly in the mid-range of the candle, the typical price would be equal to the closing price.

![MAST](./images/Image-6_27-Typical-price.jpg)

Image 6.27: Typical price.

The mean deviation is a statistical concept. Let us understand it with a simple example.

If there are 5 members in a family. We can calculate the average weight of the family. See image 6.28.

For example, the average weight of the family members is 80 kg.

![A diagram of a family  AI-generated content may be incorrect.](./images/Image-6_28-Weight-of-family-members.jpg)

Image 6.28: Weight of family members.

If we want to determine how far each family member is from the average weight?

Kittu: -5 (75 – 80)

Bittu: 5 (85 -80)

Natu: 10 (90- 80)

Chotu: -30 (50 – 80)

Motu: 20 (100 – 80)

Kittu has relatively less weight because it is farther from the average, while Motu has relatively more weight.

![](./images/Image-6_29-Weight-of-family-members.jpg)

Image 6.29: Weight of family members.

Therefore, by observing the difference between the price and average, we can determine which number is strong (positive and far from the average) and weak (negative and far from the average).

Let’s calculate the average of all the differences between the price and the moving average, whether positive or negative.

In this case, the average difference was 14.

(5 + 5 + 10 + 30 + 20) /5 = 14

Therefore, the average distance from 80 kg was 14 kg in the above example. This concept is known as Mean Deviation. This indicates the average difference between the data points and the average.

This calculation can also be applied to price data. We can calculate the average price of the last 20 prices by applying a 20-period moving average. The mean deviation is the average distance between the last 20 prices and the moving average price.

For example, the average of last 20-day price of Nifty is 10200. The mean deviation is 100 points. This means that, on average, price has remained within 100 points from the moving average over the last 20 bars. What if the current price is 10400? Difference would be 200 points (10400 – 10200). This is twice the average difference. That’s bullish, is not it?

![CCI](./images/Image-6_30-Deviation.jpg)

Image 6.30: Deviation.

Therefore, by comparing recent data with the average difference, we can assess the strength or weakness of the recent data. Dividing the difference by the mean deviation provides this value, which is precisely what the Commodity Channel Index (CCI) does.

However, when dividing the difference by the mean deviation, it is multiplied by a constant number of 0.015.

The formula for CCI is as follows:

CCI = (Current Typical price – Average of Typical prices) / (Mean Deviation \* 0.015)

By multiplying the mean deviation by a constant, the indicator moves between 200 and -200. The following is an interpretation of the results:

- If the current difference between price and moving average is exactly at the average difference, the CCI reading would be 66.67 or -66.67.
- If the current difference is 1.5x the average difference, the CCI reading would be 100 0r -100.
- If the current difference is 3x the average difference, the CCI reading is 200 0r -200.

If the price (typical price) is above the moving average line, the CCI is above the zero line. The higher the CCI, the higher the difference between the price and the moving average.

If the difference is more than 1.5x, the CCI would move above +100 (Bullish) or below -100 (Bearish).

![CCI](./images/Image-6_31-RELIANCE-daily-candlestick-chart.jpg)

Image 6.31: RELIANCE daily candlestick chart with CCI Indicator.

If CCI is above the zero line and rising, the price is above the moving average, and the distance between the price and average line increases, which is a sign of bullish momentum. If the distance narrows, the CCI will decrease. CCI would then be below the zero line and falling which indicates bearish momentum.

Like other indicators, a longer period can be used with the CCI indicator for a momentum investing portfolio.

Similar to the moving average, we will use the 200-period CCI in our momentum strategy engine. 200-CCI above the zero line indicates a bullish trend and momentum over a longer time frame.

Take a look at Image 6.32.

![](./images/Image-6_32-ATUL-Daily-candlestick-chart.jpg)

Image 6.32 ATUL Daily candlestick chart with 200-period CCI indicator.

The chart in image 6.32 shows the 200-period CCI indicator on a candlestick chart. Observe the 200-period pattern in the chart. The CCI indicator moved above the zero line when the stock price gained bullish momentum.

Let us look at the backtesting results with a 200-period CCI filter added in the momentum strategy plan.

Strategy details:

- Strategy Name: MIP-27
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 200-CCI greater than zero
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.6: Month- and Year-wise Total P&L Data for Strategy MIP-27, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_6-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 29.51%
- Max Drawdown: 38.12%
- Average Monthly Churn: 4.25
- Success ratio: 50.41%
- Average Annual Total Return: 36.36%
- Median Annual Total Return: 34.90%
- Positive Year: 75%
- Positive Month: 65.61%
- Average Monthly Return: 2.41%
- Sortino Ratio: 2.22
- Sharpe Ratio: 0.65
- Sharpe Ratio (From 2014): 0.79
- Sharpe Ratio (From 2020): 1.43
- Average Positive Year Return: 53.51%
- Average Negative Year Return: -8.88%
- CAGRM: 1.99

Returns were moderate and drawdown was slightly higher compared to other momentum indicators.

Let us now discuss MFI indicator.

**Money Flow Index (MFI)**

There is an important reason for covering the MFI indicator in this list. Let us discuss the indicator before explaining it.

Created by Gene Quong and Avrum Soudack, MFI stands for Money Flow Index.

Let me explain this indicator by breaking it down into several simple steps.

Have you played Seesaw?

Imagine Bulls and Bears are sitting on either side of the seesaw and playing on your screen.

![](./images/Image-6_33-Seesaw.jpg)

Image 6.33: Seesaw.

The MFI formula consists of three steps: Strength, Price and Volume.

**Strength**

Let us understand this with an example. Imagine we put the last 10 trading sessions on this seesaw.

If the closing price of a session is higher than the previous session closing price, there is a gain, and it is a bullish session. If the closing price of a session is less than the previous session’s closing price, there is a loss, and it is a bearish session.

In this example, let us assume that there are 5 bullish sessions and 5 bearish sessions.

Image 6.34 shows the points gained in each bullish session and the price lost in each bearish session.

![](./images/Image-6_34-Gains-and-Losses.jpg)

Image 6.34: Gains and Losses.

Therefore,

Total of Gains is = 75 (10 + 20 + 15 + 10 + 20)

Total of Losses is = 25 (5 + 10 + 2 + 3 + 5)

The total gains show us the total gains during all the bullish sessions, and total losses indicate the total loss during all the bearish sessions.

On the seesaw, gains sit on the bull’s side, and losses sit on the bear’s side.

In the above example, the weight of the bulls on the seesaw was 75-points and that of the bears was 25-points. So, bulls are strong.

Let us calculate their strength.

Strength of bulls = Total Gain / (Total Gain + Total Loss)

In above example = 75 / (25 + 75)

Let’s call it Price Flow Index (PFI). This calculation is similar to that of RSI. The difference is that the RSI calculates the average instead of the sum (total).

Therefore, the number of sessions chosen does not matter; what matters when calculating strength is the rate of change. This is an important point that must be understood.

For example,

In last 10 sessions:

the Total gain = 75 (10 + 10 + 20 + 15 + 5 + 10 + 5)

and Total loss = 25 (5 + 10 + 10)

The points gained and lost in some of the sessions changed, but the total gains (75) and losses (25) remained the same.

However, the PFI is the same because the total gains and losses are the same. This will not occur if we use the method of averaging instead of the sum.

In the earlier example, there were 5 bullish sessions and 5 bearish sessions. In the second example, there were 7 bullish sessions and 3 bearish sessions. This example clarifies the earlier statement of the number of sessions for bullish and bearish moves is not relevant.

**Price**

We can also calculate the PFI on Typical price, instead of the closing price. We discussed the typical price while discussing the CCI indicator.

Typical price = (High + Low + Close) / 3

![MFI](./images/Image-6_35-Typical-price.jpg)

Image 6.35: Typical price.

If closing price is exactly at mid-range of candle, Typical price would be equal to closing price. While deciding between bullish or bearish, the typical price checks the average of three prices in a bar instead of one price. This results in the smoothing of the data.

Therefore, instead of using the closing price to determine the gain or loss of each session, we will calculate it using a typical price.

**Volume**

The volume is an important part of the analysis. Joseph Granville developed Volume indicator called On-Balance Volume (OBV). The philosophy of this indicator is simple.

If price is bullish = Consider Volume of that bar as bullish

If price is bearish = Consider Volume of that bar as bearish

Price is bullish when the current candle’s closing price is above the previous candle’s closing price and vice versa.

The same concept can be applied to the MFI indicator. We multiply the typical price by volume while calculating the gains and losses for each session.

So, we will also add volume to the total gain and loss calculation of the PFI. The total Gain is the gain multiplied by the volume of the bullish bars. The total loss is the loss multiplied by the volume of bearish bars.

Now the price also has volume in the PFI. Because of the Volume, PFI becomes the MFI-money flow index.

In the MFI calculation, the price plus the volume of each session is considered. Below is the interpretation.

Price rising with higher volume = Bullish and strong

Price rising with lower volume = Bullish but weak

Price falling with higher volume = Bearish and strong

Price falling with lower volume = Bearish but weak

On the seesaw, when bulls win, there is buying pressure. When the bears win, there is selling pressure.

![](./images/Image-6_36-Buying-and-selling-pressure.jpg)

Image 6.36: Buying and selling pressure.

MFI is a momentum indicator that is similar to RSI, but it also considers the volume. It is a volume-weighted RSI. It is also a variation of the OBV indicator. Unlike RSI, MFI calculates Sum instead of the average, similar to the CMO indicator developed by Tushar Chande.

MFI is calculated using a typical price instead of the closing price. Hence, Unlike RSI, MFI considers high-low-close and volume in the calculation.

For this reason, I covered the MFI indicator in this section on momentum indicators.

See Image 6.37. The 10-period MFI is plotted on the chart. Observe bullish and bearish boxes.

![](./images/Image-6_37-Buying-and-selling-pressure.jpg)

Image 6.37: Buying and selling pressure.

If the MFI indicator is above 50, there are more bullish sessions with a positive volume. If it is below 50, there are more bearish sessions with negative volume. 14 is a widely used parameter.

We can also plot the average line on the MFI to read the crossovers. All methods of reading the RSI or any other momentum indicator are also applicable to MFI indicator.

The indicator uses ‘Sum’ in the formula; hence, I used the example of Seesaw. I would not have used it had there been a method of averaging.

MFI can also be used as a strategy in the momentum investing engine. The condition is that the 252-period MFI should be above 50. This ensures that the price- and volume-weighted index is bullish over the last 252 candles.

![](./images/Image-6_38-SUNDARMFIN-Daily-candlestick-chart.jpg)

Image 6.38 SUNDARMFIN Daily candlestick chart with 252-period MFI indicator.

Observe the 252-period price pattern in the box in Image 6.38. The 252-period MFI moved above 50, indicating a volume-weighted momentum indicator turning bullish. The price witnessed a significant upward trend after the crossover, and the MFI indicator remained above 50 during the price upward trend.

Below are the backtesting data with a 252-period MFI rule in the momentum strategy plan.

Strategy details:

- Strategy Name: MIP-28
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 252-MFI above 50
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.7: Month- and Year-wise Total P&L Data for Strategy MIP-28, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_7-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 31.39%
- Max Drawdown: 29.55%
- Average Monthly Churn: 3.65
- Success ratio: 50.77%
- Average Annual Total Return: 41.6%
- Median Annual Total Return: 37.72%
- Positive Year: 75%
- Positive Month: 64.21%
- Average Monthly Return: 2.61%
- Sortino Ratio: 2.46
- Sharpe Ratio: 0.56
- Sharpe Ratio (From 2014): 0.78
- Sharpe Ratio (From 2020): 1.45
- Average Positive Year Return: 60.75%
- Average Negative Year Return: -5.67%
- CAGRM: 2.29

The returns and outperformance using this strategy is evident from the above backtest results.

Adding the momentum indicator to the strategy field of the momentum strategy engine would be useful.

We will discuss this again. Let us discuss TSI before we return to this discussion.

**True Strength Index (TSI)**

The true strength index (TSI), a momentum indicator developed by William Blau, measures the strength of a stock. It is a combination of momentum (leading) and smoothing (lagging) qualities.

In general, momentum indicators are aggressive, whereas indicators that are smoothened, are lagging. Both have their own advantages and disadvantages. Aggressive indicators are leading, but they often result in frequent false positives. Smoothen indicators lag, but they are relatively stable.

TSI, which combines momentum and the smoothing factor, is a helpful indicator for strength analysis.

Let us look at Image 6.39. It captures the daily fluctuations in the price over the past four sessions.

![](./images/image-7.png)

Image 6.39: Price fluctuations.

Session 1: Price was up by 10 points (10)

Session 2: Down by 5 points (-5)

Session 3: Up by 10 points (10)

Session 4: Down by 10 points (-10)

You can refer to this as a daily fluctuation. Additionally, it may also be described as the daily return, daily rate of change, daily performance, or trend.

Calculating daily fluctuations helps us understand the trend of each session. Over a given period, if the price rises more often than it falls, the trend is considered bullish, and vice versa.

Daily return is the first component of the TSI indicator. Because these daily returns are noisy and random, they are smoothed using an exponential moving average (EMA).

There are two steps involved:

A = 25-period EMA of daily returns

B = 13-period (Half of 25) EMA of A

This is a double smoothing of the daily returns.

![](./images/Image-6_40-Double-smoothing.png)

Image 6.40: Double smoothing.

However, daily fluctuations also show the volatility of the stock.

See the image 6.41.

![](./images/Image-6_41-Daily-volatility.png)

Image 6.41: Daily volatility.

The price moved by 10 points in the first session, 5 points in the second, 10 points in the third, and again by 10 points in the fourth session.

Regardless of the trend, it shows the magnitude of price movement. This demonstrates the instrument’s volatility.

This is the second component of the TSI indicator. This data is also noisy. Hence, double smoothing is also applied to volatility.

A1 = 25-period EMA of daily volatility

B1 = 13-period (Half of 25) EMA of A1

Final part.

B is the smoothen trend, and B1 is the smoothen volatility.

If we divide this trend by volatility, we will get the ratio of the trend to volatility.

If the trend is strong compared with volatility, then the ratio will be high. If volatility is high, the ratio will be low.

The trend divided by the volatility is the TSI indicator.

In the above example, the TSI indicator = (B / B1) x 100.

![](./images/Image-6_42-Nifty-50-daily-candlestick-chart.png)

Image 6.42: Nifty 50 daily candlestick chart with TSI indicator.

Thus, the rising TSI line indicates that the trend is bullish and stronger than that of volatility. The falling TSI line is bearish.

![](./images/Image-6_43-Nifty-50-daily-candlestick-chart.png)

Image 6.43: Nifty 50 daily candlestick chart with TSI indicator.

There are three key readings of this indicator:

- Overbought – oversold
- Zero line
- Signal line.

Overbought – Oversold:The indicator fluctuates between +100 & -100. As Blau recommended, +25 is an overbought level, while -25 is an oversold level, as most indicator readings fall within these levels. However, OB-OS levels depend on market trends and instruments.

![](./images/Image-6_44-Nifty-50-daily-candlestick-chart.png)

Image 6.44: Nifty 50 daily candlestick chart with TSI indicator showing overbought and oversold levels.

Zero line:A TSI above zero indicates that the trend is greater than the volatility, so it is bullish when the TSI is above zero, and bearish when the TSI is below zero.

![](./images/Image-6_45-Nifty-50-daily-candlestick-chart.png)

Image 6.45: Nifty 50 daily candlestick chart with TSI indicator showing zero-line crossover.

Signal line: Based on the TSI line, a 7-period (half of 13) EMA is calculated. It is known as a signal line of the TSI indicator.

If the TSI line crosses the signal line from below (bullish crossover), it indicates that the trend is bullish. A bearish crossover indicates that the trend is becoming bearish.

![](./images/Image-6_46-Nifty-50-daily-candlestick-chart.png)

Image 6.46: Nifty 50 daily candlestick chart with TSI indicator showing signal line crossover.

The rising gap between the TSI and the signal line is more bullish when the TSI is above the signal line. An increasing gap below the signal line is more bearish.

Bullish crossover from oversold levels and bearish crossover from overbought levels can be effective, especially in rangebound markets.

![](./images/Image-6_47-Nifty-50-daily-candlestick-chart.png)

Image 6.47: Nifty 50 daily candlestick chart with TSI indicator showing signal line crossover from extreme zones.

The bullish and bearish crossovers of this indicator are useful. From a trading perspective, when the TSI line is above the average line, we look for bullish patterns, breakouts, and pullbacks. When the TSI line is below its average line, we look for bearish patterns, breakouts, and pullbacks.

Blau recommends 25, 13, and 7 periods for the TSI.

The 25-EMA reduces the noise of daily returns, whereas 13-EMA smooths them out. EMA emphasises recent data and reduces the time lag. This makes the TSI a smooth price trend and a momentum indicator.

Both the momentum and moving average characteristics are present in the TSI indicator, offering a combination of short-term strength and benefits of lagging indicators. In addition to considering the short-term swing, it remains aligned with a larger trend. Because of these features of the indicator, we can test it in our momentum investing strategy engine.

Let us use 250, 150 and 50 period EMA for the trend and momentum strategy in our momentum strategy plan.

![](./images/Image-6_48-BANKBARODA-daily-candlestick-chart.jpg)

Image 6.48: BANKBARODA daily candlestick chart with 20,150,50 TSI indicator.

Observe the 250,150,50 period TSI indicator turning bullish in image 6.48. Owing to the double-smoothing effect, the indicator has a smooth curve. The indicator remained bullish, above the zero line during the entire duration of the strong uptrend and bullish momentum in the stock after crossover.

Below are the backtesting data with a 250, 150, 50-period TSI rule added in the momentum strategy plan.

Strategy details:

- Strategy Name: MIP-29
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 250, 150, 50- TSI above zero
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.8: Month- and Year-wise Total P&L Data for Strategy MIP-29, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_8-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.96%
- Max Drawdown: 22.72%
- Sharpe Ratio: 0.18
- Average Monthly Churn: 3.57
- Success ratio: 51.54%
- Average Annual Total Return: 43.51%
- Median Annual Total Return: 39.68%
- Positive Year: 75%
- Positive Month: 65.26%
- Average Monthly Return: 2.71%
- Sortino Ratio: 2.57
- Sharpe Ratio: 0.59
- Sharpe Ratio (From 2014): 0.80
- Sharpe Ratio (From 2020): 1.47
- Average Positive Year Return: 63.28%
- Average Negative Year Return: -4.94%
- CAGRM: 2.23

The returns and other statistics improved significantly and the drawdown also reduced considerably.

The momentum indicators we have discussed have proven to add value to the momentum investing strategy engine.

I have shared the backtesting results of popular momentum indicators, each differing in their calculation methods.

The statistics for all the momentum indicators are promising, with significant improvements in returns, average and median returns, and other key metrics. Additionally, drawdowns were reduced. Indicators like MACD and TSI have demonstrated great potential.

We can use a combination of one or more indicators we have discussed above.

**Combination**

We tested the possibilities using momentum indicators as a strategy in the momentum strategy plan.

These indicators have different properties, and their calculations differ. We can use a few of these together as a strategy. There are several other indicators and the possible combinations are unlimited.

For example, the RSI, ADX, Stochastics, MFI, and TSI indicators can be used together to create a strategy. The RSI is calculated based on the closing price, ADX is a volatility-based indicator derived from high-low prices, Stochastics considers the mid-range of price patterns, MFI incorporates volume, and TSI includes a smoothing factor. These indicators use different calculation methods, which makes them complement each other. Other indicators can also be included to develop a strategy, and backtesting can help validate our ideas.

Below are the backtesting data for the above idea.

Below are the strategy details:

- Strategy Name: MIP-30
- Market Trend Filter: Nifty 500 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 252-RSI > 50, 200-ADX DMI bullish, 200-Stochastics > 50 & 252-MFI > 50, 250,150,50-TSI > 0
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 6.9: Month- and Year-wise Total P&L Data for Strategy MIP-30, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-6_9-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 33.27%
- Max Drawdown: 27.42%
- Average Monthly Churn: 3.49
- Success ratio: 51.31%
- Average Annual Total Return: 45.11%
- Median Annual Total Return: 35.45%
- Positive Year: 75%
- Positive Month: 66.67%
- Average Monthly Return: 2.76%
- Sortino Ratio: 2.51
- Sharpe Ratio: 0.59
- Sharpe Ratio (From 2014): 0.77
- Sharpe Ratio (From 2020): 1.45
- Average Positive Year Return: 65.44%
- Average Negative Year Return: -8.33%
- CAGRM: 2.25

Returns and other key statistics improved significantly. The data suggests that combining indicators to build a strategy can enhance the performance of a momentum strategy.

Using a combination of indicators to create a strategy is an excellent approach. In the MIP-30 strategy example above, I used five indicators. You can create your own combination using your favourite indicators or based on the indicator data discussed in this chapter.

There are numerous momentum indicators and oscillators, each capturing price patterns using unique calculation methods. Some of these methods can complement one another. Building on this idea, I developed an oscillator that integrates the calculations of several major momentum indicators into a single tool, which I call the King Oscillator.

The King Oscillator incorporates the calculations of various indicators, including RSI, CMI, MFI, TSI, Williams %R, Stochastic, Ultimate Oscillator, and CMO.

This comprehensive indicator can be effectively used in a momentum strategy engine. Now, here’s some homework for you—explore how it can enhance your strategy!

This chapter provided an overview of some popular momentum indicators commonly used by traders. However, there are numerous other strength, trend, and momentum indicators to explore. The list is extensive, and while it’s impossible to test all of them, you are encouraged to try your favourite indicators or those you find interesting within a momentum investing plan. Experiment with different time periods—you may discover some to be highly effective. Testing is straightforward using the Definedge Momentum Investing Simulator.

The goal of this chapter was to inspire you to incorporate your preferred indicators into your momentum investing strategy. These indicators complement the 200-day EMA, aiding in stock selection, filtering, or better timing exits in certain scenarios, ultimately enhancing performance.

To give you a starting point, I have provided backtesting data for one interpretation method per indicator, such as zero-line crossover or mid-line crossover approaches. However, feel free to apply and test other conditions as well.

However, for momentum investing, it is advisable to use long-term parameters. Short-term parameters, typically used for trading, may lead to higher drawdowns and an increased churn ratio.

You can use period between 200-252 for the momentum strategy plan. You can keep the performance period and momentum indictor period same.

Avoid using the overbought-oversold conditions of an indicator in your momentum investing plan. Stocks in strong momentum can reach these levels without indicating a bearish trend. Relying on such conditions could lead to exiting outperforming stocks prematurely, ultimately resulting in lower returns.

You can also create a strategy with combination of multiple indicators or patterns and use it in momentum strategy plan. These indicators can help us design momentum investing as well as trading. We will discuss momentum trading in the second part of this book.

The purpose of this chapter is to tell you that having a _Tadka_ strategy field in our momentum-investing engine can be helpful. I wanted to ignite the idea that your favourite indicator can become a part of your momentum strategy.

In the next chapter, we will enter into a noiseless charting method world to explore whether there is something that can help our momentum strategies perform better.

![](./images/image-8.png)

Me: Tell me, which is the best indicator from these studies?

You: The one you understand well and that makes the most sense to you.

Me: Well, everything made sense! I just want to focus on the indicator that delivers the best returns.

You: That would be a terrible approach. You have all the data now—explore it across different time periods and market conditions of your choice. The key takeaway here is that momentum indicators can enhance performance. These studies have shown their potential, but it’s up to you to experiment. Try combining your favourite indicators and see what works best for you. And remember, you’re not limited to just the indicators discussed in this section.

[Previous](../chapter-5-improvements/index.md)

[Next](../chapter-7-noiseless-charts/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_haoxvq.jpg)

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