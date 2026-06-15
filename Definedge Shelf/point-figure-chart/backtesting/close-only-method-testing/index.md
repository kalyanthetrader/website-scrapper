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

## Close-Only Method Testing

by **PRASHANT SHAH** -

## Close-Only Method

Before we analyse the testing results, it is important to understand that for back-testing with closing price method, the box-price that qualifies the pattern is considered as an entry price. It may differ from actual price because it gets updated at the end of the day and it also doesn't take gaps into the account. So the results derived from testing may vary from actual trading results. This should be kept in mind while analyzing the test results and hence they should be taken with a pinch of salt. But testing helps us in gaining broader perspective about the performance of various patterns.

Let's begin with basic Point & Figure strategy. Table 9.1.1 shows back-testing numbers of basic bullish strategy, which is defined as Double Top Buy as an entry pattern and Double Bottom Sell as the exit formation. There are various box-values with which P&F charts can be plotted. Ten different box-values were considered, which were round numbers and sufficient to provide a broad idea. As stated earlier, testing is conducted on 500 stocks over 20 years of daily closing prices.

**Table 9.1.1: Back-tested numbers of P&F bullish basic strategy on Nifty 500 stocks over 20 years of daily closing prices**

![](./images/image-184.png)

Average occurrence is the average number of times the pattern has occurred over 500 stocks. Average return per occurrence increases with an increase in the box-value. This highlights the importance of simple breakouts on higher box-value charts. Expectancy is positive across the box- values, indicating the significance of consistently following the breakout strategy.

Table 9.1.2 shows the testing result of Bearish basic P&F strategy, meaning Double Bottom Sell as an entry pattern and Double Top Buy as exit formation.

**Table 9.1.2: Back-tested numbers of P&F bullish basic strategy on Nifty 500 stocks over 20 years of daily closing prices**

![](./images/image-185.png)

Though most of the box-values display positive expectancy, short setups are not as effective especially in higher box-value charts. This is because the inherent nature of the market is bullish and India has not seen a long-term structural bear market during the testing period of 20 years. It highlights that using exactly the opposite of what works for longs may not necessarily work for shorts. The numbers also suggest that bearish patterns on higher box-values are quite lagging; trader should prefer lower box-values while considering bearish setups. There is another reason for lackluster performance of bearish trades on higher box-values which is that the stock’s downside is capped at zero which is the maximum possible outcome in a short trade. So, return-wise performance may not be as impressive compared to bullish trades.

Poles are reversal formations and can be utilized as an exit pattern. Table 9.1.3 presents the results to analyse when pole formation is considered as an alternative exit pattern to basic signals.

**Table 9.1.3: Back-tested numbers of P&F basic strategies when Pole is applied as alternate exit on Nifty 500 stocks over 20 years of daily closing prices**

![](./images/image-186.png)

Hit ratio improves when Poles are used as exit criteria. It increases the number of trades but also improves the average return per occurrence; therefore, it is effective especially for bearish setups. Thus, Low Pole as an exit tool for short trades should prove an effective method.

Using High Pole or low pole as an exit criteria along with any trend filtration tool would yield much better performance of these basic patterns. This is just an idea to explore further.

Column reversal is the most basic P&F formation. A question that would come to mind is: Can't a trader follow a simple strategy of trading upon column reversal? It may be difficult to implement such a strategy on lower box-values due to higher impact cost. But it is feasible on higher box-values.

Table 9.1.4 shows the test conducted for column reversal trading strategy. Box-values above 1% are displayed because of better feasibility.

**Table 9.1.4: Back-tested numbers of P&F column reversal strategy on Nifty 500 stocks over 20 years of daily closing prices**

![](./images/image-187.png)

Tests of bearish setups would improve if trend filtration is applied along with column reversal.

###### **Pattern Performance**

Below is the pie chart showing the occurrences of all P&F patterns except basic signals during the period of 20 years.

![](./images/image-188.png)

**Image 9.1.1: Bullish and Bearish pattern occurrence pie chart**

The chart shows that Traps and Poles are patterns that have a higher frequency of occurrence. I have considered all the major patterns that we have discussed in the pattern segment. Failure of Triangle and Pole is also considered simply because, as mentioned in the pattern segment, failure is a pattern and immediate failure of one pattern becomes another pattern. The pattern chart shown below can be referred to refresh your understanding of each pattern.

![](./images/image-189.png)

**Image 9.1.2: Picture of bullish patterns shown in back-testing table**

