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

## Pattern Counter & Multiple Time Frame Analysis

by **PRASHANT SHAH** -

This week, I wanted to discuss about the P&F Pattern Counter feature introduced in TradePoint recently. This is an interesting concept and can be used in multiple ways. I am still trying to experiment with this tool and am sharing my initial thoughts on it.

Feel free to share your ideas of how to use this tool more effectively. First up, let us understand how the scoring is done and how to interpret it.

Here is how you access this feature.

![Four things](./images/PC_0.png)

Let us proceed to the scoring logic now. Let us take the example of Page Industries for this case study. Featured below is the 3% chart of Page Industries.

![](./images/PC_1_png.jpg)

Look at the screener output based on 3% box size on Nifty 500 universe.

![](./images/PC_2.png)

If you notice, there are three major outputs or scores in the table which are Strength score, Range Score & Trend Ratio. Let us understand the scoring logic for these three outputs.

Remember that the calculation is done based on the last four columns in the chart.

###### **Strength Score Calculation:**

- Count the number of boxes in the last four columns
- As we are considering last four columns, there will be two columns of X and two columns of O
- Strength Score = (Total Number of Boxes in two columns of X) – (Total Number of Boxes in the two columns of O)
- In the Page Industries Chart, there are 5+3=8 boxes of X and 4+3=7 boxes of O
- Strength score = 8-7 = 1. This is what is captured in the table above
- If the Strength Score is a positive number, it means there are more number of X than O in the last four columns.
- If the Strength Score is negative number, it means there are more number of O than X in the last four columns.

###### **Range Score Calculation:**

- Range Score calculation is straightforward.
- Count the total number of boxes printed in the last four columns.
- In the Page Industries Example, the Range Score will be 3+3+4+5 = 15 which is captured in the above table.

###### **Trend Ratio Calculation**:

- Trend Ratio is calculated by dividing the strength score by range score.
- In the Page Industries example, Strength Score is 1 & Range Score is 15
- So, the Trend Ratio will be 1/15 = 6.67%

If you notice the scanner output, there is another useful column called Price Pattern. There are five possible types of Patterns which are listed below.

1. Bullish Breakout
2. Bullish Retracement
3. Bearish Breakout
4. Bearish Retracement
5. Consolidation

This is a wonderful concept and use your creativity to identify candidates based on your requirement. For instance, I wanted to identify candidates which are in a “consolidation” in the 3% box size and where the undertone is bullish.

I can filter out the Consolidation candidates from the scanner output column and focus on the ones where the Trend Ratio is high. The objective here is to identify consolidation candidates with a bullish undertone. I exported the scanner output to excel and filtered out Consolidation candidates and sorted the result in descending order of Trend Ratio. Here is the screenshot of the output.

![](./images/PC_3.png)

The candidates listed above are the ones where the Trend Ratio is above 50% and price is in a consolidation in the bigger box size, 3% in this case.

Let us consider Escorts as an example here. Have a look at the individual scores. The Strength Score is 18 suggesting that more boxes of X is printed in the last four columns compared to O. Trend Ratio is 56.25% indicating there is strong trend that more number of X is printed in relation to O which is again a bullish aspect. Price is in a consolidation and hence the breakout will provide an interesting opportunity to participate in the uptrend.

Let us examine the chart of Escorts in 3% box size.

![](./images/PC_4_png.jpg)

If you notice price is in a strong trend and there was a major breakout and anchor column followed by a shallow pull back in 3% box size. Things are looks undeniably bullish here.

Let us drill down and look at the lower time frame chart to assess the status. Here is the 0.25% chart for your reference.

![](./images/PC_5_png.jpg)

The smaller box size looks interesting in Escorts. There is failure of bearish patterns along with a potential bullish ABC pattern.

Hope I have kindled your interest about this wonderful new addition to the TradePoint software. Again, you can use this in a variety of ways and as I always say, your creativity is the only limiting factor here.

I will discuss more ways to use this tool in subsequent weeks.

Now, we shall focus on multi-time frame analysis using the Pattern Counter feature.

To begin with, I generated the Pattern Counter output in 3% box size and 0.25% box size and exported these data to excel spreadsheet.

This is the sequence of steps followed to short list interesting candidates in 0.25% box size.

- Filter the stocks where the Price Pattern is Bullish Breakout in 3% box size and sort them in the descending order of the Trend Ratio
- Import the Price Pattern & Trend Ratio of these stocks in 0.25% box size. Focus on candidates where Price Pattern is either Bullish Retracement or Consolidation in 0.25% box size. Again, the focus here is stocks with a high Trend Ratio.

Here is the snapshot of the top few candidates from the consolidated table.

![Four things](./images/PCOUNTER_01.jpg)

Let us understand the logic of the above exercise. The objective here is to focus on those stocks that have triggered a breakout in the 3% box size and where the Trend Ratio is high. This combination will help us focus on high momentum bullish stocks in the bigger time frame.

