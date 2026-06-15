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

## Delta in Option Greeks (∆)

by **PRASHANT SHAH** -

Delta is regarded as one of the most significant Options Greeks.

Let me tell you a fun story before we discuss it in detail.

See the below picture. The name of that tall guy is Dora Nifty.

![](./images/image-252.png)

The three small guys are his kids. They are going to run a race. Others are spectators.

![](./images/image-253.png)

The race begins and they start running.

![](./images/image-254.png)

Dora Nifty reaches 100 and the race is stopped.

![](./images/image-255.png)

First kid reached 80, second reached 50 and third lasted to 30.

![](./images/image-256.png)

This is the concept of Delta.

![](./images/image-257.png)

The tall guy named Dora Nifty is Nifty Future. First kid which reached till 80 is In-the-money strike price option, second kid which reached 50 is at-the-money strike price option and third kid which reached till 30 is out-of-the-money strike price option.

Delta measures how an option price will change if the underlying price increases by 1 point.

- If the underlying increases by 10 points and the Option increases by 5 points, the Delta is 50%.
- If the underlying increases by 10 points and the Option increases by 8 points, the Delta is 80%.
- If the underlying increases by 10 points and the Option increases by 3 points, the Delta is 30%.

Hence, Delta is a ratio of option price change to underlying price change.

Futures are the underlying assets. The delta of futures is always 100%. Option prices depend on the movement of the underlying. Delta of an option can never exceed 100%.

The Option price has an intrinsic value and an extrinsic value, which we discussed. At-the-money and out of-the-money options have more of a time value hence more extrinsic value.

In-the-money options have a strong intrinsic value. They will move with the movement in the underlying. Hence, in-the-money options will have a moderate delta. It will be more than 50%. The deeper the strike price, the greater the Delta.

At-the-money options will have roughly 50% Delta. They will have a 50% impact on the movement of the underlying.

Out-of-the-money options will have less than 50% Delta. The deeper the strike price, the lower the Delta. Delta of these options keeps reducing as expiry draws closer.

Some people see Delta in percentage, some see it in decimals. Therefore, 50% Delta is also shown as 0.50, depending on the preference of the user. Calculation remains the same.

Delta is a first derivative of option price. Let’s discuss how it behaves with Call and Put Option.

**Call Option**

- You should always keep in mind that the Delta of a Call option is always between 0 and 1, or 0 and 100%.
- It is always a positive number
- It increases when the price climbs up

![](./images/Call-Options_Delta.png)

**Put Option**

- Always remember, the Delta of a Put option remains between 0 to -1, or 0 to -100%.
- It is always a negative number
- It increases when the price moves down

![](./images/Put-Options_Delta.png)

In nutshell, delta moves in a range from -1 to 1 or -100 to 100.

![](./images/image-260.png)![](./images/image-261.png)

0 to -100 for put options and 0 to 100 for call options.

In other words, there is a Call Option and a Put Option for a given strike price. The Delta of Call option will be positive and the Delta of Put option will be negative.

For the Call Option Delta,

- ATM Options have a Delta close to 50
- ITM Options have Delta from 50 to 100 (Deeper ITM, higher the Delta)
- OTM Options have Delta from 0 to 50 (Higher the strike, lower the Delta)

![](./images/image-6.png)

As expiry approaches, OTM Call options move towards 0 and ITM Call options towards 1.

For the Put Option Delta,

- ATM Options have a Delta close to -50
- ITM Options have a Delta from -50 to -100
- OTM Options have a Delta from 0 to -50

![](./images/image-263.png)

When expiry approaches, OTM Put options move towards 0 and ITM Put options move towards -1.

If ATM Option becomes OTM, the delta falls below 50. If ATM option becomes ITM, the delta increases and moves above 50.

I hope now the concept of Delta is clear to you. It shows us the direction of exposure of our position. If you take a look at the Delta of any option, you will see how many percentage of share it has of the underlying asset.

We own a 25% share of the long future if we buy an option with a 25% delta. We have a 25% share of a short future if we buy an option with a delta of -25%.

Hence, a Delta of 50% means that, for every one-point change in the underlying, the options price changes by 0.50 points. A Delta of 25% means that for every one-point change in the underlying, the options price will change by 0.25 points.

The share (Delta) increases and declines based on the probability of an option expiring in-the-money. Delta is an estimate of the probability of an option expiring in-the-money. Irrespective of the positive or negative sign, a delta of 50 has a rough statistical probability of 50% chance of expiring In-the-money (ITM). Similarly, 30 Delta and 80 Delta options have a 30% and 80% probability of expiring in ITM, respectively.

