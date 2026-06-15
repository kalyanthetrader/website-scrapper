[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Master Momentum Investing & Trading Strategies

- [Index(0)](../../../category/master-momentum-investing-trading-strategies/index-master-momentum-investing-trading-strategies/index.md)
- [Introduction(3)](../../../category/master-momentum-investing-trading-strategies/introduction-master-momentum-investing-trading-strategies/index.md)
- [Understanding Momentum(2)](../../../category/master-momentum-investing-trading-strategies/understanding-momentum/index.md)
- [Part I: Investing Strategies(9)](../../../category/master-momentum-investing-trading-strategies/part-i-investing-strategies/index.md)
- [Part II: Trading Strategies(14)](../../../category/master-momentum-investing-trading-strategies/part-ii-trading-strategies/index.md)

## Chapter 5: Improvements

by **PRASHANT SHAH** -

_“Don’t worry about what the markets are going to do, worry about what you are going to do in response to the markets.”_ **\-** **Michael Carr**

* * *

We now have a decent strategy in place. While practicing the strategy and observing how stocks perform, I explored many other possibilities.

There is no perfect strategy that works in all types of market situations. Backtesting is a tool that helps validate our ideas to an extent. In the process of trying to achieve better performance and control drawdown or volatility of the strategy, I discovered some really effective tweaks and additions. I will discuss those tweaks and the thought process behind introducing them, in this chapter.

**Retracement**

For the retracement rule, we preferred to focus on stocks trading within 20% from the 52-week high.

While observing hundreds of charts, I realised that there are stocks that correct a little farther from the high, but they are still in an uptrend and at a higher performance rank. Thus, they offer better pullback opportunities.

I decided to dig deeper into these stocks getting into a deeper retracement, and I discovered that it is a very interesting concept.

Think of the setup. We have three important rules in our strategy engine. Retracement, trend, and Performance Rank. Usually, a stock trading within 20% off its 52-week high and above moving average would typically have a higher ranking. The top 20 to 30 stocks in the list of 500 stocks will be consist of such stocks only. The stocks with a deep retracement would not fulfil other criteria is the logical assumption in such a scenario. The expectation would that these stocks would either be below the moving average or their performance rank will not with our chosen parameters. But to my surprise, this was not the case.

There is a possibility that stocks could be in a long consolidation phase but still trade above the moving average. It is also possible that a stock is moving up towards a 52-week high and trading above the moving average. Its run-up is strong; therefore, it ranks among the top stocks in the list.

These stocks are pullbacks and emerging stocks. They are gaining momentum and can add new dimension to our strategy.

The rule sounds good, and observations indicate that this criterion            will improve strategy performance. We will change retracement from 20% to 50% off the 52-week high. Allowing stocks to retrace up to 50% helps more stocks to qualify. The other strategy criteria remain unchanged. Even if the stock is 50% away from its high, it should be above the moving average and in the top 20 rank, and it should also be above the moving average in the ratio chart. Therefore, we ensure that the stock has momentum.

Take a look at image 5.1

![](./images/Image-5_1-GODFRYPHLP-Daily-candle-stick-chart.jpg)

Image 5.1 GODFRYPHLP Daily candle stick chart showing pullback pattern in the Momentum investing plan.

Observe the pattern shown in image 5.1. The stock name is not important. This pattern was discussed in the earlier chapter.

The stock exhibited a strong trend and momentum, followed by a significant price correction after reaching a new 52-week high. Previously, we applied a 20% retracement filter, but in this case, the retracement is approximately 30%. While deeper retracements are possible, the trend remains bullish as the price is still trading above the moving average.

Most importantly, stocks with such deep retracements will only appear in the momentum portfolio list if they rank among the top 20 stocks on the rebalance date.

Often, stocks with such patterns provide better pullback opportunities after deep retracement. If the stock falls below the moving average, it will be out of the portfolio.

I tried various retracement conditions above 20%. I found 50% retracement to be the most effective. You can experiment with it.

Here are the backtest results of the strategy with a 50% retracement filter.

Below are the strategy details:

- Strategy Name: MIP-3
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.1: Month- and Year-wise Total P&L Data for Strategy MIP-3, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_1-Month-and-Year-wise-Total-PL.jpg)

Below are the statistics:

- CAGR: 29.45%
- Max Drawdown: 60.02%
- Average Monthly Churn: 4.04
- Positive Trades: 48.83%
- Average Annual Total Return: 42.24%
- Median Annual Total Return: 38.92%
- Positive Years: 75.00%
- Positive Months: 64.91%
- Average Monthly Return: 2.60%
- Sortino Ratio: 1.93
- Sharpe Ratio: 0.56
- Sharpe Ratio (From 2020): 1.67
- Average Positive Year Return: 64.05%
- Average Negative Year Return: -23.18%
- CAGRM: 1.99

The drawdown increased significantly using this approach. The stock examples I studied were promising, but the strategy performance for various periods resulted in a higher drawdown. This could have been discarded, but there was an improvement in the average returns.

I am convinced by the chart examples, but the drawdown increases because stocks with deep retracements that fall below the moving average or lose momentum in bearish trends tend to result in more losing trades.

We will explore the possibilities of retaining this condition while improving on the drawdown factor.

**Ranking**

We discussed a ranking method based on stock returns (performance).

When measuring returns, we can consider the volatility factor too.

Let us consider this example.

Stock A has delivered 50% return but it has been very volatile. Its swings are very wild, and the price frequently witnesses a sharp pull back after scaling to a new swing high.

Let us consider another example of Stock B which has delivered a 40% return and its trend was relatively smooth. The price action was not very volatile.

Though Stock A delivered higher returns, Stock B would be a better investment candidate for an investor for two reasons. First, it reduces the portfolio volatility. Second, and more importantly, due to high-volatility, stocks can keep moving in and out of the portfolio, which will increase the churn and drawdown of the strategy.

Typically, stocks with higher momentum tend to have higher volatility. If we also consider volatility as a filter while selecting momentum stocks, we can find stocks that qualify all of our momentum rules and help us reduce the strategy drawdown.

To address this, we can adjust the returns for volatility while calculating performance.

If we divide performance by volatility, we can calculate the volatility-adjusted returns.

**Sharpe Return**

Sharpe Return is a popular formula to calculate volatility adjusted returns.

Here is the formula.

Sharpe Ratio = (Expected Portfolio Return – Risk free rate of Return) / Standard Deviation of Portfolio Return.

