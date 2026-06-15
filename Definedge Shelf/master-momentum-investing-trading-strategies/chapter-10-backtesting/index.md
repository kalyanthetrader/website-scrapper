[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Master Momentum Investing & Trading Strategies

- [Index(0)](../../category/master-momentum-investing-trading-strategies/index-master-momentum-investing-trading-strategies/index.md)
- [Introduction(3)](../../category/master-momentum-investing-trading-strategies/introduction-master-momentum-investing-trading-strategies/index.md)
- [Understanding Momentum(2)](../../category/master-momentum-investing-trading-strategies/understanding-momentum/index.md)
- [Part I: Investing Strategies(9)](../../category/master-momentum-investing-trading-strategies/part-i-investing-strategies/index.md)
- [Part II: Trading Strategies(14)](../../category/master-momentum-investing-trading-strategies/part-ii-trading-strategies/index.md)

## Chapter 10: Backtesting

by **PRASHANT SHAH** -

_"History doesn't repeat itself, but it does rhyme."_ – Mark Twain

* * *

Thus far, we have discussed the process of developing a momentum investing strategy plan. It was a stepwise explanation to develop a plan that was important to understand the momentum investment process.

We have discussed the following-

- Momentum and its history
- Momentum strategy engine
- How to design a plan and finetune it
- Momentum indicators, noiseless setups, and fundamental strategies for improvisation
- Combined all points and created a final framework

We studied popular strategies and combined them to finetune the strategy. We have discussed multiple ways to improve it.

These strategies were based on the following approaches:

- Research and studies
- Analysis and Observation
- Conceptual understanding
- Backtesting data analysis

Conceptual understanding involves understanding the nature of the strategy or patterns by observing them and learning from past examples. Consistent and focused research helps to identify innovative ideas to improve and configure the strategy. Most importantly, all learning should be backed by backtesting data and learning from data output.

We have discussed the backtesting data in each step. We will take it further in this chapter.

I will explain other aspects of backtesting using an example strategy.

The strategy engine is configurable. The strategy parameters can be changed based on comfort and preference of the individual. The performance and backtesting data of any strategy will change if we change the sample period or the stock universe.

The momentum indicators and noiseless setups discussed in the previous chapters can enhance the strategy and potentially improve its performance. It is important to understand these concepts and feel comfortable applying them. However, I understand that not everyone may feel inclined to explore these additional elements, and it is not mandatory to use them.

I will use the MIP-12 strategy as an example to further explain backtesting. This strategy does not include momentum indicators or noiseless setup rules.

**Data Period**

We reviewed the backtesting data for the MIP-12 strategy in chapter 5. While it can be tested across different timeframes, such as the last 5 years, 10 years, or other periods, the performance will naturally vary. I have analysed various strategies this way and prioritised parameters that demonstrate consistency. Instead of varying periods, we can study the strategy’s performance based on its 3-year rolling returns.

**3-year rolling returns**

Have a look at the table 10.1 featured below. It captures the 3-year performance of the strategy for each year, from 2001 to 2022. In simple words, it shows the performance of the strategy if we run the strategy on 1st January of each year and close it on 31st December of third year.

Table 10.1: 3-year rolling returns of the MIP-12 strategy from 2001 to 2022.

![](./images/Table-10_1-3-year-rolling-returns-of-the-MIP-12-strategy-from-2001-to-2022.jpg)

The strategy has outperformed more often than not. Chart 10.1 shows the CAGR comparison of the strategy with the benchmark Nifty 500 index.

![](./images/Image-10_1-3-year-CAGR-comparison-of-MIP-12-strategy-with-Nifty-500-index.jpg)

Image 10.1: 3-year CAGR comparison of MIP-12 strategy with Nifty 500 index.

This 3-year rolling performance analysis offers valuable insights into the strategy's performance for investors.

The strategy's CAGR consistently outperformed the Nifty 500 CAGR in most years, showcasing strong performance. The difference between the two was most pronounced during years of market recovery or strong growth, such as 2006, 2007, and 2021.

The overall return spikes occurred before 2007. However, the chart highlights that the outperformance trend remains consistent over a 3-year period.

The strategy exhibits resilience during market downturns. While it may underperform the benchmark index during bearish phases, it tends to recover more quickly and outperform the benchmark during market recoveries. The only instance of marginal underperformance (based on 3-year returns) occurred when the strategy was initiated in January 2008, just before the infamous 2008 subprime market crash. However, it consistently outperformed in the years that followed.

The drawdown is higher when there is a bearish trend in the sample. The drawdown was more than 60% if this strategy was initiated in January 2008, immediately before the start of a strong-bear market.

However, we must understand that this is a buy-and-hold investment method. The drawdown is inevitable if investment initiated just before the market crash. In any investment portfolio, drawdown is inevitable if the market falls. Thus, momentum investing will also be in a drawdown if there is a downward trend. We have implemented filters to keep the drawdown in check as far as possible. But drawdowns are unavoidable beyond a point and we should accept it as a cost of outperformance in the long run. The strategy tends to recover and generate alpha as market trends shift.

Interestingly, if the same strategy had been initiated during the middle of the 2008 downtrend, for example, in July 2008, it would have outperformed the benchmark with a CAGR of over 18%, while the drawdown was significantly reduced to approximately 25%.

![](./images/Image-10_2-Equity-curve-of-MIP-12-strategy-from-1st-July-2008-till-30th-June-2011.jpg)

Image 10.2: Equity curve of MIP-12 strategy from 1st July 2008 till 30th June 2011.

While the strategy's CAGR shows greater volatility compared to the Nifty 500 CAGR, with significant highs and lows, the long-term trend indicates consistent outperformance. For instance, the strategy's average 3-year CAGR is approximately 36.92%, and the median CAGR is about 22.95%, compared to the Nifty 500’s 3-year average CAGR of 16.35% and median CAGR of 14.26%. This highlights the strategy's superior long-term performance.

The strategy’s outperformance margin widens in bull markets, reflecting its ability to generate strong alpha. The overall statistics highlight a pattern of consistent outperformance.

There is a possibility that the momentum investing strategy underperforms the benchmark index during a downtrend because we will be booking losses in the stocks that are losing momentum.

However, the most important aspect of this strategy is that we have a method in place that takes care of the drawdown and the recovery process begins as soon as the market stages a recovery.

Most investors are clueless and worried about their portfolios when the markets fall. They don’t know what to do during such periods. With the momentum investing strategy, we do not have to consider the market recovery timing or the quality of the stocks to invest in. We do not need a separate strategy to recover the drawdown. We need to stay disciplined and follow this technique. This discipline is a cornerstone of success in momentum investing.

To reiterate, the MIP-12 strategy is used as an example here, but some strategies discussed in previous chapters may deliver even better results.

**Recent years**

We analysed data spanning over 23 years. Over a thousand momentum strategies were tested across various sample periods, revealing some outcomes that were consistent across different sample sizes and strategies.

Certain configurations performed better during specific periods. For instance, there were times when a 10-stock portfolio delivered superior performance.

Let us study the performance based on the recent data from January 2017 to September 2024.

Table 10.2 shows the backtesting data of the MIP-12 strategy from 1st January 2017 till 30th September 30, 2024. The number of stocks in the portfolio is 10 and the exit rank is 20.

Table 10.2: Month- and Year-wise Total P&L Data for Strategy MIP-12, Backtested on the Nifty 500 Universe from 1st January 2017 to 30th September 2024.

![](./images/Table-10_2-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 43.13%
- Max Drawdown: 20.77%
- Average Monthly Churn: 2.13
- Positive Trades: 54.04%
- Average Annual Total Return: 48.39%
- Median Annual Total Return: 52.82%
- Positive Years: 87.50%
- Positive Months: 67.74%
- Average Monthly Return: 3.33%
- Sortino Ratio: 5.12
- Sharpe Ratio: 0.89
- Average Positive Year Return: 57.51%
- Average Negative Year Return: -15.44%
- CAGRM: 2.48

The Nifty 500 index CAGR for the same period is 17.42%. This period included 2018 and 2019, which was a tough environment for the mid- and small-cap stocks. Major market moving events including general elections, Brexit, demonetisation, surgical strike in neighbouring country happened during this period. It also includes a sharp fall triggered by the Covid pandemic.

This 7-year period consists of multiple types of cycles and events. It also includes the emergence of a derivative segment due to a change in margin rules, which resulted in a remarkable increase in the derivative trading volume in India.

The strategy managed to outperform with acceptable drawdown even amidst such turbulence.

The momentum indicators and noiseless chart strategies discussed in the earlier chapters can further improve the performance of this strategy. There are many possible ways to achieve this goal.

Featured below is an example of a strategy using the RSI indicator in the above template and the Renko chart filter instead of 20-EMA.

- Strategy Name: MIP-38
- Market Trend Filter: Nifty 500 index above 120-D Smart on 0.25% Renko chart
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- _Tadka_ Strategy: 252-RSI > 50
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 10
- Exit Rank: 20

Table 10.3: Month- and Year-wise Total P&L Data for Strategy MIP-38, Backtested on the Nifty 500 Universe from 1st January 2017 to 30th September 2024.

![](./images/Table-10_3-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 48.36%
- Max Drawdown: 16.55%
- Average Monthly Churn: 1.94
- Positive Trades: 57.22%
- Average Annual Total Return: 53.04%
- Median Annual Total Return: 55.63%
- Positive Years: 87.50%
- Positive Months: 65.59%
- Average Monthly Return: 3.65%
- Sortino Ratio: 8.95
- Sharpe Ratio: 0.99
- Average Positive Year Return: 61.68%
- Average Negative Year Return: -7.43%
- CAGRM: 2.78

This strategy exhibited impressive performance.

This is discussed to provide an example of the possibility of using such combinations.

With regard to performance in recent years, the returns have improved even if the MIP-12 strategy has been followed since January 2020, just before onset of the pandemic, on the Nifty 500 index universe. The CAGR of the Nifty 500 index for the period from January 1, 2020, to September 30, 2024, was 20.92%. The MIP-12 strategy CAGR was 49.99% with a drawdown of 17.48 %.

**Weekly rebalance**

Some practitioners may prefer a weekly rebalancing method instead of a monthly one. We discussed the weekly rebalance statistics in the chapter 5.

Below are the data of the MIP-12 strategy with the weekly rebalancing method since 2017.

Table 10.4: Month- and Year-wise Total P&L Data for Strategy MIP-12 with weekly rebalancing method, Backtested on the Nifty 500 Universe from 1st January 2017 to 30th September 2024.

![](./images/Table-10_4-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 35.69%
- Max Drawdown: 19.01%
- Average Monthly Churn: 4.88
- Positive Trades: 47.58%
- Average Annual Total Return: 41.00%
- Median Annual Total Return: 33.41%
- Positive Years: 87.50%
- Positive Months: 67.74%
- Average Monthly Return: 2.86%
- Sortino Ratio: 3.19
- Sharpe Ratio: 1.34
- Average Positive Year Return: 50.13%
- Average Negative Year Return: -22.93%
- CAGRM: 2.05

Weekly rebalance naturally results in more churn. The drawdown remained in control. Weekly rebalancing strategies suit people looking for a more active portfolio. This is useful from the momentum trading perspective, which is discussed in the next part of the book.

**Portfolio Universe**

**Mid and Small-cap Index**

We have discussed the strategy for the Nifty 500 index, but it is applicable to all types of sectors and indices. There is a possibility that some tweaks are required based on the nature of the index, but most of the other parameters would remain the same.

The Nifty 500 index includes the midcap and small-cap stocks. We can run this strategy on the small-cap universe or the mid-cap, or micro-cap universe separately. These indices were launched recently; hence, we do not have sufficient historical data for backtesting. However, the backtesting results based on the available limited data indicate that momentum strategies are effective in these universes as well.

Below are the backtesting data of the MIP-12 strategy on the mid-small 400 index. It is a universe of 400 mid- and small-cap stocks. They were launched in 2019; hence, the backtesting period began in January 2020.

Here are the strategy details:

- Market Trend Filter: Nifty Mid-Small 400 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Table 10.5: Month- and Year-wise Total P&L Data for Strategy MIP-12, Backtested on the Nifty Mid-Small 400 Universe from 1st January 2020 to 30th September 2024.

![](./images/Table-10_5-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 49.71%
- Max Drawdown: 13.86%
- Average Monthly Churn: 3.79
- Positive Trades: 55.09%
- Average Annual Total Return: 50.41%
- Median Annual Total Return: 43.01%
- Positive Years: 100%
- Positive Months: 66.67%
- Average Monthly Return: 3.66%
- Sortino Ratio: NA
- Sharpe Ratio: 1.12
- Sharpe Ratio (From 2014):
- Sharpe Ratio (From 2020):
- Average Positive Year Return: 50.41%
- Average Negative Year Return: 0%
- CAGRM: 1.60

These statistics suggest that using a momentum strategy to participate in the midcap and small-cap indices is a solid approach. The sample period reflected a strong bullish trend in mid and small-cap stocks, resulting in positive returns across all years. As a result, the Sortino ratio is not applicable.

The broader takeaway is that the momentum strategy is applicable and profitable across all market segments. You can implement it in mid-cap, small-cap, or even micro-cap segments. However, be sure to apply relevant tweaks and thoroughly test them before deployment.

Notably, returns tend to improve, but drawdowns may increase, when using a 10-stock portfolio. Experiment with different combinations and backtest them to gain deeper insights.

By doing so, we can run multiple momentum strategies simultaneously. We'll revisit this discussion later.

**Nifty 50**

This strategy yields better results for mid, small, and micro-cap stocks. Participation in front-line stocks can be achieved via indices such as Nifty 500 or Nifty 750. These indices also include Nifty 50 stocks. When front-line stocks have stronger momentum, they will be part of the portfolio in such indices. There are times when midcaps outperform frontline stocks, and there are times when frontline stocks perform better than midcap stocks. The large size indices account for this phenomenon.

However, a momentum portfolio for frontline stock using the Nifty 50 index as a benchmark is possible.

The MIP-12 strategy can be applied to the Nifty 50 stocks. Since it is a 50-stock universe, we create a portfolio of 10 stocks with an exit rank of 20. The retracement criterion can be maintained at 20% instead of 50% in the case of frontline stocks. A market trend filter can be avoided because the portfolio remains invested in the top 10 frontline stocks. The benchmark index for the ratio chart is the Nifty 50 index.

Below are the strategy details:

- Strategy Name: MIP-38
- Performance period: 252
- Retracement: 20% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 10
- Exit Rank: 20

Table 10.6: Month- and Year-wise Total P&L Data for Strategy MIP-38, Backtested on the Nifty 50 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-10_6-Month-and-Year-wise-Total-PL-Data.jpg)

Here are the statistics:

- CAGR: 16.70%
- Max Drawdown: 25.35%
- Average Monthly Churn: 2.47
- Positive Trades: 51.21%
- Average Annual Total Return: 22.88%
- Median Annual Total Return: 17.03%
- Positive Years: 83.33%
- Positive Months: 62.11%
- Average Monthly Return: 1.65%
- Sortino Ratio: 1.51
- Sharpe Ratio: 0.46
- Sharpe Ratio (From 2014): 0.43
- Sharpe Ratio (From 2020): 0.49
- Average Positive Year Return: 31.73%
- Average Negative Year Return: -10.76%
- CAGRM: 1.23

The strategy outperforms even a longer period on the front-line stock portfolio.

The drawdown can be further reduced if the P&F D Smart condition strategy is used on a 1% box value. The performance of the Volar ranking method was better than that of the other ranking methods.

This strategy can be applied to thematic indices as well.

**Thematic indices**

The NSE Indices Limited offers several thematic indices, including those based on momentum. These indices are periodically rebalanced according to their underlying factors. Stocks in these indices are typically rebalanced either quarterly or semi-annually.

The Nifty Alpha 50 Index is an example of a momentum-based index. It comprises the top 50 momentum stocks and is rebalanced quarterly to ensure alignment with the latest market dynamics.

We can simply invest in the ETF of the Nifty Alpha Index to gain exposure to the top 50 momentum stocks. Additionally, a momentum strategy can be applied to this index, offering the potential to outperform the Alpha index.

Below is the backtesting data for the MIP-12 strategy applied to the Nifty Alpha Index. The underlying index, Nifty Alpha 50, was created in 2012, so the backtesting data have been calculated starting from 2013. Given the 50-stock universe, a 10-stock portfolio was selected for the analysis.

Below are the strategy details:

- Strategy Name: MIP-12
- Market Trend Filter: Nifty Alpha Index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 10
- Exit Rank: 20

Table 10.7: Month- and Year-wise Total P&L Data for Strategy MIP-12, Backtested on the Alpha 50 Universe from 1st January 2001 to 30th September 2024.

![](./images/Table-10_7-Month-and-Year-wise-Total-PL-Data.png)

Below are the statistics:

- CAGR: 39.70%
- Max Drawdown: 12.23%
- Average Monthly Churn: 1.39
- Positive Trades: 48.98%
- Average Annual Total Return: 45.09%
- Median Annual Total Return: 33.36%
- Positive Years: 83.33%
- Positive Months: 68.09%
- Average Monthly Return: 3.00%
- Sortino Ratio: 8.97
- Sharpe Ratio: 0.79
- Average Positive Year Return: 52.24%
- Average Negative Year Return: 7.87%
- CAGRM: 1.65

The Nifty Alpha Index achieved a CAGR of 24.06% over the same period, reflecting an outperformance of 1.65x. Furthermore, other statistics and controlled drawdowns indicate that a momentum investing strategy has the potential to outperform the benchmark, even when applied to thematic or strategic indices.

You can experiment with other thematic indices too. There is a stock group consisting of high dividend yield stocks. A momentum portfolio based on this group can also generate dividend income.

**ETF**

Exchange-traded funds (ETFs) are popular instruments for gaining exposure to indices and sectors. They are widely used in Western markets and have recently gained traction in India, with a growing number of ETFs being introduced.

ETFs are listed on stock markets. Most ETFs track specific country indices or sectors/industries. They are passively managed funds that can be bought and sold through brokers, just like any other security.

ETFs are designed to mirror their respective indices exactly. For example, a Nifty ETF will hold the same 50 stocks in the same weightage as the Nifty Index. ETFs are often regarded as a safe and conservative investment option.

However, the sheer number of ETFs available can make investment decisions challenging. As of November 2024, over 210 ETFs are actively traded. Like individual stocks, ETFs come with the same set of challenges: How do we determine which ETFs to invest in and when to exit?

To address this, we can apply a momentum-investing strategy within the ETF universe. For this purpose, we’ll use the MIP-12 strategy, with one modification: the retracement criterion will be set at 20% instead of 50%, given that it is a group of indices.

Since many ETFs were launched recently, there is limited historical data available for testing.

Below is the backtesting data for the strategy from January 1, 2021, to September 30, 2024.

Below are the strategy details:

- Strategy Name: MIP-12 on ETFs
- Market Trend Filter: Nifty 50 index 20-EMA
- Performance period: 252
- Retracement: 20% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 10
- Exit Rank: 20

![](./images/Image-10_3-Performance-chart-of-MIP-12-strategy.jpg)

Image 10.3: Performance chart of MIP-12 strategy on ETFs from 1st January 2021 to 30th September 2024.

Below are the statistics:

- CAGR: 26.66%
- Max Drawdown: 5.39%
- Average Monthly Churn: 1.64
- Positive Trades: 78.38%
- Average Annual Total Return: 25.85%
- Median Annual Total Return: 2.55%
- Positive Years: 100%
- Positive Months: 75.56%
- Average Monthly Return: 1.49%
- Sortino Ratio: 3.45
- Sharpe Ratio: 0.69
- Average Positive Year Return: 25.85%
- Average Negative Year Return: 0%
- CAGRM: 1.50

Although the historical data is limited, the data still indicates that the strategy is equally effective in the ETF universe.

Investing in ETFs is considered a conservative approach, with the expectation of marginal outperformance and lower drawdowns.

The ETF universe includes the ETF of sectors, commodities, various indices and thematic indices. Implementing momentum strategy in the that universe will include ETFs in momentum in the portfolio. A momentum investing strategy in that universe would be an effective way to invest in markets.

**Sectors**

Momentum strategies can be implemented in various sectors. If your view is bullish in a particular sector for the next few years, momentum investing will be a method to participate in such sectors.

If a sector shows signs of outperformance on a relative strength chart or experiences a re-rating due to changes in government policies, it reflects a bullish outlook for the sector. Momentum strategies can be effectively implemented in such sectors.

Additionally, you can run multiple momentum-investing strategies simultaneously across different sectors and indices for broader diversification.

**Customised universe**

You can create your own customised index to serve as a benchmark for your momentum portfolio.

For example, you could select stocks based on specific fundamental or technical criteria and run a momentum portfolio using that universe. In such cases, it is essential to ensure that the number of stocks in the group remains consistent and that the group is periodically reviewed and managed.

By managing your own index with a stock universe that aligns with your preferences, the momentum strategy plan can assist in creating and rebalancing your portfolio based on the momentum of the stocks it contains.

However, a better approach would be to create rules for your stock selection and incorporate them as a _tadka_ strategy in your momentum investing plan. This helps reduce the effort required to maintain the customised stock universe.

**Multiple Portfolios**

We have discussed that momentum investing can be applied across all sectors and indices. While I can continue demonstrating the performance of momentum strategies on various universes, you will often observe consistent outperformance across different stock groups and sample sizes in most cases.

Momentum portfolios can be built using a variety of stock universes, such as frontline stocks, mid-cap, small-cap, micro-cap, thematic indices, sector indices, customised indices or any other group of stocks.

The study in this book uses the Nifty 500 stock universe as an example.

You can create separate portfolios for Mid-cap and Small-cap stocks instead of having a single portfolio based on Nifty 500 stocks. The strategy and parameters can be adjusted based on the nature of the stocks and your individual preferences.

You can also run multiple momentum portfolios simultaneously. These could be based on different stock universes, such as large-cap, mid-cap, small-cap, micro-cap, thematic, sector, or ETFs. Each portfolio can have its own rebalancing schedule, allowing you to invest in themes or sectors via a systematic momentum-investing plan.

This diversification strategy offers several advantages:

- It allows you to invest on different dates, taking advantage of varying market cycles.
- It mitigates the risks of big events or trend changes that might coincide with your rebalancing dates.
- It helps smoothen overall portfolio returns across diverse market conditions.

However, managing multiple portfolios and rebalancing schedules can require more time and attention, so pursue this approach only if it aligns with your investing style and preferences.

The Definedge Momentify platform makes it easier to track and analyse the performance of each momentum portfolio, helping you manage your strategies more effectively.

**Allocation**

**SIP -> SMIP**

A systematic investment plan (SIP) is a method of investing in mutual funds and participating in equities on a monthly basis. This is a popular approach to invest in the market. SIP is more popularly associated with mutual funds but it is also applicable to stocks.

SIP has many advantages, and most importantly, it suits most retail investors because they can invest a portion of their monthly income in equity markets.

The SIP method can also be applied to momentum investing. A fixed amount can be invested in the momentum investment strategy every month. Let us refer to this as the Systematic Momentum-Investing Plan (SMIP).

The strategy selection and creation processes remain the same. However, the execution method will change. In the case of SMIP, there are two things that occur on the rebalance date: rebalancing of the existing portfolio and allocation of new SMIP amounts.

For example, an SMIP of ₹25000 being invested every month. There are 10 stocks in the portfolio. Two stocks are to be replaced by new momentum stocks on the rebalance date. That process is usual. There is an inflow additional ₹25000 on the rebalance date. This amount is equally distributed to all portfolio stocks.

In this way, we can make momentum investing in the SIP mode as well.

XIRR (Extended Internal Rate of Return) is a widely accepted method for evaluating portfolio performance in a SIP (Systematic Investment Plan) mode. It calculates the annualised return on investments with irregular cash flows, accounting for instances when money is added or withdrawn at different intervals. By factoring in the exact date of each transaction, XIRR provides a more accurate measure of performance compared to simple return calculations. It effectively reflects how well your investment has performed over time.

If we test the MIP-12 strategy from January 1, 2017, to September 30, 2024, on the Nifty 500 index in the SMIP mode, the XIRR is 47.33%.

This is very effective. One can experiment with more strategies, groups, and periods using a Definedge momentum simulator.

**Pyramiding**

A common query is: instead of adding new stocks to the portfolio, why not increase exposure to the existing stocks that are already performing well? While this approach results in a more concentrated allocation to a few stocks, it does not require the use of a momentum investing rebalancing method to implement.

Another question often asked is whether additional funds can be invested in an ongoing momentum portfolio.

This can be done by investing additional funds into the existing momentum portfolio, a technique known as pyramiding. As discussed in the first chapter, pyramiding involves increasing exposure to current holdings in a systematic manner.

Pyramiding is certainly feasible within a momentum investing strategy by allocating fresh investments to the stocks already in the portfolio. However, I suggest a more effective approach: why not create a new portfolio instead of adding to the existing one?

Having a separate portfolio allows for better performance analysis and comparison. While the overall results may be similar, a new portfolio enables flexibility—you can adjust the start date, change the universe, or apply tweaks to refine the strategy. This approach offers greater clarity and control in evaluating your investments.

**Backtesting**

We have discussed backtested data of various momentum strategies.

I began with the basic strategy parameters, gradually incorporating additional parameters and combinations through further study and analysis. The process of learning and refining the strategy through data analysis and observation was crucial to its development.

The process of learning and improving the strategy through data analysis and observation was important to discuss. So many concepts were discarded when the performance data were analysed. Conceptual understanding and data validation are deadly combinations that can boost the confidence and conviction in any strategy.

I have prioritised logical setups and validated these concepts through data analysis. Logical studies, such as relative strength, pullbacks, breakout patterns, and filters, form the foundation of this approach. When validated by backtesting, they provide immense conviction in the strategy. This conviction fosters discipline, leading to better execution—a critical factor for success.

Insights from data testing can vary depending on the sample size and the instruments used. The most common and consistent behaviour was considered when developing this model. You can consider this as a guideline to begin your journey of developing a strategy.

I selected data from 2001 for backtesting to encompass a longer time frame and capture the maximum variety of market cycles. The Nifty 500 index, which includes midcap, frontline, and small cap stocks, represents the largest stock universe with an extensive historical dataset available on the NSE. Historical group constituents were also included in the backtesting process.

Refer to Image 10.4, which displays the Nifty 500 chart annotated with key events over this period.

![](./images/Nifty-10_4-Nifty-500-index-chart.jpg)

Nifty 10.4: Nifty 500 index chart of the backtesting period annotated with key events.

Some major events are marked on the chart in Image 10.4. This period experienced a variety of events and market trends. There are multiple cycles in the data. Bull markets for 2005, 2006, 2014, 2021, and 2023 are included in the data. Bear markets of 2001, 2002, 2016, and 2018, major bear markets of 2008, and consolidation years of 2011, 2013, and 2019 were included. The 2020 pandemic, five general elections, and other major developments including Brexit, demonetization, surgical strikes and many other events took place during the backtesting period of more than 23 years.

The other years were time consolidation years, which resulted in lower or negative returns. We have attempted to improve the performance with filters and other modifications in the strategy.

The reason for starting in 2001 was that it was a bearish year. If you begin with a bearish year, the drawdown will be comparatively higher. The purpose was to study all cycles and project a more real picture.

If we analyse the performance of the momentum strategies we discussed, the overall momentum investing strategies shows outperformance. These strategies have generated better Alpha and outperformed benchmarks during most periods. However, the return volatility is higher than the benchmark index, making the strategy less suitable for very conservative investors.

The goal of the strategy is outperformance, which inherently involves higher volatility of returns. The overall Sortino ratio of most of the strategies has been highly positive, indicating strong returns relative to the risk or losses incurred. Notably, the last ten years have shown improved average returns relative to volatility, leading to a better Sharpe ratio.

Performance analysis included key metrics such as outperformance (relative to benchmark returns), maximum and average drawdowns, realised and total average and median returns, monthly and yearly performance trends, strategy behaviour across various market periods, major spikes, and other statistical parameters across instruments and sample periods.

Strategy tables and statistics are provided for your analysis, enabling you to assess and decide on the strategy's suitability. You may choose to discard strategies if you are not convinced, but at least now you have a thorough understanding of all aspects of momentum investing.

Backtesting data was analysed to validate ideas and observations, with a focus on understanding strategy behaviour during different market trends and making adjustments accordingly. The strategy tends to experience high drawdowns during bearish market phases or prolonged consolidation periods. Efforts were made to address these challenges without compromising the Alpha generated by the strategy.

Throughout the strategy development process, reducing drawdowns remained an important objective.

Taxes and other charges were not included in the P&L calculation, as these factors can vary. I also did not include the dividend income that one might receive while holding the stock. I did not include additional returns that could have been generated by parking money in safe assets when the filter criteria paused the strategy execution.

The primary focus was to analyse trends indicated by backtesting and evaluate the strategy's performance across various periods.

I do not believe in perfect backtesting; I know my friends in academics would not like me saying that but that’s my opinion and I generally do not like to argue on such things.

A backtest, regardless of the time frame covered, is influenced by the sample size. Bullish strategies tend to perform better in bullish market conditions. While there are various methods to adjust sample sizes and run simulations, I am not particularly inclined toward such techniques.

Though the strategies were tested on multiple sample sizes, their effectiveness may still vary based on market conditions and other factors.

By testing various sample sizes, I evaluated the consistency of performance and commented on each component of the strategy. However, the possibilities are infinite, and outcomes can differ significantly.

Backtesting outcomes depend on several factors. In the context of momentum investing, the backtesting process discussed here involves many variables that can influence results.

Bactesting results will vary depending on the starting date, stock groups, ranking periods, number of stocks, exit rank, and more. This variability must be kept in mind when analysing backtesting data.

This variability is part of the subject's appeal: even with the same methods, portfolios differ based on the time frame, selected stocks, and specific settings. This uniqueness makes strategy development a fascinating and dynamic process.

_With momentum investing, even though the methods are the same, portfolios will be different based on the period, stocks, and other settings._

Practical and backtesting results can differ. There will be a difference in the execution price. Backtesting considers the closing price in the calculation. The actual entry price can be different; hence, performance can vary. Stocks can be locked in a circuit, or trade may be rejected due to some reasons which may also affect actual performance.

The actual performance can also vary based on the entry and exit times. Even with the same strategy and rebalance date, execution at different times of the day—morning, afternoon, or later—can yield varying results. For example, buying on a Tuesday versus a Wednesday may result in different stock selections, leading to distinct performance outcomes.

These short-term variations can influence individual mindsets and returns. However, such differences are beyond control and largely random. There is no "perfect" day or time for execution, and these inconsistencies should be viewed as part of the strategy's natural dynamics.

Returns can vary depending on the date and year when the strategy is first implemented. The same strategy may yield different results for different periods and dates. As a result, even if the strategies are identical, the selected stocks and performance outcomes can differ for each individual. This variability is a fascinating aspect of momentum strategies.

These differences are practical aspects of execution, but they tend to be insignificant over the long term and usually normalise.

For monthly rebalancing strategies, I used the 1st of the month, and for weekly rebalancing, I used Monday. While performance may vary slightly depending on the chosen date or day, this variation is generally insignificant over the long term. Some dates may show better performance in specific periods, but presenting such data would not be meaningful as there is no universally "perfect" date or day for rebalancing. I have observed that the outperformance pattern of momentum strategies remains consistent, regardless of the day of the month you start.

With the strategy inputs provided, you can test the strategy on your preferred date.

Although I could calculate rolling returns across different dates and provide an average, it would not have a significant impact on the overall results. More importantly, strategies are typically not executed based on an average of dates, which is why I chose to avoid this approach

Backtesting provides an approximate idea of past performance, helping to set realistic expectations.

I have intentionally avoided discussing returns and numerical figures of the strategies. In fact, I would be the last person to discuss returns based on backtesting or even practical results, as I firmly believe it is the wrong approach. The future is uncertain and ever-changing, and analysing the past solely through the lens of absolute numbers can be misleading. Instead, what truly matters is understanding the direction of numbers, recognizing past patterns, and analysing strategy behaviour to better prepare for the journey ahead.

Returns can fluctuate based on the selected parameters and, in practice, may be lower or even higher due to various influencing factors. However, observations suggest that consistent outperformance over time is achievable if the momentum strategy is followed with discipline. This is the key takeaway from backtesting.

To assist you in this journey, you have Definedge momentum investing simulator tool that allows you to backtest your strategy. I encourage you to explore it, simulate different scenarios, and analyse the results to gain a deeper understanding and confidence in your approach.

Backtested returns do not guarantee similar outcomes in the future, as the future can unfold in ways we cannot predict. Understanding the historical performance cycles of Indian markets is crucial to comprehending strategy behaviour. Over the past 24 years of data, there have been significant bull market cycles, but what lies ahead remains uncertain. Actual performance will depend on the nature of new data, making it essential to consider multiple possibilities when selecting strategy parameters.

Market dynamics have evolved over time. For example, Indian markets in 2001 were very different from today. Changes in margin rules in 2019 significantly altered the derivatives market, while the introduction of weekly options in 2018 reshaped the derivative segment. The 2020 pandemic, a sudden and severe shock, was a stark reminder that not everything can be backtested. The pandemic-induced market fall was too brief for extensive study, yet its steep decline was mentally horrifying for investors. It often felt like the end of the financial world.

However, testing strategies across such periods offers valuable insights into their behaviour.

As with any equity portfolio, momentum portfolios perform when equities perform and are generally expected to outperform.

Having discussed all these, backtesting is an essential and invaluable tool for studying and refining strategies. It definitely plays a crucial role in building conviction for the strategy. Thoroughly studying past strategy behaviour helps maintain discipline during drawdowns.

Backtesting plays a critical role in validating ideas. During the backtesting process, I explored numerous ideas for momentum investing, many of which were discarded. While some concepts were promising, they ultimately did not contribute to improving the performance of the base strategy.

Backtesting does not guarantee future returns. Over-optimizing strategies to achieve better backtested results is a common mistake, often leading to disappointment during actual implementation.

Backtesting remains a vital tool for understanding the behaviour of methods, instruments, and markets. It helps analyse how strategies perform under various market conditions, offering insights into trends and the impact of different strategy parameters. While it provides a valuable perspective on a strategy's potential performance, it is not a crystal ball for future outcomes.

Through backtesting, many concepts may prove redundant, but studying this behaviour often generates new ideas to refine and improve strategies. Backtesting is an incredible tool, but its effectiveness depends on using it correctly. When applied thoughtfully, it builds confidence and conviction in the strategy.

It is essential to backtest your strategies and learn from the process. However, there is no such thing as a perfect strategy, and no one can provide you with one. You can customise and design your momentum investing plan. With your chosen rebalance period and date, you can create a truly unique strategy. The data presented in this book reflects my interpretation and should not be used as a basis for investment decisions. The strategies discussed are meant to serve as a starting point for you to backtest, refine, and analyse your own trading approaches.

![](./images/image-12.png)

Me: The backtesting results will change based on the date selected, right?

You: Yes, but the overall growth direction and long-term numbers wouldn’t change significantly. However, there may be marginal variations in the short-term.

Me: So, which date is the best for investment?

You: That is the wrong approach. It wouldn’t be wise to assume that a particular date is better just because backtesting of a strategy on a specific period shows favourable results. That’s a flawed way of thinking.

You have a strategy plan now—backtest it on your preferred date and get started. In the long run, discipline matters far more than picking the “perfect” date or day.

Me: Backtesting across different periods and stock universes is useful. But if the backtesting has a positive bias because of a past bull market, will it struggle in a prolonged bear market?

You: Any investment portfolio will take a hit in a bear market, right?

Me: If I anticipate a bearish market, can I exit all my momentum investing portfolio stocks and resume the strategy when market conditions improve?

You: Instead of relying on assumptions, you can use a market trend filter. There’s an option to exit all stocks if the trend filter turns negative. Backtest it and see if it aligns with your approach. Making decisions based on assumptions is not the right approach.

Me: But sometimes you just get a feeling… Market trend filters might react too late.

You: First, you can’t backtest your feelings and assumptions. Second—and more importantly—put yourself in the shoes of a serious investor. If you anticipate a bearish market, would you really sell all your holdings? Even the best stocks go through ups and downs; you can’t keep exiting and re-entering. As an investor, you need to hold through drawdowns patiently.

With momentum investing, the only thing you need to do is follow the rules with discipline—no assumptions required. Think like an investor.

You can exit stocks from your trading portfolio, but even there, I would recommend following rules rather than relying on assumptions. If you truly embrace the concept of investing in momentum rather than individual stocks, these doubts wouldn’t even surface in your mind.

[Previous](../chapter-9-the-blueprint/index.md)

[Next](../chapter-11-execution/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_6dyjsk.jpg)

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

[Facebook](../../index.md) [LinkedIn](../../index.md) [WhatsApp](../../index.md) [Twitter](../../index.md)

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

- [Affordability Patterns](../../point-figure-chart/basic-pattern-point-figure-chart/affordability-patterns/index.md)
- [Trading Column Reversal](../../point-figure-chart/advanced-patterns-point-figure-chart/trading-column-reversal/index.md)
- [Pullback & Disparity](../../indicators-simplified/momentum-oscillators-indicators/pullback-disparity/index.md)
- [Alligator indicator](../../indicators-simplified/line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../../indicators-simplified/momentum-oscillators-indicators/rdx-indicator/index.md)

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