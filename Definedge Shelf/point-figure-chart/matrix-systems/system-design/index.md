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

## System Design

by **PRASHANT SHAH** -

The discussion in this section will be of interest particularly to the people who are thinkers and prefer to design systems. We know that every P&F pattern is a combination of columns. A pattern or system can be designed by defining the columns and combinations.

A column represents a trend. The major ingredient of a column is the number of boxes in it and the relation with its previous column. A simple Double Top Buy is a three-column formation where the most recent column is above the previous column of 'X'. If we number the columns starting from right to left, meaning that most recent column is 0 (zero), then Double Top Buy occurs when the high of the box-price of column 0 moves above the high of the box-price of column 2. Refer image shown below.

**Image 7.2.1: Double Top Buy and Double Bottom Sell**

![](./images/image-980.png)

Same way, Double Bottom Sell signal is where low price of column 0 is lesser than low price of column 2. This is the basic P&F formation. Ask yourself if any other pattern can be defined objectively in a similar manner?

Can you design a Triple Top or Triple Bottom pattern? Or, what if you need to define a column where there is no Buy or Sell pattern has been triggered?

It can be done as follows:

High price of column 0 < High price of column 2 and

Low price of column 0 > Low price of column 2

By doing this, we can know the column where Buy signal is not yet triggered and we also know the level at which it will happen. A list of stocks with levels can be prepared in advance by designing and scanning this condition.

We can define the setups further. For example, if you want to scan for buy setups with minimum reversal after the signal, then you can define the buy signal as shown above and insert another condition to define the number of boxes in column number 1. It can be kept at the minimum for identifying more affordable trade setup. This will be 2 in case of two-box reversal charts, 3 in case of three-box reversal charts and so on. So, a list of stocks can be generated where Buy and Sell signals have been triggered with minimum reversal.

If you want to identify candidates where a Buy setup has traveled minimum five boxes after breakout, then condition “number of boxes after breakout signal” needs to be defined. The logical operands such as ‘And', 'Or' and 'Not' kind of conditions can be utilized to define the relationship between two or more columns.

For instance, think of a Triple Top Buy or Triple Bottom Sell as five-column pattern. Breakout has happened at column 0; one can tweak the rules of column 2 or 4 to define variations. A Pole is a four-column pattern. Question can come to mind, why five boxes after breakout and why not seven or three or any other number for that matter? And why 50% retracement and what about 61.80% or

38.20% or any other number? It can certainly be designed. Below is the example of a High Pole with seven-column requirement and 61.80% retracement.

High price of column 1 > High price of column 3 and

Minimum number of boxes after breakout in column 1 are 7 and

Retracement to previous column at column 0 is 61.80%

![](./images/image-981.png)

A Bull Trap is a four-column setup, defined as Double Bottom Sell signal at column 0 and Double Top Buy pattern at column 1. Similarly, Bear Trap can be defined as Double Top Buy signal at column 0 and Double Bottom Sell at column 1. Follow-through formations are defined as basic signal after major patterns such as Poles, Traps or Broadenings.

**Image 7.2.3: Pole Follow-through**

![](./images/image-982.png)

**Image 7.2.4: Trap and Broadening Follow-through**

![](./images/image-983.png)

A three- or four-column Triangle is defined as a series of inside columns. Breakout after Triangle and even failure like head fake can easily be defined. Refer image shown below.

**Image 7.2.5: Triangle failure**

![](./images/image-984.png)

These formations are already built into the TradePoint software, but knowing the logic will make you design better and more advanced systems. A column reversal can also be utilized instead of basic signals. How about variation of Traps? I am sure you will easily be able to define it by now. The software provides ready to use features but designing a system on your own will make you enjoy P&F more.

Any other pattern can also be customized in this manner. All that is required is the ability to observe and be creative.

The advantage of designing is that it can be easily compared, back-tested and analyzed for the past performance. It can also be scanned to get a list of stocks fulfilling the criteria.

Indicators are important part of system design. The combination of patterns and indicators can create interesting setups or systems. For example, a Double Top Buy can be filtered by adding another condition that column 0 is above the moving average line. Same way, add a condition of below average line at column 0 to filter Double Bottom Sell signals using the moving average line. Any other indicator instead of the moving average can also be used in a similar manner. Buy pattern when RSI is above 50 or when MACD is positive or when RSI is below 30 or CCI is above 100 or when Bollinger bands are rising or falling, etc., are examples of systems that can be designed.

I know you might be thinking why am I explaining all these when software gives it ready-made. We are not programmers, we are traders, and that's precisely the reason why I am explaining all these. It doesn't require any programming or coding skills to design a system. All that is required is a simple logic that only a trader can know. There are many software sellers selling their magical indicators and it is easy to fall prey to them thinking that the smart Buy-Sell signals that they generate can help make tons of money. Never ever trade any system, unless you are aware of all its ingredients well so that you understand its behavior.

This knowledge has helped me design so many patterns on my own. We keep coming across new things and if we can learn to make it objective we can make best use of the varied knowledge base or information. Let me give you an example. Three advancing soldiers and three black crows are popular candlestick formations that suggest exhaustion. Three consecutive bullish or bearish candles define this candlestick setup. Similarly, three consecutive trends can be defined in P&F that suggests some exhaustion in the near term. Image 7.2.6 shows the three consecutive columns without a reversal signal in between.

**Image 7.2.6: Soldiers and crows**

![](./images/image-985.png)

Columns 0, 2 and 4 should have Buy signals and 1 and 3 shouldn't have signals to define bullish three-consecutive trend setup. Sell signal in columns 0, 2 and 4 and absence of Buy signal in column 1 and 3 define bearish three-consecutive column setup.

Any price setup that one comes across can be designed if it can be clearly defined. Take the Wolfe wave pattern for instance. Wolfe wave, which is named after Bill Wolfe and Brian Wolfe, is a five-wave pattern where the fourth wave enters into the territory of the first wave. It can be designed using P&F columns as shown below.

**Image 7.2.7: Bullish Wolfe Wave**

![](./images/image-986.png)

**Image 7.2.8: Bearish Wolfe Wave**

![](./images/image-987.png)

It doesn't capture all Wolfe waves and they are not valid at all times. It is difficult to define such type of pattern completely, but it can help one to get the list of probable candidates to verify it with pattern rules. I borrowed this knowledge from Wolfe waves and designed P&F WW formation. If you apply your mind, a Wolfe wave formation is nothing but a variation of bullish pattern reversed and bearish pattern reversed.

Let me give you some homework. See harmonic patterns in the image shown below.

**Image 7.2.9: Harmonic patterns**

![](./images/image-988.png)

Can this be designed on P&F? Harmonic patters are reversal formations and can complement a price-following technique like P&F. The key is to view them on higher box-value charts such as slot 3 or 4 using the High–Low plotting method.

They are not exactly Harmonic or Wolfe wave patterns and purpose of showing them is to demonstrate the possibilities of designing any kind of price structures. However, trades can be initiated based on P&F patterns when a Wolfe waves or Harmonic patterns are identified in the usual candlestick or bar charts. They tend to complement each other.

The possibilities are infinite. Any price behavior that one observes, or imagines can be designed, tested and scanned. Another advantage is that you spend time thinking about your observations so that you can design them and make it objective to the most possible extent. Celebrate the power of your imagination.

###### **Summary**

- P&F has given us opportunity to distribute price moves into boxes, which can be measured, defined and designed.
- Any observation can be made objective using P&F.

[Previous](../matrix-and-systems/index.md)

[Next](../pattern-counter-multiple-time-frame-analysis/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_ovjyfx.jpg)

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