Standard deviation is a statistical measure used to calculate stock volatility. The risk-free rate of return is the common denominator. This is the same for all stocks. Therefore, to calculate the Sharpe return of the stock, we divide the stock returns by the standard deviation of the returns.

A higher Sharpe return indicates that the returns of stocks are better than their volatility. This suggests that the stock has delivered superior returns while experiencing relatively low levels of volatility.

In our momentum strategy plan, we can rank stocks based on Sharpe returns instead of absolute returns, while keeping all other rules the same as the MIP-3 strategy.

Let’s study the backtest result.

Below are the strategy details:

- Strategy Name: MIP-4
- Performance period: 252
- Retracement: 20% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Sharpe Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.2: Month- and Year-wise Total P&L Data for Strategy MIP-4, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_2-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.75%
- Max Drawdown: 30.33%
- Average Monthly Churn: 4.33
- Positive Trades: 46.63%
- Average Annual Total Return: 33.89%
- Median Annual Total Return: 28.32%
- Positive Years: 83.33%
- Positive Months: 69.12%
- Average Monthly Return: 2.37%
- Sortino Ratio: 2.13
- Sharpe Ratio: 0.71
- Sharpe Ratio (From 2014): 0.85
- Sharpe Ratio (From 2020): 1.29
- Average Positive Year Return: 44.58%
- Average Negative Year Return: -12.57%
- CAGRM: 1.94

This ranking method significantly reduces drawdowns, but it also compromises returns.

Let’s use a 50% retracement instead of 20% to evaluate whether this combination improves performance and reduces drawdown.

Here are the strategy details:

- Strategy Name: MIP-5
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Sharpe Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.3: Month- and Year-wise Total P&L Data for Strategy MIP-5, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_3-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 31.14%
- Max Drawdown: 30.13%
- Average Monthly Churn: 3.98
- Positive Trades: 46.43%
- Average Annual Total Return: 36.52%
- Median Annual Total Return: 30.68%
- Positive Years: 83.33%
- Positive Months: 69.82%
- Average Monthly Return: 2.53%
- Sortino Ratio: 2.22
- Sharpe Ratio: 0.75
- Sharpe Ratio (From 2014): 0.93
- Sharpe Ratio (From 2020): 1.34
- Average Positive Year Return: 47.88%
- Average Negative Year Return: -10.74%
- CAGRM: 2.10

This approach significantly improved returns while effectively controlling drawdowns. Additionally, it reduced churn and enhanced other performance parameters, demonstrating that adjusting returns for volatility is a valuable filter.

The performance is notably better when incorporating stocks with a 50% retracement. The data aligns with observations from applying this method in practice, confirming that the 50% retracement criterion is effective for our momentum strategy engine.

These results highlight that adjusting returns for volatility is a powerful method. Many practitioners incorporate Sharpe returns into their momentum strategies.

Deep retracements (higher returns) and volatility-adjusted rankings (lower drawdowns) work together effectively, complementing each other.

**Volar**

I like the idea of volatility-adjusted returns, and it is evident that it helps us reduce drawdown and achieve better results.

We found a solution using Sharpe returns, but I wondered if we could explore additional studies to achieve even better results while adhering to the same principles.

The standard deviation is a statistical measure of volatility. I explored many possible tools to measure volatility including the average true range (ATR), Beta etc.

I was looking at the calculations only from the perspective of improving the performance of the momentum strategy.

I considered several variations and tested them. I finally discovered an interesting calculation, and I call it the Volar formula.

Volar stands for volatility–adjusted returns. Volar is conceptually the same as Sharpe return, but the calculations are different.

The volatility in the Volar formula is calculated by taking the average daily fluctuation of the stock instead of the standard deviation.

A higher Volar indicates that the stock produces better returns with comparatively less volatility.

In the momentum investing plan, stocks can be sorted and ranked using the Volar score instead of absolute returns or Sharpe returns.

Our objective is to achieve better returns with less volatility and drawdown using this strategy. This approach identifies the top 20 stocks based on volatility-adjusted returns.

Here are the backtest results of the strategy, using volar as the ranking method. Other factors remain the same.

- Strategy Name: MIP-6
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.4: Month- and Year-wise Total P&L Data for Strategy MIP-6, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_4-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.26%
- Max Drawdown: 43.13%
- Average Monthly Churn: 4.04
- Positive Trades: 50.40%
- Average Annual Total Return: 43.71%
- Median Annual Total Return: 39.67%
- Positive Years: 83.33%
- Positive Months: 65.61%
- Average Monthly Return: 2.71%
- Sortino Ratio: 2.22
- Sharpe Ratio: 0.93
- Sharpe Ratio (From 2014): 0.93
- Sharpe Ratio (From 2020): 1.34
- Average Positive Year Return: 47.88%
- Average Negative Year Return: -10.74%
- CAGRM: 2.10

The drawdown is higher compared to the MIP-5 strategy, but the returns and other parameters have improved significantly. When compared to the MIP-3 strategy, which uses returns as the ranking method while keeping other parameters the same, this approach shows better performance across all aspects with drawdowns remaining controlled.

An analysis of the overall P&L table suggests that this method is promising and can be explored further.

As mentioned earlier, there are several methods of calculating volatility. Standard deviation is the volatility measure considered in calculation of the Sharpe returns. Beta also represents volatility, and dividing alpha by beta can derive a measure of volatility. There are several other methods too.

After exploring various possibilities, I found Volar to be an effective measure that not only reduces volatility but also improves returns in many cases.

Another approach to account for volatility involves ranking stocks first based on returns, then on volatility, and combining these ranks to identify stocks with better returns and lower volatility.

Ultimately, all roads lead to Rome. The possibilities are endless, and there is no single 'wrong' approach. Let us focus on the concept, methods can differ.

So, we have discussed three types of ranking method:

- Returns
- Sharpe Returns
- Volar

**Market Trend Filter**

The outperformance of the momentum strategy is evident. When we analyse the performance on a month-on-month or year on year basis, we can identify the periods when this strategy does not perform well.

When the market trend reverses or if the stocks lose momentum, the strategy then does not perform well during that period.

Basically, the strategy gets into trouble when the market turns bearish. The stocks that were outperforming tend to reverse sharply. This is known as a momentum crash.

As a result, these stocks will be filtered out, and a few other stocks will take their place in the momentum portfolio. However, when the overall market trend is bearish, the newly added stocks are likely to lose momentum quickly.

