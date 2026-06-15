[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Master Momentum Investing & Trading Strategies

- [Index(0)](../../category/master-momentum-investing-trading-strategies/index-master-momentum-investing-trading-strategies/index.md)
- [Introduction(3)](../../category/master-momentum-investing-trading-strategies/introduction-master-momentum-investing-trading-strategies/index.md)
- [Understanding Momentum(2)](../../category/master-momentum-investing-trading-strategies/understanding-momentum/index.md)
- [Part I: Investing Strategies(9)](../../category/master-momentum-investing-trading-strategies/part-i-investing-strategies/index.md)
- [Part II: Trading Strategies(14)](../../category/master-momentum-investing-trading-strategies/part-ii-trading-strategies/index.md)

## Chapter 9: The Blueprint

by **PRASHANT SHAH** -

_"Great things are done by a series of small things brought together."_ – Vincent Van Gogh

* * *

We have discussed and developed a momentum strategy engine—an innovative tool to create and implement momentum investing plans.

Our momentum investing plans integrate both absolute and relative momentum approaches. We analyse the strength of individual securities, their momentum, relative performance, and the broader market phase or index momentum filters.

The relative momentum and absolute momentum approach complement each other. The absolute momentum aspect helps reduce drawdowns, while the relative strength and trend-following approach provide significant advantages across various instruments and asset classes.

When backtesting and analysing data across different sample sizes and instruments, it is observed that there are certain market periods that favour specific components. This chapter delves into these insights and lessons, drawn from comprehensive study and observations.

**Strategy Engine Components**

The following are our final momentum investing strategy engine components:

- Universe
- Ranking Period
- Retracement period
- Retracement percentage
- Trend filter
- Relative Strength
- Market trend filter
- Volume
- Ranking method
- Allocation
- Number of stocks
- Exit rank buffer
- Rebalancing period
- Own strategy

We have discussed these points in the book. All of these options are configurable. You can have the settings as per your choice and preference.

Let us revisit each of them and discuss the learning and experience of using them to create a strategy. I have shared a few recommended settings that you can follow to begin with.

**Universe**

In this book, we have used the Nifty 500 as the universe to study the strategies. Stock groups from NSE and BSE, including frontline, mid-cap, small-cap, and micro-cap stocks, can be used to define the momentum investing strategy universe.

You may also consider using thematic indices or creating your own customised group to define your universe.

Recommended option to begin with: NSE indices

**Ranking Period**

Look-back periods of 60, 90, 120, and 252 days are popular and widely used to evaluate momentum. You can experiment with these periods to find what works best. It is also possible to use multiple periods simultaneously; for instance, all four periods can be combined to rank stocks. In this approach, the average annualised return or other ranking parameters across all four periods are considered for ranking.

Recommended option to begin with: 252 period.

**Retracement period**

Retracement from a 52-week high is popular. The all-time high is equally good too. The number of stocks will reduce with the all-time-high option, but this is not a negative aspect. The performance of both options is good.

Some models follow 100% bounce after making a 52-week low or all-time-low to identify stocks in momentum. It was observed that this strategy performed better during specific periods, particularly demonstrating a higher success rate during strong bullish market trends.

Recommended option to begin with: 52-week high.

**Retracement percentage**

A 20% retracement rate from a 52-week high is a popular and logical method. Many models do not consider retracement. I think that the retracement filter adds value to the momentum strategy.

I also discovered that a deep retracement provides room for including pullback setups. Therefore, we discussed the momentum investing pattern with a 50% retracement rule as default setting.

When we use 50% retracement instead of 20%, the churn reduces, returns improve, but the drawdown increases. You can cover a lot more pullback opportunities with a 50% retracement rule. Therefore, we discussed other rules to reduce drawdown in the strategy while using the 50% retracement rule.

A 20% retracement reduces drawdown but also affects the returns to some extent. There are some time periods and instruments that work well with a 20% retracement.

The 20% retracement rule is more favourable if large-cap stocks or sector indices are in the universe. For most stock universe, a 50% retracement from a 52-week high is an effective rule.

You can use 25% instead of 20% or a similar percentage—it would not make a significant difference. Momentum can also be defined using stocks that have recovered more than 100% after reaching a 52-week low or an all-time low. The stocks will be ranked based on their 252-period performance.

Recommended option to begin with: 50% retracement.

**Trend filter**

A long-term average is needed in this environment. 200-day moving average is widely used and is a better option. You can choose any length around 200. There is an option to ignore the moving average in the model; however, this filter was found to be effective. The 200-Exponential moving average helps in reducing the strategy drawdown. Even when other strategies are used, the use of this trend filter is recommended.

Recommended option to begin with: 200-day EMA.

**Relative Strength**

This rule adds value to a momentum portfolio. In most cases, this does not at least cause harm. Many times, it helps filter stocks and improve the performance of the strategy.

The 200-EMA on the ratio chart of a stock versus its underlying index is an effective filter.

If you follow noiseless charts, D Smart on Point & Figure is what I found very useful. We discussed 10-period D Smart on a 3% box value. It can be plotted on a 1% box value for frontline stocks. Even momentum indicators on P&F charts have proven useful. There are many possibilities for using indicators in noiseless and ratio charts for this component. It would be interesting for you to experiment around this. You should include this component in your strategy plan. This feature ensures that we stick to the outperformers in the portfolio.

Recommended option to begin with: 200-EMA on ratio chart. P&F D Smart chart if you are comfortable with noiseless charts.

**Market Trend Filter**

I discussed the importance of this step. This feature helps reduce drawdown during a bear market. It affects returns to an extent, but it has an overall favourable influence in most of the strategies tested across different sample sizes.

Popular market indices, such as Nifty or Sensex, can be chosen as an underlying benchmark but the recommended option is to keep the portfolio group as the benchmark index. If the stock universe is Nifty 500, then use the Nifty 500 index as the benchmark. If the stock market universe is a Nifty Total Market index with 750 stocks, then stick to the Nifty total market index. Similarly, one can have a universe of small cap, midcap, large cap, or any other such sector indices.

Another option is to apply it to the ratio chart of the index versus the Nifty GS composite bond index. Both filters were found to be effective. An equity-to-bond ratio chart can also be an effective approach.

We have discussed the moving-average filter and its advantages and disadvantages. You can test your strategy either with a long-term average of 200-EMA or a short-term average of 20-EMA. The long-term average reduces the drawdown but returns as well, because the portfolio doesn’t change until the index moves above the long-term average. Both moving averages were discussed in detail in Chapter 5.

As discussed in the noiseless chapter, the D Smart indicator in P&F and Renko charts are also effective options. Owing to the diagonal property of the Renko chart, the market trend filter on the Renko chart is very effective.

As explained earlier, there are two options here: 1% brick value and an 80-period D Smart indicator. It is a slow filter that helps, even in the case of strategies that the filter does not favour. A 120-brick D Smart with 0.25% brick value is a regular and recommended filter instead of 20-EMA.

Recommended option to begin with: 20-EMA on the underlying index in candlestick or bar chart. Renko chart with D Smart chart if you are comfortable with noiseless charts.

**Volume**

The volume condition can be applied to assess stock liquidity. Stocks exceeding a specific volume threshold, determined by average or median volume, can be selected. This condition is optional.

Recommended option to begin with: Optional

**Ranking**

We discussed about absolute returns, Sharpe Return, Volar, and RSI as ranking methods.

Absolute returns or performance is widely followed and effective. Sharpe returns significantly reduce drawdown but also affect returns. I found Volar to be very effective because it strikes a balance between return and drawdown. It is a stable method of ranking and keeps the spikes under control. RSI is a dynamic ranking method that results in better performance during select periods.

The method of adjusting stocks based on volatility along with returns is certainly effective. If you backtest the Volar ranking method, you will find that performance improves for most of the strategies and stock groups. I began with a ranking method based on returns. The idea of the Volar was to reduce the drawdown of the strategy.

However, many times, the returns were also improved along with the reduction in drawdown by using Volar. Even when you use some other retracement period, percentage, or other settings, the performance with volar is effective. However, many momentum investing strategies are based on the return-ranking method. People who find it effective can stick to that and test if the Volar can add value to their models. There are some periods in which the return ranking method has a better performance, but the Volar helps in reducing the drawdown.

Recommended option to begin with: Volar.

**Allocation type**

There are two types of allocation method: fixed and reinvestment.

With fixed allocation, you need to have the provision to add funds in case of drawdown and have plans to reinvest profits.

Reinvesting benefits from the compounding effect. The drawdown is comparatively higher in the reinvestment method, particularly when the market falls after you start your momentum investment strategy. We have taken steps to minimise the inevitable drawdown during such periods. There is an option to start with a fixed allocation and then move to the reinvestment method. However, it is better to keep it simple. Reinvestment method is recommended.

A systematic investment plan (SIP) can also be conducted in the momentum investing plan. Invest a fixed amount every month. This method is discussed in the next chapter.

Recommended option to begin with: Reinvestment

**Portfolio size**

We have tested the strategies with a 20-stock portfolio on the Nifty 500 index. There can be any number around 20. A higher number of stocks has an element of diversification. However, increasing the number of stocks may result in over-diversification, which will significantly affect returns. A smaller number of stocks result in a more concentrated portfolio. A concentrated portfolio can perform well in a stronger bull market, but it will have a high churn ratio.

10-stockportfolio has shown better results during the last few years (bull market) in the case of many strategies. The drawdown increases, but the returns are also better during such periods.

For larger indices with more than 200 stocks, a 20-stock portfolio can be a more suitable option. However, this ultimately depends on the investor's comfort and preference. I generally do not recommend exceeding a 25-stock portfolio in any stock universe. The approach may differ for large fund houses, given their unique requirements.

If you are running a portfolio on a smaller stock universe with 50 to 200 stocks in the index, a 10-stock portfolio is recommended.

Recommended options to begin with: 20 for large universe and 10 for small universe.

**Buffer**

Having a buffer in the exit rank is recommended. I found 100% buffer as an effective filter. For example, if you have a 20-stock portfolio, the exit rank would be 40 with a 100% buffer. If you have a 10-stock portfolio, the exit rank would be 20.

You can choose not to have a buffer in your strategy. In this case, the exit rank for a 20-stock portfolio would be 20 only. The problem with zero buffer is that the portfolio churn will significantly increase in such cases. The drawdown might also increase.

The portfolio returns improve and the drawdown remains in the control by using the buffer. It also helps the portfolio ride its winners effectively. You can experiment with the buffer percentage, but I would recommend it in the portfolio strategy.

Recommended option to begin with: 100% buffer.

**Rebalance period**

Monthly, Weekly and Quarterly rebalance periods are popular.

You need to select a date in the case of monthly or quarterly options and a day of the week in the case of a weekly option.

Active investors might prefer weekly rebalancing. This is also an effective strategy, but naturally, portfolio churn will increase.

Quarterly rebalancing yields better results in a bull market. This should be avoided unless you have a very large portfolio or do not need frequent churn.

If you extend the rebalance period to 6 months or 1 year, there is a risk that you may end up holding stocks that have lost their momentum.

Index, sector, ETF or Mutual Fund portfolios can be tested with quarterly churn.

For stocks, monthly is a better option and it is suitable to all types of investors.

Recommended option to begin with: Monthly.

**_Tadka_** **Strategy**

This is where you can make a difference. Your defined strategies can help you filter stocks based on your own preferred conditions. The strategies can be defined based on the setups that you are comfortable with. Thus, you will know that the stocks in your portfolio are as per your strategy conditions, along with momentum strategy conditions.

We discussed momentum indicators and noiseless chart setups for this purpose. You can have your own method, which is a setup of patterns, indicators, or multiple indicators for any type of charting method.

Recall that you need to use long-term parameters in your setups if you are using momentum indicators. Short-term parameters might result in increased portfolio churn and also the drawdown. Noiseless chart setups add a different dimension to the strategy and are highly effective. Indicators such as D Smart, King oscillator, RSI, TSI or a combination of other indicators and the noiseless chart indicator are effective strategies.

We can also have fundamental analysis rules in the strategy section. Especially in the case of mid- and small-cap stocks because a few investors might want to focus on the quality of the stock in their portfolio. You can have your preferred fundamental condition for filtering stocks based on your comfort.

The criteria employed in momentum strategies adequately determine the quality of the stocks. Having your own customised strategy in the momentum investing plan is optional. It can help achieve a mental comfort regarding the quality of the stocks in your portfolio. Work on this method and backtest. It can elevate your performance significantly.

Recommended option to begin with: This is optional. Study momentum indicators, noiseless charts, and fundamental conditions to select and test a strategy based on the comfort level.

**Stop-loss**

Some investors are concerned about a significant drawdown in a single stock of the portfolio. A stock can lose momentum after a significant fall in price. Having a stop-loss for each stock in the portfolio can help them overcome their fear or worry.

For example, no more than a 20% loss should be allowed on any stock in the portfolio. You need to monitor the stop-loss daily, using the closing price as a basis. If a stock closes below the predetermined maximum loss, exit the position either at the close or the next trading day.

Including a stop-loss in your strategy is not harmful and can help limit losses on individual stocks. However, it does not always reduce overall portfolio drawdowns. While a stop-loss limits the loss on a single stock, you may still end up booking losses across multiple stocks during a downtrend. Moreover, stocks often recover from these levels, which can result in missed opportunities and a significant drawdown.

That said, in some cases, using a stop-loss in your strategy plan can help reduce portfolio drawdowns.

If you are following a stop loss, the percentage can vary based on the universe. It will be less for large cap stocks and more for other stocks. Don’t keep it too tight, it will result in a higher churn and drawdown.

Stop loss increases portfolio churn and activity. You will have to track it on a daily basis. However, Definedge platforms such as Momentify can make a job easier for you.

The stop-loss option in the momentum plan is for traders who are not comfortable with a significant drawdown in the individual stocks of the portfolio. Some investors do not like to actively track portfolios. This option is not for them.

You can also set a target; however, it will limit your returns and should be avoided. The target can be helpful in the case of momentum trading and not investing.

Recommended option to begin with: No stop-loss or target.

The following is a table based on the components discussed.

Table 9.1: Momentum Strategy Engine components.

![](./images/Table-9_1-Momentum-Strategy-Engine-components.jpg)

The above recommendations are based on my research, observations, and data analysis. However, different people may have different preferences. The backtest results differed significantly when the period was changed. Things can change drastically with changes in the market dynamics. I have attempted to study various data samples and present the results of my study.

I mentioned the 'recommendations to begin with' as they can serve as a starting point for you.

The Momentum investment engine is a highly configurable framework. I would like to encourage you to tweak it according to your own preferences and experiment with different parameters. Do not limit your strategies to the settings mentioned. Explore other numbers, configurations, and parameters. Treat it as a starting point for developing your own momentum investment strategy.

If you select the recommended options, it will become the MIP-12 strategy discussed.

Below are the strategy details:

- Strategy Name: MIP-12
- Filter: Nifty 500 index 20-EMA
- Performance period: 252
- Retracement: 50% from 52-week high
- Trend filter: 200-EMA
- Relative Momentum: Ratio 200-EMA
- Allocation: Reinvestment
- Ranking criteria: Volar
- Rebalance period: Monthly
- Number of stocks: 20
- Exit Rank: 40

Even the 10-stock portfolio and the 20-exit rank is fine. One can begin with this strategy and the experiment. It is an effective strategy. You can improvise the results of this strategy by adding your own strategy inputs or by tweaking the settings.

Some strategies have stood the test of time and proven effective across various sample sizes and instruments.

P&F D Smart, RSI-252, King Oscillator on candlestick, or P&F charts, a combination of momentum indicators, and Renko chart market trend filters are the most effective strategies. The combination of momentum indicators and the Renko filter was also effective.

If the configuration was not effective, I would have simply said that MIP-12 is a strategy to follow. There are many possibilities for further improving performance. There are even settings that I might not have been able to test, and someone can find them effective. The possibilities are unlimited, and it is difficult to test all of them. Start with MIP-12 and have your own rules in the strategy.

The strategy parameters above complement each other. The combination of 20% retracement, 200-EMA, and Volar reduces the drawdown in most cases. The ranking part is the relative momentum and the strategy part is the absolute momentum, both of which complement each other. When there is a downtrend, relative momentum will pick stocks falling least or outperforming the market. The better performing stocks are in portfolio. Absolute momentum will ensure that price trend is bullish. This combination is extremely useful.

The strategy options are not limited to those listed in the above table. I have just mentioned some strategy names in the above table based on my experience of testing and observing them. However, there are many possibilities, and you should definitely experiment with and create more options.

From a backtesting perspective, some rules are useful in a particular market scenario or stock group. There is nothing that works all the time and under all market conditions. I have added rules to the engine that worked most of the time, and which made sense to me.

**Conservative approach**

A conservative approach prioritises reducing drawdowns and minimizing return volatility, even if it means compromising on returns to some extent.

While certain systems can help achieve lower drawdowns, they may also result in reduced returns.

Here are some tools you can consider incorporating into your strategy for a more conservative approach:

- 20% retracement
- Sharpe Return ranking method
- 200-EMA market trend filter
- Stop-loss on individual stocks
- Exit all stocks when the market trend filter turns negative
- Focus on ETFs and frontline stocks for investment

These suggestions should be tailored to your specific strategy configuration. It’s important to test them with your strategy settings to understand their impact on performance.

For example, applying the MIP-12 strategy with a market trend filter that exits all stocks when the filter conditions are not met on the rebalancing date can help reduce return volatility and drawdowns.

Setting a stop-loss on individual stocks is a recommended approach for conservative investors.

**Exit as per the technical strategy**

Another approach, preferred by some, involves setting an exit criterion for a stock based on a technical strategy—for instance, exiting a stock if it falls below its 100-period moving average.

This condition can be monitored daily. You can check whether the stock meets the criterion on a closing basis and exit the position at the day's close or on the following day if the exit condition is triggered.

The Definedge Momentify platform simplifies the process, enabling investors to easily track and implement any type of strategies.

**The best Strategy?**

Investing involves your hard-earned money, so it’s natural for investors to look for the "best" strategy or seek expert guidance.

By working on the methods we have discussed, you can become that "expert." You take on the role of your own fund manager.

The MIP-12 strategy parameters were recommended because they are simple and easy to understand. However, they do not include your own strategy tweaks, which I strongly recommend incorporating. It is not necessarily the best strategy—because, in reality, there is no such thing as a "best" strategy. That said, some of the strategies discussed in Chapters 6 and 7 have shown robustness and reliability.

Remember, there is no single strategy that fits everyone. Just as there are multiple ways to live life, play sports, or pursue goals, the same is true for investing. Let me give an example from cricket, a sport I love. Is there just one way to bat? Sachin Tendulkar, Virat Kohli, Rahul Dravid, and Virender Sehwag are some of the greatest batsmen of all time, yet each of them has their own unique style and technique. Similarly, there are various paths to success in investing.

One approach doesn’t work for everyone. Imagine how boring life would be if everyone lived and did things the exact same way, right?

Life would be monotonous if everyone lived the same way, and markets are no different. Markets thrive because there are diverse perspectives—a buyer for every seller, a bull for every bear. This diversity fuels trading and investing.

Momentum investing and trading is just one approach among many. Even within momentum strategies, there are countless methods and variations. I would never claim that you should only invest one way. Backtesting alone reveals multiple models with strong performance.

Anyone who claims their strategy is "the best" misunderstands the complexities of market dynamics. There is no single strategy that works perfectly across all time periods and stock groups. However, there are certain observations that can guide you when creating your own rules.

I encourage you to work on the methods discussed, test them thoroughly, and then deploy them. Putting in the effort to analyse and refine the strategy will help you build conviction, which is key to staying disciplined.

The strategy engine components I have shared are well-structured and designed to complement one another. You now have a robust framework to experiment with and build your own strategy. With dedication and a willingness to learn, you will not only become a smart investor but also enjoy the process of getting there. And trust me, that journey will be as rewarding as the destination.

**One-click execution**

The list of stocks can be found as per the momentum investing engine using the RZone of Definedge. This can make your job easier.

The conditions can be selected, and the list of stocks can be obtained at a click in RZone. The parameters can be changed according to your preferences.

![](./images/Image-9_1-Momentum-Investing-Scanner-in-RZone.jpg)

Image 9.1: Momentum Investing Scanner in RZone.

One can also build a strategy for the momentum-investing engine in the Definedge Momentify platform. Your portfolio will be rebalanced on your chosen date according to your strategy at a single click. You just need to have a demat account with Definedge Securities; you can become your own fund manager using this feature.

![](./images/Image-9_2-Momentum-Investing-Strategy-Engine.jpg)

Image 9.2: Momentum Investing Strategy Engine.

Now that we have covered the momentum investing engine, it’s time to delve deeper into the strategy and backtesting aspects. We will explore these in the next chapter.

![](./images/image-11.png)

Me: This blueprint brings clarity. I have finally found the strategy to start exploring.

You: Good! As Yuval Noah Harari says, “In a world deluged by irrelevant information, clarity is power.”

Me: Is it okay if I choose not to invest in some stocks that show up in my momentum scanner?

You: Sure, if you have valid reasons to exclude them. But you can consider incorporating such conditions into your strategy filter itself, so that such stocks don’t even show up in the first place. Making these decisions manually during rebalancing is not a good idea.

Me: Can I check the stock chart before investing or exiting?

You: Nope. Save that for your momentum trading portfolio. In momentum investing, all the conditions you want to consider should be built into the strategy filter upfront. No second-guessing or discretion.

Me: But if the markets are falling, shouldn’t I at least check what's happening with my investing portfolio?

You: No—if you've set the right rules in your process, there is no need. The best thing you can do with your momentum investing portfolio is to do nothing. If you want active involvement, that is what your momentum trading portfolio is for. And just to reiterate—you are slipping back into thinking about stocks instead of momentum. The focus here is on investing in momentum, not individual stocks. If you can’t let go of this stock-specific approach, consider maintaining a separate portfolio for it.

[Previous](../chapter-8-fundamental-strategies/index.md)

[Next](../chapter-10-backtesting/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_ye5zqv.jpg)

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