Once this list is filtered out, we are drilling down to the smaller box size to identify potential trade opportunities. To achieve this, we are focusing on those stocks where the Price Pattern is either Consolidation or Bullish Retracement.

I also want a high Trend Ratio in 0.25% box size so that we focus on bullish stocks that are either consolidating or witnessing a shallow pull back in the 0.25% box size. Hence, I used a filter of 40% and above for the candidates in 0.25% box size.

You can now do further analysis and incorporate relative strength study if you wish short list candidates for trading. Let us look at Adani Enterprises. Have a look at the chart in 0.25% box featured below.

![](./images/PCOUNTER_02.jpg)

A series of bullish anchor columns is visible in the chart indicating bullishness. A bullish ABC pattern was completed recently. Price is in a retracement now and a close above 410 would trigger a double top buy with an affordable stop loss.

Let us also quickly look at Granules which is the second stock from the list. Here is the 0.25% box size chart. If you notice, there was a big breakout from a trading range and this breakout happened via a bullish anchor column. The price is in a retracement now. A close above 419 would trigger a DTB.

![](./images/PCOUNTER_03.jpg)

What I have detailed is just one of the ways to short list candidates using Pattern Counter and multi time frame analysis. You can obviously chalk out a plan that suits your trading style. You can also use the same logic to short list weak candidates for shorting opportunities.

You can also play around with different box sizes based on your time frame. For example, how about doing the same exercise on 5% and 1% box sizes for bigger and smaller time frames.

Think about it and you will understand the power of this wonderful new feature added in TradePoint.

This is a continuation to the previous week’s article on Pattern Counter feature that was recently introduced in TradePoint. If you have not read last week’s article, I strongly recommend reading it first. The basics of the Pattern Counter feature including the scoring logic was explained last week. Hence, it is essential to begin from last week’s article.

If you recall, I had discussed about the scenario where we could use the Pattern Counter to identify those candidates in a consolidation, but the undertone is bullish. This week, we shall discuss about identifying stocks where a breakout from a sideways consolidation has happened. The focus here is on consolidation and a breakout which has just been triggered.

How do we use the Pattern Counter feature to achieve this?

Before addressing the above question, let us understand a few scenarios and how the Strength & Range scores will behave under those scenarios. Have a look at the image below.

![](./images/PBS_-0.png)

In this article, we will focus on Scenario 1 featured above. We are looking for a breakout from a consolidation. Ask yourself what should be filters or conditions required to identify such candidates. I used a 3% box size to identify such candidates and we shall look at a few interesting names now. You can of course use the same logic to identify bearish candidates too or try this in other box sizes too.

Let us look at the scanner output of 3%-box size candidates where there has been a bullish breakout and after a consolidation. Remember, am not interested in super bullish breakout candidates.

![](./images/PBS_-1.png)

Let us take Tata Motors as a potential case study from the above table. Here is the 3% chart of Tata Motors.

![](./images/PBS_-2_png.jpg)

In the above chart, there is a breakout from a consolidation and the overall chart looks bullish with a series of strong columns of X. Let us shift the focus to 0.25% box size for more details.

![](./images/PBS_-3_png.jpg)

You may wonder why use the Pattern Counter feature and will a simple double top buy scanner or a multi column breakout scanner in 3% box size capture these candidates. The advantage with Pattern Counter feature is we can capture any pattern breakout using the Pattern Counter and the biggest advantage is that the single output table can help us identify variety of candidates.

I have outlined bullish consolidation candidates that could offer bullish opportunities last week. This week, the focus was on identifying candidates where the breakout has happened from a consolidation pattern. You can use this for other purposes too which we will discuss in forthcoming weeks.

![](./images/PBS_-4.png)

Before we wind up, here is a bonus tip.

If you are aware of P&F Performance Matrix scores, then the above table would make sense to you by now. And, because it is the start of a new Samvat, here is another tip before the conclude.

- XO Count Indicator in TradePoint captures the Range Score
- XO Zone Indicator in TradePoint captures the Strength Score

You can use the combination of these two indicators to identify range bound conditions and deploy appropriate strategy. This can also be used to avoid whips if you are a trend follower. Am not providing any further details and I encourage you to explore these tools.

[Previous](../system-design/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_sxvke9.jpg)

Label

{}\[+\]

![Meenalochani .](./images/3a6323f67b35f2f49627b060ab35cac6f542e0e5c001de0390b4e893f98510a7)

Label

{}\[+\]

2 Comments

Oldest

NewestMost Voted

Inline Feedbacks

View all comments

![KRISHNANKUTTY NALINI](./images/img_6s5bdc.jpg)

Member

KRISHNANKUTTY NALINI

2 years ago

Images not visible

0

Reply

![PRASHANT SHAH](./images/img_327w86.jpg)

Author

PRASHANT SHAH

2 years ago

Reply to
[KRISHNANKUTTY NALINI](index.md)

Hope they are visible now.

Regards,

Prashant

0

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