When the market trend is bearish, sectors that outperform others are included in the momentum portfolio. For instance, during the 2008 downtrend, the IT index showed relative strength, and in the 2020 downtrend during the pandemic, the pharma sector performed better. As a result, these sectors would be part of the momentum portfolio.

But even after that the drawdown is inevitable during bearish market trends.

The rules of the strategy ensure that you exit stocks when they begin to underperform, but some drawdown will occur during that period. Since this is a long-only strategy, a certain level of drawdown in a bearish market is unavoidable.

Although the consolidation period poses challenges for the strategy, the drawdown during this phase is limited. It is more of a time-based drawdown than a price-based one. We will revisit this discussion later. It is important to understand that, as a long-only approach, the strategy will experience negative returns during bearish or consolidating market trends, much like any other equity portfolio. While our goal is to minimise the impact, we cannot completely eliminate it.

Therefore, a bear market remains a significant challenge for this strategy. The most effective way to address this issue is by incorporating an index-based trend filter.

The idea is simple: The momentum strategy would be implemented and rebalancing would be considered only if the benchmark Nifty 50 index is bullish. If the trend is bearish, we will stop the strategy until the trend turns bullish.

When the index or underlying itself turns bearish, stocks are unlikely to provide significant returns. There would be a handful of stocks that would deliver positive returns, but majority of the stocks are likely to move in sync with the market, resulting in drawdown.

This index-trend based filter is a logical step and can help reduce the drawdown when the market is bearish. It is possible that some returns are compromised to some extent because the strategy will react late when the market reverses from bearish to bullish.

Let us introduce this rule into our Momentum strategy engine. This would be the first step while initiating the momentum strategy.

If Nifty is bullish, the momentum strategy is executed.

If Nifty is bearish, stop momentum strategy and invest in a fixed income yielding asset until Nifty turns bullish.

Three options are available while putting the momentum strategy on hold.

1.        Exit all stocks and stop new entry till Nifty turns bullish

2.        Keep stocks as it is and stop new entry till Nifty turns bullish

3.        Exit stocks when exit criteria is met and stop new entry till Nifty turns bullish

All the three options can be tested.

The third option appears to be the preferred choice. Stocks that do not experience significant declines during bearish market conditions will remain in the portfolio. However, no new purchases will be made during the bearish trend

For example, let us assume that we have portfolio of 20 stocks and the market is bearish as per the market trend filter condition on the rebalance date. If there are four stocks to be rebalanced, then we will exit these four stocks but we will not buy the new four stocks because the market trend filter kicks in. We will invest that money in some instrument yielding a fixed income. The portfolio will now be reduced to 16 stocks.

We will check the market trend filter condition again on the next rebalance date. Let us say the trend is still bearish and three stocks have to be exited. We will park that money also in fixed income asset. The portfolio will now stand reduced to 13 stocks.

Let us say that the market trend filter condition turns bullish on the subsequent rebalance date, and that two stocks are to be exited. We will exit two stocks and also bring back the money that were earlier invested in fixed income assets. We will now buy 9 (4 + 3 + 2) stocks on this rebalance date. As a result, our portfolio will be back to the original count of 20 stocks.

It is extremely important to note that the market-wide trend filter condition will only be checked on the rebalance date. No action will be taken before the rebalancing date

For the market trend filter, the condition must be defined to determine whether the index is bullish or bearish.

The index can be either the Nifty 50 or the underlying index (portfolio benchmark) on which the strategy is being implemented. I recommend using the underlying index. In our case, this is the Nifty 500 Index.

You can use any indicator of your choice to determine whether the index is in a bullish or bearish trend. In the momentum investing plan, we used the 200-exponential moving average (EMA) as a rule for evaluating stock and ratio chart trends. Let us apply the same rule to the benchmark index as well.

Take a look at image 5.2.

![](./images/Image-5_2-Nifty-500-Daily-candlestick-chart.png)

Image 5.2: Nifty 500 Daily candlestick chart plotted with 200-period EMA.

200-EMA is an effective long-term indicator. With this trend indicator, reversal occurs only after significant correction.

Let's test its efficacy.

Below are the strategy details:

The market trend filter rule is to execute the momentum strategy if the Nifty 500 Index is above the 200-day EMA on the rebalancing day. If the Nifty 500 Index is below the 200-day EMA on the rebalancing day, the momentum strategy is paused.

To pause the strategy, exit stocks when their exit criteria are met, and refrain from purchasing new stocks until the Nifty 500 Index moves above the 200-day EMA on the next rebalancing date.

We discussed three ranking methods: Return, Sharpe Return and Volar. Let us consider the strategy data for all three options.

**200-EMA Filter & Absolute Returns based Ranking method**

Here are the backtesting details of the strategy tested using 200-EMA as a filter and Stock return as a ranking method.

- Strategy Name: MIP-7
- Market Trend Filter: Nifty 500 index 200-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.5: Month- and Year-wise Total P&L Data for Strategy MIP-7, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_5-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.10%
- Max Drawdown: 32.23%
- Average Monthly Churn: 3.32
- Positive Trades: 51.27%
- Average Annual Total Return: 37.43%
- Median Annual Total Return: 39.11%
- Positive Years: 66.67%
- Positive Months: 61.75%
- Average Monthly Return: 2.44%
- Sortino Ratio: 2.05
- Sharpe Ratio: 0.55
- Sharpe Ratio (From 2014): 0.75
- Sharpe Ratio (From 2020): 1.64
- Average Positive Year Return: 53.08%
- Average Negative Year Return: -16.66%
- CAGRM: 1.90

**200-EMA Filter & Sharpe Return Ranking method**

Below are the backtesting details of the strategy tested using 200-EMA as a filter and Sharpe Return as a ranking method.

- Strategy Name: MIP-8
- Market Trend Filter: Nifty 500 index 200-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Sharpe Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.6: Month- and Year-wise Total P&L Data for Strategy MIP-8, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_6-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.62%
- Max Drawdown: 17.76%
- Average Monthly Churn: 3.15
- Positive Trades: 45.04%
- Average Annual Total Return: 33.25%
- Median Annual Total Return: 28.88%
- Positive Years: 79.17%
- Positive Months: 66.67%
- Average Monthly Return: 2.33%
- Sortino Ratio: 2.21
- Sharpe Ratio: 0.70
- Sharpe Ratio (From 2014): 0.89
- Sharpe Ratio (From 2020): 1.26
- Average Positive Year Return: 46.42%
- Average Negative Year Return: -6.73%
- CAGRM: 1.93

