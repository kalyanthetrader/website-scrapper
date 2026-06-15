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

## High IV Option Strategies

by **PRASHANT SHAH** -

**High IV strategies**

**Short Put**

Below is a chart of Nifty along with IV.

![](./images/image-184.png)

During March 2022, the IV percentile was high but the IV was also rising. IV started falling on 8th March 2022 as shown above when IV percentile was more than 70. That’s a high VIX scenario when IVs have started moving down.

A simple short put could be a decent strategy during such times. Recommended Delta for shorting the put is -30% strike price.

The following is the option chain from Opstra on the same day.

![](./images/image-185.png)

15500 is a -30 Delta strike price. Below is a payoff graph when we sell that option.

![](./images/image-186.png)The breakeven price is 15257. Below are the Greek values in rupees for above strategy:![](./images/image-187.png)

Lot size is 50 hence the Delta of 30 becomes 15 in rupees. We have 30% exposure to the underlying assets and our strategy is bullish. Theta is positive for the option because we have shorted the option. Vega is negative for this strategy.

The strategy will benefit if volatility reduces and the price doesn’t move below the breakeven level. The strategy will suffer if volatility increases. In other words, you get a benefit if the market remains neutral or bullish.

So, your view should be neutral to bullish for this strategy. Charts and price patterns as well as support and resistance can also be helpful for determining the view. If the view is bearish on volatility and bullish on market direction, then this strategy is doable. We will discuss chart-based setups in detail.

**Short** **Call**

Below is a chart of Nifty along with IV.

![](./images/image-188.png)

During February 2022, the IV percentile was high but the IV was also rising. IV started falling in the first week of February 2022, as shown above when IV percentile was more than 66. That’s a high VIX scenario when IVs have started moving down. There was a bearish candlestick pattern.

A simple short Call could be executed during such times. The recommended delta for shorting the call is 30%.

See below the Opstra option chain during that period.

![](./images/image-189.png)

18100 is near 30 delta and a round strike price. Below is a payoff graph when we sell that option.

![](./images/image-190.png)

18247 becomes breakeven for the strategy. You can also see total Greeks below the payoff graph.

Below are the Greek values in rupees for above strategy:

![](./images/image-191.png)

Delta is negative, therefore we have ~30% bearish exposure to the underlying. Theta is positive for the option because we have shorted it. Vega is negative for this strategy.

The strategy will benefit if volatility reduces and the price doesn’t move above the breakeven level. The strategy will suffer if volatility increases. In other words, you get a benefit if the market remains neutral or bearish.

Knowledge of technical analysis can help to form a view. When the view of volatility and market direction is bearish, this strategy is recommended.

**Short Straddle**

Below is a chart of Nifty along with IV.

![](./images/image-192.png)

During February 2021, the IV percentile was high but the IV was also rising. IV started falling in the second week of February 2021, as shown above when the IV percentile was more than 56 during that time. So, the IV percentile was high and IV started falling down. Even though the price was bullish, there were some narrow range candles, indicating the possibility of a sideways trend.

In this instance, a short straddle strategy would make sense due to the high extrinsic values of ATM strike prices during the early period of expiration and the high IVs.

Nifty was trading near 15100. Below is a payoff graph for the 15100 ATM strike price short straddle strategy.

![](./images/image-193.png)

Below are the Greek values in rupee terms for the above strategy:

![](./images/image-194.png)

Delta is neutral because we have shorted ATM Call (50 Delta) and Put (-50 Delta). Hence, this is a delta neutral strategy. Theta is positive because we have shorted both options. Strategy will benefit by Rs. 1157/- each day, if other things remain the same. Gamma is negative since we have shorted both options. Vega is negative, so the strategy is short on volatility.

The strategy will benefit if volatility reduces and the price remains range bound. This strategy is recommended if your view is bearish on volatility and neutral on market direction.

If you are bullish on the market, you can sell the straddle of a few strikes above. It will increase the breakeven range on the higher side but you will have to compromise on the lower range. Same way, if your market view is bearish, you can sell the straddle of a few strikes below.

**Short strangle**

We could also sell strangle instead of straddle in the above scenario since we are expecting a sideways price trend and volatility is high.

