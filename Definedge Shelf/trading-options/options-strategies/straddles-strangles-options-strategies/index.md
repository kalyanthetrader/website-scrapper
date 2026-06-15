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

## Straddles & Strangles Options Strategies

by **PRASHANT SHAH** -

You must now have a clear understanding of the pros and cons of buying and selling options.

But they can complement each other. We can define strategies by trading them together.

When we buy options, we have to pay the premium. It’s a debit position. When we sell options, we receive the premium, it’s a credit position.

_When do we buy call?_

We buy calls when we are bullish. The risk is limited, but the profit potential is unlimited. The positions end up in a loss if the price doesn’t rise.

_When do we sell put?_

When we are bullish and feel that at least it will not go down. Profit potential is limited, but the risk is unlimited. You end up making money if the price of the underlying goes up or remains in a range.

_When do we buy put?_

When we are bearish. Risk is limited, profit is unlimited. We end up in a loss if the price doesn’t go down.

_When do we sell call?_

When we are bearish and feel that at least the price of the underlying will not move up. Profit is limited, risk is unlimited. You make profit if the price goes down or remains in a range.

The choice of strategy depends on our view. There are advantages and disadvantages of each. Why not to try and take advantage of each other by combining these strategies?

By using a combination of call and put, we can create interesting trading strategies.

We need to have a view on the market direction and its volatility to decide a strategy. There are non-directional strategies as well and there are some tools to analyse direction and volatility. We shall discuss that later.

**Straddle and Strangles**

Let’s assume you are not sure about the direction of the market, but you expect there will be a strong move either on the upside or downside.

You are not sure about the direction but your view is that there will be a movement in the market. Assume you have seen the market remaining sideways or in a bracket since many days and now you expect a breakout.

![Straddles & Strangles Strategies](./images/image-300.png)

You can trade a Straddle or strangle option strategy in this scenario.

We have learned that every strike price has a call option and a put option. If market moves, premium of one of them will increase and the other one will fall. How about buying both?

This is known as Long Straddle or strangle strategy. Let us understand what are straddles & Strangles.

**Straddle**

Buying the call and put option of the same strike price is known as a long straddle strategy.

We have already discussed in the previous chapter about the calculation of the breakeven level for buying call option and put option. The combination of both will provide us the breakeven levels for both sides of the strategy.

The payoff graph will change. It will be the addition of long call and long put strategies.

![Long Straddle Strategy](./images/image-301.png)

The sum of both payoffs will become like the one shown in the image below.

![Sum of Both Pay Off](./images/image-302.png)

The left leg is upward because reward is unlimited if price moves down. Right leg is upward because reward is unlimited if price moves up. If price doesn’t move, both the positions will lose hence the strategy will be in loss.

Let’s discuss it with an example.

For example, Nifty is trading at 15780. We can buy call and put option of Nifty 15800 strike price.

Click on straddle in the Opstra strategy builder page and the straddle positions will get added.

![Adding Straddle Option](./images/image-303.png)

The Call option premium is 291.65

The Put option premium is 307.30

See the below payoff graph.

![Long Straddle Pay Off Graph](./images/image-304.png)

The payoff graph for long-straddle captures the combination of buying Call and Put.

Total premium paid for this strategy is 598.95 (291.65 + 307.30)

Total amount paid ₹29948 (598.95 x 50)

The worst-case scenario for this strategy would be when the price remains in the range and both the options expire worthless. Hence, maximum loss would be ₹29948 for this strategy.

We need to know the range within which strategy will lose money.

Nifty strike price of straddle is 15800. Call option premium that we paid is 291.65. Hence, our breakeven for the Call option is 16091 (15800 + 291.65).

But Put option premium will also start eroding when Nifty is going up.

Therefore, we need to add total premium to the current price on both the sides to arrive at breakeven prices.

Breakeven price on the higher side: 16398 (15800 + 598)

Breakeven price on the lower side: 15202 (15800 - 598)

The strategy will start making money if price goes above 16398 or below 15202.

It is 1196 points range.