**200-EMA Filter & Volar Ranking method**

Below are the backtesting details of the strategy tested using 200-EMA as a filter and Volar as a ranking method.

- Strategy Name: MIP-9
- Market Trend Filter: Nifty 500 index 200-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.7: Month- and Year-wise Total P&L Data for Strategy MIP-9, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_7-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 31.78%
- Max Drawdown: 23.71%
- Average Monthly Churn: 3.35
- Positive Trades: 51.52%
- Average Annual Total Return: 40.95%
- Median Annual Total Return: 40.45%
- Positive Years: 70.83%
- Positive Months: 63.86%
- Average Monthly Return: 2.63%
- Sortino Ratio: 2.63
- Sharpe Ratio: 0.59
- Sharpe Ratio (From 2014): 0.80
- Sharpe Ratio (From 2020): 1.60
- Average Positive Year Return: 63.11%
- Average Negative Year Return: -7.00%
- CAGRM: 2.15

With all three approaches, the drawdown was reduced considerably. The returns are compromised because we reduce the activity when Nifty turns bearish. There can be some additional returns from investing in fixed income during that period, but I have not considered these returns in the calculation.

For stock selection, a 200-EMA or larger period is favourable for the strategy because we do not want to miss the momentum stocks during their correction period. We also want pullback stocks in the portfolio and we have seen in the data that their inclusion improves performance.

The 200-EMA on index is a very long-term indicator. The filter helps, but the market would have corrected significantly before the 200-day moving average is violated.

Because it is a momentum strategy, we can also consider applying a relatively more aggressive rule for the index trend filter. We run a strategy only when the index has strong momentum.

Thus, we can reduce the moving average period. A simple way to define if the index is in momentum would be to apply 20-EMA to the Nifty 500 index. This is a very aggressive rule that can halt the portfolio engine early.

Have a look at image 5.3

![](./images/Image-5_3-Nifty-500-Daily-candlestick-chart.png)

Image 5.3: Nifty 500 Daily candlestick chart plotted with 20-period EMA.

20-EMA is an aggressive but effective indicator for the filter.

There are two aspects of stopping it early. First, it reacts early if the market turns bearish or when equity markets begin underperforming, which is a better part of it. But the flip side is that there will be more instances where we would need to stop the momentum strategy, and we can thereby lose some opportunities.

Let us see if this reduces returns or if the drawdown increases. Let’s check backtest data.

Below are the strategy details:

The market trend filter rule is to execute the momentum strategy if the Nifty 500 Index is above the 20-day EMA on the rebalancing day. If the Nifty 500 Index is below the 20-day EMA on the rebalancing day, the momentum strategy is paused.

To pause the strategy, exit stocks when their exit criteria are met, and refrain from purchasing new stocks until the Nifty 500 Index moves above the 20-day EMA on the next rebalancing date.

**20-EMA Filter & Returns Ranking method**

Below are the backtesting details of the strategy tested using 20-EMA as a filter and Stock Return as a ranking method.

- Strategy Name: MIP-10
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.8: Month- and Year-wise Total P&L Data for Strategy MIP-10, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_8-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 29.86%
- Max Drawdown: 48.03%
- Average Monthly Churn: 3.63
- Positive Trades: 49.71%
- Average Annual Total Return: 42.24%
- Median Annual Total Return: 38.92%
- Positive Years: 70.83%
- Positive Months: 61.75%
- Average Monthly Return: 2.57%
- Sortino Ratio: 2.24
- Sharpe Ratio: 0.53
- Sharpe Ratio (From 2014): 0.79
- Sharpe Ratio (From 2020): 1.43
- Average Positive Year Return: 65.30%
- Average Negative Year Return: -16.40%
- CAGRM: 2.02

**20-EMA Filter & Sharpe Return Ranking method**

Below are the backtesting details of the strategy tested using 20-EMA as a filter and Sharpe Return as a ranking method.

- Strategy Name: MIP-11
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Sharpe Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.9: Month- and Year-wise Total P&L Data for Strategy MIP-11, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_9-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 29.45%
- Max Drawdown: 27.65%
- Average Monthly Churn: 3.38
- Positive Trades: 46.67%
- Average Annual Total Return: 34.47%
- Median Annual Total Return: 27.93%
- Positive Years: 83.33%
- Positive Months: 68.42%
- Average Monthly Return: 2.38%
- Sortino Ratio: 2.14
- Sharpe Ratio: 0.72
- Sharpe Ratio (From 2014): 0.87
- Sharpe Ratio (From 2020): 1.22
- Average Positive Year Return: 45.42%
- Average Negative Year Return: -9.44%
- CAGRM: 1.99

**20-EMA Filter & Volar Ranking method**

Below are the backtesting details of the strategy tested using 20-EMA as a filter and Volar as a ranking method.

- Strategy Name: MIP-12
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.10: Month- and Year-wise Total P&L Data for Strategy MIP-12, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_10-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.52%
- Max Drawdown: 28.19%
- Average Monthly Churn: 3.64
- Positive Trades: 51.16%
- Average Annual Total Return: 42.73%
- Median Annual Total Return: 38.58%
- Positive Years: 75%
- Positive Months: 64.56%
- Average Monthly Return: 2.68%
- Sortino Ratio: 2.57
- Sharpe Ratio: 0.58
- Sharpe Ratio (From 2014): 0.83
- Sharpe Ratio (From 2020): 1.49
- Average Positive Year Return: 62.00%
- Average Negative Year Return: -6.21%
- CAGRM: 2.20

Though the 20-EMA filter is relatively aggressive but it is effective. The returns have significantly improved. The drawdown and the churn have increased marginally compared to the 200-EMA filter option.

Take a look at Image 5.4.

![](./images/Image-5_4-Nifty-500-Daily-candlestick-chart.jpg)

Image 5.4: Nifty 500 Daily candlestick chart plotted with 200-period EMA.

In Image 5.4, period A represents a time when the index is well above the 200-period moving average, allowing the strategy to operate at full capacity—this is the key advantage of this method. However, as indicated by Arrow B, the market can correct significantly before falling below this long-term moving average. Such periods can lead to considerable drawdowns in the strategy, which is a notable disadvantage of this approach

Take a look at Image 5.5.