For shorting strangles, strike prices near 30 delta or lower are recommended.

Below is an Opstra option chain.

Nifty was near 15100 and it was just the beginning of the second week of February expiry.

15450 Call strike price had a delta of 30.

![](./images/image-195.png)

14700 Put strike price had a delta of -30.

![](./images/image-196.png)

So, Delta suggests shorting OTM 15450 Call and OTM 14700 Put strike price.

The width of tent increased.

![](./images/image-197.png)

Below are the Greek values for above short strangle strategy in rupee terms:

![](./images/image-198.png)

Delta is neutral because we have shorted equal delta OTM options. Hence, this is a delta neutral strategy. Theta is positive because we have shorted both options. Strategy will benefit by Rs. 1050/- each day, if other things remain the same. Gamma is negative since we have shorted both options. Vega is negative, so the strategy is short on volatility.

The strategy will benefit if volatility reduces and price remains range bound. Like straddle, short strangle is recommended if your view is bearish on volatility and neutral on market direction.

Straddles and strangles should be closed before the last week of expiry to avoid the Gamma risk.

**Credit spreads**

Credit spreads are ideal under high IV conditions.

Credit spreads are less directional compared to Debit spreads. They profit even when the underlying doesn’t move. They have a higher probability of profit (POP) than Debit Spreads.

Nifty trading near 17500 in April 2022. We sell 17000 strike price ITM Call at 70% delta. We buy 18000 OTM Call at 30% delta.

![](./images/image-199.png)

Below is a positional Greek table for the strategy.

![](./images/image-200.png)

Delta is negative, so the strategy has bearish exposure. Theta is slightly positive. Gamma is neutral. Vega is positive which shows the strategy will benefit if volatility increases.

Below is an example of a credit put spread.

Nifty traded near 17500 in April 2022. We sell 18000 strike price ITM Put at 70% delta. We buy 17000 OTM Put at 30% delta.

![](./images/image-201.png)

Below is a Greek value table for the strategy

![](./images/image-202.png)

Delta is positive, therefore the strategy has bullish exposure. Theta is slightly negative. Gamma is neutral. Vega is slightly negative.

While the Bull Call spread (debit) and Bull Put spread (credit) have the same profile, their structures differ. In the long run, credit spreads seem to have a higher hit rate.

The width between options legs should be around 30 Delta for spreads. Credit spreads have low delta and therefore, low directional exposure. Profits will be generated slowly if the price moves in your direction.

**Ratio** **Spreads**

Ratio spreads are a variation of vertical spreads.

When there is a situation like volatility skew, where OTM options are relatively more expensive compared to ATM options, then ratio spreads are executable. Buying cheaper near-the-money options and selling expensive OTM options would make sense in that case. The strategy will benefit if volatility normalises.

Below is an example of a Put ratio spread.

![](./images/image-203.png)

One lot of 13500 PE strike price was bought for the month of December 2020 and two lots of 13200 PE options were sold for the same expiry.

Below is a Greek table.

![](./images/image-204.png)

Delta is a little positive. The strategy has a positive theta since we have sold two lots of OTM options. It will benefit from the passage of time. Gamma is negative since we have sold a greater number of options. The strategy is short in volatility.

Since the strategy has negative Vega, it will benefit when volatility drops.

Theta decay and drop in volatility with time will increase the value of the ratio spread by increasing the directionality of the trade. With that, Delta of Put Ratio Spreads decreases while that of Call Ratio Spreads increases. It is a short volatility, theta decay and directional strategy.

This strategy is more effective when the view is bearish on volatility. When we expect implied volatility to decline. Consolidation or a small correction in the underlying are favorable scenarios for this strategy.

You can apply this strategy when you come across an instrument in a strong trend and you expect a mild correction or a possibility of a pullback. It's a little contra trend view.

**Iron Fly**

Iron Fly is short straddle hedged with OTM long strangle. Essentially, it is a risk-defined strategy with limited profit potential, up to the amount collected as net credit by selling put and call spreads.

As part of the bull put spread, it is recommended to sell -50 Delta put option & buy -16 Delta put option as wings. It will result in a width of approximately 900 points in Nifty. In the bear call spread, selling +50 Delta call is recommended. To maintain the symmetry of Iron Fly, we should buy call option of the same width as put spreads.

