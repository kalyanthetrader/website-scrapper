[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Everything about Trading Options

- [Index(0)](../../../category/trading-options/index-trading-options/index.md)
- [Introduction(3)](../../../category/trading-options/introduction-trading-options/index.md)
- [Options Strategies(11)](../../../category/trading-options/options-strategies/index.md)
- [Different Indicators of Volatility(2)](../../../category/trading-options/volatility/index.md)
- [Options Greeks(5)](../../../category/trading-options/option-greeks/index.md)
- [Revisiting the Strategies(4)](../../../category/trading-options/revisiting-the-strategies/index.md)
- [Open Interest & Option Chain(2)](../../../category/trading-options/oi-pcr/index.md)
- [Options with Technical analysis(1)](../../../category/trading-options/options-with-technical-analysis/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Volatility, IV & HV

by **PRASHANT SHAH** -

Volatility is a very important and inevitable part of the market for traders and investors. I would say the success of a trader depends on how he handles volatility. Let’s discuss volatility.

**Volatility**

A simple explanation of volatility is that it is a fluctuation in the market.

See the below image.

![](./images/image-131.png)

There is an uptrend, and there is some fluctuation in between. These fluctuations are low. The price is going up more than it is falling, hence the trend is strong. In other words, volatility is low.

See the below image.

![](./images/image-132.png)

Even though price went up, the volatility was very high.

Now see below image.

![](./images/image-133.png)

The trend is not evident and volatility is high.

Every market situation is a function of trend and volatility. The trend could be up, down or range bound. The volatility in each period could be high or low.

If volatility is low during an up or down trend, the trends are strong. Low volatility during range bound or sideways markets indicates a flat or converging market trend.

When volatility is high during an up or down trend, it is a difficult market even for trend followers. When volatility is high during range bound markets, they become expanding and broadening markets, which are extremely difficult to manage.

In other words, in every market situation volatility makes a difference. While most people are concerned with market direction, the volatility of the market is equally important.

Thus, I would like to reiterate that a trader or investor's success is determined by how they deal with volatility.

There are some indicators of volatility in the options universe.

Broadly, there are two types of volatility.

- Historical volatility
- Implied volatility

**Historical volatility**

The concept of historical volatility is calculated based on the standard deviation. Let’s discuss what is standard deviation.

Imagine there are 10 people sitting in the room.

For example, their average height is 165 cm. This is the average height and there can be a few people taller or shorter than the average height.

![](./images/image-134.png)

My estimate is that most people (roughly 70%) will be covered in a 10 cm band from the average number (Band = 10 cm above average and 10 cm below average). Meaning, most people in the group are between 175 cm and 155 cm.

So, we know that many people are covered by this range. This is known as the standard deviation. 10 cm in this example is 1 Standard Deviation.

![](./images/image-135.png)

Statistically, around 68% of numbers are covered within 1-standard deviation of the average. Around 95% is covered within the 2-standard deviation and 99% within the 3-standard deviation.

Do you understand the concept of standard deviation?

The standard deviation number will vary depending on the variation from the average number in the data.

The same concept can be applied to price data as well.

Statistically, there is the concept of a normal distribution.

![](./images/image-136.png)

In any given data, most of the data points will be near the mean and between -1 and 1 standard deviation. Approximately 68% of the data will be included in this range. That means the majority of data will fall into this segment. About 95% of data will be covered within 2 standard deviations and 99% of data will be covered within 3 standard deviations.

Calculating the daily returns of any security (daily volatility), we will see that the majority of returns will fall within 1 standard deviation of the mean.

This is how historical volatility is calculated. Basically it shows the variation in returns of the underlying price by analysing its historical returns within a given period of time.

See below image from IV chart section of Opstra. ( [https://opstra.definedgesecurities.com/ivchart](https://opstra.definedgesecurities.com/ivchart))

![](./images/image-137.png)

The indicator below the candlestick chart is a 30-day historical volatility. The chart shows periods of rising and falling volatility.

Historical volatility is calculated from historical data. It is the volatility observed in the market. Historical volatility is known value, it has already happened. Let’s discuss implied volatility (IV).

**Implied** **Volatility** **(IV).**

IV reflects the market's expectations about volatility in the future. It's like a consensus of market participants on future volatility. It is already priced in the option premiums.

Options prices are calculated based on the Black-Scholes Formula.

The Black-Scholes formula, also known as the Black-Scholes-Merton (BSM) model, was developed by three economists called Fischer Black, Robert Merton, and Myron Scholes in 1973. It is a widely used formula globally by traders and investors to calculate the theoretical options price. It is still regarded as one of the best ways for pricing the Europeans options. Both Robert Merton and Myron Scholes received the Nobel prize for economic sciences in 1997.

Below is the BSM formula.

![](./images/bsmpng.png)

- Current stock price (S)
- Strike price of the option (K)
- Time remaining until maturity (T)
- Risk free rate of interest (r)
- Expected (implied) volatility (standard deviation) of the underlying security (σ)

Volatility is one of the most important aspects of the above formula for option pricing.

In the above formula, we know all other factors except volatility.

The above formula is used to derive the implied volatility (IV) of the option. If we input all other known variables into the formula except volatility, we get the value of implied volatility.

![](./images/image-139.png)

Therefore, implied volatility (IV) is priced in options prices. The volatility component of option values is called Implied Volatility (IV).

Pricing of options is a result of a simple supply and demand concept. Options are bought by market participants either to hedge or speculate on the price movement of the underlying stock or index.

IV shows market participants' expectations of volatility.

IV is closely related to historical volatility, but they can have very distinct values for the same security. IV is different even for different strike prices of the same underlying security.

If there is impending news, an earnings result or some other unexpected event, the demand for options will be high resulting in higher options prices. Therefore, the IV of the options will be high during such an environment. The expectation is that there will be higher movement in prices.

Similarly, in normal circumstances where nothing unusual is expected, there will be little demand for options resulting in lower options prices. IV of options will be low in that environment because the expectations are that the price movement will not be very significant.

We discussed the concept of standard deviation. Price variance is expected to be between -1 and 1 standard deviation over the next year. Same way, we can derive a 30-day range.

Using the IV of the stock option we can know the standard deviation of a particular stock. The formula for the same is: Stock price + (Stock price x IV).

For example, if the annual IV of a stock is 30 and the stock price is 1000.

There are ~68% chances (1-SD) that the stock is expected to remain in a range of 1300 (1000 + (1000 x 30%)) and 700 (1000 - (1000 x 30%)) in the year.

With the same data, we can calculate the range for the current expiry based on the time remaining until the expiry. When calculating volatility in different time units, the square root of the time ratio must be used. If 30 days are left to expiry the time unit ratio would be 28.67% (Square root of (30/365) x 100)).

Hence, in the above case, the 30-day expected range would be 1086 (1000 + (1000 x 30% x 28.67%)) & 914 (1000 - (1000 x 30% x 28.67%)).

On the payoff graph in Opstra platform, you can see the 1 and 2 standard deviation ranges for the strategy for the current expiry.

![](./images/image-140.png)

So, Implied Volatility is expressed as an annualized 1 standard deviation of the range of a stock price. It is the expected volatility in the stock’s future price as implied by the stock’s options prices.

Even for the same underlying, IV varies with different strike prices.

If the options premiums are high, they show that the extrinsic value is high. High extrinsic value is high IV. If the options premiums are low, it is because the extrinsic value is low. That means the IV is low.

The IV value for each option can be analysed in the Option chain.

![](./images/image-141.png)

Usually, OTM options have high IVs. But IV is a relative term. Whether it is high or low, you can tell by observing past data. We’ll come back to this discussion.

If you go to Options dashboard ( [https://opstra.definedgesecurities.com/options](https://opstra.definedgesecurities.com/options)), you can see the below table.

![](./images/image-142.png)

Here, you can view the IV of each instrument and the change in the IV. You can sort the list of instruments based on the percentage change in IV of each stock. Stocks with the highest IV percentage change have seen an increase in volatility, while stocks with the highest reduction in IV have seen a decrease in volatility.

**IV - RV Spread**

It is important to note that IV refers to implied volatility and RV refers to realised volatility, which is simply historical volatility.

The IV shows expected volatility and the RV shows actual volatility. As an indicator of future volatility, the IV is forward-looking. RV is backward looking as it measures actual volatility.

Think about what we will compare when we plot both on the chart.

VIX shows 30-day implied volatility. We can compare it with 30-day realised or historical volatility.

Below is the chart of Nifty plotted with IV and RV.

![](./images/image-143.png)

The green line in the above chart represents historical volatility and the purple line represents implied volatility.

In most cases, implied volatility overstates the realised volatility i.e. IV is greater than RV in the above chart.

When IV is greater than the RV in the above chart, that means expected volatility is more than actual volatility. People are paying more premiums. This is a good environment for shorting options.

When the implied volatility falls below the realised volatility that means the real volatility is short of what was expected. That's a low IV environment, so option sellers should be cautious here, and option buyers should look for opportunities.

Check out the image below.

![](./images/image-144.png)

In period A, the IV is greater than the HV. It is a trending market. In period B, both are hugging each other. That’s an indication of sideways markets.

If both are close to each other, then a strategy of purchasing options might be effective. If you are uncertain about the direction of the market, you can also consider purchasing a straddle or strangle during such times.

In Opstra, you can plot IV and RV spreads.

Below is a chart that shows all three lines.

![](./images/image-145.png)

The green line in the above chart shows historical volatility, the purple line is implied volatility, and the red line shows the difference between the two. It is a 5-day average to smoothen the line.

Spreads that are high are conducive to option selling. Look for writing options based on your view of the market direction. When the spread starts falling, it is a suitable environment for option buying.

Below is a chart of Nifty between July 2021 and April 2022 with an IV-RV spread chart.

![](./images/image-146.png)

Observe the price movement when the spread chart corrects after reaching high levels. The green circle at the bottom shows when the spread was at very low levels. It is bullish for the underlying index.

**VIX**

There is a global universe of volatility indices. The VIX (CBOE Volatility Index) is very popular. It measures the 30-day IV of S&P 500 options.

India VIX is the Implied Volatility Index for Indian markets. The India VIX indicates the perception or expectation of market participants of volatility in the next 30 calendar days.

NSE calculates VIX based on the order book of Nifty options. The best bid-ask prices for the near and next month are used for calculation. The value in India VIX index is annualized percentage.

VIX is composite volatility. Composite IV of the underlying is calculated using the volume weighted average IV of all option strikes.

Composite IV of underlying stock or index = **Σi** (IV of all options x Option volume) / **Σi** (Option volume).

Volatility is expected to remain high if the VIX is high. Volatility is expected to remain low if the VIX is low.

A VIX above 20 indicates very volatile markets.

To frame the general rules:

- India VIX < 20 is normal and ideal market scenario
- India VIX > 20 is a caution. It indicates volatile markets.
- India VIX > 25 indicates an extremely volatile market conditions. You must stop or reduce your activities during such times.

You can see the India VIX chart in Zone and TradePoint.

![](./images/image-147.png)

We can analyse the breakout in the India VIX chart to take a call on volatility. VIX crossed above previous highs at points A, B and E in the above chart. It fell below previous levels at C and D. Bullish breakout is when volatility is rising in the market and bearish breakout shows volatility is reducing.

You can also plot P&F and Renko charts of the India VIX.

![](./images/image-148.png)

Below is a 3% brick Renko chart of India VIX.

![](./images/image-149.png)

A VIX above the 40-brick moving average indicates volatility is going to increase, and a VIX below the 40-brick moving average indicates volatility is going to fall.

VIX or IV are usually high before a known event. Events such as quarterly or annual results are known events for stocks. An election or a policy change by the RBI are known events for the market.

VIX increases mostly due to Put IVs. Fear is a strong emotion. People buy Puts when they fear a market fall or they are not certain about the trend. When IV is high, options are expensive. For the same strike price, premiums are higher than usual. During low IV periods, options are relatively available at cheap or low prices.

**IVR and IVP**

Volatility is mean-reverting. That means high volatility markets are followed by low volatility and low volatile markets are followed by high volatility.

See the below chart.

![](./images/image-150.png)

Hence over a larger period of time, volatility has a mean reverting nature.

![](./images/image-151.png)

In simple terms, high volatility periods are followed by normal and low volatility periods. Similarly, low volatile periods are followed by normal and high volatile periods.

This occurs on all instruments and time periods.

Shorting options could prove beneficial when volatility is high but it could prove very dangerous to short options just because volatility is high. Volatility can rise very high and far beyond your expectations. We don’t know the time and extent of the move before it reverses.

Here is a chart of Nifty with IV showing volatility during the Covid pandemic in 2020.

![](./images/image-152.png)

Therefore, avoid shorting options when the IV is rising. Wait for it to cool and start moving down, then you can take short positions and trade the IV.

You can see IV charts in Opstra at Options -> IV chart. (https://opstra.definedgesecurities.com/ivchart)

As a rule, always remember to avoid buying options when volatility is expected to fall. Avoid selling options when volatility is expected to rise.

Whether IV is high or low is a relative term. We can’t easily determine if it's high or low unless we study past data. IV rank and IV percentile can help us address this issue.

**IV Rank**

IV Rank measures whether the current IV of an underlying is high or low relative to its past one-year data.

IV Rank = ((Current IV – 52-Week IV Low)/(IV Range)\*100

IV Range = (52-Week IV High – 52-Week IV Low)

For example, the current IV (VIX) of NIFTY is 25 and the lowest IV was 10 and the highest IV was 85 in the past 1 year.

_IV Rank = (25 – 10)/(85 – 10)\*100 = 20%_

Therefore, IV Rank is determined based on the current IV with respect to the previous 52 week range of IV.

![](./images/image-153.png)

If IV Rank is 50%, it means that current IV is at 50% from low of the previous year range.

In the Options dashboard, you will find IV Rank for each instrument.

![](./images/image-154.png)

You can sort stocks based on IV Rank. High IV Rank shows that the stock is more volatile and low IV Rank shows that the stock is less volatile.

IV Rank is a tool to rank all instruments based on their current IV and previous 52-week range.

There is one major flaw with the IV rank indicator. When IV surges to an abnormally high value, all IV rank readings will be low after that even if the IV is relatively high.

IV percentile is another indicator that addresses this issue.

**IV Percentile**

IV Percentile measures the percentage number of days in the past one year that the underlying IV has been below the current IV.

IV Percentile = Number of trading days underlying IV is below current IV / Number of trading days in a year (252)

For instance, the India VIX was below the current IV for 200 days in the past 1 year. Current IV percentile would be:

200 / 252 x 100 = 79.36%.

IV percentile is calculated for each stock and index based on past 1 year data. If the IV percentile is 80%, it means that the IV has been above the current IV only for 20% of the days. If the IV percentile is 20%, it means that the IV has been above the current IV for 80% of the days.

High IV percentile is a high IV or high volatility stock. Low IV percentile is a low IV or low volatility stock.

If you go to Options -> Options Dashboard in Opstra ( [https://opstra.definedgesecurities.com/options](https://opstra.definedgesecurities.com/options)), you get to see the IV percentile of each stock.

![](./images/image-155.png)

You can sort this data and find the high IV and low IV stocks and decide your strategy accordingly.

An IV environment with a percentile over 60 is considered high. IV percentile below 30 is a low IV environment.

IV percentile is a comparatively better mean reversion indicator. It tells you about the change in IV regime compared to IV rank.

We will discuss how to decide on strategies based on the IV.

Check each column in the below table of the dashboard.

![](./images/image-156.png)

The Result column shows the quarterly result date of the stock. When the star is yellow in the liquidity indicator, the option of that instrument is liquid.

Straddle % shows the width of the ATM straddle of the instrument in percentage terms. Now you are familiar with Call IV, Put IV, IV, IV change, IVR (IV rank) and IVP (IV percentile).

**IV and Payoff**

Have a look at the below payoff graph.

![](./images/image-157.png)

This is a short straddle payoff graph. There is an IV percentage line below the payoff graph marked with a circle. The payoff graph shows Risk, profit and P&L based on the expiry day. The blue dotted line on the payoff graph is t+0 line. It shows P&L based on the current price.

Observe the blue line if we increase the IV%.

![](./images/image-158.png)

The blue line went well below the tent.

Check the blue line if we reduce the IV%.

![](./images/image-159.png)

The blue line extends well above the tent.

Hence, IV impacts the options premium and payoff changes because of IV. We will discuss more about the treatment of option strategies based on IV after completing our discussion on Options Greeks.

[Next](../volatility-skew/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_q57xgr.jpg)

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