Using this knowledge, it is possible to determine the moneyness of any option strike price even when you look at the delta. This refers to whether it is ITM, ATM, or OTM as well as the distance.

See below Option chain table from Opstra ( [https://opstra.definedge.com/optionchain](https://opstra.definedge.com/optionchain)).

![](./images/image-264.png)

Middle column is strike price. Horizontal yellow background strike price is the at-the-money strike price. The call delta of that strike price is near 50 and the put delta of that strike price is near -50.

Observe that call delta increases as we move deeper in-the-money call options and delta reduces as we move higher in OTM strike prices. Put delta keeps increasing as we go deeper in the money and it reduces as we get far in OTM strike prices.

So, both call and put option delta increases when the underlying price moves up. Call options delta is a positive number and put is negative. Calls are more sensitive when prices are bullish.

Remember, Delta is not constant at any given price. It is dynamic and keeps changing depending on the moneyness of the option strike price with respect to the underlying. If the OTM strike price becomes ATM, then the Delta will increase from less than 50 to around 50. If ATM strike price becomes ITM, Delta will increase from around 50 to more than 50. If ITM option becomes ATM, delta will decrease from above 50 to around 50 and so on.

Therefore, in-the-money options have a higher change in price relative to the underlying price change due to a high delta, and out-of-the-money options have a lower change in price due to a lower delta.

We discussed payoff graphs in Opstra. You can see the Delta value of each option strike price there.

Go to Options -> Strategy builder and add the Option strike price.

Let’s check the below example.

Nifty is trading near 15845. The option of 15850 CE has been added. That's the ATM option.

![](./images/image-265.png)

You can see the positional Delta below the payoff graph shown at A below.

![](./images/image-266.png)

You can see all Greeks for each option strike price when you click on the Greeks.

![](./images/image-267.png)

As expected, Delta of 15850 is near 50.

We will discuss about other Greeks in coming chapters.

You can check in the box and see Greeks in decimals and well as rupees.

Greeks in decimals.

![](./images/image-268.png)

Greeks in rupees.

![](./images/image-269.png)

25 in rupees since there is a 50% delta for each change in the Nifty. The lot size of Nifty is 50. Delta of 25 shows that your position will grow by ₹25 for every 1 rupee increase in Nifty.

Observe the positional Greeks in the above image. You can see the Delta of each leg, as well as the total delta of your positions.

I will add the Nifty 15850 Put option to the same position. Below is a payoff graph.

![](./images/image-270.png)

It is a long straddle strategy that we discussed. Check the positional delta. It is 1.64.

![](./images/image-271.png)Positional delta is 1.64 in this case (50.82 + (– 49.18)).

Hence, the delta is additive in nature. You can add the delta of all your positions and arrive at the total delta of your positions.

Let’s discuss more about positional delta.

**Positional delta**

Always remember, the delta of the position is

- Positive when we buy a call option (bullish)
- Negative when we buy a put option (bearish)
- Negative when we sell a call option (bearish)
- Positive when we sell a put option (bullish)

![](./images/image-272.png)

So, when the total delta of your position shows a positive number, your strategy has a bullish bias. How much is bullish? The percentage that the delta shows. When the total delta of your position is negative, your strategy has a bearish bias.

The Total delta can be very useful when you have multiple positions in Options.

If the positional delta is positive, your strategy is bullish. If the positional delta is negative, your strategy is bearish. A higher and positive delta shows that your strategy is very bullish. The lower and negative delta shows that your strategy is very bearish.

In the above case, both strike prices are ATM hence the total delta is near zero. When delta becomes more positive and increases, that indicates the price is strongly moving upward. If delta falls below zero and decreases, that indicates that prices are moving lower.

Imagine we have taken the below position in the option strategy:

- Long 2 ITM Calls with Delta 60
- Short 1 OTM Call with Delta 40
- Long 1 OTM Put with Delta -20

Take a pen and paper and calculate the total delta before checking the answer below.

Calculation of the total delta would be:

Bought 2 ITM calls with a delta of 60. Total delta of this leg is 120.

Shorted 1 OTM call with delta 40. Delta of this leg would be -40.

Bought 1 OTM put with a delta of -20. Delta of this leg would be -20.

Total Delta of the position would be 60 (120 – 40 -20).

That means the position owns 60% of the underlying. If the underlying increases by 100 points, my strategy will move up by 60 points.

The position has 60% exposure to the bullish side.

An underlying futures contract will always have a delta of 100. Buying a futures contract means the delta will be +100 delta while selling a futures contract will make the position -100 delta.

Because Delta is additive, the total delta of your positions can go above 100 or below -100. It is like trading multiple lots of the underlying. So, if your total delta is 200%, it is equal to trading two long futures.

If the net positional delta of an options strategy is +50 delta, it means the strategy is equivalent to half of the futures contract value. If a trader owns 10 option contracts with a +50 delta, then his net position is +500 delta which is equivalent to holding 5 futures contracts.

![](./images/image-273.png)

You can create strategies based on a Delta target as well. As an example, you can set a rule that the delta of your position cannot exceed 25% or cannot fall below -25%. This can be tracked in a live market environment, and if an option leg moves, you can exit it and add another option to move back into the delta bracket.

**Delta neutral**

With this understanding of delta, you will easily understand the meaning and method of delta neutral strategies. A delta neutral trader can make adjustments to his options positions by neutralizing any positive or negative delta that might arise in the course of holding the options trade due to movement in the underlying price.

Delta neutral is keeping the delta near zero. It’s a non-directional and neutral strategy. It is a strategy that ensures that we need to adjust the strike prices immediately when they move away and we must keep our total positional delta near zero only.

For example, Nifty is trading near 15900 and I have sold the straddle strategy. I have sold 15900 CE and 15900 PE.

![](./images/image-274.png)

Positional Delta is -2.69, near zero.

![](./images/image-275.png)

Assume that your strategy is to keep the total delta between 15 and -15.

If the market moves up and goes to 16100, the delta of 15900 CE will increase because it will become ITM and Delta of 15900 PE will decrease because it will become OTM. As a result of the strategy, the exposure would be bullish. We need to adjust the strike prices to move Delta back within the range. This kind of strategy needs ongoing monitoring and rebalancing.

Let’s discuss one more example.

I am long Nifty futures. The Delta would be 100. If I write OTM strike price option, it would be a covered call strategy.

See the below table.

![](./images/image-276.png)

There is a Long Nifty Future. Delta is 100. I have shorted 16200 CE. With that option, you know the position is -35 delta, even though you don't know the price. Total Delta is around 65. Thus, you have 65% exposure with a covered call strategy versus 100% when you are only long the future.

This was just to give you an example of the strategy.

We will discuss more about positional Greeks when we have covered other Greeks as well.

Can we say that buying two ATM options is similar to buying a future in terms of delta?

Futures have 100 delta, ATM options will have 50 delta. Buying two ATM call options will have 100 Delta, equal to buying a future contract, right? Futures have unlimited risk; options have limited risk. You can perform adjustments to maintain 100 Delta. We will discuss more about adjustments in later chapters.

Remember, Delta shows you the probability of an option expiring in the money. It changes with price, time and volatility. Lower time to expiry or lower volatility will push delta to extremes (0,100 or -100). The more time left in the life of an option, the more time the underlying has to react and thus more uncertainty that an option will become ITM or OTM.

Implied volatility (IV) affects the Deltas of the options. The effect of IV on Deltas is more on far ITM and OTM options than near or ATM options. An ITM option with a 75 delta when volatility is low (low IV) will have a relatively lower delta when volatility increases (increased IV). An OTM option with a 25 delta will have a relatively higher delta with increased IV.

![](./images/image-277.png)

High IV decreases the delta of ITM options and increases the delta of OTM options. In the case of shorter-dated options, such as weekly options, ITM and OTM options have delta close to 100 and 0 respectively.

As a rule, when you are writing options, less than 25 Delta or far OTM strike prices should be preferred. They stand a greater chance of being in favor. When you are buying Options, prefer 50 or more delta i.e., ATM or ITM Options.

In a nutshell, a positive delta indicates bullishness, while a negative delta indicates bearishness, and a delta near zero indicates non-directional bets.

[Previous](../../options-strategies/call-and-put/index.md)

[Next](../gamma-%ce%b3/index.md)

Subscribe

Notify of

new follow-up commentsnew replies to my comments

![Meenalochani .](./images/img_urjox0.jpg)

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

![PRABHABEN NAROTTAM PATEL](./images/img_uju7ta.jpg)

Member

PRABHABEN NAROTTAM PATEL

1 year ago

Very well explained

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