![](./images/Image-5_5-Nifty-500-Daily-candlestick-chart.jpg)

Image 5.5: Nifty 500 Daily candlestick chart plotted with 20-period EMA.

The 20-EMA is an aggressive momentum market trend filter. In the image 5.5, the circles at A highlight instances where the index briefly falls below the moving average (closing price) but quickly reverses back above it. If your portfolio rebalance date falls during such periods, you may miss the opportunity to add new stocks, which is a drawback of this method.

On the other hand, the arrow at B demonstrates how this filter allows you to react early when the market trend reverses, which is a significant advantage.

Every method comes with its advantages and disadvantages. The disadvantages represent the cost we must accept to benefit from the advantages.

Both options are presented so that you can decide your preferences. You can experiment with other moving average periods to see what works best.

For the momentum investing plan, I will use the 20-EMA market trend filter because it delivers better performance metrics.

If we observe all three ranking methods, drawdown is reduced with the Sharpe return method, but it also affects the portfolio return. The Volar method strikes a good balance between returns and drawdown, with returns increasing significantly while only slightly compromising on drawdown.

Among the three options, the Volar method returns were maximum in the data tables above.

Our attempt with these exercises was to test a few possibilities and achieve a balance between returns and drawdown.

The combination of Volar and market trend filter helps reduce the strategy drawdown.

**All-time-high**

We can use the all-time high instead of the 52-week high as the retracement period. Below is the MIP-12 strategy applied with the all-time high period.

- Strategy Name: MIP-13
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from All-time-high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.11: Month- and Year-wise Total P&L Data for Strategy MIP-13, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_11-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.37%
- Max Drawdown: 32.87%
- Average Monthly Churn: 3.63
- Positive Trades: 50.43%
- Average Annual Total Return: 42.75%
- Median Annual Total Return: 38.17%
- Positive Years: 75%
- Positive Months: 64.56%
- Average Monthly Return: 2.67%
- Sortino Ratio: 2.54
- Sharpe Ratio: 0.58
- Sharpe Ratio (From 2014): 0.83
- Sharpe Ratio (From 2020): 1.48
- Average Positive Year Return: 62.15%
- Average Negative Year Return: -6.68%
- CAGRM: 2.19

The all-time high (ATH) is also a viable option and can be used instead of the 52-week high. This data was shared to demonstrate that ATH can be an effective strategy for midcap and small-cap stocks.

However, since the difference is not significant, we will continue using the 52-week high period for our strategy discussions.

**Exit Stocks When the Market Trend Filter Turns Bearish**

When market trend filter conditions turn bearish, we have two options:

First, keep all stocks in the portfolio as they are and resume the strategy when the market trend filter turns bullish. Second approach is to exit all stocks when the filter turns negative and re-enter the strategy when the index trend filter turns bullish.

Below is the backtesting data based on the second approach.

- Strategy Name: MIP-14
- Market Trend Filter: Nifty 500 index 20-EMA (Exit all stocks when filter turns negative)
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 20-EMA
- Relative Momentum: Ratio 20-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.12: Month- and Year-wise Total P&L Data for Strategy MIP-14, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_12-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.28%
- Max Drawdown: 24.81%
- Average Monthly Churn: 5.58
- Positive Trades: 53.80%
- Average Annual Total Return: 32.13%
- Median Annual Total Return: 35.28%
- Positive Years: 75.00%
- Positive Months: 81.40%
- Average Monthly Return: 2.27%
- Sortino Ratio: 3.01
- Sharpe Ratio: 0.74
- Sharpe Ratio (From 2014): 0.70
- Sharpe Ratio (From 2020): 1.22
- Average Positive Year Return: 45.50%
- Average Negative Year Return: -6.00%
- CAGRM: 1.91

The positive month ratios are high because the strategy turns flat when the market trend filter turns negative, leading to the exit of all stocks in the portfolio.

You can also test this approach using the 200-EMA as a market trend filter. Incorporating a long-term moving average can help reduce stock churn while potentially improving returns.

Conservative investors may prefer this approach. However, the recommended approach is to use the usual filter condition—stopping new entries while allowing existing stocks to exit only when their specific exit criteria are met.

**Bond Index**

We discussed the filtering method based on the underlying trend.

There is another possibility. We discussed the ratio chart in the previous section. There are three major asset classes for investing in the market. Equity, Gold, and Bonds.

There is an index created by NSE indices limited to track the performance of bonds. The Nifty GS Composite Index tracks the performance of government securities (G-Secs) in India. Bonds issued by the Indian government are considered to be one of the safest investment options since they carry a sovereign guarantee. The GS Composite Index includes various government bonds with different maturities, offering a broad view of the G-Sec market's performance. This is an index of the top ten liquid bonds. It is useful for investors who want to track the returns of government bonds over time or compare the performance of G-Secs with that of other asset classes.

When the GS composite index rises, it indicates rising bond prices, meaning an increasing demand for bonds.

Equity and Bonds are two important asset classes. When equity markets perform well, the returns are better, and investors park their money in equity. When there is uncertainty in the stock market, investors would prefer to invest in relatively less risky asset class such as bonds.

If we plot the ratio chart of Nifty 500 (numerator) versus the Nifty GS Composite Index (denominator), we can measure the performance of the equity index compared to bonds.

When the ratio chart is bullish, it is a sign that the Nifty 500 index is outperforming the Bond Index. Basically, the equity market is bullish and outperforming safe asset class. If the ratio chart is bearish, the Nifty 500 index is underperforming the bond index, and the equity market is bearish. It is preferable to reduce exposures in equity markets and switch to safer assets when the ratio chart is bearish.

I have used the Nifty 500 index because our stock portfolio universe is Nifty 500. This should be the benchmark index of the portfolio universe.

A ratio chart can be used as a market trend filter.

Because it is an index ratio chart, we can apply 20-EMA as a trend filter. The numerator is Nifty 500 and the denominator is the Nifty GS Composite. If the ratio is above 20-EMA, Nifty 500 is outperforming. If the ratio is below 20-EMA, the Nifty GS Composite index is outperforming.

See image 5.6.

![](./images/Image-5_6-Nifty-500-index-versus-Nifty-GS-Composite-Index-daily-ratio-chart.png)

Image 5.6: Nifty 500 index versus Nifty GS Composite Index daily ratio chart plotted with 20-period EMA.

