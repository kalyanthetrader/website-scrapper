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

## DIP Strategy

by **PRASHANT SHAH** -

We discussed about Disparity index method of identifying stocks in pullback trend in the last newsletter. I also explained how to create scanners using it.

How about adding a condition for confirmation to the pullback pattern. For example, looking for column of

‘X’ after pullback.

Below is a condition for the strategy.

**Bullish Disparity Index Pullback X strategy:**

- Disparity index above -1% at 1
- Disparity index below 1% at 1
- Not Double top buy at 0
- Expression: 1 and 2 and 3

Not double-top buy pattern on current column ensures price has turned to column of X.

Let’s explore the concept further. Using Disparity index indicator, we are trying to identify stocks in the

correction.

![](./images/DIP_0.png)

It would be a sensible idea to buy stocks on pullback when their higher timeframe trend is bullish and strong.

![](./images/DIP_1.png)

Let’s call it DIP (Disparity Index Pullback) pattern.

A simple criterion for strong and bullish uptrend could be: Price above moving average on higher box- values.

Objective rules for DIP pattern could be:

1 – Bullish Disparity Index Pullback X Strategy on 0.25% box-value

2 – Price above moving average on 1% box-value

3 – Price above moving average on 2% box-value

4 – Price above moving average on 3% box-value

We can define above conditions in the scanner. It will show us the list of stocks in DIP pattern.

To run above conditions on one scanner in TradePoint,

Go to -> Matrix ->Multi-timeframe Systems -> P&F Multi-timeframe System Matrix.

![](./images/DIP_2.png)

Select conditions for different box-values as per strategy discussed above.

![](./images/DIP_3.png)

Scoring method: When a scrip qualifies the condition defined on a box-value, score is 1. Else it is 0. When total score is 4, the scrip is qualified for conditions defined on multiple-box values.

In above scanner, stocks having score 4 are Bullish DIP pattern stocks.

The pattern is applicable on all charting types. We discussed about it on Renko chart during last week. Can you try creating similar scanner on Renko charts as well? Vice versa is applicable for Bearish DIP pattern.

The rules defined for the conditions are carefully designed to keep it very simple. One who knows even basics of P&F and Moving average will be able to understand the rules and logic behind the system. The scanner discussed above can help you easily find strong trending stocks trading in a pullback area.

[Previous](../fast-strategy/index.md)

[Next](../a-method-of-trading-long-important-support-resistance-levels/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_jk10x4.jpg)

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