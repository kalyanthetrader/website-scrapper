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

## Keltner Channel

by **PRASHANT SHAH** -

Chester W. Keltner (1909-1998) was a Chicago grain trader. He worked with successful traders who back-tested trading systems. He talked about Ten-Day Moving average trading rule in his book How to Make Money in Commodities in 1960.

He did not claim that he invented the strategy so origin of this idea is uncertain. But people started referring it as Keltner channel after the book. There are two versions of Keltner channel. First is explained by Keltner in his book, and the other one is a modified version.

I will use 10-day period to explain the indicator. It can be calculated using any other period.

**First format:** There are three parts of Keltner channel explained by Keltner in his book:

1. ATP
2. Range
3. Channel

**ATP:** ATP is Average Typical price. Keltner calculated bands on Typical price instead of closing or High, Low price.

Typical price = (High + Low + Close) / 3

![RD](./images/1A_Keltner_TP.png)

Average of Typical price of last 10 days is Average Typical Price (ATP). ATP is a Middle band of the indicator.

Range of any candle is a difference between the High and Low price.

![BB](./images/1B_Keltner_Range.png)

We can calculate average of last 10 bar’s range.

**Channel:**

Eg,

- 10-bar ATP of Nifty is 11000
- 10-bar Average range of Nifty is 100 points

Upper band = 11100 (ATP + Average range)

Lower band = 10900 (ATP – Average range)

![BB](./images/1_Keltner.png)

Range is volatility. So, we can call them volatility bands.  The indicator was modified by Linda Raschke in 1980s.

Below are modifications:

1 – EMA instead of ATP

2 – ATR instead of Range

3 – ATR Multiplier range

EMA on closing price is calculated instead of Typical price. EMA gives more weightage to recent data. 10-day EMA is a middle band.

Average True Range (ATR) is a popular indicator devised by J. Welles Wilder.

True Range = Maximum of (Current High – Current Low, Current Low – Prev Close, Current High – Prev Close).

![BB](./images/2A_Keltner_ATR.png)

Calculate Average True range of last 10 bars. Multiply this value by ATR Multiplier to calculate the bands. Default ATR multiplier value is 2.

**Channel:**

Eg,

- 10-bar EMA of Nifty is 11000
- 10-bar ATR of Nifty is 100 points
- ATR Multiplier is 2

Upper band = 11200 (EMA + (ATR \* Multiplier))

Lower band = 10800 (EMA + (ATR \* Multiplier))

![BB](./images/2_Keltner.png)

Clear about both the versions of Keltner channel? Most of the software plot this new version of indicator as Keltner channel indicator. We plot both the versions in TradePoint.

ATR is a popular choice for stoploss placement. This indicator is calculated from the moving average and remember moving average smoothens trend. So, basically these Keltner channels are ATR bands. Bollinger band uses standard deviation, Keltner channel uses ATR. Both are volatility-based channel indicators.

You need to define three parameters in the indicator. Length of moving average, ATR period and ATR multiplier. 10 or 20 period moving average and 10-day ATR period is recommended It can be experimented as per the preference.

Now, let us dissect and understand more about the indicator.

Moving average is a basic indicator we plot on the chart to identify the trend. ATR is indicator that measures the volatility.

- Price > MA = Bullish
- Price < MA = Bearish
- Rising MA = Bullish
- Falling MA =Bearish
- Rising ATR = Volatile
- Falling ATR = Narrow range


Remember, Keltner channels are calculated using the middle band. We calculate middle band first in this case. So, rising channel mean EMA is rising (uptrend), and falling channel means EMA is falling (downtrend). ATR Multiplier decides the range or width of  bands.

![BB](./images/3_Keltner.png)

- When price is above middle band & both bands are rising = Price is above MA & it is rising
- When price is below middle band & both bands are falling = Price is below MA & it is falling
- Difference between bands is high = Volatility is high
- Difference between bands is low = Narrow range

In simple words, implement bullish strategies when price is above upper band and bands are expanding. And vice versa.

![BB](./images/4_Keltner.png)

Price closing above upper band is bullish because it shows volatility range breakout. This Band breakout strategy is useful but narrow bands when volatility is low and moving average is hovering around price can result in whipsaws. Behaviour of band changes as per the ATR multiplier used. I recommend strategy A when ATR multiplier is 1 and strategy B when ATR multiplier is 2 or more.

**Strategy A: When ATR Multiplier is 1.**

- Buy when price closes above upper band and follow the stop-loss of lower band.
- Sell when price closes below lower band and follow the stop-loss of upper band.

![BB](./images/5_Keltner.png)

**Strategy B: When ATR multiplier is 2 or more.**

- Buy when price closes above upper band and follow the stop-loss of middle band.
- Sell when price closes below lower band and follow the stop-loss of middle band.

![BB](./images/6_Keltner.png)

Strategy A is a SAR method. These are just to give idea about possibilities and explain the logic of indicator. Some other indicator can be used in combination with Keltner bands.

It is applicable on all types of charts and it can be traded with confirmation of price patterns as well – I personally like this type of setup. Continuation and reversal price patterns near band extremes are useful

![BB](./images/7_Keltner.png)

![Kel](./images/8_Keltner.png)

![kel](./images/9_Keltner.png)

![kel](./images/10_Keltner.png)

If you are following ATR, then you should explore this indicator. Experiment with parameters. Someone did that and indicator is modified. Logic of indicator remains same, volatility bands from average price. Formula was adapted to new possibilities.

[Previous](../bollinger-bands/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_a0ro8t.jpg)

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
- [Pullback & Disparity](../../momentum-oscillators-indicators/pullback-disparity/index.md)
- [Alligator indicator](../../line-indicators-s-on-chart/alligator-indicator/index.md)
- [RDX Indicator](../../momentum-oscillators-indicators/rdx-indicator/index.md)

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