The Nifty 500 index is a numerator, and the Nifty GS Composite index is a denominator in the Image 5.6. 20-EMA is an effective indicator on the ratio chart. When the ratio is above the moving average, equity is outperforming. When the ratio is below the moving average, the Bond index is outperforming.

The backtest results of the aforementioned strategy are presented below.

The data for the Nifty GS Composite index are available from April 2016. Hence, we backtest this from January 1, 2017, to September 30, 2024.

**Strategy details**

Below are the strategy details:

The market trend filter rule is to execute the momentum strategy if the Nifty 500 to Nifty GS Composite index ratio chart is above the 20-day EMA on the rebalancing day. If the Nifty 500 to Nifty GS Composite index ratio chart is below the 20-day EMA on the rebalancing day, the momentum strategy is paused.

To pause the strategy, exit stocks when their exit criteria are met, and refrain from purchasing new stocks until the Nifty 500 Index to Nifty GS Composite index ratio chart moves above the 20-day EMA on the next rebalancing date.

Below are the backtesting details of the strategy tested using Performance or Return as a ranking method.

- Strategy Name: MIP-15
- Market Trend Filter: Nifty 500 / Nifty GS Composite index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.13: Month- and Year-wise Total P&L Data for Strategy MIP-15, Backtested on the Nifty 500 Universe from 1st January 2017 to 30th September 2024.