The total investment is the premiums you pay for buying the options. You can see the POP (probability of profit) in the above image, we will discuss about that later.

Long straddle needs a strong move in either direction to be profitable. This strategy is recommended when you expect a strong breakout. A tight consolidation when the market is in a very narrow range is an ideal scenario to implement this strategy because usually narrow ranges are followed by wide ranges - this is known as a range expansion. It is also applicable when there is a news or event like election results, where the outcome is uncertain, but usually options premiums are very high during such times. But you must need tools or confirmation for such assumptions, technical analysis is a decent tool for that.

Generally, straddles are bought for ATM strike-price. You can also do it for any other strike price.

We discussed about buying the call and put options of the same strike price, how about doing that for different strike prices? You can decide the strike price based on the premium and reduce the risk. This strategy is known as Strangles.

**Strangles**

Let’s discuss an example of the strangle strategy. Basically, in a strangle strategy, you buy or sell the call and put option of different strike prices.

Let us assume that Nifty is trading near 15838.

Let’s click on the strangle button in the Opstra platform and buy the call and put options of the OTM strikes so that premium that we need to pay is relatively lesser.

![Strangle Button Image](./images/image-305.png)

Strike price for CE is 16200 and the call option is traded at 141.15. Let us chose 15500 OTM strike price for PE which is traded at 161.65.

Below is the payoff graph for this strategy.

![Strangle Strategy Image](./images/image-306.png)

Total premium paid = 302.80 (141.15 + 161.65)

Max loss = 15140 (302.80 x 50)

Breakeven:

Strike price for Call Option is 16200. Total premium paid is 302.80.

Breakeven for higher price is 16502 (16200 + 302).

Strike price for Put Option is 15500. Total premium paid is 302.80.

Breakeven for higher price is 15198 (15500 - 302).

Software does all the calculation for you, but you must know the logic behind the calculation.

In above strategy, you will make money only when price moves above 16502 or falls below 15198.

It is 1304 points range. The characteristics of strangles are same as straddles. Buy it only when you expect the breakout. Adopt this strategy when there is a volatility squeeze and the range of breakeven is less.

**Selling Straddles and Strangles**

We discussed in the above examples that the range of Nifty is high. Whether the range is high or low depends on the average range of the market in a particular scenario. The price might easily move 100 – 200 points during strong trend or when there is a range expansion. But, in certain other environment, the price would hardly move 100 points, especially when there is a normal market situation, and price is confined within a range.

When you think that the market is moving in a wide range and it is unlikely to move beyond the range extremes, you can then sell straddles instead of buying it.

We can sell Call and Put Option of the same strike price instead of buying it. This is known as selling or writing straddles.

The payoff graph will be opposite of that of buying straddles.

It will be a sum of selling call and selling put.

![Write Put and Write Call Image](./images/image-307.png)

The addition of both looks like a tent. See the image below.

![A Formation of Tent](./images/image-308.png)

Let’s discuss with an example.

Let us assume that Nifty Futures is trading at 15848. We sell the straddle of 15850 strike price.

![Straddle Strike Price](./images/image-309.png)

The call option premium is 292.05, and the put option premium is 295.20.

We get the credit of 587.25 points or ₹29362.50/- (587.25 x 50).

Since we have written options, the premium received is the maximum benefit we will get in this strategy.

See the payoff graph featured below.

![Written Option Image](./images/image-310.png)

The risk is unlimited in this strategy. The strategy will lose if the price moves beyond a particular range.

The calculation for breakeven range for this strategy is as follows:

Higher side breakeven is strike price + total premium paid.

Lower side breakeven is strike price – total premium paid.

The higher side breakeven in our example would be 16437 (15850 + 587.25).

The lower side breakeven in above case would be 15263 (15850 - 587.25).

The margins that we have to pay is comparatively more because we are selling both the options. In this example, the margin we need to pay is ₹117238/- and the maximum profit is ₹29362/-. The max profit potential is ~25% in this case.

The strategy will be in profit if price remains between 16437 and 15263.

