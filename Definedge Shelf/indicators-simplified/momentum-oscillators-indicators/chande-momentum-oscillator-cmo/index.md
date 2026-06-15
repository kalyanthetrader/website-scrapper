[Skip to content](index.md)

[Back to index](https://www.google.com/)

### Indicators Simplified

- [Index(0)](../../../category/indicators-simplified/index-indicators-simplified/index.md)
- [Introduction(0)](../../../category/indicators-simplified/introduction-indicators-simplified/index.md)
- [Line indicators on chart(7)](../../../category/indicators-simplified/line-indicators-s-on-chart/index.md)
- [Momentum and Oscillators(16)](../../../category/indicators-simplified/momentum-oscillators-indicators/index.md)
- [Channel Indicators(3)](../../../category/indicators-simplified/channel-indicators-simplified/index.md)
- [Turtle and Darvas(2)](../../../category/indicators-simplified/turtle-method-darvas-box-simplified/index.md)
- [Q&A with Author(0)](../../../knowledge-section/index.md)

## Chande Momentum Oscillator (CMO)

by **PRASHANT SHAH** -

Understanding of indicator with ‘averaging’ and not with ‘averaging’!

![CMO](./images/0_CMO.png)

We discussed the RSI indicator in my previous thread.

You might have observed that RSI considers average gains and losses over last 14-days. It is a recommended parameter and widely followed.

Wilder’s averaging method is used for RSI which gives comparatively less weight to recent data. Formula for Wilder’s averaging method if you are plotting a 14-day average:

((Prev reading x (13)) + Current reading) / 14

A lot depends on the method of averaging here. If we calculate simple moving average instead of Wilder’s average, the reading will change. EMA or WMA will behave differently. The nature and behaviour of different averages is a separate discussion and I will discuss about that separately.

How about keeping the simple method of averaging in RSI instead of Wilder’s method and calculate the ratio? See below example:

![CMO](./images/1_CMO.png)

Simple average of gains is 15 (10 + 20 + 15 + 10 + 20 / 5)

Simple average of losses is 5 (5 + 10 + 2 + 3 + 5 / 5)

If I calculate the net of gains, it will come to 75% = (15 / (15+5))\*10

But practically, it is not that we will always have 5 gaining days and 5 losing days in the last 10 days.

For example, we might have 7 gaining days and 3 losing days during last 10 days. See the image.

![CMO](./images/2_CMO.png)

If we calculate the average of this:

Simple average of gains is 10.72 (5 + 5 + 5 + 20 + 10 + 10 + 20 / 7)

Simple average of losses is 8.33 (10 + 10 + 5 / 3)

Net gains are 56.25% (10.72 / (10.72 + 8.33))

Total of gains and losses in both examples are same but ratio is different because we are calculating the average of gains and losses.

So, it should be clear that the method of averaging has an impact on result.

Now, let us calculate the ‘Total’ instead of ‘Average’.

In first example:

Total of gains would be 75 (10 + 20 + 15 + 10 + 20)

Total of losses would be 25 (5 + 10 + 2 + 3 + 5)

Hence, Ratio would be 75% (75 / (75 + 25))

In second example:

Total of gains would be 75 (5 + 5 + 5 + 20 + 10 + 10 + 20)

Total of losses would be 25 (10 + 10 + 5)

Ratio would be 75% (75 / (75 + 25))

Calculating sum instead of average would keep the ratio same. Point is – method of averaging will not have impact on numbers in this case.

Tushar Chande developed an indicator called Chande Momentum Oscillator (CMO) which calculates the ‘total’ of gains and losses instead of the ‘average’.

Like RSI, CMO is also a momentum indicator but it calculates sum instead of average. Also, his method of plotting the CMO line is bit different and interesting.

In above example, total gains are 75 points and losses are 25 points.  But what are the net gains? 50 points (75 – 25). That captures the trend. Uper-niche karke ye mila hai.

This way, Net of gains and losses are calculated for CMO. Gains minus losses captures the trend. If the number is positive, the trend is bullish. If number is negative, the trend then is bearish.

So,

If gains are 100 points and losses are 50 points Net result is 50 points (Net gain, bullish).

If gains are 50 points and losses are 100 points Net result is -50 points (Net loss, bearish).

How about if we calculate the total of gains and losses? In above example: total of gains is 75 points and total of losses is 25 points. Total of both is 100 points. Can we call it volatility?

For me, yes. But that is not important. Understanding the calculation is more important.

If we divide net reading by volatility – we get CMO line on the chart.

If we divide trend by volatility explained above, we get to know the strength of bulls or bears.

So,

In above example, n

Net reading is 50 (75 – 25) and volatility is 100 (75 + 25) :  CMO is 50%. (50 / 100).

![CMO](./images/3_CMO.png)

If net reading is -50, volatility is 100:  CMO would be -50%.

Got it?

So, in that case this indicator will move between +100 to -100. If reading is 100% it means all bars have recorded gains. If the net reading is -100% it means all bars were negative. Above zero would mean net bullish reading divided by volatility is positive. Below zero would mean net bearish reading divided by volatility is negative.

Have a look at below Bar chart. 10 period CMO is plotted on it with 5-period average of CMO line. Observe 10-bars of both boxes. See the bullish and bearish bars and check the calculation.

![CMO](./images/4_CMO.png)

The RSI below 50 would mean CMO would be below 0. This indicator does not calculate the average hence it is more aggressive in nature.

Plot both indicators for the same period and observe the behaviour. You will understand how averaging or totalling plays role in plotting of indicators.

![CMO](./images/5_CMO.png)

Is this better than RSI or other momentum indicators? That is not the point. Instead of asking it to others – spend some time on calculation of indicators and then decide.

Now if I tell you that Nifty has gained by 386.1 points over last 10 days and total of gains & losses over this period is 1135.20 points. Can you tell me 10-day CMO reading? Check your answer on the terminal. If you are right, the purpose of this post is served.

Obviously, one cannot use all the indicators. But knowing them well and spending some time understanding the logic can help you understand the behaviour of different indicators and it can help in designing systems.

When you compare two indicators – the one turned bearish right at top and another did later. Do you conclude that the first indicator is good? It gives signal early – you are wrong in that case. You need to spend time in what made it turn early, there would be a cost for it. Another which turned late might have gains associated with it.

[Previous](../../line-indicators-s-on-chart/ichimoku-indicator/index.md)

[Next](../../channel-indicators-simplified/donchian-channels/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_2ctbjy.jpg)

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
- [Pullback & Disparity](../pullback-disparity/index.md)
- [Alligator indicator](../../line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../rdx-indicator/index.md)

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