![](./images/Table-5_13-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 39.22%
- Max Drawdown: 16.75%
- Average Monthly Churn: 3.35
- Positive Trades: 56.41%
- Average Annual Total Return: 43.16%
- Median Annual Total Return: 45.18%
- Positive Years: 87.50%
- Positive Months: 65.59%
- Average Monthly Return: 2.99%
- Sortino Ratio: 4.04
- Sharpe Ratio: 0.88
- Sharpe Ratio (From 2020): 1.52
- Average Positive Year Return: 51.87%
- Average Negative Year Return: -17.85%
- CAGRM: 2.25

For the same period, the Nifty 50 CAGR was 15.97%, and the Nifty 500 CAGR was 17.42%.

Hence, there is significant outperformance when using the filter. The drawdown was also in the control. We do not have 2008 data for the index; hence, it cannot be compared with earlier data, but the approach is logical and is likely to be beneficial.

This strategy can also be applied to other ranking methods as well. Instead of GS securities, gold can also be used as an asset. This is your homework. It is easy to run a simulator and backtest momentum strategies on Definedge’s RZone platform.

The market trend filter condition and method can be determined, but this filter is a strongly recommended strategy to be added to our framework. This certainly helps reduce the drawdown.

Remember, regardless of the market trend filter condition you are using, it should only be checked on the rebalance date. If the index falls below the moving average before the rebalance date, you are not required to track it until the next rebalance period. Similarly, if the index changes behaviour after the rebalance date, no action should be taken until the following rebalance date.

To make it simple for you, the MIP-12 strategy is a good plan that can be your starting point. I will explain the steps again.

However, before that, let me touch on some points that will come into your mind sooner or later while practicing the strategy.

**Ranking Period**

Instead of using a 252-day period for ranking stocks, shorter periods such as 60-day, 90-day, or 120-day intervals can be considered to track stock performance. You can experiment with different periods.

For the momentum trading plan, I am sharing statistics based on 90-day and 120-day periods instead of the 252-day period. While the period has been adjusted, all other strategy inputs remain the same as in the MIP-12 strategy.

**90-day period**

Strategy details:

- Strategy Name: MIP-16
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 90
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.14: Month- and Year-wise Total P&L Data for Strategy MIP-16, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_14-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 24.43%
- Max Drawdown: 36.43%
- Average Monthly Churn: 6.57
- Positive Trades: 51.28%
- Average Annual Total Return: 30.24%
- Median Annual Total Return: 29.86%
- Positive Years: 79.17%
- Positive Months: 63.86%
- Average Monthly Return: 2.07%
- Sortino Ratio: 1.63
- Sharpe Ratio: 0.51
- Sharpe Ratio (From 2014): 0.74
- Sharpe Ratio (From 2020): 1.28
- Average Positive Year Return: 43.84%
- Average Negative Year Return: -9.00%
- CAGRM: 1.65

**120-day period**

Strategy details:

- Strategy Name: MIP-17
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 120
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.15: Month- and Year-wise Total P&L Data for Strategy MIP-17, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_15-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.81%
- Max Drawdown: 41.31%
- Average Monthly Churn: 5.39
- Positive Trades: 52.11%
- Average Annual Total Return: 35.53%
- Median Annual Total Return: 37.21%
- Positive Years: 79.17%
- Positive Months: 65.96%
- Average Monthly Return: 2.36%
- Sortino Ratio: 1.88
- Sharpe Ratio: 0.60
- Sharpe Ratio (From 2014): 0.86
- Sharpe Ratio (From 2020): 1.45
- Average Positive Year Return: 50.77%
- Average Negative Year Return: -13.14%
- CAGRM: 1.65

Naturally, the number of trades and the churn ratio increase when the ranking period is shortened. Comparatively, the statistics are better with a 252-day period.

Additionally, multiple periods can be combined for ranking stocks. For instance, 60-day, 90-day, 120-day, and 252-day returns can be used together. In such cases, the average of the annualised returns for each period can be calculated, and stocks can be ranked accordingly.

Below are the statistics when 60-day, 90-day, 120-day and 252-day are used in the strategy. Ranking is the average annualised return ranking of all four periods.

Strategy details:

- Strategy Name: MIP-18
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 60, 90. 120 and 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Average Return
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.16: Month- and Year-wise Total P&L Data for Strategy MIP-18, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_16-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 25.39%
- Max Drawdown: 49.94%
- Average Monthly Churn: 5.04
- Positive Trades: 48.92%
- Average Annual Total Return: 33.21%
- Median Annual Total Return: 29.12%
- Positive Years: 75%
- Positive Months: 63.16%
- Average Monthly Return: 2.22%
- Sortino Ratio: 1.51
- Sharpe Ratio: 0.53
- Sharpe Ratio (From 2014): 0.81
- Sharpe Ratio (From 2020): 1.61
- Average Positive Year Return: 51.96%
- Average Negative Year Return: -12.92%
- CAGRM: 1.72

After analysing various ranking periods, the 252-day period stands out with better performance, drawdown, and overall statistics compared to shorter periods.

Momentum strategies typically perform well with look-back periods ranging from 3 to 12 months. Over-optimizing this parameter is unnecessary. Most research papers on momentum investing focus on a 12-month period, and the backtesting data discussed in this book aligns with this observation for the Indian markets.

However, strategy results may vary depending on the selected period and can behave differently with other strategy settings. You can experiment with different periods and combinations of multiple periods to suit your strategy settings.

**Stop-loss**

We have added a filter to the segment to control drawdown and reduce activity during unfavourable market environment. During the momentum crash, or when the market reverses suddenly, the stocks in the portfolio fall and the portfolio may witness significant drawdown. There will be a monthly rebalance, but during the month, one may get worried when the stocks fall sharply.

More than the portfolio drawdown, it is a mental trauma for many people. When the stocks fall sharply, there would be many who may feel uncomfortable holding them until the next rebalance date.

Please do not apply your judgement during such times. Exiting stock because you feel uncomfortable or based on the expectation of a sustained fall, is a not a prudent strategy. As previously mentioned, your judgement cannot be backtested. Most investors realise this hard way. Many do not even realise this because they do not appropriately study their strategy performance.

However, I understand this uncomfortable mind-set. In particular, traders and people who follow technical analysis have this ingrained in their nature and it is not bad at all. A better way to deal with such a mindset is to have a solution for that aspect incorporated into the strategy.

The solution could be to follow a stop loss for each trade. All the other rules of momentum investing remain the same. We follow a 20% stop loss for each trade. If the price falls below that on any day, we exit the stock at the end of the day or the next day. New entries will be made only on the rebalancing date. However, stocks falling below the acceptable risk would be exited from the portfolio.

This rule can help exit stocks that fall at an unexpected rate. However, this can also result in booking loss in some trades that may end up bouncing back after a deep retracement. We may have to give up on these gains and book losses.

Remember that we exit stock before the rebalance date when stop-loss hits. But we enter ONLY ON THE REBALANCE date. Park the sale proceeds in a safe asset until the rebalance date and invest in the fresh stocks that qualify.

Below are the backtest data of the MIP-12 strategy with a 20% stop-loss rule. All other rules remain the same.

Strategy details:

- Strategy Name: MIP-19
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Stop-loss: 20%
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 5.17: Month- and Year-wise Total P&L Data for Strategy MIP-19, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_17-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 32.50%
- Max Drawdown: 21.56%
- Average Monthly Churn: 3.83
- Positive Trades: 49.40%
- Average Annual Total Return: 42.58%
- Median Annual Total Return: 38.98%
- Positive Years: 75%
- Positive Months: 63.86%
- Average Monthly Return: 2.68%
- Sortino Ratio: 2.63
- Sharpe Ratio: 0.58
- Sharpe Ratio (From 2014): 0.79
- Sharpe Ratio (From 2020): 1.45
- Average Positive Year Return: 61.84%
- Average Negative Year Return: -4.08%
- CAGRM: 2.20

These statistics allow us to follow the stop-loss rule in this strategy. The number of trades did not increase much, and drawdown was also under control. Overall, the outperformance and returns were also not impacted. Therefore, this rule could be an effective one.

I suggested a 20% stop loss rule, but you can always experiment with other thresholds. It also depends on the stock universe and other strategy settings. For instance, there can be a relatively lower stop-loss criterion may be more suitable for a portfolio of frontline stocks.

The stop loss should not be too tight as it will result in more churn and drawdown. It is logical to offer some room for the price to retrace otherwise, the drawdown will increase. On the other hand, a stop loss that is too loose would result in incurring higher than the average losses.

However, it is a rule only for people who want stop loss in the system. It gives them a mental peace that there is a stop-loss in place if there is a momentum crash after entry.

This rule does not harm, but not necessary.

The problem with this rule is that you must track your portfolio daily and take appropriate action. Investors who are uncomfortable with this filter can skip it.

Those who want daily notification and one-click rebalance can use Definedge’s Momentify and Buzzar platforms. Your job becomes easier with them.

**Portfolio Size**

What if we make a portfolio of 10 stocks instead of 20?

Let’s test that. The buffer is 100%; therefore, the exit rank will be 20. We will not exit the stock if it is in the first 20 stocks on the rebalance date.

For backtesting, 10-stock portfolio and 20 as exit rank were considered. All the other rules are the same as those in the MIP-12 strategy.

Below are the details:

- Strategy Name: MIP-20
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 10
- Exit Rank: 20

Table 5.18: Month- and Year-wise Total P&L Data for Strategy MIP-20, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_18-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 30.38%
- Max Drawdown: 36.23%
- Average Monthly Churn: 2.10
- Positive Trades: 48.91%
- Average Annual Total Return: 40.59%
- Median Annual Total Return: 37.84%
- Positive Years: 70.83%
- Positive Months: 62.11%
- Average Monthly Return: 2.59%
- Sortino Ratio: 2.15
- Sharpe Ratio: 0.60
- Sharpe Ratio (From 2014): 0.76
- Sharpe Ratio (From 2020): 1.37
- Average Positive Year Return: 64.14%
- Average Negative Year Return: -9.74%
- CAGRM: 2.05

A 10-stock portfolio can also be created. In our testing period, the performance of the 20-stock portfolio was slightly better, although results can vary across different time frames. For instance, the 10-stock portfolio showed better performance when tested over the last few years.

However, there is no fixed formula. I chose the 20-stock portfolio because it exhibited lower drawdowns when tested across various sample sizes. A portfolio size of 10 to 20 stocks is generally sufficient, but it also depends on the stock universe. If the universe is small, a 10-stock portfolio may be a more suitable option.

**Rebalance period**

We have discussed all the strategies with a monthly rebalancing period. The rebalancing frequency can be half-yearly, quarterly, bi-monthly, or weekly too.

Half-yearly and quarterly rebalancing interval are too slow and might suit a fund with a big corpus.

A weekly rebalancing interval might be too aggressive but many practitioners follow this approach. The activity will naturally increase while using the weekly rebalancing options.

There is also an approach to reviewing portfolios every week for exit, but rebalancing on a monthly basis. However, the stop-loss rule that we discussed is an objective and clear rule for ‘reviewing’ the portfolio. Rebalancing should be performed only on the rebalance day in the case of a week or on the selected date in the case of other time intervals.

For the weekly rebalancing method, select a specific day of the week and perform the rebalancing on that day.

Below are the strategy details:

For backtesting, weekly rebalancing was considered instead of monthly rebalancing. All other rules are same as MIP-12 strategy.

Below are the details:

- Strategy Name: MIP-21
- Market Trend Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Weekly
- Number of stocks: 20
- Exit Rank: 40

Table 5.19: Month- and Year-wise Total P&L Data for Strategy MIP-21, Backtested on the Nifty 500 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-5_19-Month-and-Year-wise-Total-PL-Data.jpg)