The percentage of profit we make depends on the closing price on expiry day.  If the price expires within the current range, the profit potential is high. See the below mentioned calculation.

The total premium collected was 587.25.

- If it expires at 16000, CE premium would be 150 and PE would be 0. Premium gain would be 437.25 (587.25 – 150). Net credit amount will be 21862.50 (50 x 437.25), returns on margin would be ~19%.
- If it expires at 15500, CE premium would be 0 and PE would be 350. Premium gain would be 237.25 (587.25 – 350). Net credit amount will be 11862.50 (50 x 237.25), returns on margin would be ~10%.
- If it expires at 15800, CE premium would be 0 and PE would be 50. Premium gain would be 537.25 (587.25 – 50). Net credit amount will be 26862.50 (50 x 437.25), returns on margin would be ~23%.

If it expires beyond this range, the strategy will be in loss and remember the potential loss is unlimited in this strategy.

We sold options of same strike price while shorting straddle. If we short the options of different strike price, it will be a strategy of selling or writing strangles.

Below is an example of selling a strangle.

Let us assume that Nifty is currently at 15841. Let’s sell the OTM CE option of strike price 16500 and OTM PE of strike price 15200.

![Selling Strangle Image](./images/image-311.png)

16500 CE is trading at 60.10 and 15200 PE is trading at 94.05. Premium is less since both are OTM options.

Total premium received is 154.15 (60.10 + 94.05).

Total premium amount received is 7707.50 (154.15 x 50).

Total margin required is ₹87951. Hence, maximum return potential on the margin deployed is 8.76% ((7707.50 / 87951) x 100).

Below is the payoff graph.

![Strangle Breakeven Image](./images/image-312.png)

The breakeven on higher side is:

CE strike price + total premium paid (16654 = 16500 + 154.15).

Breakeven for lower side is:

PE strike price – total premium paid (15046 = 15200 – 154.15).

The positions will be in profit if price remains between 16654 and 15046. The range is 1608 points. Range has increased because we selected OTM options. Though premium received and the return potential is comparatively less, the chances of this position turning profitable is relatively higher.

Shorting of straddle and strangle is favourable in the scenario when you think the price is confined to a wide range or when the price is too volatile or moved too much and there is a case for a range bound action. In normal circumstances, shorting strangles or straddles is a decent strategy if range width is favourable.

Basically, trading straddle and strangle is your view on the volatility. If you expect volatility to increase, buying straddle or strangle would be more profitable. If you expect volatility to reduce, shorting straddle or strangle would be more rewarding. We will discuss volatility analysis in the next segment.

Traders can close the positions before the expiry as well. As discussed earlier, the profit potential depends on the price level when the position is exited.

In the above strategy, 8.76% returns are maximum potential, it can reduce even though price expires between 16654 and 15046.

**Running P&L**

You can see the running P&L in Opstra tab. You can also check the P&L amount on the payoff graph that depends on the price level. You can hover the cursor on the graph and check those levels.

See below image.

![Running P&L Image](./images/image-313.png)

One more point before we proceed: We are discussing returns on the margin deployed but that’s not the return on your portfolio. It is just for your idea about return potential on the strategy deployed. Showcasing returns only on the margin on portfolio level is incorrect. We will discuss more about this later.

Here are the key takeaways from this chapter:

- Long Straddle and Strangle strategies can be initiated when you expect strong move in either of the direction
- Short Straddle and Short Strangle strategies can be initiated when you expect market to remain in a range
- That way both are neutral strategies
- Buying straddle and strangle are debit strategies, as you pay for the premium. Maximum risk is defined, and maximum reward is unlimited if price moves beyond breakeven level.
- Shorting straddle and strangle are credit strategies as you will receive the premium amount. Maximum profit is defined, but potential risk is unlimited if price moves beyond breakeven level.

You must now have got some basic understanding about straddle & strangle strategies.

We will discuss more about the Options strategies but before that, let’s dig deeper into the payoff charts and try to understand them more.

[Previous](../../volatility/volatility-skew/index.md)

[Next](../payoff-analysis/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_wgs3ct.jpg)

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