Below is an example.

![](./images/image-205.png)

50 Delta is 15800. Nifty is trading near 15800.

We sell ATM straddle by selling one 15800 ATM Call option and selling one 15800 ATM Put option.

Now, we check for the -16 Delta strike price for Put.

![](./images/image-206.png)

It is 14900 strike price for Put. So, we buy 14900 strike price OTM Put.

The difference would be 900 points (15800 – 14900).

An equal distance strike price of the call should be bought to maintain symmetry.

15800 + 900 = 16700

We will purchase the 16700 strike price Call option.

It is very easy to select strike prices from the option chain available on Opstra and trade directly from there.

Therefore, we shorted the 15800 ATM straddle. And for protection, we bought one 16700 OTM call option and buy one 14900 OTM put option. This would be a long strangle.

Below is a payoff chart.

![](./images/image-207.png)

As a result of the delta rules for selecting the strike price, the strategy becomes more sensible. Wings are no longer dependent on the judgement of the trader. Greeks are very useful from this perspective. They are very useful when it comes to adjusting options strategies.

Below is a positional Greeks of the strategy.

![](./images/image-208.png)

It is a delta neutral and non-directional strategy. Theta is positive because of an at-the-money short straddle. Gamma is neutral and Vega is negative.

Iron fly is an income strategy that benefits from the passage of time because of theta decay.

The strategy benefits when the underlying movement is stable or sideways. A strategy will suffer if the underlying makes large and fast moves and if IV increases. Gamma risk can be avoided by exiting the strategy before expiry week.

**Iron Condor**

The Iron Condor is the same as the Iron Fly. The only difference is that we sell near money strangles instead of straddles in the case of Iron Condor and hedge it with OTM long strangles.

In the bear call spread, selling +20 Delta call & buying +10 Delta Call as the wing is recommended for the Iron condor. It will make width of approximately 300 points in Nifty. In the bull put spread, selling -20 Delta Put is recommended. To maintain the symmetry of Iron Condor, we should buy put options with the same width as call options.

See the below example.

Nifty is trading near 15800.

20 Delta Call strike price is option chain is 16400. 20 would breach at 16450 but we take round strike price because they are more liquid.

-20 delta strike price is at 15000 Put.

![](./images/image-209.png)

So, we short one lot OTM 16400 Call strike price and one lot OTM 15000 Put strike price.

This becomes a short strangle.

It is very easy to select strike prices from the option chain available on Opstra and trade directly from there.

To hedge the strategy, we buy 10 delta wings. Let's look at the 10 delta call strike price in the option chain.

![](./images/image-210.png)

The 16700 call strike price has a 10 delta. We buy it for protection.

The width of an Iron Condor should be symmetrical. The difference between the call strike price shorted and the call strike price bought is 300 points (16700 – 16400).

A second wing should also have 300 points. Hence, we buy puts with an OTM strike price of 14700 (15000 – 300).

Below is a payoff graph.

![](./images/image-211.png)

Knowledge of delta rules and their application to strike price selection is very helpful. The delta rules are suggested by us based on experience; you can have your own rules for it.

Below is a Greek table for the strategy.

![](./images/image-212.png)

Like Iron Fly, Delta and Gamma are neutral for this strategy. It is a delta neutral and non-directional strategy. Theta is positive and Vega is negative.

Iron condor is also an income strategy that benefits from the passage of time because of theta decay.

The strategy benefits when the underlying movement is stable or sideways. The strategy will suffer when underlying makes large and fast move and if IV increases. Strategy should be exited before the expiry week to avoid Gamma risk.

Deciding on wings is a crucial part of these strategies. People have different approaches. Some traders do it based on the premium percentage amount or distance between strike prices. Any approach is fine as long as you stick with the rules and process.

Remember, high IV strategies will not be easy to manage if IV continues to increase. Hence, the above strategy will prove more rewarding if your view on volatility is bearish.

[Previous](../revisiting-the-strategies/index.md)

[Next](../low-iv-strategies/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_qq8ljn.jpg)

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