![](./images/image-190.png)

**Image 9.1.3: Picture of bearish patterns shown in back-testing table**

Pattern failure rules explained in the pattern segment are followed for testing them. For back- testing, a three-column Triangle is considered based on 50% column rule, explained in Chapter 2. Triangle breakout in subsequent column is also considered for testing. Sell signal after triangle breakout is considered as Triangle failure, which is also an entry signal.

The work on P&F would be incomplete without presenting the test results of patterns. But it is not an easy task, because there are multiple box-values and it is practically quite difficult to present the results spanning so many tables, showing the test results of each pattern. Moreover, it would be impossible to analyse so many tables. But it is important to test them on different box-values to analyse the consistency of pattern performance. So, for longs trades, each pattern is tested over eight different box-values : 0.25%, 0.50%, 0.75%, 1%, 1.25%, 1.50%, 1.75% and 2% on daily time- frame charts of Nifty 500 group of stocks. Based on the learning from the earlier testing that bearish trades should not be taken on higher box-values, for short trades, only the first four box-values have

been considered for test purposes. This way, sample size becomes significant to analyse the results. Average numbers of testing across the box-values are shown in the tables and total occurrences in all the box-values put together are presented. The average of profitable trades are divided by the average of losing trades to calculate the risk–reward ratio. Importantly, average box return is shown in the tables to remain relevant and consistent across the box-value. Meaning, if average box return is 10, it has produced 2.5% average return on 0.25% box-value chart and 10% on 1% box-value chart.

For testing, the entry points are patterns shown in the above images. But testing can be conducted based on exit criteria. Table 9.1.5 shows the performance of bullish patterns when exit criterion is basic P&F Double Bottom Sell signal.

**Table 9.1.5: Back-tested numbers of bullish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with Double Bottom Sell as exit criteria**

![](./images/image-191.png)

Patterns are shown in order of efficiency. What is important to observe in the above table is the positive expectancy in all the patterns. Bullish Broadening, Double Broadening and 100% Pole have produced maximum average return boxes.

Table 9.1.6 shows test results of bearish P&F formations.

**Table 9.1.6: Back-tested numbers of bearish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with Double Bottom Sell as exit criteria**

![](./images/image-192.png)

Bearish breakout formations generate positive expectancy as well when they are exited based on Double Top Buy pattern. Numbers would improve further if Low Pole is included as an alternate exit method. Low Pole failure, Catapult Sell and Bearish Broadening have produced maximum average returns.

Note that, in this testing process, if the same pattern occurs when the earlier one is still active/open, then the recent occurrence is not considered for testing. The objective is to conduct the test across a significant sample size to assess their performance.

Pattern remains valid unless it gets negated. Usually, a pattern should be tested based on its performance of achieving certain target without being negated. So, profit stop is another method of testing the patterns; it is practically very difficult to test it in P&F method. For example, if 10% profit stop is determined as an exit criterion; it has got different relevance with box-value of 0.25% and that of 2%. The solution is that instead of making it as 10%, 10-box can be used as a profit stop to test the pattern. So if box-value is 1%, profit stop is 10% and if box-value is 0.50%, the profit stop will be 5%.

Table 9.1.7 shows the pattern performance numbers when 10-box profit stop or pattern negation, whichever comes early, is defined as exit criteria. With this method, we have put a limit on profits so risk–reward is going to be affected. Hence, the patterns are sorted based on success ratio with this method and expectancy is shown for observation.

**Table 9.1.7: Back-tested numbers of bullish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with 10-box profit or pattern negation as exit criteria**

![](./images/image-193.png)

Success ratio column shows percentage of times patterns hit the profit stop without getting negated. Expectancy is positive across the formations. You can see impact on risk–reward because of limiting the profits, thought win ratio is reasonable . Triple, Quadruple Top and Triangle breakouts scored high on the expectancy parameter. Table below shows results of bearish P&F formations applied with 10-box criterion as profit stop.

**Table 9.1.8: Back-tested numbers of bearish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with 10-box profit or pattern negation as exit criteria**

![](./images/image-194.png)

Triangles have performed well in this category too. Broadening pattern and 100% Pole have the maximum success ratio. Due to the limited downside, lower expectancy is expected on bearish setups when profit exit strategy is applied.

Ten-box is used as a round number for profit stop, just to provide a perspective; it can be tested with any other profit stop criterion. We considered pattern negation as an alternative exit in the above approach. But it may not be completely appropriate because the length of the pattern can be wide, making the initial risk unaffordable, which can logically skew the risk–reward ratio.

