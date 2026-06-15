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

## Other Methods of Plotting

by **PRASHANT SHAH** -

###### **ATR-Based Box-Values**

We discussed Average True Range (ATR) in the chapter on indicators. There is a method of plotting P&F charts using the ATR values. With this approach, Average True Range of any instrument is calculated on bar charts, and a P&F chart is plotted with that ATR-based box-value. For ATR, 14 is a popular parameter. For example, suppose the 14-day ATR of Nifty is 50, then the ATR-based P&F chart of Nifty will be plotted with a 50-point absolute box-value. ATR is a volatility-based indicator. Hence, this way, box-value of the chart is based on the current volatility of the instrument. It is, however, better to plot percentage ATR when this method is followed. Meaning, in the above example, if price of Nifty is 5000, then 1% log box-value chart (ATR value of 50 divided by current price of 5000) can be used to plot instead of 50-point absolute box-value, so that past P&F patterns become relevant for the analysis.

All the methods and analyses discussed in the book are applicable on charts plotted using ATR values as well. The method is fine if one wants to scan for the P&F pattern and trade it using other techniques. There is an issue if one wants to trade P&F chart with ATR value on consistent basis. When ATR value changes, the chart itself will change. So the pattern that was visible in a chart earlier might just vanish because of the change in the box-size. Hence, it is difficult to trade ATR- based charts on a consistent basis.

Point & Figure charts are plotted using one price only. We have discussed the methods of plotting using closing price or High–Low prices. The other methods of plotting P&F charts are explained below.

**Low–High Method**

Method of plotting this kind of charts is explained by Jeremy du Plessis in his book _The Definite Guide of Point & Figure_. In case of High–Low method of plotting, preference is given to continuous plotting, meaning that if high price is qualified for marking new box in a column of 'X', low price for that day will be ignored and vice versa for column of 'O'.

But with Low–High method of plotting, the preference is given to reversal. In the column of 'X', low price will be checked first to ensure if it qualifies for a reversal. If yes, then high price will be ignored and the reversal will be plotted. If reversal is not marked then high price will be checked for the qualification of a continuation box. Same way, in the column of 'O', high price will be seen first to check if price has qualified for recording a reversal and column will turn to 'X' if it has. If not, the low price will be checked for plotting of the continuation box.

The logic here is just the reverse of that used in High–Low charts. However, issue of which price occurred first persists. There is not much difference between charts plotted with High–Low or Low– High method, particularly when higher box-values are used. All techniques applicable to High–Low charts are also applicable to Low–High charts.

###### **HLC method**

This is a technique of plotting P&F chart using high or low price but validating them with closing price. Rules of plotting them are explained below.

On High–Low charts:

###### If last column is of 'X'

- If close is meeting the requirement to plot new 'X', consider high price for plotting.
- If close is not meeting the requirement to plot new 'X', don't plot 'X' and check low price.
- If close is qualifying the column reversal requirement, consider low price for plotting 'O'.
- If close is not qualifying for column reversal requirement, plot nothing.

###### If last column is of 'O'

- If close is meeting the requirement to plot new 'O', consider low price for plotting.
- If close is not meeting the requirement to plot new 'O', don't plot 'O' and check high price.
- If close is qualifying the column reversal requirement, consider high price for plotting 'X'.
- If close is not qualifying for column reversal requirement, plot nothing.

In brief, if high price is meeting the requirement to plot new 'X' but did not sustain till closing, then it will not get plotted. And if low price of column reversal requirement is met but did not sustain till closing, then plotting will not happen.

Sustenance till closing is the key element in this method. It is a nice combination of High–Low and closing method.

There is another method that considers OHLC prices and allows plotting of P&F charts with two prices. P&F charts can be plotted with typical price (High + Low + Close) as well, it is good for exploring the analysis but difficult to take trades based on it. A P&F chart of open instead of close can also be experimented. There may be other methods as well, but all of them come with their pros and cons. One may wish to plot charts using any of them, but understand the method before doing it. Not a single chart in the book is plotted with other than traditional methods, to avoid complications. It is not that one method will generate more profitability than others; it is the understanding of their nature and method of trading them that will lead to success. The key is to keep things simple.

We discussed the implications of different box-sizes using the 3-box reversal method. In the next section, we will look at the charts plotted with different reversal values.

###### **Gaps**

Many analysts and experts believe that non-displaying of gaps is a distinct disadvantage of P&F charts. I fail to understand this logic. Gaps are in any case irrelevant for the intraday trader. For positional traders or investors, the issue of gaps is prevalent while using traditional time-based charts too. We can't really do much about it and we don't know about their occurrence beforehand. Gaps occurring in favor of the trading position will be most welcome. The trade must be exited immediately if there is a gap occurring against the current trading position. If it is about analyzing gaps, then we have got usual charts to do that better, we don't need P&F for that. It doesn't display gaps, which I think should be fine.

###### **Summary**

- ATR-based charts can be helpful if one just wants to scan the stocks for patterns.
- Log box-value charts are far more dynamic and relevant for advanced P&F analysis.
- Low–High, HLC, OHLC, etc., are other methods of plotting P&F charts.
- Understanding of what is being used is more important. Traditional P&F methods of plotting are simple yet powerful.

[Previous](../time-interval-charts/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_dobk8k.jpg)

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