Below are the statistics:

- CAGR: 28.50%
- Max Drawdown: 33.58%
- Average Monthly Churn: 5.22
- Positive Trades: 44.96%
- Average Annual Total Return: 37.00%
- Median Annual Total Return: 27.18%
- Positive Years: 79.17%
- Positive Months: 65.26%
- Average Monthly Return: 2.39%
- Sortino Ratio: 1.92
- Sharpe Ratio: 0.61
- Sharpe Ratio (From 2014): 0.66
- Sharpe Ratio (From 2020): 1.04
- Average Positive Year Return: 52.85%
- Average Negative Year Return: -9.96%
- CAGRM: 1.93

Naturally, weekly rebalancing will increase the churn. However, the data suggests it does no harm and can be followed if you prefer a more frequent review of your portfolio.

That said, monthly rebalancing tends to deliver better results in many cases and aligns well with a long-term investment approach. Weekly rebalancing is more suited for those who prefer regular tracking and are comfortable with the additional effort required.

If you prefer simplicity and minimal tracking, a monthly rebalancing period is the best choice. If you prefer to review your portfolio regularly for added peace of mind, a weekly rebalancing period is a viable option and does no harm.

While you can switch to weekly rebalancing during bearish market trends, I generally advise against overly complex strategies that make execution more difficult.

Weekly rebalancing is particularly useful for traders. We’ll delve into momentum trading in the second part of the book.

**Volume**

Some practitioners prefer to include volume-based filter. The volume should be greater than the monthly or annual average volumes. However, I would not recommend this because it is not important to have a greater volume on the day when you are rebalancing. Imagine the stock is overall in strong momentum and near its 52-week high or all-time-high, but in a small range with low volume on the rebalancing day. It’s a pullback trade opportunity, why do we want higher volume on that day. We may end up missing some good candidates because of this condition.

Such conditions may apply to a momentum trading strategy but are not relevant to a momentum investing strategy.

The volume should however be considered from a liquidity standpoint. The criteria of average volume or median volume of the 252-day period would be suitable measure in this context.

We can include a condition in the momentum investing engine to account for average and median volume over a selected period. For instance, a stock’s daily average volume could be required to exceed 100,000, or its daily median volume to exceed 50,000. It can also be converted into value (volume × price). Liquid stocks can be filtered by considering the daily average or median value exceeding ₹3 crore, ₹5 crore, or any preferred criterion. These conditions are related to liquidity, which ensures that stocks can be traded without causing significant price impact.

**Other conditions**

Some people prefer to exclude stocks that frequently hit circuit limits from their portfolios. Such preferences can be incorporated into the momentum strategy engine; however, it is perfectly fine even if it is not implemented.

Stocks in the trade-to-trade segment should be excluded from the momentum portfolio list. This is because these stocks require delivery, and you can only sell them after the settlement period, making it impossible to rebalance them on the same day.

**Summary**

What you have learned so far is sufficient to create an effective momentum strategy plan using the strategy engine we have discussed.

Table 5.35 outlines the components of the momentum investing strategy engine.

Table 5.20: Momentum Investing Strategy Engine

![](./images/Table-5_35-outlines-the-components-of-the-momentum-investing-strategy-engine.jpg)

We have discussed each component and the preferred options. You can complete Table 5.35 based on your choices and preferences to design your momentum investing plan.

Strategy MIP-12 is the one you can refer to at the beginning.

Below are the steps to be followed for the MIP-12 strategy.

1\. Check whether the market trend filter condition is bullish. The underlying index should be greater than 20-EMA.

2\. Find stocks within 50% of their 52-week high

3\. Check if they are above 200-day moving average

4\. Check if they are above the 200-day moving average on the ratio chart of stocks to the Nifty 500 index.

5\. Rank stocks based on 252-day volar

6\. Invest in top 20 stocks from the list

7\. Follow rebalance rules with discipline

Volar and 50% were potential observations. Eventually, they proved to be effective for different periods and stock groups. These rules are a good addition to the strategy.

However, the 20% retracement rule can be followed instead of the 50% rule. Absolute returns may be considered instead of Volar. However, a market trend filter in the strategy plan is recommended. You can follow the indicator of your choice for the filter.

A volume condition can be added as a liquidity-related filter; however, it is not necessary.

All the above fields can be easily selected to create a strategy plan and portfolio on Definedge's RZone platform.

You can tweak other fields in the strategy, based on your experiment, backtest, and observation. You may choose to ignore some fields and add your own conditions to some fields.

Refer to the last row in Table 5.35. You can include your own strategy in the setup above, which may enhance the performance of your momentum trading plan. If you would like to explore this further, proceed to the next three chapters. Otherwise, move on to Chapter 9, where we revisit the framework in detail and discuss strategies for each component.

However, with some further study, the performance can be further improved. This is discussed in the next section.

The next three chapters provide additional inputs to the system—let’s call it the _Tadka_ strategy. _Tadka_, also known as tempering, is a traditional Indian cooking technique where spices and aromatics are briefly fried in hot oil or ghee to enhance the flavour and aroma of a dish. The next two chapters are important for understanding momentum trading strategies, which we will discuss in the second part of the book.

![](./images/image-6.png)

Me: This improvement series has been quite a journey. Why don’t you just recommend one best strategy?

You: First, because there isn’t one. Second, because it could actually do you more harm than good.

Me: How would it harm me?

You: You’d miss out on exploring other strategies which may have a better potential. People who label something as the "best" in the market are usually ignorant and clueless—there is no such thing. I have given you a direction to explore different strategies. Pick your favourite study and dive deeper. You can even take a strategy discussed in the book and build on that foundation. As they say, the best trading strategy is designed, not discovered.

We have created a framework to guide you—this configurable engine is your superpower. Use it wisely!

You: At least give me a strategy to start exploring. Me: Okay, we will discuss that in the upcoming chapters.

[Previous](../chapter-4-relative-momentum/index.md)

[Next](../chapter-6-momentum-indicators/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_jhqggu.jpg)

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