How about testing patterns from risk–reward perspective rather than the profit stop? Instead of taking a 10-box profit stop as an exit criterion, it can be correlated with the risk while initiating. Patterns can be tested based on risk–reward. So, if risk–reward task is 1:2, and if initial risk is 10-box, profit stop becomes 20-box. If initial risk is 5-box, profit stop becomes 10-box.

Table 9.1.9 shows the performance of bullish patterns with risk–reward as 2.

**Table 9.1.9: Back-tested numbers of bullish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with 1:2 risk–reward or pattern negation as exit criteria**

![](./images/image-195.png)

It is apparent from the above table that exit based on risk–reward parameters (also known as R- Multiple by Van Tharp) should be preferred over arbitrary rules of booking profits.

Table 9.1.10 shows the performance of bearish patterns with risk–reward as 2.

**Table 9.1.10: Back-tested numbers of bearish P&F patterns on Nifty 500 stocks over 20 years of daily closing prices with 1:2 risk–reward or pattern negation as exit criteria**

![](./images/image-196.png)

Many bearish patterns have posted negative returns. The major reason is the restriction on moving the stop-loss lower, especially when charts are plotted with higher box-values. Hence, it suggests that profit exit for bearish setups needs to be more aggressive.

The various methods of testing the patterns using multiple methods of exits were discussed to help readers gain a different perspective and flavor. The exit based on basic patterns shows better results mainly because of the trailing mechanism that helps riding strong trends.

Traps, Poles and Patterns reversed formation have higher occurrence; hence, filtration technique can improve their performance. We discussed the concept and importance of Follow-through. Table

9.1.11 shows the performance of basic patterns that occurred after major patterns that can help us to analyse if using such filters are worthwhile.

**Table 9.1.11: Back-tested numbers of P&F follow-through patterns on Nifty 500 stocks over 20 years of daily closing prices with Double Bottom Sell as exit criteria**

![](./images/image-197.png)

Basic signals as exit criteria are shown in the table above. Risk–reward, hence efficiency, improves a lot when Follow-through signals are traded, especially for bearish setups.

For long trades, profit exit techniques improve the success rate significantly, but at the cost of a moderate risk–reward ratio. But, trades exited based on risk–reward method have yielded superior results. Riding method and exiting based on patterns can generate a lot of money because they deliver maximum returns during a trending phase.

Each method has its own pros and cons and one may adopt what suits one’s personal preference. Techniques can be altered as per the market phases; profit stop or risk–reward technique may work

better during non-trending phases or when markets are at extreme zones. Trailing the stop-loss to ride the trend is a very successful approach to trading, but very difficult to follow for most of traders. Psychologically, it is very difficult to sit on profitable trades and strangely enough holding on losers seems more comfortable task for traders. Beginners can start with profit booking methods, and gradually move toward trend-riding methods. For bearish trades, trend filtration and aggressive exit method seem to be important. Performance of bearish setups would improve further if box-values used for testing are reduced to 2 from 4. Meaning, the lower the box-value, the better is the performance. Using the follow-through patterns for entry and exiting trades using pole as a criteria proves very effective for bearish strategies. This learning can help us in treating the bullish and bearish setups differently and adapt accordingly while dealing with them. This can help improve the overall profitability.

I decided to avoid optimization here. Obvious and round numbers are chosen to conduct the tests to help understand the basis and explore it further. There is an issue with respect to impact cost, but even factoring that, the methods listed above will turn out to be profitable. Analysis and experience can help better the performance. We discussed how we can design P&F setups in the chapter on system building; all such setups can be back-tested to analyse their past performance. Tables are presented to get an idea about conducting such back-tests. Different parameters and indicators can be applied which may improve the performance further. By using a trend filter tool, the number of trades will be reduced and the profitability will improve. But I am restricting the discussion to traditional P&F patterns here. It would turn out to be a very lengthy discussion if I get into a testing of trading systems on P&F; it may warrant a separate book to discuss it thoroughly.

The next section shows the tables capturing the results of the test conducted on charts plotted with the High–Low technique.

[Previous](../intro-methodolgy/index.md)

[Next](../high-low-testing/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_6tnu17.jpg)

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

![Sonu Acharya](./images/img_ikuejx.jpg)

Member

Sonu Acharya

3 years ago

Thank You Prashant Shah Sir & Team.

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