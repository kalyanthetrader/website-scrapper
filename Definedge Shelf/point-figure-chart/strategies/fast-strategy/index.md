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

## FAST Strategy

by **PRASHANT SHAH** -

##### **A FAST**

FAST is a strategy for intraday trading in stocks.

Stock selection, entry and exit levels are clearly defined in FAST strategy. There are two important points in this strategy:

1. Anchor column
2. Stock that is in news

Being in news, there is more volume and attention to the stock. Anchor column is a price confirmation.

Reason for these rules is: Many of times we get price action in charts, but they lack the attention which is not very useful for intraday or a short-term trader. At times, stocks in news lacks the price confirmation or action and we end up trading them without any benefit.

**Can we develop scanners for FAST?**

Actually, No. Because you can’t scan for stocks in news. Your friends will tell you that.

But you can run a scanner for Anchor column and check if stock is in momentum. Normally, stocks with significant gap-up or gap-down will have some news. Anchor column is a parameter to know whether that news is significant.

**How about an idea of trading FAST strategy whether stock is in news or not?**

This is fine. If there is an anchor column, there must be some news and we will trade follow-through instead of searching for news. We will ensure stop-loss is affordable and placed in the system.

But technically, this will be Anchor column Follow-through strategy. Super Pattern, ABC, T20 etc are basically Anchor column follow-thought strategy. Even if you don’t know them, you can learn method explained in FAST strategy and develop a scanner for it. Let’s call it A FAST.

P&F and Renko chart methods are objective in nature, if you want to develop scanners on them – draw the pattern you are looking for on a piece of paper.

See below image – Will you want to buy this for Anchor column follow-through?

![](./images/COCCP_3.png)

It is a double-top buy followed after Anchor column and box-price is above moving average. So, it qualifies for A FAST.

To know breakout level in advance, you can look for stocks in column of ‘X’ but yet to trigger a double-top buy.

Check below image.

![](./images/COCCP_4.png)

You can define column number for any query in TradePoint System Builder. Numbering starts from recent column to the left. Column number of recent column is 0, previous column is 1 and so on.

So in above image, Condition is ‘Not double top buy’ on column number 0. And Anchor column on column number 2. You can also define the stop-loss. If you want stop-loss of not more than 8 boxes, put condition as ‘Number of boxes not more than 6’ on column number 1.

But with this condition, you will miss on the stock that immediately turns to column of ‘X’ and triggers double-top buy signal. If you want to trade only upon double-top buy, then condition on column 0 should be ‘Double top buy’.

Anchor column Follow-through can be triggered on subsequent columns also. You can run above scanner and keep a track of instruments as long as they are above the moving average.

Check below image.

![](./images/COCCP_5.png)

Even above pattern qualifies for Anchor column follow-through. There is no limit for number of columns for follow-through and it is difficult to define Anchor column follow-though in system builder because of that. But our attempt is to make it objective as far as possible so that we can run the scanner and get the list of stocks to analyse.

Below are the conditions for above scenario:

1. Not Double top buy on column number 0
2. Box above moving average (10-column SMA) on column number 0
3. Not more than 8 boxes on column number 1
4. Not double top buy on 2
5. Anchor column on 4

We can build scanner with above conditions and track the stocks. It is possible that double-top buy signal is generated in subsequent columns and it is valid as long as stock is above bottom of Anchor column and moving average.

I assume stop-loss of not more than 10-boxes, so I have put condition as ‘Number of boxes not more than 8’ on column number 1. You can select what initial risk you are comfortable with.

Condition number 4 can be removed from above list if you are also looking for stocks giving opportunity to re-enter.

We can go further:

![](./images/COCCP_6.png)

Even above image qualifies for it.

![](./images/COCCP_7.png)

Below are the conditions to define above scenario:

1. Not Double top buy on column number 0 (You can select Double top buy)
2. Number of boxes less than 8 on column number 1 (You can define your risk parameter)
3. Box above MA on column number 0
4. Anchor column on column number 2
5. Anchor column on column number 4
6. Anchor column on column number 6

**How to define that in system builder:**

Go to TradePoint -> Backtesting -> Sytem Builder –> P&F -> Add

![](./images/COCCP_8.jpg)

![](./images/COCCP_9.jpg)

**Can you give it as a ready-made system in TradePoint?**

We will. But, designing patterns this way will give you more ideas to play around it. You can change box- value requirement, you can define whether you want to scan up to 6th column or you are fine up to four columns, you can define your risk parameter etc. These things will help you to gain more conviction in trading.

Some tips on FAST strategy:

- It is a momentum strategy, if you see a trend or sudden gap-up / gap-down in Index – Go FAST.
- If you see a momentum in a particular sector or group of stocks – Go FAST in them.
- If you see sudden news in a particular sector or a stock – Go FAST in that.
- When you see most of the traders are shocked due to a news or a price action – Go FAST.
- When you see a lack of momentum in market – Go slow in you FAST strategy. Trade less or be a lazy trader on that day.
- If you get a FAST trade in index – don’t miss that.
- Please follow number of maximum loss rule or initial risk explained in the video. There can be a bad day, but those rules will help you to handle them. Overall, these strategy can have a positive expectancy.

[Previous](../boost-a-multi-timeframe-trading-system/index.md)

[Next](../dip-strategy/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_axu79q.jpg)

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

![PRASAD UDGIRKAR](./images/img_llakda.jpg)

Member

PRASAD UDGIRKAR

2 years ago

????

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